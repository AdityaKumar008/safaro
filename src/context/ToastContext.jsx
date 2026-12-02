// ============================================
// 01. IMPORTS
// ============================================
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { CheckCircleIcon, InfoIcon } from '../components/icons';
import './Toast.css';

// ============================================
// 02. CONTEXT SETUP
// Small in-page notifications. Replaces the old `alert()` calls and gives
// demo-only buttons (book, send proposal, etc.) visible feedback.
// ============================================
const ToastContext = createContext(null);
const TOAST_DURATION = 3200;

// ============================================
// 03. PROVIDER
// ============================================
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
  }, []);

  const notify = useCallback((message, variant = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((list) => [...list.slice(-2), { id, message, variant }]);
    timers.current.set(id, setTimeout(() => dismiss(id), TOAST_DURATION));
  }, [dismiss]);

  // Clear any pending timers on unmount
  useEffect(() => {
    const map = timers.current;
    return () => map.forEach((t) => clearTimeout(t));
  }, []);

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div className="toast-stack" role="status" aria-live="polite">
        {toasts.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`toast toast--${t.variant}`}
            onClick={() => dismiss(t.id)}
            aria-label={`${t.message} (dismiss)`}
          >
            {t.variant === 'success' ? <CheckCircleIcon size={16} /> : <InfoIcon size={16} />}
            <span>{t.message}</span>
          </button>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// ============================================
// 04. HOOK
// ============================================
// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
