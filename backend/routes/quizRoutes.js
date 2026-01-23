// quizRoutes.js - Updated version
import express from 'express';
import {
    getQuizzes,
    getQuizById,
    submitQuiz,
    getQuizResults,
    deleteQuiz
} from '../controllers/quizController.js';
import protect from '../middleware/auth.js';

const router = express.Router();

// all routes are protected
router.use(protect);

// More specific routes first
router.get('/quiz/:id', getQuizById);           // /api/quizzes/quiz/:id
router.post('/:id/submit', submitQuiz);         // /api/quizzes/:id/submit
router.get('/:id/results', getQuizResults);     // /api/quizzes/:id/results
router.delete('/:id', deleteQuiz);              // /api/quizzes/:id
router.get('/document/:documentId', getQuizzes); // Changed to avoid conflict

export default router;