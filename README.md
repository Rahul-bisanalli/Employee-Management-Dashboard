# Employee Management Dashboard

A clean, portfolio-ready employee management dashboard built with a simple microservices direction.

The project currently includes a professional Next.js frontend and an Express-based Auth Service with JWT authentication. Employee management UI is implemented with local dashboard data and is ready to be connected to a dedicated Employee Service.

## Dashboard Preview

![Employee Dashboard Preview](docs/dashboard-preview.png)

## Tech Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Auth Service: Node.js, Express, MongoDB, Mongoose
- Authentication: JWT, bcrypt password hashing
- Security: Helmet, CORS, rate limiting
- Database: MongoDB
- Container support: Docker files are included for the existing backend setup

## Project Structure

```text
Employee-dashboard/
  auth-service/
    src/
      config/
      controllers/
      middlewares/
      models/
      routes/
      utils/
  backend/
    src/
      config/
      controllers/
      middlewares/
      models/
      routes/
      utils/
  frontend/
    app/
    components/
      auth/
      dashboard/
      ui/
    lib/
  docker-compose.yml
```

## Features

### Frontend

- Professional login and register UI
- Protected dashboard route
- JWT/user storage in local storage
- Responsive dashboard layout
- Movable sidebar on smaller screens
- Dashboard metrics
- Employee directory with search and department filtering
- Add Employee modal
- Interactive bar chart with hover/focus tooltips
- Reports and settings sections
- Reusable Tailwind components

### Auth Service

- Register API
- Login API
- JWT generation
- Password hashing with bcrypt
- Protected `/me` route
- Auth middleware
- Role support for `Admin` and `Employee`
- Centralized error handling
- Helmet, CORS, and rate limiting

## Getting Started

### Prerequisites

- Node.js 20+
- npm
- MongoDB running locally or through Docker

## Run The Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:3000
```

Create a local environment file:

```bash
cp .env.example .env.local
```

Example:

```env
NEXT_PUBLIC_AUTH_API_URL=http://localhost:4001
NEXT_PUBLIC_EMPLOYEE_API_URL=http://localhost:4002
```

## Run The Auth Service

```bash
cd auth-service
npm install
npm run dev
```

Auth Service runs at:

```text
http://localhost:4001
```

Create a local environment file:

```bash
cp .env.example .env
```

Example:

```env
PORT=4001
MONGO_URI=mongodb://localhost:27017/employee_dashboard_auth
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_MAX=100
```

## Auth API

### Register

```http
POST /api/auth/register
```

Body:

```json
{
  "name": "Rahul",
  "email": "rahul@example.com",
  "password": "password123",
  "role": "Admin"
}
```

### Login

```http
POST /api/auth/login
```

Body:

```json
{
  "email": "rahul@example.com",
  "password": "password123"
}
```

### Current User

```http
GET /api/auth/me
Authorization: Bearer <token>
```

## Build

Frontend production build:

```bash
cd frontend
npm run build
```

Auth Service production start:

```bash
cd auth-service
npm start
```

## Roadmap

- Build dedicated Employee Service
- Connect dashboard employee CRUD to backend APIs
- Add pagination and server-side filtering
- Add Docker setup for frontend, auth-service, employee-service, and MongoDB
- Add Swagger API documentation
- Add tests for services and frontend components

## Notes

- Real `.env` files are intentionally ignored.
- The frontend currently uses local dashboard data for employee records.
- The Auth Service is ready for MongoDB-backed authentication.
