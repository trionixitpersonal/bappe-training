# Dokploy Deployment Guide

This guide explains how to deploy the Buppy Training project on Dokploy as a **single service**.

## Project Structure

The project consists of two main services that run together in a single container:
- **Frontend**: Next.js application in `client/` directory
- **Backend**: FastAPI application in `server/` directory

## Dokploy Configuration (Single Service)

When creating a new application in Dokploy, configure the following:

#### 1. Build Type
- Select **Dockerfile**

#### 2. Docker File Path
- Set to `Dockerfile` (root-level Dockerfile)
- This Dockerfile builds and runs both frontend and backend together

#### 3. Docker Context Path
- Set to `.` (root of the project)
- This allows Docker to access both `client/` and `server/` directories

#### 4. Docker Build Stage
- Leave blank (the root Dockerfile handles multi-stage builds internally)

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

1. **Prepare Environment Variables**
   - Configure environment variables in Dokploy UI or use `.env` files
   - **Backend variables**: Database URL, JWT secrets, etc. (from `server/.env`)
   - **Frontend variables**: `NEXT_PUBLIC_API_BASE_URL=http://localhost:8000` (or your backend URL)
   - Note: In single-container deployment, frontend connects to backend via `localhost:8000`

2. **Create Single Service in Dokploy**
   - **Build Type**: Dockerfile
   - **Docker File**: `Dockerfile` (root-level)
   - **Docker Context Path**: `.` (root of project)
   - **Port**: `3000` (frontend port - main entry point)
   - **Additional Ports**: `8000` (backend port - for API access if needed)
   - Add all required environment variables

3. **Deploy**
   - Click **Save** in Dokploy UI
   - Monitor the build logs
   - The container will start both services automatically using supervisord
   - Check health endpoints once deployed

## Health Checks

- **Backend**: `http://localhost:8000/health`
- **Frontend**: `http://localhost:3000`

## Notes

- **Single Service Deployment**: Both frontend and backend run in one container using supervisord
- **Root Dockerfile**: The root `Dockerfile` handles building both services and running them together
- **Port Configuration**: 
  - Frontend is accessible on port `3000` (main entry point)
  - Backend API is accessible on port `8000`
- **Process Management**: Supervisord manages both services and automatically restarts them if they crash
- **Environment Variables**: Frontend connects to backend via `localhost:8000` within the container
- A `.dockerignore` file is included to optimize build context
- Both services use multi-stage builds for optimized production images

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

