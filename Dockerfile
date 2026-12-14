FROM node:22-bookworm-slim AS build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build
FROM python:3.12-slim
WORKDIR /app
ENV PYTHONUNBUFFERED=1 GDGC_DB_PATH=/data/gdgc.db COOKIE_SECURE=1 PORT=8000
COPY backend/requirements.txt ./requirements.txt
RUN pip install --no-cache-dir -r requirements.txt
COPY backend/ ./backend/
COPY --from=build /app/frontend/dist ./frontend/dist
RUN mkdir -p /data
CMD ["sh","-c","exec python -m uvicorn backend.web:app --host 0.0.0.0 --port ${PORT:-8000}"]
