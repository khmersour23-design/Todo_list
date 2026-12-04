# Todo List Application

## Project Description
A simple Todo List application built using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.

Users can create, view, update, and delete their tasks.

## Technologies Used
- HTML
- CSS
- JavaScript (Fetch API)
- Node.js
- Express.js
- MongoDB (Atlas) with Mongoose
- AWS (Elastic Beanstalk for the API, S3 for the frontend)

## Features
- Add new tasks
- Display all tasks
- Mark tasks as completed
- Delete tasks
- Store tasks in MongoDB

## Project Structure
```
backend/    Node.js + Express API
  models/   Mongoose Todo model
  routes/   API routes
  server.js App entry point
Frontend/   HTML, CSS, JavaScript
  config.js Sets the API URL (local or deployed)
DEPLOY.md   Step-by-step AWS deployment guide
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/todos | Get all todos |
| POST | /api/todos | Create todo (body: `{ "title": "..." }`) |
| PUT | /api/todos/:id | Update todo (`title` and/or `completed`) |
| DELETE | /api/todos/:id | Delete todo |

## Run Locally

1. Clone the repository.
2. Open the `backend` folder and run `npm install`.
3. Copy `.env.example` to `.env` and add your MongoDB connection string (`MONGODB_URI`).
4. Run `npm run dev` (API runs on http://localhost:5000).
5. Open `Frontend/index.html` with Live Server.

## Deployment

See [DEPLOY.md](DEPLOY.md) for the full steps.

Backend API: Add your deployed API URL here.

Frontend Website: Add your deployed frontend URL here.

## Author
Chan Koemsour
