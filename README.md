# 🧠 Nerdburg Assessment – Fullstack Blog Viewer & WordPress Plugin

This project is a solution to the Nerdburg technical assessment. It consists of:

- **Section A (A2):** A **WordPress plugin** that adds a settings page, saves a company name, and displays it via shortcode
- **Section B:** A fullstack blog viewer built with **React (frontend)** and **Express.js (backend)**

---

## 🚀 Features

### 🔹 Frontend (React + TailwindCSS)

- Functional components using React Hooks
- Debounced search functionality
- Instant search on **Enter key**
- Pagination with dynamic page updates
- Featured post section
- Responsive blog card UI
- Loading, error, and empty states
- Clean modern design

---

### 🔹 Backend (Node.js + Express)

- REST API endpoint: `/posts`
- Pagination support (`page`, `limit`)
- Search functionality (`search`)
- Returns total posts and total pages
- Structured controller and routes
- Uses in-memory mock data (no database required)

---

### 🔹 WordPress Plugin (Section A2)

- Adds a settings page in WordPress admin
- Saves a single option (**company name**)
- Displays saved value using shortcode:

```text
[company_name]
```

---

## 🏗️ Project Structure

```bash
Nerdburg-assessment/
  README.md
  Blog/
    backend/
    frontend/
  wordpress/
    nerdburg-company-name/
      nerdburg-company-name.php
```

---

## ⚙️ Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Snofts/Nerdburg-assessment.git
cd Nerdburg-assessment
```

---

## 🔧 Backend Setup

```bash
cd Blog/backend
npm install
npm run dev
```

Server runs on:

```text
http://localhost:5000
```

Test endpoint:

```text
http://localhost:5000/posts
```

---

## 🎨 Frontend Setup

```bash
cd Blog/frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:3000
```

---

## 🔗 API Usage

### GET `/posts`

Supports query parameters:

| Parameter | Description    |
| --------- | -------------- |
| page      | Page number    |
| limit     | Posts per page |
| search    | Search keyword |

### Example:

```text
http://localhost:5000/posts?page=1&limit=6&search=react
```

### Sample Response:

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

## 🌐 WordPress Plugin Setup (Section A)

### 📁 Plugin Location

```text
wordpress/nerdburg-company-name/
```

### 🔧 Installation Steps

1. Copy the plugin folder:

   ```
   nerdburg-company-name
   ```

   into your WordPress directory:

   ```text
   wp-content/plugins/
   ```

2. Go to **WordPress Admin → Plugins**

3. Activate **Nerdburg Company Name**

---

### ⚙️ Usage

1. Navigate to:

```text
Settings → Company Name
```

2. Enter your company name and save

3. Add the shortcode to any page or post:

```text
[company_name]
```

4. The saved company name will be displayed on the frontend

---

## 🎯 Key Implementation Details

- **Debounced search** reduces unnecessary API calls
- **Manual search (Enter key)** triggers immediate search and clears input
- **Pagination state** is synced with backend data
- **Featured post** dynamically updates per page
- **Error handling** ensures smooth user experience
- **WordPress Settings API** used for storing plugin data
- **Secure output rendering** using sanitization and escaping

---

## 🧪 Notes

- Backend uses **mock data** (no database required)
- Images are loaded using placeholder services
- WordPress plugin is intentionally simple to match assessment requirements

---

## 📌 Assessment Coverage

This project satisfies:

### Section B

- React frontend with hooks
- Express backend API
- Search and pagination
- State management and UI updates
- Clean and modular structure

### Section A (A2)

- WordPress plugin
- Admin settings page
- Option saving
- Frontend shortcode output

---

## 👨‍💻 Author

**Samuel Owolabi**

---

## 📄 License

This project is for assessment purposes only.
