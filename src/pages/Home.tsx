import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useProgressStore } from '../store/useStore';
import { LESSONS } from '../data/lessons';
import './Home.css';

const categories = ['Beginner Basics', 'Mixing Fundamentals', 'Creative Techniques', 'Advanced Mastery'];

export const Home = () => {
  const { isLessonUnlocked, isLessonCompleted, completedLessons, getCurrentRank } = useProgressStore();
  const rank = getCurrentRank();

  const getLessonsByCategory = (category: string) => {
    return LESSONS.filter((lesson) => lesson.category === category);
  };

  return (
    <div className="page home">
      <div className="container">
        {/* Hero Section */}
        <motion.section
          className="hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="hero-content">
            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="hero-badge-icon">{rank.icon}</span>
              <span>{rank.name}</span>
            </motion.div>
            <h1>Master the DDJ-FLX4</h1>
            <p className="hero-subtitle">
              Learn to DJ with interactive lessons, quizzes, and hands-on exercises.
              From complete beginner to confident performer.
            </p>
            <div className="hero-actions">
              {completedLessons.length === 0 ? (
                <Link to="/lesson/1" className="btn btn-primary">
                  Start Your Journey
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              ) : (
                <Link to={`/lesson/${Math.min(completedLessons.length + 1, 12)}`} className="btn btn-primary">
                  Continue Learning
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              )}
              <Link to="/setup" className="btn btn-secondary">
                Setup Guide
              </Link>
            </div>
          </div>
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="controller-preview">
              <div className="deck deck-left">
                <div className="jog-wheel">
                  <motion.div
                    className="jog-inner"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  />
                </div>
                <div className="fader-group">
                  <div className="fader" />
                  <div className="fader" />
                  <div className="fader" />
                </div>
              </div>
              <div className="mixer">
                <div className="channel-fader" style={{ height: '70%' }} />
                <div className="crossfader" />
                <div className="channel-fader" style={{ height: '85%' }} />
              </div>
              <div className="deck deck-right">
                <div className="jog-wheel">
                  <motion.div
                    className="jog-inner"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
                  />
                </div>
                <div className="fader-group">
                  <div className="fader" />
                  <div className="fader" />
                  <div className="fader" />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* Features */}
        <motion.section
          className="features"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="feature-card glass">
            <div className="feature-icon">&#127911;</div>
            <h3>12 Lessons</h3>
            <p>From basics to advanced techniques</p>
          </div>
          <div className="feature-card glass">
            <div className="feature-icon">&#11088;</div>
            <h3>XP & Ranks</h3>
            <p>Level up as you learn</p>
          </div>
          <div className="feature-card glass">
            <div className="feature-icon">&#127775;</div>
            <h3>Interactive</h3>
            <p>Quizzes and hands-on practice</p>
          </div>
        </motion.section>

        {/* Lessons Grid */}
        <section className="lessons-section">
          <h2>Lesson Path</h2>
          <div className="lessons-grid">
            {categories.map((category, catIndex) => (
              <motion.div
                key={category}
                className="category-group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + catIndex * 0.1 }}
              >
                <h3 className="category-title">{category}</h3>
                <div className="category-lessons">
                  {getLessonsByCategory(category).map((lesson) => {
                    const unlocked = isLessonUnlocked(lesson.id);
                    const completed = isLessonCompleted(lesson.id);

                    return (
                      <motion.div
                        key={lesson.id}
                        className={`lesson-card card ${!unlocked ? 'locked' : ''} ${completed ? 'completed' : ''}`}
                        whileHover={unlocked ? { scale: 1.02, y: -5 } : {}}
                        transition={{ duration: 0.2 }}
                      >
                        {unlocked ? (
                          <Link to={`/lesson/${lesson.id}`} className="lesson-link">
                            <div className="lesson-header">
                              <span className="lesson-number">{lesson.id}</span>
                              {completed && (
                                <span className="badge badge-success">
                                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                    <polyline points="20 6 9 17 4 12" />
                                  </svg>
                                  Complete
                                </span>
                              )}
                            </div>
                            <h4 className="lesson-title">{lesson.title}</h4>
                            <p className="lesson-description">{lesson.description}</p>
                            <div className="lesson-footer">
                              <span className="lesson-xp">+{lesson.xp} XP</span>
                              <span className="lesson-steps">{lesson.steps.length} steps</span>
                            </div>
                          </Link>
                        ) : (
                          <div className="lesson-locked">
                            <div className="lesson-header">
                              <span className="lesson-number">{lesson.id}</span>
                              <span className="badge badge-locked">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                Locked
                              </span>
                            </div>
                            <h4 className="lesson-title">{lesson.title}</h4>
                            <p className="lesson-description">{lesson.description}</p>
                            <div className="lesson-footer">
                              <span className="lesson-xp text-muted">+{lesson.xp} XP</span>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Progress Summary */}
        <motion.section
          className="progress-summary glass"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="progress-stat">
            <span className="progress-stat-value">{completedLessons.length}</span>
            <span className="progress-stat-label">Lessons Complete</span>
          </div>
          <div className="progress-divider" />
          <div className="progress-stat">
            <span className="progress-stat-value">{Math.round((completedLessons.length / 12) * 100)}%</span>
            <span className="progress-stat-label">Course Progress</span>
          </div>
          <div className="progress-divider" />
          <div className="progress-stat">
            <span className="progress-stat-value">{rank.icon}</span>
            <span className="progress-stat-label">{rank.name}</span>
          </div>
        </motion.section>
      </div>
    </div>
  );
};
