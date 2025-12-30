# Dokploy Deployment Guide

This guide explains how to deploy the Buppy Training project on Dokploy.

## Project Structure

The project consists of two main services:
- **Frontend**: Next.js application in `client/` directory
- **Backend**: FastAPI application in `server/` directory

## Dokploy Configuration

### For Each Service (Frontend & Backend)

When creating a new application in Dokploy, configure the following:

#### 1. Build Type
- Select **Dockerfile**

#### 2. Docker File Path
- **Frontend**: `client/Dockerfile`
- **Backend**: `server/Dockerfile`

#### 3. Docker Context Path
- Set to `.` (root of the project)
- This allows Docker to access both `client/` and `server/` directories

#### 4. Docker Build Stage (Optional)
- **Frontend**: Leave blank or specify `runner` (for multi-stage build)
- **Backend**: Leave blank (single-stage build)

## Docker Compose Configuration

The `docker-compose.yml` file is configured with:
- Root context (`.`) for Dokploy compatibility
- Full paths to Dockerfiles (`client/Dockerfile` and `server/Dockerfile`)
- Shared volume for resources between frontend and backend
- Health checks for both services
- Environment file support

## Environment Variables

### Backend Environment Variables
Create a `.env` file in the `server/` directory with:
```env
# Database
DATABASE_URL=your_database_url

# Security
SECRET_KEY=your_secret_key
JWT_SECRET=your_jwt_secret

# Other environment variables...
```

### Frontend Environment Variables
Create a `.env.production` file in the `client/` directory with:
```env
NEXT_PUBLIC_API_BASE_URL=http://backend:8000
# Or use your backend service URL in production
```

## Deployment Steps

1. **Prepare Environment Files**
   - Ensure `.env` files are configured in their respective directories
   - Or configure environment variables directly in Dokploy UI

2. **Create Backend Service in Dokploy**
   - Build Type: Dockerfile
   - Docker File: `server/Dockerfile`
   - Docker Context Path: `.`
   - Port: `8000`
   - Add environment variables or mount `.env` file

3. **Create Frontend Service in Dokploy**
   - Build Type: Dockerfile
   - Docker File: `client/Dockerfile`
   - Docker Context Path: `.`
   - Port: `3000`
   - Add environment variables or mount `.env.production` file
   - Ensure `NEXT_PUBLIC_API_BASE_URL` points to your backend service

4. **Configure Networking**
   - Ensure both services are on the same Docker network
   - Frontend should be able to reach backend using service name `backend` or the configured hostname

5. **Deploy**
   - Click **Save** in Dokploy UI
   - Monitor the build logs
   - Check health endpoints once deployed

## Health Checks

- **Backend**: `http://localhost:8000/health`
- **Frontend**: `http://localhost:3000`

## Notes

- The Dockerfiles have been updated to work with root context
- A `.dockerignore` file is included to optimize build context
- Both services use multi-stage builds for optimized production images
- Shared volume `shared-resource` is used for file sharing between services

## Troubleshooting

### Build Failures
- Verify Docker context path is set to `.`
- Check that Dockerfile paths are correct (`client/Dockerfile` or `server/Dockerfile`)
- Ensure all required files are present in the repository

### Connection Issues
- Verify environment variables are set correctly
- Check that services are on the same Docker network
- Ensure ports are correctly exposed and not conflicting

### Volume Mount Issues
- Verify shared volume configuration in docker-compose.yml
- Check file permissions for mounted volumes

