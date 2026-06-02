# 📋 User Management API

A RESTful API built with **Node.js** and **Express.js** for managing users. This project demonstrates CRUD operations, input validation, search functionality, and proper error handling — following industry-standard REST conventions.

---

## 🚀 Project Overview

This API provides endpoints to **Create**, **Read**, **Update**, and **Delete** users with an in-memory data store. It features reusable validation middleware, case-insensitive search, request logging, and a global error handler for consistent error responses.

### Key Features

- Full CRUD operations for user management
- Input validation middleware (name & email)
- Unique email enforcement (prevents duplicates)
- Case-insensitive search by user name
- Request logging with timestamps
- Global error handling middleware
- Standardized JSON response format
- Clean and modular folder structure
- RESTful API design conventions

---

## 📁 Folder Structure

```
User Management API/
├── controllers/
│   └── userController.js       # Route handler functions (business logic)
├── data/
│   └── users.js                # In-memory data store with dummy users
├── middleware/
│   ├── validateUser.js          # Input validation middleware
│   ├── errorHandler.js          # Global error handling middleware
│   └── logger.js                # Request logging middleware
├── routes/
│   └── userRoutes.js            # API route definitions
├── .gitignore                   # Git ignore rules
├── package.json                 # Project metadata and dependencies
├── server.js                    # Entry point — Express server setup
├── README.md                    # Project documentation
└── POSTMAN_GUIDE.md             # Postman testing guide
```

| Folder | Purpose |
|---|---|
| `controllers/` | Contains handler functions that process requests and return responses |
| `data/` | Stores the in-memory user data (acts as a mock database) |
| `middleware/` | Reusable middleware for validation, logging, and error handling |
| `routes/` | Defines API endpoints and maps them to controller functions |

---

## ⚙️ Installation & Setup

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes bundled with Node.js)

### Steps

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd "User Management API"
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the server**

   ```bash
   # Production
   npm start

   # Development (auto-restart on file changes)
   npm run dev
   ```

4. **Server runs at**

   ```
   http://localhost:5000
   ```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/users` | Get all users |
| `GET` | `/api/users?search=value` | Search users by name (case-insensitive) |
| `GET` | `/api/users/:id` | Get a single user by ID |
| `POST` | `/api/users` | Create a new user |
| `PUT` | `/api/users/:id` | Update an existing user |
| `DELETE` | `/api/users/:id` | Delete a user by ID |

---

## 📦 Response Format

All endpoints return a consistent JSON structure:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error message"
}
```

---

## 📝 Example Requests & Responses

### 1. Get All Users

**Request**

```
GET /api/users
```

**Response** — `200 OK`

```json
{
  "success": true,
  "message": "Users fetched successfully",
  "data": [
    { "id": 1, "name": "Ahmed Khan", "email": "ahmed.khan@example.com" },
    { "id": 2, "name": "Sara Ali", "email": "sara.ali@example.com" },
    { "id": 3, "name": "Usman Tariq", "email": "usman.tariq@example.com" },
    { "id": 4, "name": "Ayesha Noor", "email": "ayesha.noor@example.com" },
    { "id": 5, "name": "Bilal Hussain", "email": "bilal.hussain@example.com" }
  ]
}
```

---

### 2. Search Users by Name

**Request**

```
GET /api/users?search=ahmed
```

**Response** — `200 OK`

```json
{
  "success": true,
  "message": "Users fetched successfully",
  "data": [
    { "id": 1, "name": "Ahmed Khan", "email": "ahmed.khan@example.com" }
  ]
}
```

---

### 3. Get User by ID

**Request**

```
GET /api/users/1
```

**Response** — `200 OK`

```json
{
  "success": true,
  "message": "User fetched successfully",
  "data": { "id": 1, "name": "Ahmed Khan", "email": "ahmed.khan@example.com" }
}
```

**If user not found** — `404 Not Found`

```json
{ "success": false, "message": "User not found" }
```

**If invalid ID** — `400 Bad Request`

```json
{ "success": false, "message": "Invalid user ID" }
```

---

### 4. Create a New User

**Request**

```
POST /api/users
Content-Type: application/json

{
  "name": "Zainab Fatima",
  "email": "zainab.fatima@example.com"
}
```

**Response** — `201 Created`

```json
{
  "success": true,
  "message": "User created successfully",
  "data": { "id": 6, "name": "Zainab Fatima", "email": "zainab.fatima@example.com" }
}
```

**If validation fails** — `400 Bad Request`

```json
{ "success": false, "message": "Name must be at least 3 characters, Invalid email format" }
```

**If email already exists** — `400 Bad Request`

```json
{ "success": false, "message": "Email already exists" }
```

---

### 5. Update a User

**Request**

```
PUT /api/users/1
Content-Type: application/json

{
  "name": "Ahmed Updated",
  "email": "ahmed.updated@example.com"
}
```

**Response** — `200 OK`

```json
{
  "success": true,
  "message": "User updated successfully",
  "data": { "id": 1, "name": "Ahmed Updated", "email": "ahmed.updated@example.com" }
}
```

**If user not found** — `404 Not Found`

```json
{ "success": false, "message": "User not found" }
```

---

### 6. Delete a User

**Request**

```
DELETE /api/users/3
```

**Response** — `200 OK`

```json
{
  "success": true,
  "message": "User deleted successfully",
  "data": { "id": 3, "name": "Usman Tariq", "email": "usman.tariq@example.com" }
}
```

**If user not found** — `404 Not Found`

```json
{ "success": false, "message": "User not found" }
```

---

## 📊 HTTP Status Codes

| Status Code | Meaning | Used In |
|-------------|---------|---------|
| `200` | OK — Request succeeded | GET, PUT, DELETE |
| `201` | Created — Resource created successfully | POST |
| `400` | Bad Request — Validation failed, duplicate email, or invalid ID | POST, PUT, GET, DELETE |
| `404` | Not Found — Resource or route does not exist | GET, PUT, DELETE, Unknown routes |
| `500` | Internal Server Error — Unexpected error | Global error handler |

---

## 🔒 Validation Rules

| Field | Rule | Error Message |
|-------|------|---------------|
| `name` | Required | `"Name is required"` |
| `name` | Minimum 3 characters | `"Name must be at least 3 characters"` |
| `email` | Required | `"Email is required"` |
| `email` | Must be valid format | `"Invalid email format"` |
| `email` | Must be unique | `"Email already exists"` |

---

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Data Storage:** In-Memory (JavaScript Array)
- **Architecture:** MVC Pattern (Model-View-Controller)

---

## 👤 Author

Developed as part of an internship project at **Decodes Lab** to demonstrate backend development skills with Node.js and Express.js.

---

## 📄 License

This project is licensed under the [ISC License](https://opensource.org/licenses/ISC).
