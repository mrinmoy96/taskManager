# Task Manager — Full-stack take-home

A MERN task manager with task creation, listing, editing, completion status, deletion, and PDF attachment upload/download.

## Stack
- Frontend: React (Create React App), Material UI, Axios
- Backend: Node.js, Express, Mongoose
- Database: MongoDB
- File uploads: Multer (PDF-only, local `backend/uploads` storage)

> **Requirements assumption:** The original take-home problem statement and its exact UI screenshots/schema were not included in the conversation. This implementation uses `title`, `description`, `dueDate`, `status`, and optional PDF attachment as a practical baseline. If the original document specifies different fields, validation, endpoints, or table columns, adjust the model/UI accordingly before submission.

## Prerequisites
- Node.js 18+ and npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- Git

## 1. Backend setup
```bash
cd backend
npm install
cp .env.example .env
```
Edit `backend/.env` and set `MONGODB_URI`. For local MongoDB, the default is:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/task-manager
PORT=8082
CLIENT_ORIGIN=http://localhost:3000
MAX_FILE_SIZE_MB=10
```
Start the API:
```bash
npm run dev
```
Expected logs include a MongoDB connection message and `Task Manager API listening on port 8082`.

Health check: http://localhost:8082/api/health

## 2. Frontend setup
Open a second terminal:
```bash
cd frontend
npm install
cp .env.example .env
npm start
```
Open http://localhost:3000. The frontend uses `REACT_APP_API_URL=http://localhost:8082/api` by default.

## API
Base URL: `http://localhost:8082/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | List tasks |
| GET | `/tasks/:id` | Get one task |
| POST | `/tasks` | Create task (`multipart/form-data`; `title`, optional `description`, `dueDate`, `file`) |
| PUT | `/tasks/:id` | Update task (`multipart/form-data`) |
| PATCH | `/tasks/:id/status` | Set status (`{ "status": "pending" | "completed" }`) |
| DELETE | `/tasks/:id` | Delete task |
| GET | `/tasks/:id/file` | Download task PDF |
| GET | `/health` | Health check |

## Example cURL
Create a task:
```bash
curl -X POST http://localhost:8082/api/tasks \
  -F "title=Prepare assignment" \
  -F "description=Finish the task manager" \
  -F "dueDate=2026-12-31"
```
List tasks:
```bash
curl http://localhost:8082/api/tasks
```

## Notes before deployment
- Configure `MONGODB_URI` with a MongoDB Atlas URI in your hosting provider's environment variables.
- Set `CLIENT_ORIGIN` to the deployed frontend origin.
- Set `REACT_APP_API_URL` to the deployed backend API base URL and rebuild the frontend.
- Local disk uploads are suitable for local development/single-instance demos. For production platforms with ephemeral filesystems or multiple instances, use object storage (e.g. S3/Cloudinary) and update the upload service.
- Do not commit `.env`, credentials, or uploaded private files.
- CRA is used because the activity explicitly requests Create React App; CRA is now a legacy setup choice, but this project follows the assignment instruction.
