import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useProgressStore } from '../store/useStore';
import { ThemeSettings } from './ThemeSettings';
import { useState } from 'react';
import './Header.css';

export const Header = () => {
  const { level, xp, totalScore, getCurrentRank, getProgressPercentage } = useProgressStore();
  const [showThemeSettings, setShowThemeSettings] = useState(false);
  const rank = getCurrentRank();
  const progressPercent = getProgressPercentage();

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <motion.div
              className="logo-icon"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" />
                <circle cx="20" cy="20" r="8" fill="currentColor" />
                <circle cx="20" cy="20" r="3" fill="var(--bg-primary)" />
              </svg>
            </motion.div>
            <span className="logo-text">DDJ-FLX4 Master</span>
          </Link>

          <div className="header-stats">
            <motion.div
              className="stat-box glass"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <span className="stat-label">Level</span>
              <span className="stat-value">{level}</span>
            </motion.div>

            <motion.div
              className="stat-box stat-xp glass"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="stat-header">
                <span className="stat-label">XP</span>
                <span className="stat-value">{xp % 1000} / 1000</span>
              </div>
              <div className="progress-bar">
                <motion.div
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              </div>
            </motion.div>

            <motion.div
              className="stat-box glass"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="stat-label">Score</span>
              <span className="stat-value">{totalScore.toLocaleString()}</span>
            </motion.div>

            <motion.div
              className="stat-box rank-box glass"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <span className="rank-icon">{rank.icon}</span>
              <span className="rank-name">{rank.name}</span>
            </motion.div>

            <div className="theme-toggle-wrapper">
              <motion.button
                className="btn btn-icon btn-ghost theme-toggle"
                onClick={() => setShowThemeSettings(!showThemeSettings)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              </motion.button>
              {showThemeSettings && (
                <ThemeSettings onClose={() => setShowThemeSettings(false)} />
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
