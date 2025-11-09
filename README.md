# ERP Monorepo

A monorepo setup for an ERP software project with NestJS backend and React frontend.

## Structure

- `/apps/backend` - NestJS API server
- `/apps/frontend` - React + Vite client
- `/libs/shared` - Shared types and utilities

## Running Locally

### Prerequisites

- Node.js 18+
- Docker and Docker Compose

### With Docker (Recommended)

```bash
docker-compose up --build
```

Visit:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api/hello

### Manual Setup

1. Install dependencies:
   ```bash
   npm run install:all
   ```

2. Start backend:
   ```bash
   cd apps/backend
   npm run start:dev
   ```

3. Start frontend:
   ```bash
   cd apps/frontend
   npm run dev
   ```

## API Endpoints

- `GET /api/hello` - Hello World
- `POST /api/auth/login` - Login (admin/password)
- `GET /api/auth/me` - Get current user (requires JWT)

## Development

- `npm run lint` - Lint all code
- `npm run format` - Format code with Prettier
