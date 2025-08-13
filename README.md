# 🔐 Authentication App (JWT + Bcrypt + Express)

A simple authentication system built with **Node.js**, **Express**, **JWT (JSON Web Tokens)**, and **Bcrypt** for password hashing.
Includes **frontend** and **backend** folders, `.env` support, and protected routes.

---

## 📂 Features

* **User Signup** — securely store hashed passwords with Bcrypt.
* **User Login** — authenticate and generate JWT tokens.
* **Protected Routes** — only accessible with a valid token.
* **Logout** — removes token from local storage (frontend).
* **Environment Variables** — store secrets in `.env` file.
* **Frontend + Backend** structure for easy development.

---

## 🛠 Tech Stack

**Backend:**

* Node.js
* Express.js
* Bcrypt
* JSON Web Token (JWT)
* dotenv

**Frontend:**

* React (Vite)
* TailwindCSS
* Axios
* React Router
  
---

## 🚀 How It Works

1. User registers → password is hashed with **Bcrypt** and stored in the database.
2. User logs in → password is verified, JWT token is created.
3. Protected routes require token in `Authorization: Bearer <token>`.
4. Token is verified using `jwt.verify()` middleware.
5. Logout → token removed from localStorage.

---

