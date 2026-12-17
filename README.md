# TaskFlow — React + Node.js Todo App

## Run locally
Requirement: Node.js 20+ and npm.

Terminal 1:
```bash
cd backend
npm install
npm start
```

Terminal 2:
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

## Run with Docker
From the todo-app root folder:
```bash
docker compose up --build
```
Open http://localhost:8080

Stop containers:
```bash
docker compose down
```

## API routes
- GET /api/tasks — list tasks
- POST /api/tasks — add task, JSON: { "text": "Read a book" }
- PATCH /api/tasks/:id — set completion, JSON: { "completed": true }
- DELETE /api/tasks/:id — delete task
- GET /api/health — health check

Tasks are stored in memory and reset when the backend restarts.
