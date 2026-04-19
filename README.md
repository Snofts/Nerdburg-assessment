# 🧠 Blog Viewer Assessment

A fullstack blog viewer application built with **React (frontend)** and **Express.js (backend)**.
The application allows users to **search, paginate, and explore blog posts** with a clean and responsive UI.

---

## 🚀 Features

### Frontend (React + TailwindCSS)

* Functional components with React Hooks (`useState`, `useEffect`)
* Debounced search input
* Instant search on Enter key
* Paginated blog listing
* Featured post section
* Responsive card-based UI
* Loading, error, and empty states handling

### Backend (Node.js + Express)

* REST API endpoint: `/posts`
* Pagination support (`page`, `limit`)
* Search functionality (`search`)
* Total post count returned
* Clean routing and controller structure
* In-memory mock data (no database required)

---

## 🏗️ Project Structure

```
Blog/
  backend/
    controllers/
    routes/
    data/
    server.js
  frontend/
    src/
      components/
      App.jsx
```

---

## ⚙️ Getting Started

### 1️⃣ Clone the repository

```bash
git clone <your-repo-url>
cd <your-repo-name>
```

---

## 🔧 Backend Setup

```bash
cd Blog/backend
npm install
npm run dev
```

Server runs on:

```
http://localhost:5000
```

---

## 🎨 Frontend Setup

```bash
cd Blog/frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:3000
```

---

## 🔗 API Endpoint

### GET `/posts`

Supports query parameters:

| Parameter | Description              |
| --------- | ------------------------ |
| page      | Page number              |
| limit     | Number of posts per page |
| search    | Search keyword           |

### Example:

```
http://localhost:5000/posts?page=1&limit=6&search=react
```

### Response:

```json
{
  "success": true,
  "total": 12,
  "page": 1,
  "limit": 6,
  "totalPages": 2,
  "posts": []
}
```

---

## 🎯 Key Implementation Details

* **Debounced search** prevents excessive API calls
* **Manual search on Enter** triggers immediate fetch and clears input
* **Pagination state** is synced with backend results
* **Featured post** dynamically updates based on current page
* **Error handling** ensures graceful UI feedback

---

## 🧪 Notes

* This project uses **mock data** stored in-memory for simplicity
* No database or authentication is required
* Images are loaded using placeholder services

---

## 📌 Assessment Coverage

This project satisfies the requirements for:

* React frontend with hooks
* Express backend API
* Search and pagination
* Clean code structure
* User-friendly interface
* Proper state and error handling

---

## 👨‍💻 Author

**Samuel Owolabi**

---

## 📄 License

This project is for assessment purposes only.
