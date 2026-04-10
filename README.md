# 📝 Task Manager App

A simple full-stack Task Manager application that allows users to create, view, update, and delete tasks. Built to demonstrate core frontend and backend development skills with clean structure and user-friendly design.

---

## 🚀 Tech Stack

**Frontend**

* React (Functional Components + Hooks)
* Fetch API
* CSS (custom styling)

**Backend**

* Node.js
* Express.js
* CORS

**Storage**

* In-memory array (resets on server restart)

---

## ✨ Features

* ➕ Add new tasks
* 📄 View all tasks
* ✅ Mark tasks as completed
* ❌ Delete tasks
* ⏳ Loading state handling
* ⚠️ Error handling with retry option
* ✨ Empty state UI

---

## 🧠 React Concepts Used

* useState (state management)
* useEffect (lifecycle handling)
* Component-based architecture
* Props for component communication
* Controlled components (form input)
* Conditional rendering

---

## 🔌 API Endpoints

| Method | Endpoint       | Description            |
| ------ | -------------- | ---------------------- |
| GET    | /api/tasks     | Get all tasks          |
| POST   | /api/tasks     | Create a new task      |
| PATCH  | /api/tasks/:id | Update task completion |
| DELETE | /api/tasks/:id | Delete a task          |

---

## 📦 API Response Format

All responses follow a consistent structure:

**Success**

```json
{ "data": ... }
```

**Error**

```json
{ "error": "message" }
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-link>
cd <project-folder>
```

---

### 2️⃣ Run Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs at:
👉 http://localhost:5001

---

### 3️⃣ Run Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs at:
👉 http://localhost:3000

---

## 📁 Project Structure

```
backend/
  routes/
  controllers/
  server.js

frontend/
  components/
  App.js
  api.js
```

---

## ⚖️ Design Decisions & Trade-offs

* Used **in-memory storage** for simplicity and faster development
* No authentication included (focus on CRUD functionality)
* Minimal styling to prioritize functionality and clarity
* Separate API layer for better code organization

---

## 🧪 Future Improvements (Optional)

* Edit task title
* Filter tasks (completed / pending)
* Persistent storage (database or localStorage)
* Unit testing
* Docker setup

---

## 📌 Notes

This project focuses on clean architecture, proper API design, and user-friendly UI rather than complex features or heavy styling.

---

## 🙌 Author
Yaswanth Rajana

Built as part of a full-stack developer assignment.
