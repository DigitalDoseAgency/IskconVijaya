import { createContext, useState } from "react";

// Create context
export const AuthContext = createContext();

// Context Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Stores logged-in user data
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Login function (example with API call)
  const login = async (otp) => {
    try {
      const response = await fetch('https://example.com/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ otp })
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      const userData = await response.json();

      setUser(userData);       // Save user data in context
      setIsLoggedIn(true);     // Mark as logged in

    } catch (error) {
      console.error('Login error:', error);
      setUser(null);
      setIsLoggedIn(false);
    }
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
