# 🧪 Postman Testing Guide — User Management API

## Setup

1. Open **Postman**
2. Create a new **Collection** → Name it `User Management API`
3. Set **Base URL**: `http://localhost:5000`
4. Make sure the server is running:
   ```bash
   npm run dev
   ```

---

## 1. GET All Users

| Field     | Value                              |
|-----------|------------------------------------|
| Method    | `GET`                              |
| URL       | `http://localhost:5000/api/users`   |
| Headers   | None required                      |
| Body      | None                               |

### Steps
1. Select **GET** method
2. Enter the URL
3. Click **Send**

### Expected Response — `200 OK`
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

## 2. GET User by ID

| Field     | Value                                |
|-----------|--------------------------------------|
| Method    | `GET`                                |
| URL       | `http://localhost:5000/api/users/1`   |
| Headers   | None required                        |
| Body      | None                                 |

### Steps
1. Select **GET** method
2. Enter the URL (change `1` to any valid user ID)
3. Click **Send**

### Expected Response — `200 OK`
```json
{
  "success": true,
  "message": "User fetched successfully",
  "data": {
    "id": 1,
    "name": "Ahmed Khan",
    "email": "ahmed.khan@example.com"
  }
}
```

### Error Response — `404 Not Found` (invalid ID like `/api/users/99`)
```json
{
  "success": false,
  "message": "User not found"
}
```

### Error Response — `400 Bad Request` (non-numeric ID like `/api/users/abc`)
```json
{
  "success": false,
  "message": "Invalid user ID"
}
```

---

## 3. Search Users by Name

| Field     | Value                                          |
|-----------|------------------------------------------------|
| Method    | `GET`                                          |
| URL       | `http://localhost:5000/api/users?search=ahmed`  |
| Headers   | None required                                  |
| Body      | None                                           |

### Steps
1. Select **GET** method
2. Enter the URL with `?search=` query parameter
3. Click **Send**

### Expected Response — `200 OK`
```json
{
  "success": true,
  "message": "Users fetched successfully",
  "data": [
    { "id": 1, "name": "Ahmed Khan", "email": "ahmed.khan@example.com" }
  ]
}
```

> **Note:** Search is case-insensitive. `?search=AHMED` works the same way.

---

## 4. POST — Create New User

| Field     | Value                              |
|-----------|------------------------------------|
| Method    | `POST`                             |
| URL       | `http://localhost:5000/api/users`   |
| Headers   | `Content-Type: application/json`   |
| Body      | raw → JSON                         |

### Steps
1. Select **POST** method
2. Enter the URL
3. Go to **Headers** tab → Add:
   - Key: `Content-Type`
   - Value: `application/json`
4. Go to **Body** tab → Select **raw** → Choose **JSON**
5. Paste the JSON body below
6. Click **Send**

### Request Body
```json
{
  "name": "Zainab Fatima",
  "email": "zainab.fatima@example.com"
}
```

### Expected Response — `201 Created`
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": 6,
    "name": "Zainab Fatima",
    "email": "zainab.fatima@example.com"
  }
}
```

### Error — Validation Failed (`400 Bad Request`)

**Test Body:**
```json
{
  "name": "Ab",
  "email": "invalid-email"
}
```

**Response:**
```json
{
  "success": false,
  "message": "Name must be at least 3 characters, Invalid email format"
}
```

### Error — Duplicate Email (`400 Bad Request`)

**Test Body:**
```json
{
  "name": "Another User",
  "email": "ahmed.khan@example.com"
}
```

**Response:**
```json
{
  "success": false,
  "message": "Email already exists"
}
```

### Error — Missing Fields (`400 Bad Request`)

**Test Body:**
```json
{}
```

**Response:**
```json
{
  "success": false,
  "message": "Name is required, Email is required"
}
```

---

## 5. PUT — Update Existing User

| Field     | Value                                |
|-----------|--------------------------------------|
| Method    | `PUT`                                |
| URL       | `http://localhost:5000/api/users/1`   |
| Headers   | `Content-Type: application/json`     |
| Body      | raw → JSON                           |

### Steps
1. Select **PUT** method
2. Enter the URL (change `1` to the user ID you want to update)
3. Go to **Headers** tab → Add:
   - Key: `Content-Type`
   - Value: `application/json`
4. Go to **Body** tab → Select **raw** → Choose **JSON**
5. Paste the JSON body below
6. Click **Send**

### Request Body
```json
{
  "name": "Ahmed Khan Updated",
  "email": "ahmed.updated@example.com"
}
```

### Expected Response — `200 OK`
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "id": 1,
    "name": "Ahmed Khan Updated",
    "email": "ahmed.updated@example.com"
  }
}
```

### Error Response — `404 Not Found`
```json
{
  "success": false,
  "message": "User not found"
}
```

---

## 6. DELETE — Remove User

| Field     | Value                                |
|-----------|--------------------------------------|
| Method    | `DELETE`                             |
| URL       | `http://localhost:5000/api/users/3`   |
| Headers   | None required                        |
| Body      | None                                 |

### Steps
1. Select **DELETE** method
2. Enter the URL (change `3` to the user ID you want to delete)
3. Click **Send**

### Expected Response — `200 OK`
```json
{
  "success": true,
  "message": "User deleted successfully",
  "data": {
    "id": 3,
    "name": "Usman Tariq",
    "email": "usman.tariq@example.com"
  }
}
```

### Error Response — `404 Not Found`
```json
{
  "success": false,
  "message": "User not found"
}
```

---

## Quick Test Checklist

| # | Test Case                              | Method   | URL                        | Expected Status |
|---|----------------------------------------|----------|----------------------------|-----------------|
| 1 | Get all users                          | `GET`    | `/api/users`               | `200`           |
| 2 | Search users                           | `GET`    | `/api/users?search=sara`   | `200`           |
| 3 | Get user by valid ID                   | `GET`    | `/api/users/1`             | `200`           |
| 4 | Get user by invalid ID                 | `GET`    | `/api/users/abc`           | `400`           |
| 5 | Get user that doesn't exist            | `GET`    | `/api/users/99`            | `404`           |
| 6 | Create user with valid data            | `POST`   | `/api/users`               | `201`           |
| 7 | Create user with empty body            | `POST`   | `/api/users`               | `400`           |
| 8 | Create user with short name            | `POST`   | `/api/users`               | `400`           |
| 9 | Create user with duplicate email       | `POST`   | `/api/users`               | `400`           |
| 10| Update user with valid data            | `PUT`    | `/api/users/1`             | `200`           |
| 11| Update non-existent user               | `PUT`    | `/api/users/99`            | `404`           |
| 12| Delete existing user                   | `DELETE` | `/api/users/3`             | `200`           |
| 13| Delete non-existent user               | `DELETE` | `/api/users/99`            | `404`           |
| 14| Access unknown route                   | `GET`    | `/api/xyz`                 | `404`           |

---

## Sample JSON Bodies for Copy-Paste

### Valid User
```json
{
  "name": "Hamza Raza",
  "email": "hamza.raza@example.com"
}
```

### Another Valid User
```json
{
  "name": "Fatima Shah",
  "email": "fatima.shah@example.com"
}
```

### Invalid — Short Name
```json
{
  "name": "Ab",
  "email": "test@example.com"
}
```

### Invalid — Bad Email
```json
{
  "name": "Valid Name",
  "email": "not-an-email"
}
```

### Invalid — Empty Body
```json
{}
```
