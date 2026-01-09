# 🎓 Campus Find

Campus Find is a full‑stack web application designed to help students **report, search, and recover lost and found items within a college campus**. The goal is simple: reduce chaos, save time, and create a single reliable place for campus belongings.

If your campus already uses WhatsApp groups or notice boards for lost items — that approach is messy, unsearchable, and unreliable. Campus Find fixes that.

---

## 🚀 Features

### 🔐 Authentication

* User registration & login
* JWT‑based authentication
* Secure protected routes

### 📦 Lost & Found Management

* Report **Lost Items** with details & images
* Report **Found Items** separately
* Automatic routing of data to correct collection (Lost / Found)
* Edit & delete your own item reports

### 🔍 Smart Search & Filters

* Search by item name
* Filter by category, date, or status
* View latest items first

### 🖼 Image Upload

* Image upload using **Multer**
* Images stored locally on server
* Image paths stored in MongoDB

### 👤 User Dashboard

* View items reported by the logged‑in user
* Manage (update/delete) listings

### 📱 Responsive UI

* Fully responsive for mobile & desktop
* Clean and minimal UI focused on usability

---

## 🛠 Tech Stack

### Frontend

* React.js (Vite)
* Tailwind CSS
* Axios
* React Router DOM

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Multer (Image Upload)

---

## 🗂 Project Structure

```
Campus-Find/
│
├── client/                  # Frontend (React)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/                  # Backend (Node + Express)
│   ├── models/
│   │   ├── LostItem.js
│   │   ├── FoundItem.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── lostRoutes.js
│   │   └── foundRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── uploads/             # Uploaded images
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## 📊 Database Schema (Simplified)

### User

```js
{
  name: String,
  email: String,
  password: String,
  createdAt: Date
}
```

### Lost Item

```js
{
  title: String,
  description: String,
  category: String,
  image: String,
  location: String,
  userId: ObjectId,
  createdAt: Date
}
```

### Found Item

```js
{
  title: String,
  description: String,
  category: String,
  image: String,
  location: String,
  userId: ObjectId,
  createdAt: Date
}
```

---

## ⚙️ Environment Variables

Create a `.env` file inside `server/` directory:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

---

## ▶️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/campus-find.git
cd campus-find
```

### 2️⃣ Backend Setup

```bash
cd server
npm install
npm run dev
```

### 3️⃣ Frontend Setup

```bash
cd client
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`
Backend runs on: `http://localhost:5000`

---

## 🔐 API Endpoints (Sample)

### Auth

* `POST /api/auth/register`
* `POST /api/auth/login`

### Lost Items

* `POST /api/lost/add`
* `GET /api/lost/all`
* `DELETE /api/lost/:id`

### Found Items

* `POST /api/found/add`
* `GET /api/found/all`
* `DELETE /api/found/:id`

---

## ❗ Known Limitations (Be Honest)

* No real‑time notifications yet
* Images stored locally (not cloud‑optimized)
* No admin moderation panel

These are **design trade‑offs**, not mistakes.

---

## 🚧 Future Improvements

* Cloud image storage (Cloudinary / S3)
* Email or in‑app notifications
* Admin dashboard for moderation
* Item claim verification system
* Campus‑specific access control

---

## 🎯 Why This Project Matters

This is **not a toy CRUD app**.
It solves a real campus problem, uses proper separation of concerns, and demonstrates:

* Authentication
* File handling
* Multiple data flows
* Clean architecture

That’s exactly what recruiters look for in a **final‑year or portfolio project**.

---

## 👨‍💻 Author

**Alok Dalke**
4rd Year CSE Student
Frontend & MERN Developer

---

