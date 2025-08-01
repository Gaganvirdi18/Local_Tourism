# GitHub Repository Secrets Setup Guide

## Required Secrets for CI/CD Pipeline

After creating your GitHub repository, go to:
**Settings → Secrets and variables → Actions → New repository secret**

Add these secrets:

### Production Environment
1. **PRODUCTION_API_URL**
   - Value: `https://api.yourdomain.com` (your production API URL)

2. **PRODUCTION_MONGODB_URI**
   - Value: `mongodb+srv://username:password@cluster.mongodb.net/local_tourism_prod`

3. **JWT_SECRET**
   - Value: Generate a secure random string (32+ characters)
   - Example: `your-super-secret-jwt-key-here-make-it-long-and-random`

### Staging Environment
4. **STAGING_API_URL**
   - Value: `https://api-staging.yourdomain.com`

5. **STAGING_MONGODB_URI**
   - Value: `mongodb+srv://username:password@cluster.mongodb.net/local_tourism_staging`

### Docker & Deployment
6. **DOCKER_REGISTRY_TOKEN**
   - Value: Your Docker Hub access token (if using Docker Hub)

7. **STAGING_SERVER_SSH_KEY**
   - Value: SSH private key for staging server access

8. **PRODUCTION_SERVER_SSH_KEY**
   - Value: SSH private key for production server access

## Environment Variables for Local Development
Create a `.env` file in your local-tourism-backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/local_tourism
JWT_SECRET=your-local-development-secret
NODE_ENV=development
```

## MongoDB Atlas Setup (Recommended)
1. Go to https://www.mongodb.com/atlas
2. Create a free cluster
3. Create a database user
4. Whitelist your IP address
5. Get the connection string
6. Add it to GitHub secrets

## Branch Protection Rules
After pushing code, set up branch protection:
1. Go to Settings → Branches
2. Add protection rule for `main` branch:
   - ✅ Require a pull request before merging
   - ✅ Require approvals (1)
   - ✅ Require status checks to pass before merging
   - ✅ Require branches to be up to date before merging
   - ✅ Include administrators

3. Add protection rule for `develop` branch:
   - ✅ Require a pull request before merging
   - ✅ Require status checks to pass before merging
