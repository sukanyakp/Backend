# ⚡ TrendWave AI Creator - Backend API Server

<div align="center">

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D%2018.0.0-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express Framework](https://img.shields.io/badge/express-4.19.2-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB / Mongoose](https://img.shields.io/badge/mongodb-mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://mongoosejs.com/)
[![JWT Auth](https://img.shields.io/badge/auth-JWT-000000?style=flat-square&logo=json-web-tokens&logoColor=white)](https://jwt.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

*The robust, secure, and performant REST API powering TrendWave AI. Built on Express and MongoDB with full user authentication, content storage, and schedule management.*

---
</div>

## 📊 System Architecture Diagram

<div align="center">
  <img src="./assets/backend_architecture.png" width="700" alt="TrendWave AI Backend Architecture" />
</div>

---

## 🚀 Key Features

*   **Secure Authentication:** Complete registration, login, and profile update system powered by **JWT (JSON Web Tokens)** and **bcryptjs** password hashing.
*   **AI Generated Library:** Save and manage generated ideas, hooks, and video/social scripts in a database.
*   **Content Calendar Scheduler:** Schedule and manage planned content for platforms like *TikTok, YouTube, LinkedIn, Instagram, and X (Twitter)*.
*   **Modern ES Modules:** Standardized `import/export` syntax throughout the server configuration.
*   **Reliable Error Handling:** Centralized middleware for parsing, processing, and graceful error dispatching.

---

## 🛠️ Tech Stack & Architecture

- **Runtime Environment:** [Node.js](https://nodejs.org/)
- **Web Framework:** [Express.js](https://expressjs.com/)
- **Database Wrapper:** [Mongoose](https://mongoosejs.com/) (ODM for [MongoDB](https://www.mongodb.com/))
- **Authorization & Security:** [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken) & [bcryptjs](https://github.com/dcodeIO/bcrypt.js)
- **Development Tooling:** [Nodemon](https://nodemon.io/) (Hot-reloads on source changes)

```
Backend/
├── config/             # DB Connection Config
├── controllers/        # Request Handlers & Business Logic
├── middleware/         # Auth verification & Error Handler
├── models/             # Mongoose Schemas (User, SavedContent, CalendarEvent)
├── routes/             # Express Route definitions
└── server.js           # Express App Initialization & Port listener
```

---

## 🔌 API Reference

All requests must use `Content-Type: application/json`. Protected endpoints require a Bearer token in the `Authorization` header: `Authorization: Bearer <JWT_TOKEN>`.

### 🔑 Authentication Routes (`/api/auth`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new creator account. |
| `POST` | `/api/auth/login` | Public | Authenticate creator & get JWT. |
| `GET` | `/api/auth/profile` | Protected | Fetch current creator's profile settings. |
| `PUT` | `/api/auth/profile` | Protected | Update creator preferences & bio. |

### 📚 Saved Content Routes (`/api/content`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/content` | Protected | Save generated ideas, hooks, or scripts. |
| `GET` | `/api/content` | Protected | Fetch all saved contents for the user. |
| `DELETE` | `/api/content/:id` | Protected | Delete a specific saved content item by ID. |

### 📅 Calendar Schedule Routes (`/api/calendar`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/calendar` | Protected | Schedule a content post event on the calendar. |
| `GET` | `/api/calendar` | Protected | Retrieve all scheduled events for the user. |
| `DELETE` | `/api/calendar/:id` | Protected | Cancel/delete a scheduled calendar event by ID. |

---

## ⚙️ Environment Configuration

Create a `.env` file in the root of the `/Backend` directory and define the following variables:

```ini
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/trendwave
JWT_SECRET=your_super_secret_jwt_sign_key_here
NODE_ENV=development
```

---

## 🚀 Getting Started

### 📋 Prerequisites

- Ensure you have **Node.js** (v18 or higher) and **npm** installed.
- Ensure **MongoDB** is running locally (`mongodb://127.0.0.1:27017`) or configure a remote MongoDB Atlas URI.

### 📥 Installation & Setup

1. **Navigate to the Backend directory:**
   ```bash
   cd Backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   - Copy or rename your `.env` configuration file. Refer to [Environment Configuration](#-environment-configuration).

4. **Run the Server:**
   - **Development Mode** (with automatic file reload via nodemon):
     ```bash
     npm run dev
     ```
   - **Production Mode:**
     ```bash
     npm start
     ```

The server will initialize and listen on the configured port (default `5001`). You should see output similar to:
```text
MongoDB Connected: 127.0.0.1
Express Server running in development mode on port 5001
```
