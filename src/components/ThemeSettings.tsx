import { motion } from 'framer-motion';
import { useThemeStore } from '../store/useStore';
import { ACCENT_COLORS } from '../types';
import './ThemeSettings.css';

interface ThemeSettingsProps {
  onClose: () => void;
}

export const ThemeSettings = ({ onClose }: ThemeSettingsProps) => {
  const { isDarkMode, accentIndex, toggleDarkMode, setAccentColor } = useThemeStore();

  return (
    <>
      <div className="theme-settings-backdrop" onClick={onClose} />
      <motion.div
        className="theme-settings"
        initial={{ opacity: 0, scale: 0.95, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -10 }}
        transition={{ duration: 0.2 }}
      >
        <div className="theme-section">
          <span className="theme-section-label">Mode</span>
          <div className="theme-mode-toggle">
            <motion.button
              className={`mode-btn ${isDarkMode ? 'active' : ''}`}
              onClick={() => !isDarkMode && toggleDarkMode()}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="mode-icon">&#127769;</span>
              <span>Dark</span>
            </motion.button>
            <motion.button
              className={`mode-btn ${!isDarkMode ? 'active' : ''}`}
              onClick={() => isDarkMode && toggleDarkMode()}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="mode-icon">&#9728;&#65039;</span>
              <span>Light</span>
            </motion.button>
          </div>
        </div>

        <div className="theme-section">
          <span className="theme-section-label">Accent Color</span>
          <div className="color-grid">
            {ACCENT_COLORS.map((color, index) => (
              <motion.button
                key={color.name}
                className={`color-btn ${index === accentIndex ? 'active' : ''}`}
                style={{ '--color': color.primary } as React.CSSProperties}
                onClick={() => setAccentColor(index)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title={color.name}
              >
                {index === accentIndex && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </>
  );
};
