# Task App – Backend API

This repository contains the backend REST API for the Task App.
Built using Node.js, Express, and MongoDB.

---

## Features

- Create tasks
- Fetch all tasks
- Delete tasks
- RESTful API architecture
- MongoDB integration with Mongoose
- Environment variable support using dotenv

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS

---

## Project Structure

backend/
│── controllers/
│── models/
│── routes/
│── config/
│── app.js
│── server.js
│── .env

---

## API Endpoints

GET /api/v1/tasks  
Fetch all tasks

POST /api/v1/addTask  
Add a new task  

Request body:
{
  "task": "Learn React Native"
}

DELETE /api/v1/tasks/:id  
Delete a task by ID

---

## Environment Variables

Create a .env file in the project root:

PORT=8000  
MONGO_URI=your_mongodb_connection_string

Note: .env is added to .gitignore

---

## Run the Project

Install dependencies:
npm install

Start the server:
npm run dev

Server runs on:
http://localhost:8000

---

## Frontend

This backend is used by a React Native Task App available in a separate repository.

---

## Author

Santhosh Jayaprakash  
React Native Developer | Full-Stack Learner
