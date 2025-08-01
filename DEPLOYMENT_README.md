# Local Tourism - Version Control and Deployment Setup

## Overview

This document provides a complete setup guide for implementing version control workflows and deployment strategies for the Local Tourism project.

## Quick Start

### 1. Initialize Git Repository
```bash
# Initialize Git (if not already done)
git init
git add .
git commit -m "Initial commit"

# Set up remote repository
git remote add origin https://github.com/yourusername/local-tourism.git
git push -u origin main
```

### 2. Set Up Branch Protection
1. Go to GitHub repository settings
2. Navigate to "Branches"
3. Add protection rules for `main` and `develop` branches
4. Enable required status checks and reviews

### 3. Configure Secrets
In your GitHub repository, add these secrets:
- `STAGING_API_URL`
- `PRODUCTION_API_URL`
- `STAGING_MONGODB_URI`
- `PRODUCTION_MONGODB_URI`
- `JWT_SECRET`
- `DOCKER_REGISTRY_TOKEN`

### 4. Set Up Local Development
```bash
# Install dependencies
npm install
cd local-tourism-backend && npm install

# Make scripts executable (Linux/Mac)
chmod +x scripts/*.sh

# Make scripts executable (Windows)
scripts/make-executable.bat
```

## Implementation Components

### ✅ Files Created/Updated

#### CI/CD Configuration
- `.github/workflows/ci-cd.yml` - GitHub Actions workflow
- `Jenkinsfile` - Jenkins pipeline configuration
- `docker-compose.local-tourism-blue.yml` - Blue environment
- `docker-compose.local-tourism-green.yml` - Green environment

#### Docker Configuration
- `Dockerfile` - Frontend container configuration
- `local-tourism-backend/Dockerfile` - Backend container configuration
- `nginx.conf` - Nginx configuration for production

#### Deployment Scripts
- `scripts/blue-green-deploy.sh` - Blue-green deployment automation
- `scripts/rollback.sh` - Comprehensive rollback procedures
- `scripts/make-executable.bat` - Windows script setup utility

#### Documentation
- `docs/git-workflow.md` - Complete Git workflow guide
- `docs/deployment-guide.md` - Comprehensive deployment documentation

#### Updated Configuration
- `package.json` - Added CI/CD and deployment scripts
- `local-tourism-backend/package.json` - Added backend deployment scripts

## Workflow Implementation

### Git Branching Strategy

```
main (production)
├── develop (staging)
│   ├── feature/booking-system
│   ├── feature/user-authentication
│   └── feature/payment-integration
├── hotfix/security-patch
└── release/v1.2.0
```

### Development Workflow

1. **Feature Development**
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/new-feature
   # Development work
   git push origin feature/new-feature
   # Create Pull Request to develop
   ```

2. **Staging Deployment** (Automatic on merge to develop)
   - Triggers GitHub Actions workflow
   - Deploys to staging environment
   - Runs integration tests

3. **Production Release**
   ```bash
   # Create release branch
   git checkout develop
   git checkout -b release/v1.2.0
   
   # Update version and create PR to main
   npm version minor
   git push origin release/v1.2.0
   
   # After merge to main, automatic production deployment
   ```

## Deployment Strategies

### 1. Blue-Green Deployment

**Benefits:**
- Zero-downtime deployments
- Instant rollback capability
- Full environment testing

**Usage:**
```bash
# Deploy new version
./scripts/blue-green-deploy.sh deploy

# Check deployment status
./scripts/blue-green-deploy.sh status

# Rollback if needed
./scripts/blue-green-deploy.sh rollback
```

### 2. Automated CI/CD Pipeline

**GitHub Actions Workflow:**
- ✅ Code quality checks (linting, testing)
- ✅ Security audits
- ✅ Multi-environment deployment
- ✅ Automated rollback on failure

**Jenkins Pipeline:**
- ✅ Enterprise-grade CI/CD
- ✅ Manual approval gates
- ✅ Comprehensive reporting
- ✅ Integration with monitoring tools

## Rollback Procedures

### Quick Rollback
```bash
# Immediate rollback to previous version
./scripts/rollback.sh quick

# Verify rollback success
./scripts/rollback.sh verify
```

### Version-Specific Rollback
```bash
# Rollback to specific version
./scripts/rollback.sh to-version v1.2.3

# List available backups
./scripts/rollback.sh list-backups

# Rollback to specific backup
./scripts/rollback.sh to-backup 20231201_143022
```

## Environment Configuration

### Development
```bash
# Start local development
npm run dev
cd local-tourism-backend && npm run dev
```

### Staging
- **URL:** https://staging.local-tourism.com
- **Database:** Staging MongoDB Atlas
- **Deployment:** Automatic on develop branch

### Production
- **URL:** https://local-tourism.com
- **Database:** Production MongoDB Atlas
- **Deployment:** Blue-green deployment on main branch

## Monitoring and Health Checks

### Application Health
```bash
# Check frontend health
curl http://localhost:3000/health

# Check backend health
curl http://localhost:5000/health

# Run comprehensive health check
./scripts/rollback.sh verify
```

### CI/CD Monitoring
- Build status badges
- Deployment notifications (Slack)
- Error alerting
- Performance monitoring

## Security Implementation

### Code Security
- ✅ Automated security audits
- ✅ Dependency vulnerability scanning
- ✅ Container image scanning
- ✅ Secrets management

### Infrastructure Security
- ✅ Environment variable management
- ✅ Network isolation
- ✅ Access control
- ✅ Audit logging

## Best Practices

### Code Quality
- Consistent commit message format
- Mandatory code reviews
- Automated testing requirements
- Documentation standards

### Deployment Safety
- Gradual rollout strategies
- Comprehensive health checks
- Automated rollback triggers
- Backup verification

### Operational Excellence
- Infrastructure as Code
- Monitoring and alerting
- Incident response procedures
- Regular security updates

## Getting Started Checklist

### Initial Setup
- [ ] Clone repository
- [ ] Set up local development environment
- [ ] Configure GitHub secrets
- [ ] Set up branch protection rules
- [ ] Install Docker and dependencies

### First Deployment
- [ ] Test local build process
- [ ] Verify CI/CD pipeline
- [ ] Deploy to staging environment
- [ ] Run integration tests
- [ ] Deploy to production (blue-green)

### Ongoing Operations
- [ ] Monitor deployment metrics
- [ ] Regular security updates
- [ ] Backup verification
- [ ] Team training on procedures

## Troubleshooting

### Common Issues

**Build Failures:**
```bash
# Check build logs
docker-compose logs -f

# Verify dependencies
npm audit
```

**Deployment Issues:**
```bash
# Check deployment status
./scripts/blue-green-deploy.sh status

# Verify environment health
./scripts/rollback.sh verify
```

**Rollback Scenarios:**
```bash
# Quick rollback
./scripts/rollback.sh quick

# Emergency rollback
./scripts/blue-green-deploy.sh rollback
```

## Support

### Documentation
- [Git Workflow Guide](docs/git-workflow.md)
- [Deployment Guide](docs/deployment-guide.md)
- [API Documentation](docs/api-documentation.md)

### Team Resources
- CI/CD pipeline dashboard
- Monitoring dashboards
- Incident response playbooks
- Knowledge base

This implementation provides a robust, enterprise-grade version control and deployment system for the Local Tourism project, ensuring reliable, secure, and efficient software delivery.
