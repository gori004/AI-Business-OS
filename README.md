# 🚀 AI Business OS

AI Business OS is a full-stack MERN application that helps users manage businesses and interact with an AI-powered business assistant. It includes authentication, business management, AI insights, analytics, and a modern dashboard.

---

## 📸 Preview

> Add screenshots of your application here.

Example:

- Login Page
- Dashboard
- AI Assistant
- Business Management

---

## ✨ Features

### 🔐 Authentication
- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Password Hashing

### 🏢 Business Management
- Create Business
- View Businesses
- Update Business
- Delete Business
- Business Dashboard

### 🤖 AI Business Assistant
- Ask business-related questions
- AI-powered business suggestions
- Conversation History
- Gemini AI Integration

### 📊 Dashboard
- Business Statistics
- AI Usage Analytics
- Revenue Chart
- Industry Distribution
- Recent Activity

### 📈 Analytics
- Total Businesses
- Total AI Requests
- Business Distribution
- Interactive Charts

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- React Router
- Axios
- Recharts
- CSS3

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt
- Helmet
- Express Rate Limit

## AI

- Google Gemini API

---

# 📂 Project Structure

```
AI-Business-OS
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   ├── validators
│   └── index.js
│
├── frontend
│   └── client
│       ├── src
│       │   ├── components
│       │   ├── pages
│       │   ├── services
│       │   ├── styles
│       │   └── assets
│       └── public
│
└── uploads
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/AI-Business-OS.git
```

Go into the project folder:

```bash
cd AI-Business-OS
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=3000

MONGO_URI=YOUR_MONGODB_URI

JWT_SECRET=YOUR_SECRET

GEMINI_API_KEY=YOUR_GEMINI_KEY

CLOUDINARY_CLOUD_NAME=YOUR_NAME

CLOUDINARY_API_KEY=YOUR_KEY

CLOUDINARY_API_SECRET=YOUR_SECRET
```

Run backend:

```bash
npm start
```

---

## Frontend Setup

```bash
cd frontend/client
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

Backend runs at:

```
http://localhost:3000
```

---

# 📌 API Endpoints

## Authentication

```
POST /register

POST /login
```

## Businesses

```
GET /businesses

POST /businesses

PUT /businesses/:id

DELETE /businesses/:id
```

## AI

```
POST /businesses/:id/ai

GET /businesses/:id/ai/history
```

## Analytics

```
GET /analytics
```

---

# 📊 Current Progress

- ✅ Authentication
- ✅ Business CRUD
- ✅ JWT Security
- ✅ MongoDB Integration
- ✅ AI Assistant
- ✅ AI Chat History
- ✅ Dashboard
- ✅ Analytics
- 🚧 Advanced UI Improvements (In Progress)

---

# 🚀 Future Improvements

- CRM Module
- Inventory Management
- Employee Management
- Finance Dashboard
- Notifications
- Profile Management
- Cloudinary Image Upload
- Dark Mode
- AI Report Generator
- Voice Assistant
- Deployment

---

# 👨‍💻 Author

**Golu**

GitHub:

https://github.com/YOUR_USERNAME

LinkedIn:

https://linkedin.com/in/YOUR_LINKEDIN

---

# ⭐ Support

If you like this project, please consider giving it a ⭐ on GitHub.

---

# 📜 License

This project is licensed under the MIT License.
