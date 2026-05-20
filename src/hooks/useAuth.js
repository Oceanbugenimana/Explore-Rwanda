import { useState, useCallback } from 'react';

const USERS_KEY = 'rw_users';
const SESSION_KEY = 'rw_session';

// ── helpers ──────────────────────────────────────────────────────────────────

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY)) || null;
  } catch {
    return null;
  }
}

function saveSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

// ── validation ────────────────────────────────────────────────────────────────

export function validateSignup({ name, email, password, confirm }) {
  const errors = {};

  if (!name.trim()) {
    errors.name = 'Full name is required.';
  } else if (name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  } else if (!/[A-Z]/.test(password)) {
    errors.password = 'Password must contain at least one uppercase letter.';
  } else if (!/[0-9]/.test(password)) {
    errors.password = 'Password must contain at least one number.';
  }

  if (!confirm) {
    errors.confirm = 'Please confirm your password.';
  } else if (password !== confirm) {
    errors.confirm = 'Passwords do not match.';
  }

  return errors;
}

export function validateLogin({ email, password }) {
  const errors = {};

  if (!email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  }

  return errors;
}

// ── hook ──────────────────────────────────────────────────────────────────────

export function useAuth() {
  const [user, setUser] = useState(() => getSession());

  // Sign up — returns { success, error }
  const signup = useCallback(({ name, email, password }) => {
    const users = getUsers();
    const exists = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (exists) {
      return { success: false, error: 'An account with this email already exists.' };
    }

    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      // NOTE: storing plain password only for this localStorage demo.
      // In a real app, never store plain-text passwords.
      password,
      createdAt: new Date().toISOString(),
      avatar: name.trim().split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2),
    };

    saveUsers([...users, newUser]);

    const sessionUser = { id: newUser.id, name: newUser.name, email: newUser.email, avatar: newUser.avatar };
    saveSession(sessionUser);
    setUser(sessionUser);

    return { success: true };
  }, []);

  // Login — returns { success, error }
  const login = useCallback(({ email, password }) => {
    const users = getUsers();
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    );

    if (!found) {
      return { success: false, error: 'Incorrect email or password.' };
    }

    const sessionUser = { id: found.id, name: found.name, email: found.email, avatar: found.avatar };
    saveSession(sessionUser);
    setUser(sessionUser);

    return { success: true };
  }, []);

  // Logout
  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  return { user, signup, login, logout };
}
