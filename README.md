# 📚 Online Learning Management System

A full-stack MERN application that allows users to upload PDF documents and automatically generate learning resources such as **summaries, flashcards, quizzes, and contextual chat** using external APIs (OpenAI / Google Gemini).

---

## 🔥 Features

### 🔐 Authentication
- User registration & login
- JWT-based authentication
- Password hashing using bcrypt
- Protected routes & session handling

### 📄 Document Management
- PDF upload with file validation upto 10MB
- Secure storage in MongoDB
- Document listing, updating, and deletion
- Text extraction from uploaded PDFs

### 🤖 API-Based Content Generation
- Summary generation
- Flashcard creation
- Quiz generation
- Context-aware chat with document content  
(*All powered by external APIs, integrated through the backend*)

### 🎯 Learning Tools
- Interactive quizzes
- Flashcard review system
- Score tracking
- Progress history

### 📊 User Dashboard
- Total documents uploaded
- Quiz performance overview
- Flashcard review progress
- Recent activity timeline

---

## 🧱 System Architecture

**Frontend (React)**  
- Sends requests using Axios  
- Calls backend REST APIs  
- Displays structured JSON results in the UI  

**Backend (Node.js + Express)**  
- Handles authentication and authorization  
- Stores user and document data in MongoDB  
- Extracts text from PDFs  
- Sends content to external AI APIs securely  
- Returns structured JSON to frontend  

**External API**  
- Receives document text  
- Returns summaries, flashcards, quizzes, and chat responses  

---

## 🛠 Tech Stack

### Frontend
- React 18 with Hooks  
- Vite for build tooling  
- Tailwind CSS for responsive styling  
- Axios for API requests  
- React Router v6 for navigation  
- Context API for state management  

### Backend
- Node.js & Express.js  
- MongoDB Atlas with Mongoose ODM  
- JWT authentication  
- bcrypt for password hashing  
- Multer for file uploads  

### API Integration
- OpenAI GPT / Google Gemini

---

## 🔗 API Endpoints

```javascript
export const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const API_PATHS = {
  AUTH: {
    REGISTER: "/api/auth/register",
    LOGIN: "/api/auth/login",
    GET_PROFILE: "/api/auth/profile",
    UPDATE_PROFILE: "/api/auth/profile",
    CHANGE_PASSWORD: "/api/auth/change-password",
  },
  DOCUMENTS: {
    UPLOAD: "/api/documents/upload",
    GET_DOCUMENTS: "/api/documents",
    GET_DOCUMENT_BY_ID: (id) => `/api/documents/${id}`,
    UPDATE_DOCUMENT: (id) => `/api/documents/${id}`,
    DELETE_DOCUMENT: (id) => `/api/documents/${id}`,
  },
  AI: {
    GENERATE_FLASHCARDS: "/api/ai/generate-flashcards",
    GENERATE_QUIZ: "/api/ai/generate-quiz",
    GENERATE_SUMMARY: "/api/ai/generate-summary",
    CHAT: "/api/ai/chat",
    EXPLAIN_CONCEPT: "/api/ai/explain-concept",
    GET_CHAT_HISTORY: (documentId) => `/api/ai/chat-history/${documentId}`,
  },
  FLASHCARDS: {
    GET_ALL_FLASHCARD_SETS: "/api/flashcards",
    GET_FLASHCARDS_FOR_DOC: (documentId) => `/api/flashcards/${documentId}`,
    REVIEW_FLASHCARD: (cardId) => `/api/flashcards/${cardId}/review`,
    TOGGLE_STAR: (cardId) => `/api/flashcards/${cardId}/star`,
    DELETE_FLASHCARD_SET: (id) => `/api/flashcards/${id}`,
  },
  QUIZZES: {
    GET_QUIZZES_FOR_DOC: (documentId) => `/api/quizzes/document/${documentId}`,
    GET_QUIZ_BY_ID: (id) => `/api/quizzes/quiz/${id}`,
    SUBMIT_QUIZ: (id) => `/api/quizzes/${id}/submit`,
    GET_QUIZ_RESULTS: (id) => `/api/quizzes/${id}/results`,
    DELETE_QUIZ: (id) => `/api/quizzes/${id}`,
  },
  PROGRESS: {
    GET_DASHBOARD: "/api/progress/dashboard",
  },
};
```

✅ You can test all endpoints using Postman by importing the above routes and setting your BASE_URL.

## 🚀 Installation

### Prerequisites

- Node.js (v18+)

- MongoDB Atlas account

- Google Gemini API Key (from google ai studio)

### Setup
```
# Clone the repository
git clone your-repo-link
cd backend
npm install
cp .env.example .env
# Add your MongoDB URI, JWT secret, and OpenAI/Gemini API key
npm run dev

cd ../frontend
npm install
npm run dev
```

## Environment Variables

### Backend (.env)
```
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret
JWT_EXPIRE=Token_expiry
NODE_ENV=development or production
MAX_FILE_SIZE=Maximum_file_upload_size
GEMINI_API_KEY=your_api_key
PORT=8000
```


### Frontend (.env)

```
VITE_API_URL=http://localhost:8000
```

📌 What I Learned

Designing and building RESTful APIs

Handling authentication, authorization, and secure JWT sessions

Uploading and processing files with Multer

Working with MongoDB schemas and Mongoose

Integrating external APIs (OpenAI / Google Gemini)

Managing frontend-backend communication via Axios

Error handling, async operations, and structured responses

Building a real-world full-stack MERN application

## 🌐 Live Demo

**🚀 Live Application:**  
https://online-learning-management-system-wksv.onrender.com/login  

**📽 Demo & Walkthrough:**  
Check my LinkedIn post for a complete video demo and feature walkthrough:  
https://www.linkedin.com/posts/bindu-sravanthi_mernstack-fullstackdevelopment-webdevelopment-activity-7420832890168700929-6TYe?utm_source=share&utm_medium=member_android&rcm=ACoAAEcOrl8BuRainb_nvdTXvnZGyS6Xh8XvTrc

