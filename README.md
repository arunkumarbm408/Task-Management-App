# MERN Task Manager

A simple MERN stack application for managing tasks with Authentication.

## Prerequisites
- Node.js
- MongoDB

## Setup Instructions

### Backend
1. Navigate to `backend` folder: `cd backend`
2. Install dependencies: `npm install`
3. Create a `.env` file with:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/taskmanager
   JWT_SECRET=your_secret_key
   ```
4. Start server: `npm run dev`

### Frontend
1. Navigate to `frontend` folder: `cd frontend`
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev`

## Features
- User Registration & Login
- Create, Read, Update, Delete Tasks
- Private Routes
