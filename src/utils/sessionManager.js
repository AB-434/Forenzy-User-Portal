// Session management utilities
export const initializeSession = () => {
  // Initialize session without clearing existing data
  // Only clear if session is invalid or expired
  const token = sessionStorage.getItem('authToken');
  if (!token) {
    sessionStorage.clear();
  }
};

// Auto-logout when user closes tab/browser
export const setupSessionCleanup = () => {
  // Only clear session when browser/tab is actually closed
  // Not when switching tabs or losing focus
  window.addEventListener('beforeunload', () => {
    // Keep session for page refreshes and navigation
    // Only clear on actual browser close
  });
};

// Check if session is valid
export const isSessionValid = () => {
  const token = sessionStorage.getItem('authToken');
  const user = sessionStorage.getItem('user');
  return !!(token && user);
};