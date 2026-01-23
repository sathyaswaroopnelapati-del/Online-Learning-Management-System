import Quiz from "../models/Quiz.js";

// @desc   Get all quizzes for a document
// @route  GET /api/quizzes/:documentId
// @access  Private
export const getQuizzes = async (req, res, next) => {
    try {
        const quizzes = await Quiz.find({
            userId: req.user._id,
            documentId: req.params.documentId
        })
           .populate('documentId', 'title fileName')
           .sort({ createdAt: -1 });
        
        res.status(200).json({
            success: true,
            count: quizzes.length,
            data: quizzes
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Get a single quiz by ID
// @route  GET /api/quizzes/quiz/:id
// @access Private
export const getQuizById = async (req, res, next) => {
    try {
        const quiz = await Quiz.findOne({
            _id: req.params.id,
            userId: req.user._id 
        });

        if (!quiz) {
            return res.status(404).json({
                success: false,
                error: 'Quiz not found',
                statusCode: 404
            });
        }

        res.status(200).json({
            success: true,
            data: quiz
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Submit quiz answers
// @route  POST /api/quizzes/:id/submit
// @access Private
export const submitQuiz = async (req, res, next) => {
    try {
        console.log('=== SUBMIT QUIZ DEBUG ===');
        console.log('Quiz ID:', req.params.id);
        console.log('User ID:', req.user._id);
        console.log('Request body:', req.body);

        const { answers } = req.body;

        if (!answers || !Array.isArray(answers)) {
            console.error('ERROR: Answers is not an array:', answers);
            return res.status(400).json({ 
                success: false, 
                error: 'Answers must be an array',
                details: `Received: ${typeof answers}`
            });
        }

        const quiz = await Quiz.findOne({ 
            _id: req.params.id, 
            userId: req.user._id 
        });
        
        if (!quiz) {
            console.error('ERROR: Quiz not found for ID:', req.params.id);
            return res.status(404).json({ 
                success: false, 
                error: 'Quiz not found',
                quizId: req.params.id
            });
        }
        
        console.log('Quiz found:', quiz._id);
        console.log('Quiz completedAt:', quiz.completedAt);
        
        if (quiz.completedAt) {
            console.error('ERROR: Quiz already completed');
            return res.status(400).json({ 
                success: false, 
                error: 'Quiz already completed',
                completedAt: quiz.completedAt
            });
        }

        const totalQuestions = quiz.questions.length;
        console.log('Total questions in quiz:', totalQuestions);
        console.log('Number of answers submitted:', answers.length);

        if (answers.length !== totalQuestions) {
            console.error(`ERROR: Answers count mismatch. Expected: ${totalQuestions}, Got: ${answers.length}`);
            return res.status(400).json({
                success: false,
                error: `Number of answers (${answers.length}) doesn't match number of questions (${totalQuestions})`
            });
        }

        let correctCount = 0;
        const userAnswers = [];

        console.log('\n=== Processing Answers ===');
        answers.forEach((ans, index) => {
            const { questionIndex, selectedAnswer } = ans;
            console.log(`\nAnswer ${index}:`);
            console.log('  Question Index:', questionIndex);
            console.log('  Selected Answer:', selectedAnswer);
            
            const question = quiz.questions[questionIndex];
            
            if (!question) {
                console.error(`  ERROR: Question not found at index ${questionIndex}`);
                return;
            }

            console.log('  Question:', question.question);
            console.log('  Correct Answer in DB:', question.correctAnswer);
            
            // Handle case where correctAnswer might be an index
            let correctAnswerText = question.correctAnswer;
            
            // Check if correctAnswer is a number (index)
            const correctAnswerNum = Number(question.correctAnswer);
            if (!isNaN(correctAnswerNum) && 
                correctAnswerNum >= 0 && 
                correctAnswerNum < question.options.length) {
                // It's an index, get the text
                correctAnswerText = question.options[correctAnswerNum];
                console.log('  Converted index to text:', correctAnswerText);
            }

            // Compare answers (case insensitive and trim whitespace)
            const isCorrect = 
                selectedAnswer && 
                correctAnswerText && 
                String(selectedAnswer).trim().toLowerCase() === 
                String(correctAnswerText).trim().toLowerCase();
            
            console.log('  Is correct?', isCorrect);
            
            if (isCorrect) {
                correctCount++;
            }

            userAnswers.push({
                questionIndex,
                selectedAnswer: selectedAnswer || null,
                isCorrect,
                answeredAt: new Date()
            });
        });

        const score = Math.round((correctCount / totalQuestions) * 100);
        
        console.log(`\n=== FINAL SCORE ===`);
        console.log(`Correct: ${correctCount}/${totalQuestions}`);
        console.log(`Score: ${score}%`);

        // Update quiz with results
        quiz.userAnswers = userAnswers;
        quiz.score = score;
        quiz.totalQuestions = totalQuestions;
        quiz.completedAt = new Date();

        await quiz.save();

        console.log('Quiz saved successfully');

        res.status(200).json({
            success: true,
            data: {
                quizId: quiz._id,
                score,
                correctCount,
                totalQuestions,
                userAnswers
            },
            message: 'Quiz submitted successfully'
        });

    } catch (error) {
        console.error('Submit quiz error:', error);
        console.error('Error stack:', error.stack);
        next(error);
    }
};

// @desc   Get quiz results
// @route  GET /api/quizzes/:id/results
// @access Private
export const getQuizResults = async (req, res, next) => {
    try {
        console.log('=== GET QUIZ RESULTS DEBUG ===');
        console.log('Quiz ID:', req.params.id);
        console.log('User ID:', req.user._id);

        const quiz = await Quiz.findOne({
            _id: req.params.id,
            userId: req.user._id
        }).populate('documentId', 'title');

        if (!quiz) {
            return res.status(404).json({
                success: false,
                error: 'Quiz not found',
                statusCode: 404
            });
        }

        if (!quiz.completedAt) {
            return res.status(400).json({
                success: false,
                error: 'Quiz not completed yet',
                statusCode: 400
            });
        }

        console.log('Quiz found, score:', quiz.score);
        console.log('Quiz userAnswers:', quiz.userAnswers);

        // Build detailed results
        const detailedResults = quiz.questions.map((question, index) => {
            const userAnswer = quiz.userAnswers.find(a => a.questionIndex === index);

            return {
                questionIndex: index,
                question: question.question,
                options: question.options,
                correctAnswer: question.correctAnswer,
                selectedAnswer: userAnswer?.selectedAnswer || null,
                isCorrect: userAnswer?.isCorrect || false,
                explanation: question.explanation
            };
        });

        res.status(200).json({
            success: true,
            data: {
                quiz: {
                    id: quiz._id,
                    title: quiz.title,
                    document: quiz.documentId,
                    score: quiz.score,
                    totalQuestions: quiz.totalQuestions,
                    completedAt: quiz.completedAt
                },
                results: detailedResults,
                score: quiz.score, // Also include score at root for compatibility
                correctCount: quiz.userAnswers.filter(a => a.isCorrect).length,
                totalQuestions: quiz.totalQuestions
            }
        });

    } catch (error) {
        console.error('Get quiz results error:', error);
        next(error);
    }
};

// @desc   Delete quiz
// @route  DELETE /api/quizzes/:id
// @access Private
export const deleteQuiz = async (req, res, next) => {
    try {
        const quiz = await Quiz.findOne({
            _id: req.params.id,
            userId: req.user._id
        });

        if (!quiz) {
            return res.status(404).json({
                success: false,
                error: 'Quiz not found',
                statusCode: 404
            });
        }

        await quiz.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Quiz deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};