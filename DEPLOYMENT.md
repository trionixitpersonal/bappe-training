# Deployment Guide

This project is configured for deployment with Docker and Docker Compose, ready for Dokploy.

## Architecture

- **Frontend**: Next.js v16.0.10 running on port 3000
- **Backend**: FastAPI with Python 3.11, UV package manager, running on port 8000 with 4 uvicorn workers
- **Shared Volume**: `shared-resource` volume shared between frontend and backend for file storage

## File Structure

```
.
├── client/
│   ├── Dockerfile
│   ├── .dockerignore
│   └── .env.production (create this file)
├── server/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .env (create this file)
│   ├── pyproject.toml
│   └── uv.lock
└── docker-compose.yml
```

## Environment Variables

### Frontend (.env.production)

Create `client/.env.production` with:

```env
NEXT_PUBLIC_API_BASE_URL=http://your-backend-url:8000
```

**Important**: The variable name must be `NEXT_PUBLIC_API_BASE_URL` (not `API_BASE_URL`) because Next.js only exposes environment variables prefixed with `NEXT_PUBLIC_` to the browser.

For Docker Compose deployment, you can use:
- `http://backend:8000` (internal Docker network)
- Or your public backend URL if accessing from browser

### Backend (.env)

Create `server/.env` with all necessary environment variables including:
- `DATABASE_URL`
- `SECRET_KEY`
- `ALGORITHM`
- `ACCESS_TOKEN_EXPIRE_MINUITES`
- Any other required variables

## Shared Volume

The shared volume `shared-resource` is mounted at:
- **Backend**: `/app/resource` (write access)
  - Images: `/app/resource/images/`
  - Resources: `/app/resource/resources/`
- **Frontend**: `/app/public` (read access)
  - Images accessible at: `/app/public/images/`

Files uploaded via the backend API are saved to `/app/resource/` and served via the `/static` endpoint. The frontend can access these files through the shared volume.

## Building and Running

### Build and start services:

```bash
docker-compose up --build
```

### Run in detached mode:

```bash
docker-compose up -d --build
```

### View logs:

```bash
docker-compose logs -f
```

### Stop services:

```bash
docker-compose down
```

## Health Checks

Both services include health checks:
- **Backend**: `http://localhost:8000/health`
- **Frontend**: `http://localhost:3000`

## CORS Configuration

Update the `origins` list in `server/main.py` to include your production frontend URL(s).

## Notes for Dokploy

1. Ensure both `.env` files are created with proper values
2. Update CORS origins in `server/main.py` for your production domain
3. The shared volume will persist data between container restarts
4. Backend runs with 4 uvicorn workers for better performance
5. Frontend uses Next.js standalone mode for optimized Docker builds

## Troubleshooting

### Backend not starting
- Check database connection in `.env`
- Verify all required environment variables are set
- Check logs: `docker-compose logs backend`

### Frontend not connecting to backend
- Verify `NEXT_PUBLIC_API_BASE_URL` is set correctly in `.env.production`
- Check CORS configuration in `server/main.py`
- Ensure backend is running and accessible

### Files not persisting
- Verify the shared volume is created: `docker volume ls`
- Check volume mount points in containers

