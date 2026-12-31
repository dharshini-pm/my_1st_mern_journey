# DSA Tracker (MERN Stack)

A full-stack web app to track DSA problems. Users can register, log in, and manage their own list of problems. Each user sees only their own data.

## Features

- Register and login with JWT authentication
- Passwords hashed with bcrypt
- Add, view, mark as solved, and delete problems
- Protected API routes using auth middleware
- Per-user data: users can only access their own problems
- Difficulty badges (Easy, Medium, Hard) and a solved counter

## Tech Stack

- **Frontend:** React (Vite), CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas, Mongoose
- **Auth:** JWT, bcryptjs

## Project Structure

```
backend/
  controllers/   (logic for each route)
  middleware/    (auth guard: protect)
  models/        (User and Problem schemas)
  routes/        (API URLs)
  server.js
frontend/
  src/
    components/  (Login, ProblemForm, ProblemList)
    App.jsx
```

## API Endpoints

| Method | URL | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | No | Create a new user |
| POST | /api/auth/login | No | Login and get a token |
| GET | /api/problems | Yes | Get my problems |
| POST | /api/problems | Yes | Add a problem |
| PUT | /api/problems/:id | Yes | Update a problem |
| DELETE | /api/problems/:id | Yes | Delete a problem |

## How to Run

**1. Backend**

```
cd backend
npm install
```

Create a `.env` file in `backend` with:

```
MONGO_URI=your_mongodb_connection_string
PORT=3000
JWT_SECRET=your_secret_key
```

Then run:

```
node server.js
```

**2. Frontend**

```
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## Screenshots

[Add 2 screenshots here: login page and problems page]

## What I Learned

Building the full request flow (React, Express, MongoDB), JWT authentication, middleware, and connecting frontend and backend with CORS.
