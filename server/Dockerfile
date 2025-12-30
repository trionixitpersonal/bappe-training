# Backend Dockerfile - FastAPI with Python 3.11 and UV
FROM python:3.11-slim

# Set working directory
WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    build-essential \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Install UV
RUN pip install --no-cache-dir uv

# Copy dependency files (from server directory when using root context)
COPY server/pyproject.toml server/uv.lock ./

# Install dependencies using UV
RUN uv sync --frozen --no-dev

# Copy application code (from server directory)
COPY server/ .

# Create resource directory for shared volume
RUN mkdir -p /app/resource/images /app/resource/resources

# Expose port
EXPOSE 8000

# Run uvicorn with 4 workers
CMD ["uv", "run", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "4"]

