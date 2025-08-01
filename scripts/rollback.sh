#!/bin/bash

# Rollback Script for Local Tourism Application
# This script provides procedures for rolling back to the previous stable version

set -e

# Configuration
BACKUP_DIR="/var/backups/local-tourism"
DOCKER_REGISTRY="your-registry.com"
APP_NAME="local-tourism"
LOG_FILE="/var/log/local-tourism-rollback.log"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Logging function
log() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1" | tee -a "$LOG_FILE"
}

error() {
    echo -e "${RED}[ERROR]${NC} $1" | tee -a "$LOG_FILE" >&2
}

success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1" | tee -a "$LOG_FILE"
}

warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1" | tee -a "$LOG_FILE"
}

# Function to get current version
get_current_version() {
    if [ -f "/tmp/current-version" ]; then
        cat "/tmp/current-version"
    else
        echo "unknown"
    fi
}

# Function to get previous version
get_previous_version() {
    if [ -f "$BACKUP_DIR/previous-version" ]; then
        cat "$BACKUP_DIR/previous-version"
    else
        echo "No previous version found"
        return 1
    fi
}

# Function to backup current state
backup_current_state() {
    local current_version=$(get_current_version)
    log "Backing up current state (version: $current_version)..."
    
    # Create backup directory
    mkdir -p "$BACKUP_DIR/$(date +%Y%m%d_%H%M%S)"
    
    # Backup database
    if command -v mongodump &> /dev/null; then
        log "Backing up MongoDB database..."
        mongodump --host localhost:27017 --db local_tourism --out "$BACKUP_DIR/$(date +%Y%m%d_%H%M%S)/mongodb"
    fi
    
    # Backup application files
    log "Backing up application files..."
    tar -czf "$BACKUP_DIR/$(date +%Y%m%d_%H%M%S)/app-files.tar.gz" -C / opt/local-tourism || true
    
    # Save current version
    echo "$current_version" > "$BACKUP_DIR/previous-version"
    
    success "Backup completed"
}

# Function to rollback database
rollback_database() {
    local backup_date=$1
    log "Rolling back database from backup: $backup_date"
    
    if [ -d "$BACKUP_DIR/$backup_date/mongodb" ]; then
        # Drop current database
        mongo local_tourism --eval "db.dropDatabase()"
        
        # Restore from backup
        mongorestore --host localhost:27017 --db local_tourism "$BACKUP_DIR/$backup_date/mongodb/local_tourism"
        
        success "Database rollback completed"
    else
        error "Database backup not found for $backup_date"
        return 1
    fi
}

# Function to rollback application
rollback_application() {
    local version=$1
    log "Rolling back application to version: $version"
    
    # Stop current services
    log "Stopping current services..."
    docker-compose down || true
    
    # Pull previous version images
    log "Pulling previous version images..."
    docker pull "$DOCKER_REGISTRY/$APP_NAME-frontend:$version"
    docker pull "$DOCKER_REGISTRY/$APP_NAME-backend:$version"
    
    # Update docker-compose file with previous version
    sed -i "s|image: .*frontend.*|image: $DOCKER_REGISTRY/$APP_NAME-frontend:$version|g" docker-compose.yml
    sed -i "s|image: .*backend.*|image: $DOCKER_REGISTRY/$APP_NAME-backend:$version|g" docker-compose.yml
    
    # Start services with previous version
    log "Starting services with previous version..."
    docker-compose up -d
    
    # Wait for services to be ready
    sleep 30
    
    # Verify rollback
    if curl -f http://localhost:3000/health > /dev/null 2>&1; then
        success "Application rollback completed successfully"
        echo "$version" > "/tmp/current-version"
        return 0
    else
        error "Application rollback verification failed"
        return 1
    fi
}

# Function to rollback using blue-green deployment
rollback_blue_green() {
    log "Initiating blue-green rollback..."
    
    if [ -f "./scripts/blue-green-deploy.sh" ]; then
        ./scripts/blue-green-deploy.sh rollback
        success "Blue-green rollback completed"
    else
        error "Blue-green deployment script not found"
        return 1
    fi
}

# Function to list available backups
list_backups() {
    log "Available backups:"
    if [ -d "$BACKUP_DIR" ]; then
        ls -la "$BACKUP_DIR" | grep "^d" | awk '{print $9}' | grep -E "^[0-9]{8}_[0-9]{6}$" | sort -r
    else
        warning "No backup directory found"
    fi
}

