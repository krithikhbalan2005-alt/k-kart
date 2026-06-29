import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const user = localStorage.getItem('kkart_current_user');
    return user ? JSON.parse(user) : null;
  });

  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem('kkart_users');
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  useEffect(() => {
    localStorage.setItem('kkart_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('kkart_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('kkart_current_user');
    }
  }, [currentUser]);

  // Register new user
  const registerUser = (userData) => {
    const { name, email, phone, password, confirmPassword } = userData;

    // Validation
    if (!name || !email || !phone || !password || !confirmPassword) {
      throw new Error('All fields are required.');
    }
    if (password !== confirmPassword) {
      throw new Error('Passwords do not match.');
    }
    if (users.some((user) => user.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('Email is already registered.');
    }

    const newUser = { name, email: email.toLowerCase(), phone, password };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser); // Auto-login after registration
  };

  // Login user
  const loginUser = (email, password) => {
    if (!email || !password) {
      throw new Error('Email and Password are required.');
    }

    const matchedUser = users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password
    );

    if (!matchedUser) {
      throw new Error('Invalid email or password.');
    }

    setCurrentUser(matchedUser);
  };

  // Logout user
  const logoutUser = () => {
    setCurrentUser(null);
  };

  const isLoggedIn = () => {
    return currentUser !== null;
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        registerUser,
        loginUser,
        logoutUser,
        isLoggedIn,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
