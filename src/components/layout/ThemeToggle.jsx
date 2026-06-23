// ============================================
// 01. IMPORTS
// ============================================
import { useTheme } from '../../context/ThemeContext';
import { SunIcon, MoonIcon } from '../icons';
import './ThemeToggle.css';

// ============================================
// 02. COMPONENT
// ============================================
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
    >
      <span className={`theme-toggle__track ${isDark ? 'theme-toggle__track--dark' : ''}`}>
        <span className="theme-toggle__thumb">
          {isDark ? <MoonIcon size={13} /> : <SunIcon size={13} />}
        </span>
      </span>
    </button>
  );
}