# Function to rollback to specific backup
rollback_to_backup() {
    local backup_date=$1
    
    if [ -z "$backup_date" ]; then
        error "Backup date is required"
        echo "Usage: $0 rollback-to-backup YYYYMMDD_HHMMSS"
        list_backups
        return 1
    fi
    
    if [ ! -d "$BACKUP_DIR/$backup_date" ]; then
        error "Backup not found: $backup_date"
        list_backups
        return 1
    fi
    
    log "Rolling back to backup: $backup_date"
    
    # Backup current state first
    backup_current_state
    
    # Stop services
    docker-compose down || true
    
    # Rollback database
    rollback_database "$backup_date"
    
    # Rollback application files
    if [ -f "$BACKUP_DIR/$backup_date/app-files.tar.gz" ]; then
        log "Restoring application files..."
        tar -xzf "$BACKUP_DIR/$backup_date/app-files.tar.gz" -C /
    fi
    
    # Start services
    docker-compose up -d
    
    success "Rollback to backup $backup_date completed"
}

# Function to quick rollback (to previous version)
quick_rollback() {
    log "Initiating quick rollback to previous version..."
    
    local previous_version=$(get_previous_version)
    if [ "$previous_version" = "No previous version found" ]; then
        error "No previous version available for rollback"
        return 1
    fi
    
    log "Rolling back to previous version: $previous_version"
    
    # Try blue-green rollback first
    if rollback_blue_green; then
        success "Quick rollback completed using blue-green deployment"
    else
        warning "Blue-green rollback failed, trying standard rollback..."
        rollback_application "$previous_version"
    fi
}

# Function to verify rollback
verify_rollback() {
    log "Verifying rollback..."
    
    local checks_passed=0
    local total_checks=4
    
    # Check frontend health
    if curl -f http://localhost:3000/health > /dev/null 2>&1; then
        success "✓ Frontend health check passed"
        ((checks_passed++))
    else
        error "✗ Frontend health check failed"
    fi
    
    # Check backend health
    if curl -f http://localhost:5000/health > /dev/null 2>&1; then
        success "✓ Backend health check passed"
        ((checks_passed++))
    else
        error "✗ Backend health check failed"
    fi
    
    # Check database connection
    if mongo local_tourism --eval "db.adminCommand('ping')" > /dev/null 2>&1; then
        success "✓ Database connection check passed"
        ((checks_passed++))
    else
        error "✗ Database connection check failed"
    fi
    
    # Check basic functionality
    if curl -f http://localhost:3000/api/destinations > /dev/null 2>&1; then
        success "✓ Basic functionality check passed"
        ((checks_passed++))
    else
        error "✗ Basic functionality check failed"
    fi
    
    log "Verification completed: $checks_passed/$total_checks checks passed"
    
    if [ $checks_passed -eq $total_checks ]; then
        success "All verification checks passed"
        return 0
    else
        error "Some verification checks failed"
        return 1
    fi
}

# Main script logic
case "${1:-help}" in
    "quick")
        quick_rollback
        verify_rollback
        ;;
    "blue-green")
        rollback_blue_green
        verify_rollback
        ;;
    "to-version")
        if [ -z "$2" ]; then
            error "Version is required"
            echo "Usage: $0 to-version VERSION"
            exit 1
        fi
        rollback_application "$2"
        verify_rollback
        ;;
    "to-backup")
        rollback_to_backup "$2"
        verify_rollback
        ;;
    "list-backups")
        list_backups
        ;;
    "verify")
        verify_rollback
        ;;
    "backup")
        backup_current_state
        ;;
    "help"|*)
        echo "Local Tourism Rollback Script"
        echo "Usage: $0 {quick|blue-green|to-version|to-backup|list-backups|verify|backup|help}"
        echo ""
        echo "Commands:"
        echo "  quick         - Quick rollback to previous version"
        echo "  blue-green    - Rollback using blue-green deployment"
        echo "  to-version    - Rollback to specific version"
        echo "  to-backup     - Rollback to specific backup"
        echo "  list-backups  - List available backups"
        echo "  verify        - Verify current deployment health"
        echo "  backup        - Create backup of current state"
        echo "  help          - Show this help message"
        echo ""
        echo "Examples:"
        echo "  $0 quick"
        echo "  $0 to-version v1.2.3"
        echo "  $0 to-backup 20231201_143022"
        exit 1
        ;;
esac
