import React, { useEffect, useState } from 'react';
import { useTheme } from '../theme/ThemeProvider';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Render a placeholder circle with matching layout size during SSR hydration to avoid shifts
    return (
      <div 
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          backgroundColor: '#f1f5f9',
          border: '1px solid #cbd5e1'
        }}
      />
    );
  }

  return (
    <div
      onClick={toggleTheme}
      role="button"
      style={{
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        backgroundColor: theme === 'light' ? '#f1f5f9' : 'rgba(255, 255, 255, 0.1)',
        border: theme === 'light' ? '1px solid #cbd5e1' : '1px solid rgba(255, 255, 255, 0.2)',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        color: '#eba10e',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
      title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
      aria-label="Toggle dark/light theme"
    >
      {theme === 'light' ? (
        // Moon Icon for Dark Mode
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          stroke="#eba10e"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      ) : (
        // Sun Icon for Light Mode
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          stroke="#eba10e"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      )}
    </div>
  );
};

export default ThemeToggle;
