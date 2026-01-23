import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import quizService from '../../services/quizService';
import PageHeader from '../../components/common/PageHeader';
import Spinner from '../../components/common/Spinner';
import toast from 'react-hot-toast';
import Button from '../../components/common/Button';

const QuizTakePage = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const response = await quizService.getQuizById(quizId);
        setQuiz(response.data);
      } catch (error) {
        toast.error('Failed to fetch quiz.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [quizId]);

  const handleOptionChange = (questionId, optionIndex) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmitQuiz = async () => {
  console.log('Submitting quiz...');
  console.log('Selected answers:', selectedAnswers);
  
  setSubmitting(true);
  try {
    // Format answers correctly
    const formattedAnswers = [];
    
    // Loop through all questions
    quiz.questions.forEach((question, questionIndex) => {
      const selectedOptionIndex = selectedAnswers[question._id];
      
      if (selectedOptionIndex !== undefined) {
        const selectedAnswer = question.options[selectedOptionIndex];
        formattedAnswers.push({ 
          questionIndex, 
          selectedAnswer 
        });
      } else {
        // User didn't answer this question
        formattedAnswers.push({
          questionIndex,
          selectedAnswer: null
        });
      }
    });

    console.log('Formatted answers to send:', formattedAnswers);
    
    // Submit quiz
    const response = await quizService.submitQuiz(quizId, formattedAnswers);
    console.log('Submission response:', response);
    
    toast.success('Quiz submitted successfully!');
    navigate(`/quizzes/${quizId}/results`);
  } catch (error) {
    console.error('Submit quiz error:', error);
    console.error('Error response data:', error.response?.data);
    console.error('Error status:', error.response?.status);
    console.error('Error headers:', error.response?.headers);
    
    // Check for specific error messages
    if (error.response?.data?.error) {
      toast.error(`Submit failed: ${error.response.data.error}`);
    } else if (error.response?.status === 400) {
      toast.error('Bad request - check your answers');
    } else if (error.response?.status === 404) {
      toast.error('Quiz not found');
    } else {
      toast.error(error.message || 'Failed to submit quiz.');
    }
  } finally {
    setSubmitting(false);
  }
};

  if (loading) {
    return (
      <div className='flex items-center justify-center min-h-[60vh]'>
        <Spinner />
      </div>
    );
  }

  if (!quiz || !quiz.questions || quiz.questions.length === 0) {
    return (
      <div className='flex items-center justify-center min-h-[60vh]'>
        <p className='text-slate-600 text-lg'>Quiz not found or has no questions.</p>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const answeredCount = Object.keys(selectedAnswers).length;

  return (
    <div className='max-w-4xl mx-auto p-4'>
      <PageHeader title={quiz.title || 'Take Quiz'} />

      {/* Progress Bar */}
      <div className='mb-6'>
        <div className='flex items-center justify-between mb-2'>
          <span className='text-sm font-semibold text-slate-700'>
            Question {currentQuestionIndex + 1} of {quiz.questions.length}
          </span>
          <span className='text-sm font-medium text-slate-500'>
            {answeredCount} answered
          </span>
        </div>
        <div className='relative h-2 bg-slate-100 rounded-full overflow-hidden'>
          <div 
            className='absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500 ease-out'
            style={{ width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className='bg-white/80 backdrop-blur-xl border-2 border-slate-200 rounded-2xl shadow-xl p-6 mb-8'>
        <div className='inline-flex items-center px-4 py-1.5 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl mb-4'>
          <span className='w-2 h-2 bg-emerald-500 rounded-full animate-pulse'></span>
          <span className='text-sm font-semibold text-emerald-700 pl-2'>
            Question {currentQuestionIndex + 1}
          </span>
        </div>

        <h3 className='text-lg font-semibold text-slate-900 leading-relaxed mb-6'>
          {currentQuestion.question}
        </h3>

        <div className='space-y-3'>
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswers[currentQuestion._id] === index;
            return (
              <label
                key={index}
                className={`group relative flex items-center p-3 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50 shadow-lg shadow-emerald-500/10'
                    : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <input 
                  type='radio'
                  name={`question-${currentQuestion._id}`}
                  checked={isSelected}
                  onChange={() => handleOptionChange(currentQuestion._id, index)}
                  className='sr-only'
                />

                <div className={`shrink-0 w-5 h-5 rounded-full border-2 transition-all duration-200 flex items-center justify-center ${
                  isSelected ? 'border-emerald-500 bg-emerald-500' : 'border-slate-300 bg-white'
                }`}>
                  {isSelected && <div className='w-2 h-2 bg-white rounded-full' />}
                </div>

                <span className={`ml-4 text-sm font-medium ${isSelected ? 'text-emerald-900' : 'text-slate-700'}`}>
                  {option}
                </span>

                {isSelected && <CheckCircle2 className='ml-auto w-5 h-5 text-emerald-500' />}
              </label>
            );
          })}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className='flex items-center justify-between gap-4 mb-8'>
        <Button
          onClick={handlePreviousQuestion}
          disabled={currentQuestionIndex === 0 || submitting}
          variant='secondary'
        >
          <ChevronLeft className='w-4 h-4' />
          Previous 
        </Button>

        {currentQuestionIndex === quiz.questions.length - 1 ? (
          <button
            onClick={handleSubmitQuiz}
            disabled={submitting}
            className='px-8 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-emerald-500/20 active:scale-95 disabled:opacity-50 transition-all flex items-center justify-center gap-2'
          >
            {submitting ? (
              <>
                <div className='w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin' />
                Submitting...
              </>
            ) : (
              'Submit Quiz'
            )}
          </button>
        ) : (
          <Button 
            onClick={handleNextQuestion}
            disabled={submitting}
          >
            Next 
            <ChevronRight className='w-4 h-4' />
          </Button>
        )}
      </div>

      {/* Navigation Dots */}
      <div className='flex items-center justify-center gap-2 flex-wrap'>
        {quiz.questions.map((q, index) => (
          <button
            key={index}
            onClick={() => setCurrentQuestionIndex(index)}
            className={`w-8 h-8 rounded-lg font-semibold text-xs transition-all ${
              index === currentQuestionIndex
                ? 'bg-emerald-500 text-white scale-110 shadow-md'
                : selectedAnswers.hasOwnProperty(q._id)
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuizTakePage;