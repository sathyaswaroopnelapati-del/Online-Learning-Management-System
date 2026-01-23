import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import quizService from '../../services/quizService';
import PageHeader from '../../components/common/PageHeader';
import Spinner from '../../components/common/Spinner';
import toast from 'react-hot-toast';
import { ArrowLeft, Trophy, CheckCircle2, XCircle, HelpCircle, BookOpen } from 'lucide-react';

const QuizResultPage = () => {
  const { quizId } = useParams();
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const data = await quizService.getQuizResults(quizId);
        setResults(data);
      } catch (error) {
        toast.error('Failed to fetch quiz results');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [quizId]);

  if (loading) {
    return (
      <div className='flex items-center justify-center min-h-[60vh]'>
        <Spinner />
      </div>
    );
  }

  if (!results?.success) {
    return (
      <div className='flex items-center justify-center min-h-[60vh]'>
        <p className='text-slate-600 text-lg'>No results found.</p>
      </div>
    );
  }

  // Extract data
  const data = results.data || {};
  const quiz = data.quiz || {};
  const detailedResults = Array.isArray(data.results) ? data.results : [];
  
  // Get score
  const score = data.score || quiz.score || 0;
  
  const documentId = quiz?.document?._id;
  const totalQuestions = detailedResults.length || quiz.totalQuestions || 0;
  const correctAnswers = detailedResults.filter(r => r.isCorrect).length || data.correctCount || 0;
  const wrongAnswers = totalQuestions - correctAnswers;

  const getScoreColor = (score) => {
    if (score >= 80) return 'from-emerald-500 to-teal-500';
    if (score >= 60) return 'from-amber-500 to-orange-500';
    return 'from-rose-500 to-red-500';
  };

  const getScoreMessage = (score) => {
    if (score >= 90) return 'Outstanding!';
    if (score >= 80) return 'Great job!';
    if (score >= 70) return 'Good work!';
    if (score >= 60) return 'Not bad!';
    return 'Keep practicing!';
  };

  return (
    <div className='max-w-5xl mx-auto p-4'>
      {documentId && (
        <div className='mb-6'>
          <Link
            to={`/documents/${documentId}`}
            className='group inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors duration-200'
          >
            <ArrowLeft className='w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200' />
            Back to Document
          </Link>
        </div>
      )}

      <PageHeader title={`${quiz.title || 'Quiz'} Results`} />

      <div className='bg-white/80 backdrop-blur-xl border-2 border-slate-200 rounded-2xl shadow-xl p-8 mb-8'>
        <div className='text-center space-y-6'>
          <div className='inline-flex items-center justify-center w-15 h-15 rounded-2xl bg-linear-to-br from-emerald-100 to-teal-100 shadow-lg shadow-emerald-500/25'>
            <Trophy className='w-7 h-7 text-emerald-600' />
          </div>

          <div>
            <p className='text-sm font-semibold text-slate-600 uppercase tracking-wide mb-2'>
              Your Score
            </p>
            <div
              className={`inline-block text-5xl font-bold bg-linear-to-r ${getScoreColor(score)} bg-clip-text text-transparent mb-2`}
            >
              {score}%
            </div>
            <p className='text-lg font-medium text-slate-700 mb-6'>
              {getScoreMessage(score)}
            </p>

            {/* Stats Buttons - All in one horizontal line */}
            <div className='flex flex-wrap justify-center gap-4'>
              {/* Total Questions Button */}
              <div className='flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-5 py-3'>
                <HelpCircle className='w-5 h-5 text-slate-600 shrink-0' />
                <span className='text-sm -ml-2 font-medium text-slate-600'>Total:</span>
                <span className='text-sm -ml-2 font-medium text-slate-800'>{totalQuestions}</span>
              </div>
              
              {/* Correct Answers Button */}
              <div className='flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-3'>
                <CheckCircle2 className='w-5 h-5 text-emerald-600 shrink-0' />
                <span className='text-sm font-medium -ml-2 text-emerald-700'>Correct:</span>
                <span className='text-sm font-medium -ml-2 text-emerald-800'>{correctAnswers}</span>
              </div>
              
              {/* Wrong Answers Button */}
              <div className='flex items-center gap-3 bg-rose-50 border border-rose-200 rounded-xl px-5 py-3'>
                <XCircle className='w-5 h-5 text-rose-600 shrink-0' />
                <span className='text-sm font-medium -ml-2 text-rose-700'>Wrong:</span>
                <span className='text-sm font-medium -ml-2 text-rose-800'>{wrongAnswers}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Question Results */}
      {detailedResults.length > 0 && (
        <div className='space-y-6'>
          <div className='flex items-center gap-2 mb-2'>
          <BookOpen className='h-6 w-6 text-slate-600' />
          <h3 className='text-xl font-bold text-slate-900 mb-1'>Detailed Results</h3>
          </div>
          <p className='text-slate-600 mb-6'>Review your answers and learn from your mistakes</p>
          
          {detailedResults.map((q, idx) => (
            <div 
              key={idx} 
              className={`bg-white border-2 rounded-2xl shadow-sm p-6 transition-all ${
                q.isCorrect 
                  ? 'border-emerald-200' 
                  : 'border-rose-200'
              }`}
            >
              <div className='flex items-start justify-between mb-4'>
                <div className='flex items-center gap-3'>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center leading-none shrink-0 ${
                    q.isCorrect 
                      ? 'bg-emerald-100 text-emerald-700' 
                      : 'bg-rose-100 text-rose-700'
                  }`}>
                    <span className='font-bold'>{idx + 1}</span>
                  </div>
                  <h4 className='font-semibold text-slate-900 text-lg'>{q.question}</h4>
                </div>
                {q.isCorrect ? (
                  <div className='flex items-center gap-2 text-emerald-600'>
                    <CheckCircle2 className='w-5 h-5' />
                    <span className='font-medium'>Correct</span>
                  </div>
                ) : (
                  <div className='flex items-center gap-2 text-rose-600'>
                    <XCircle className='w-5 h-5' />
                    <span className='font-medium'>Incorrect</span>
                  </div>
                )}
              </div>

              {/* All Options Display */}
              <div className='space-y-3 mb-6'>
                <p className='text-sm font-medium text-slate-700 mb-2'>Options:</p>
                {q.options?.map((option, optIndex) => {
                  const isSelected = option === q.selectedAnswer;
                  const isCorrectAnswer = option === q.correctAnswer;
                  
                  return (
                    <div
                      key={optIndex}
                      className={`p-3 border-2 rounded-xl flex items-center gap-3 ${
                        isCorrectAnswer
                          ? 'border-emerald-500 bg-emerald-50'
                          : isSelected && !q.isCorrect
                          ? 'border-rose-500 bg-rose-50'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        isCorrectAnswer
                          ? 'border-emerald-500 bg-emerald-500 text-white'
                          : isSelected && !q.isCorrect
                          ? 'border-rose-500 bg-rose-500 text-white'
                          : 'border-slate-300 bg-white'
                      }`}>
                        {String.fromCharCode(65 + optIndex)}
                      </div>
                      <span className={`font-medium ${
                        isCorrectAnswer
                          ? 'text-emerald-800'
                          : isSelected && !q.isCorrect
                          ? 'text-rose-800'
                          : 'text-slate-700'
                      }`}>
                        {option}
                      </span>
                      {isCorrectAnswer && (
                        <div className='ml-auto flex items-center gap-1 text-emerald-600'>
                          <CheckCircle2 className='w-4 h-4' />
                          <span className='text-sm font-medium'>Correct Answer</span>
                        </div>
                      )}
                      {isSelected && !q.isCorrect && (
                        <div className='ml-auto flex items-center gap-1 text-rose-600'>
                          <XCircle className='w-4 h-4' />
                          <span className='text-sm font-medium'>Your Answer</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Explanation */}
              {q.explanation && (
                <div className='bg-slate-50 border border-slate-200 rounded-xl p-4'>
                  <div className='flex items-center gap-2 mb-2'>
                    <BookOpen className='w-4 h-4 text-slate-600' />
                    <p className='text-sm font-medium text-slate-700'>Explanation:</p>
                  </div>
                  <p className='text-slate-600'>{q.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Return to Document Button at the end */}
      {documentId && (
        <div className='mt-10 pt-6 border-t border-slate-200 flex justify-center'>
          <Link
            to={`/documents/${documentId}`}
            className='group inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-xl shadow-lg shadow-emerald-500/25 transition-all duration-200 hover:shadow-emerald-600/30 active:scale-95'
          >
            <ArrowLeft className='w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200' />
            Return to Document
          </Link>
        </div>
      )}
    </div>
  );
};

export default QuizResultPage;