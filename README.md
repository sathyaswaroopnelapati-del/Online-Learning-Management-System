📚 Online Learning Management System

A full-stack MERN application that allows users to upload PDF documents and automatically generate learning resources such as summaries, flashcards, quizzes, and contextual chat using external APIs (OpenAI / Google Gemini).

🔥 Features
🔐 Authentication

User registration and login

JWT-based authentication

Password hashing using bcrypt

Protected routes and session handling

📄 Document Management

PDF upload with file validation

Secure storage in MongoDB

Document listing and deletion

Text extraction from uploaded PDFs

🤖 API-Based Content Generation

Summary generation

Flashcard creation

Quiz generation

Context-aware chat with document content
(All powered by external APIs, integrated through backend)

🎯 Learning Tools

Interactive quizzes

Flashcard review system

Score tracking

Progress history

📊 User Dashboard

Total documents uploaded

Quiz performance

Flashcard review progress

Recent activity

🧱 System Architecture

Frontend (React)
→ Sends requests using Axios
→ Calls backend REST APIs
→ Displays results in UI

Backend (Node.js + Express)
→ Handles authentication
→ Stores data in MongoDB
→ Extracts text from PDFs
→ Calls external AI APIs securely
→ Returns structured JSON to frontend

External API
→ Receives document text
→ Returns summaries, Q&A, quizzes, flashcards

🛠 Tech Stack
Frontend

React 18

Vite

Tailwind CSS

Axios

React Router

Context API

Backend

Node.js

Express.js

MongoDB Atlas

Mongoose

JWT

bcrypt

Multer

API Integration

OpenAI GPT / Google Gemini

🚀 Installation
Prerequisites

Node.js

MongoDB Atlas

OpenAI or Gemini API Key

Setup
git clone your-repo-link
cd backend
npm install
npm run dev

cd frontend
npm install
npm run dev

Environment Variables

Backend (.env)

MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret
OPENAI_API_KEY=your_api_key
PORT=8000


Frontend (.env)

VITE_API_URL=http://localhost:8000

📌 What I Learned

Designing RESTful APIs

Handling authentication and security

Uploading and processing files

Working with MongoDB schemas

Integrating third-party APIs

Managing frontend-backend data flow

Error handling and async operations

Building real-world full-stack applications
