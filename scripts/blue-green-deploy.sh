#!/bin/bash

# Blue-Green Deployment Script for Local Tourism
# This script implements blue-green deployment to minimize downtime

set -e  # Exit on any error

# Configuration
BLUE_ENV="local-tourism-blue"
GREEN_ENV="local-tourism-green"
CURRENT_ENV_FILE="/tmp/current-env"
HEALTH_CHECK_URL="http://localhost:3000/health"
HEALTH_CHECK_RETRIES=5
HEALTH_CHECK_DELAY=10

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Logging function
log() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1"
}

error() {
    echo -e "${RED}[ERROR]${NC} $1" >&2
}

success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# Function to determine current active environment
get_current_env() {
    if [ -f "$CURRENT_ENV_FILE" ]; then
        cat "$CURRENT_ENV_FILE"
    else
        echo "$BLUE_ENV"  # Default to blue
    fi
}

# Function to get the inactive environment
get_inactive_env() {
    current=$(get_current_env)
    if [ "$current" = "$BLUE_ENV" ]; then
        echo "$GREEN_ENV"
    else
        echo "$BLUE_ENV"
    fi
}

# Function to check if environment is healthy
health_check() {
    local env=$1
    local port=$2
    local url="http://localhost:$port/health"
    
    log "Performing health check on $env environment..."
    
    for i in $(seq 1 $HEALTH_CHECK_RETRIES); do
        if curl -f -s "$url" > /dev/null; then
            success "Health check passed for $env (attempt $i/$HEALTH_CHECK_RETRIES)"
            return 0
        else
            warning "Health check failed for $env (attempt $i/$HEALTH_CHECK_RETRIES)"
            if [ $i -lt $HEALTH_CHECK_RETRIES ]; then
                sleep $HEALTH_CHECK_DELAY
            fi
        fi
    done
    
    error "Health check failed for $env after $HEALTH_CHECK_RETRIES attempts"
    return 1
}

# Function to deploy to inactive environment
deploy_to_inactive() {
    local inactive_env=$(get_inactive_env)
    local port
    
    if [ "$inactive_env" = "$BLUE_ENV" ]; then
        port=3001
    else
        port=3002
    fi
    
    log "Deploying to inactive environment: $inactive_env (port: $port)"
    
    # Stop the inactive environment if running
    log "Stopping $inactive_env environment..."
    docker-compose -f docker-compose.$inactive_env.yml down || true
    
    # Deploy new version to inactive environment
    log "Starting $inactive_env environment with new version..."
    PORT=$port docker-compose -f docker-compose.$inactive_env.yml up -d
    
    # Wait for deployment to be ready
    sleep 15
    
    # Perform health check
    if health_check "$inactive_env" "$port"; then
        success "Deployment to $inactive_env completed successfully"
        return 0
    else
        error "Deployment to $inactive_env failed health check"
        return 1
    fi
}

# Function to switch traffic
switch_traffic() {
    local new_env=$(get_inactive_env)
    local old_env=$(get_current_env)
    
    log "Switching traffic from $old_env to $new_env..."
    
    # Update load balancer configuration (example with nginx)
    if [ "$new_env" = "$BLUE_ENV" ]; then
        # Switch to blue (port 3001)
        sed -i 's/proxy_pass http:\/\/localhost:3002/proxy_pass http:\/\/localhost:3001/' /etc/nginx/sites-enabled/local-tourism
    else
        # Switch to green (port 3002)
        sed -i 's/proxy_pass http:\/\/localhost:3001/proxy_pass http:\/\/localhost:3002/' /etc/nginx/sites-enabled/local-tourism
    fi
    
    # Reload nginx
    nginx -s reload
    
    # Update current environment file
    echo "$new_env" > "$CURRENT_ENV_FILE"
    
    success "Traffic switched to $new_env"
}

# Function to rollback
rollback() {
    local current_env=$(get_current_env)
    local previous_env
    
    if [ "$current_env" = "$BLUE_ENV" ]; then
        previous_env="$GREEN_ENV"
    else
        previous_env="$BLUE_ENV"
    fi
    
    warning "Initiating rollback from $current_env to $previous_env..."
    
    # Switch traffic back
    if [ "$previous_env" = "$BLUE_ENV" ]; then
        sed -i 's/proxy_pass http:\/\/localhost:3002/proxy_pass http:\/\/localhost:3001/' /etc/nginx/sites-enabled/local-tourism
    else
        sed -i 's/proxy_pass http:\/\/localhost:3001/proxy_pass http:\/\/localhost:3002/' /etc/nginx/sites-enabled/local-tourism
    fi
    
    nginx -s reload
    echo "$previous_env" > "$CURRENT_ENV_FILE"
    
    success "Rollback completed. Traffic switched back to $previous_env"
}

# Function to cleanup old environment
cleanup_old_env() {
    local old_env=$1
    
    log "Cleaning up old environment: $old_env"
    docker-compose -f docker-compose.$old_env.yml down
    
    # Optional: Clean up old images
    # docker image prune -f
    
    success "Cleanup completed for $old_env"
}

# Main deployment function
deploy() {
    log "Starting Blue-Green deployment for Local Tourism..."
    
    local current_env=$(get_current_env)
    local inactive_env=$(get_inactive_env)
    
    log "Current active environment: $current_env"
    log "Deploying to inactive environment: $inactive_env"
    
    # Deploy to inactive environment
    if deploy_to_inactive; then
        # Switch traffic
        switch_traffic
        
        # Wait a bit and perform final health check
        sleep 10
        local new_port
        if [ "$inactive_env" = "$BLUE_ENV" ]; then
            new_port=3001
        else
            new_port=3002
        fi
        
        if health_check "$inactive_env" "$new_port"; then
            success "Blue-Green deployment completed successfully!"
            
            # Cleanup old environment after successful deployment
            cleanup_old_env "$current_env"
        else
            error "Final health check failed. Initiating rollback..."
            rollback
            exit 1
        fi
    else
        error "Deployment to inactive environment failed"
        exit 1
    fi
}

# Script entry point
case "${1:-deploy}" in
    "deploy")
        deploy
        ;;
    "rollback")
        rollback
        ;;
    "status")
        echo "Current active environment: $(get_current_env)"
        echo "Inactive environment: $(get_inactive_env)"
        ;;
    "health")
        current_env=$(get_current_env)
        if [ "$current_env" = "$BLUE_ENV" ]; then
            port=3001
        else
            port=3002
        fi
        health_check "$current_env" "$port"
        ;;
    *)
        echo "Usage: $0 {deploy|rollback|status|health}"
        echo "  deploy   - Perform blue-green deployment"
        echo "  rollback - Rollback to previous environment"
        echo "  status   - Show current deployment status"
        echo "  health   - Check health of current environment"
        exit 1
        ;;
esac
