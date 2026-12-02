// ============================================
// 01. IMPORTS
// ============================================
import { useTheme } from '../../context/ThemeContext';
import './ThemeToggle.css';

// ============================================
// 02. COMPONENT
// A tiny sky: day = blue sky, glowing sun and drifting clouds;
// night = deep-blue sky, twinkling stars, and a cratered moon
// that slides over the sun as the knob bounces across.
// ============================================
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className={`sky-toggle ${isDark ? 'sky-toggle--night' : ''}`}
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span className="sky-toggle__night" aria-hidden="true" />
      <span className="sky-toggle__stars" aria-hidden="true">
        <i /><i /><i /><i /><i />
      </span>
      <span className="sky-toggle__clouds" aria-hidden="true">
        <span className="sky-toggle__cloud sky-toggle__cloud--back" />
        <span className="sky-toggle__cloud" />
      </span>
      <span className="sky-toggle__knob" aria-hidden="true">
        <span className="sky-toggle__moon" />
      </span>
    </button>
  );
}
