# 📝 Blog Application (Backend + EJS)

A server-side rendered Blog Application built using Node.js, Express.js, MongoDB, and EJS. This project focuses on backend development, session-based authentication, and CRUD operations using a clean MVC architecture.

---

## 🚀 Overview

This application allows users to create, read, and interact with blog posts using secure session-based authentication. It demonstrates strong backend fundamentals and server-side rendering.

✔️ Backend-focused project
✔️ Server-side rendering using EJS
✔️ Session-based authentication
✔️ Clean MVC architecture

---

## ✨ Features

* 🔐 **User Authentication**

  * Register & Login system
  * Session-based authentication (no JWT)

* 📝 **Blog Management**

  * Create and Read blog posts
  * Individual blog pages

* ❤️ **Like System**

  * Users can like blog posts

* 💬 **Comments System**

  * Add comments on blog posts

* ⚡ **Server-Side Rendering**

  * Dynamic pages rendered using EJS templates

---

## 🧠 Architecture

* MVC (Model-View-Controller) pattern
* RESTful routing structure
* Modular backend design

```
/models        → Database schemas
/routes        → Express routes
/controllers   → Business logic
/views         → EJS templates
/middleware    → Authentication & validation
```

---

## 🛠️ Tech Stack

**Backend:** Node.js, Express.js
**Templating Engine:** EJS
**Database:** MongoDB, Mongoose
**Authentication:** Express Sessions

---

## ⚙️ Getting Started

### Clone Repository

```bash
git clone https://github.com/pr743/red-and-white-file-in-backend-4
cd blog-app
```

### Install Dependencies

```bash
npm install
```

### Run Application

```bash
npm run dev
```

---

## 🔐 Environment Variables

Create a `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection
SESSION_SECRET=your_secret_key
```

---

## 📸 Screenshots

(Add your UI screenshots here)

---

## 📈 Future Improvements

* Edit/Delete blog posts
* Image upload support (Cloudinary)
* Pagination & search
* User profile system

---

## 👨‍💻 Author

**Mungra Prince**
Backend Developer (Node.js + Express)
GitHub: https://github.com/pr743

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.
