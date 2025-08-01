# Git Workflow and Branching Strategy

## Overview
This document outlines the Git workflow and branching strategy for the Local Tourism project, designed to support continuous integration and deployment while maintaining code quality and stability.

## Branching Strategy

### Main Branches

#### `main` (Production)
- **Purpose**: Contains production-ready code
- **Deployment**: Automatically deployed to production environment
- **Protection**: Branch protection rules enforced
- **Merge**: Only from `develop` via pull request with required reviews

#### `develop` (Integration)
- **Purpose**: Integration branch for features
- **Deployment**: Automatically deployed to staging environment
- **Source**: Feature branches merge here
- **Target**: Merges to `main` for releases

### Supporting Branches

#### Feature Branches (`feature/*)
```bash
# Create feature branch
git checkout develop
git pull origin develop
git checkout -b feature/booking-system

# Work on feature
git add .
git commit -m "feat: implement booking system"

# Push and create PR
git push origin feature/booking-system
```

#### Hotfix Branches (`hotfix/*)
```bash
# Create hotfix from main
git checkout main
git pull origin main
git checkout -b hotfix/fix-booking-bug

# Fix and merge to both main and develop
git add .
git commit -m "fix: resolve booking validation issue"
git push origin hotfix/fix-booking-bug
```

#### Release Branches (`release/*)
```bash
# Create release branch
git checkout develop
git pull origin develop
git checkout -b release/v1.2.0

# Finalize release
git add .
git commit -m "chore: bump version to 1.2.0"
git push origin release/v1.2.0
```

## Workflow Process

### 1. Feature Development
```bash
# Start new feature
git checkout develop
git pull origin develop
git checkout -b feature/user-authentication

# Development cycle
git add .
git commit -m "feat: add user login functionality"
git commit -m "test: add authentication tests"
git commit -m "docs: update API documentation"

# Stay updated with develop
git fetch origin
git rebase origin/develop

# Push feature branch
git push origin feature/user-authentication
```

### 2. Code Review Process
- Create pull request from feature branch to `develop`
- Required reviewers: minimum 2 team members
- Automated checks must pass:
  - Linting
  - Tests
  - Security audit
  - Build verification

### 3. Continuous Integration
```yaml
# Triggered on PR to develop/main
- Checkout code
- Install dependencies
- Run linting
- Execute tests
- Security audit
- Build application
- Deploy to staging (if develop)
```

### 4. Release Process
```bash
# Create release branch
git checkout develop
git checkout -b release/v1.3.0

# Update version numbers
npm version minor
git add package.json package-lock.json
git commit -m "chore: bump version to 1.3.0"

# Create release PR to main
git push origin release/v1.3.0
# Create PR: release/v1.3.0 → main

# After merge, tag the release
git checkout main
git pull origin main
git tag -a v1.3.0 -m "Release version 1.3.0"
git push origin v1.3.0

# Merge back to develop
git checkout develop
git merge main
git push origin develop
```

## Commit Message Convention

### Format
```
type(scope): subject

body

footer
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or modifying tests
- `chore`: Maintenance tasks

### Examples
```bash
feat(auth): implement JWT authentication

Add JWT token-based authentication system with:
- Login/logout functionality
- Token refresh mechanism
- Protected route middleware

Closes #123

fix(booking): resolve date validation issue

The booking form was accepting invalid dates.
Fixed by adding proper date range validation.

Fixes #456

docs(api): update endpoint documentation

Updated API documentation for new booking endpoints
and authentication requirements.
```

## Branch Protection Rules

### Main Branch Protection
- Require pull request reviews (2 reviewers)
- Require status checks to pass
- Require branches to be up to date
- Restrict pushes to administrators only
- Require signed commits

### Develop Branch Protection
- Require pull request reviews (1 reviewer)
- Require status checks to pass
- Allow administrator overrides

## Git Hooks

### Pre-commit Hook
```bash
#!/bin/sh
# .git/hooks/pre-commit

# Run linting
npm run lint
if [ $? -ne 0 ]; then
    echo "Linting failed. Commit aborted."
    exit 1
fi

# Run tests
npm test
if [ $? -ne 0 ]; then
    echo "Tests failed. Commit aborted."
    exit 1
fi

echo "Pre-commit checks passed."
```

### Pre-push Hook
```bash
#!/bin/sh
# .git/hooks/pre-push

# Prevent direct push to main
protected_branch='main'
current_branch=$(git symbolic-ref HEAD | sed -e 's,.*/\(.*\),\1,')

if [ $protected_branch = $current_branch ]; then
    echo "Direct push to main branch is not allowed."
    exit 1
fi

echo "Pre-push checks passed."
```

## Environment-Specific Configurations

### Development
- Branch: Any feature branch
- Database: Local MongoDB
- API URL: http://localhost:5000
- Hot reload enabled

### Staging
- Branch: `develop`
- Database: Staging MongoDB Atlas
- API URL: https://api-staging.local-tourism.com
- Production build with staging config

### Production
- Branch: `main`
- Database: Production MongoDB Atlas
- API URL: https://api.local-tourism.com
- Optimized production build

## Automated Deployment Triggers

### Staging Deployment
```yaml
trigger:
  branches:
    include:
      - develop
  paths:
    exclude:
      - docs/*
      - README.md
```

### Production Deployment
```yaml
trigger:
  branches:
    include:
      - main
  paths:
    exclude:
      - docs/*
      - README.md
```

## Rollback Procedures

### Quick Rollback
```bash
# Rollback to previous version
./scripts/rollback.sh quick

# Verify rollback
./scripts/rollback.sh verify
```

### Version-Specific Rollback
```bash
# Rollback to specific version
./scripts/rollback.sh to-version v1.2.3

# Rollback using Git
git checkout main
git revert HEAD~1
git push origin main
```

### Emergency Rollback
```bash
# Emergency rollback (bypasses normal process)
git checkout main
git reset --hard HEAD~1
git push origin main --force-with-lease

# Alternative: Blue-green rollback
./scripts/blue-green-deploy.sh rollback
```

## Best Practices

### 1. Commit Frequency
- Commit small, logical changes
- Each commit should represent a single feature/fix
- Commit before switching branches

### 2. Branch Naming
- Use descriptive names
- Include ticket/issue numbers
- Examples:
  - `feature/TOUR-123-booking-system`
  - `fix/TOUR-456-date-validation`
  - `hotfix/security-patch`

### 3. Pull Request Guidelines
- Provide clear description
- Include screenshots for UI changes
- Reference related issues
- Ensure CI checks pass
- Request appropriate reviewers

### 4. Merge Strategy
- Use "Squash and merge" for feature branches
- Use "Merge commit" for releases
- Never force push to shared branches

### 5. Code Review Checklist
- [ ] Code follows project standards
- [ ] Tests are included and passing
- [ ] Documentation is updated
- [ ] No security vulnerabilities
- [ ] Performance considerations addressed
- [ ] Error handling implemented

## Git Configuration

### Setup
```bash
# Configure Git
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Configure signing (optional but recommended)
git config --global user.signingkey YOUR_GPG_KEY
git config --global commit.gpgsign true

# Configure aliases
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.st status
git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'
git config --global alias.visual '!gitk'
```

### Useful Commands
```bash
# Check branch status
git status
git branch -v

# View commit history
git log --oneline --graph --decorate --all

# Sync with remote
git fetch --all --prune
git pull --rebase

# Clean up local branches
git branch --merged | grep -v "\*\|main\|develop" | xargs -n 1 git branch -d
```

This workflow ensures code quality, enables continuous integration/deployment, and provides clear procedures for collaboration and rollback scenarios.
