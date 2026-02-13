import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useProgressStore } from '../store/useStore';
import { LESSONS } from '../data/lessons';
import './Lesson.css';

const parseMarkdown = (text: string): string => {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/^### (.*$)/gm, '<h4>$1</h4>')
    .replace(/^## (.*$)/gm, '<h3>$1</h3>')
    .replace(/^# (.*$)/gm, '<h2>$1</h2>')
    .replace(/^- (.*$)/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>');
};

export const Lesson = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isLessonUnlocked, isLessonCompleted, completeLesson } = useProgressStore();

  const lessonId = parseInt(id || '1');
  const lesson = LESSONS.find((l) => l.id === lessonId);

  const [currentStep, setCurrentStep] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<{ [key: number]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [lessonComplete, setLessonComplete] = useState(false);

  useEffect(() => {
    if (!lesson || !isLessonUnlocked(lessonId)) {
      navigate('/');
    }
  }, [lesson, lessonId, isLessonUnlocked, navigate]);

  if (!lesson) return null;

  const step = lesson.steps[currentStep];
  const totalSteps = lesson.steps.length;
  const isLastStep = currentStep === totalSteps - 1;
  const hasQuiz = lesson.quiz && lesson.quiz.length > 0;
  const alreadyCompleted = isLessonCompleted(lessonId);

  const handleNext = () => {
    if (isLastStep) {
      if (hasQuiz && !alreadyCompleted) {
        setShowQuiz(true);
      } else {
        handleComplete();
      }
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    const score = calculateQuizScore();
    const xpEarned = Math.round(lesson.xp * (score / 100));
    completeLesson(lessonId, score, xpEarned);
    setLessonComplete(true);
  };

  const handleComplete = () => {
    if (!alreadyCompleted) {
      completeLesson(lessonId, 100, lesson.xp);
    }
    setLessonComplete(true);
  };

  const calculateQuizScore = (): number => {
    if (!lesson.quiz) return 100;
    let correct = 0;
    lesson.quiz.forEach((q, i) => {
      if (quizAnswers[i] === q.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / lesson.quiz.length) * 100);
  };

  const nextLesson = LESSONS.find((l) => l.id === lessonId + 1);

  if (lessonComplete) {
    return (
      <div className="page lesson-page">
        <div className="container">
          <motion.div
            className="completion-screen"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="completion-trophy"
              animate={{ rotate: [0, -10, 10, -10, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              &#127942;
            </motion.div>
            <h1>Lesson Complete!</h1>
            <p className="completion-lesson-title">{lesson.title}</p>

            <div className="completion-stats">
              <div className="completion-stat">
                <span className="completion-stat-value">+{lesson.xp}</span>
                <span className="completion-stat-label">XP Earned</span>
              </div>
              {hasQuiz && quizSubmitted && (
                <div className="completion-stat">
                  <span className="completion-stat-value">{calculateQuizScore()}%</span>
                  <span className="completion-stat-label">Quiz Score</span>
                </div>
              )}
            </div>

            <div className="completion-actions">
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setCurrentStep(0);
                  setShowQuiz(false);
                  setQuizSubmitted(false);
                  setLessonComplete(false);
                }}
              >
                Review Lesson
              </button>
              {nextLesson ? (
                <Link to={`/lesson/${nextLesson.id}`} className="btn btn-primary">
                  Next Lesson
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              ) : (
                <Link to="/" className="btn btn-primary">
                  Back to Home
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (showQuiz && lesson.quiz) {
    return (
      <div className="page lesson-page">
        <div className="container">
          <motion.div
            className="quiz-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="quiz-header">
              <h2>Knowledge Check</h2>
              <p>Test what you've learned in this lesson</p>
            </div>

            <div className="quiz-questions">
              {lesson.quiz.map((question, qIndex) => (
                <motion.div
                  key={qIndex}
                  className="quiz-question card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: qIndex * 0.1 }}
                >
                  <h4 className="question-text">
                    {qIndex + 1}. {question.question}
                  </h4>
                  <div className="question-options">
                    {question.options.map((option, oIndex) => {
                      const isSelected = quizAnswers[qIndex] === oIndex;
                      const isCorrect = question.correctAnswer === oIndex;
                      let optionClass = 'option-btn';

                      if (quizSubmitted) {
                        if (isCorrect) optionClass += ' correct';
                        else if (isSelected) optionClass += ' incorrect';
                      } else if (isSelected) {
                        optionClass += ' selected';
                      }

                      return (
                        <button
                          key={oIndex}
                          className={optionClass}
                          onClick={() => !quizSubmitted && setQuizAnswers({ ...quizAnswers, [qIndex]: oIndex })}
                          disabled={quizSubmitted}
                        >
                          <span className="option-letter">{String.fromCharCode(65 + oIndex)}</span>
                          <span className="option-text">{option}</span>
                          {quizSubmitted && isCorrect && (
                            <svg className="option-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <div className="question-explanation">
                      <strong>Explanation:</strong> {question.explanation}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="quiz-actions">
              {!quizSubmitted ? (
                <button
                  className="btn btn-primary"
                  onClick={handleQuizSubmit}
                  disabled={Object.keys(quizAnswers).length < lesson.quiz.length}
                >
                  Submit Answers
                </button>
              ) : (
                <button className="btn btn-primary" onClick={() => setLessonComplete(true)}>
                  Continue
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="page lesson-page">
      <div className="container">
        {/* Lesson Header */}
        <div className="lesson-header">
          <Link to="/" className="back-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back
          </Link>
          <div className="lesson-info">
            <span className="lesson-category">{lesson.category}</span>
            <h1>{lesson.title}</h1>
          </div>
          <div className="lesson-progress">
            <span className="progress-text">
              Step {currentStep + 1} of {totalSteps}
            </span>
            <div className="progress-bar">
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            className="step-content card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="step-title">{step.title}</h2>
            <div
              className="step-body"
              dangerouslySetInnerHTML={{ __html: `<p>${parseMarkdown(step.content)}</p>` }}
            />

            {step.tips && step.tips.length > 0 && (
              <div className="step-tips">
                <h4>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" />
                  </svg>
                  Pro Tips
                </h4>
                <ul>
                  {step.tips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}

            {step.highlightParts && step.highlightParts.length > 0 && (
              <div className="step-highlights">
                <span className="highlight-label">Focus Area:</span>
                {step.highlightParts.map((part, i) => (
                  <span key={i} className="highlight-badge">{part.replace(/-/g, ' ')}</span>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="lesson-nav">
          <button
            className="btn btn-secondary"
            onClick={handlePrev}
            disabled={currentStep === 0}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Previous
          </button>

          <div className="step-indicators">
            {lesson.steps.map((_, i) => (
              <button
                key={i}
                className={`step-dot ${i === currentStep ? 'active' : ''} ${i < currentStep ? 'completed' : ''}`}
                onClick={() => setCurrentStep(i)}
              />
            ))}
          </div>

          <button className="btn btn-primary" onClick={handleNext}>
            {isLastStep ? (hasQuiz && !alreadyCompleted ? 'Take Quiz' : 'Complete') : 'Next'}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
