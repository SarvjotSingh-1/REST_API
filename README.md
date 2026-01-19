# REST_API

# CRUD API with JWT Authentication

A Node.js + Express CRUD API with MongoDB and JWT authentication.  
Users can register, login, and perform CRUD operations on user data. Passwords are hashed and protected routes require JWT tokens.

---

## Features

- User signup (`/api/users/signup`) with hashed passwords
- User login (`/api/users/login`) with JWT token
- Protected routes for:
- All routes below require a valid JWT token in the Authorization header:
Authorization: Bearer <JWT_TOKEN>

Method	Endpoint	Description
  - Get all users
GET	/api/users	
  - Get single user by ID
GET	/api/users/:id	
  - Update user
PUT	/api/users/:id	
  - Delete user
DELETE	/api/users/:id	
- JWT authentication middleware
- Password hashing using bcryptjs

---

## Technologies Used

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (jsonwebtoken)
- bcryptjs
- dotenv

---

## Installation

1. Clone the repo:

2. Install dependencies:
npm install
3.Create a .env file in the root folder:
PORT=5000
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_super_secret_key

API Endpoints ->
POST /api/users/signup – Register a new user ->
{
  "name": "John Doe",
  "email": "user@example.com",
  "password": "password123"
}




