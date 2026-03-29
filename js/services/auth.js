import { getState, setState } from '../state.js';
import { generateId } from '../utils/format.js';

export function signup({ name, email, password, organization, role }) {
  const user = {
    id: generateId(),
    name,
    email,
    organization,
    role,
    createdAt: new Date().toISOString()
  };
  setState('user', user);
  return user;
}

export function login({ email, password }) {
  const user = getState('user');
  if (user && user.email === email) {
    return user;
  }
  // Mock: accept any login and create user
  const newUser = {
    id: generateId(),
    name: email.split('@')[0],
    email,
    organization: 'Research Lab',
    role: 'Researcher',
    createdAt: new Date().toISOString()
  };
  setState('user', newUser);
  return newUser;
}

export function logout() {
  setState('user', null);
}

export function isAuthenticated() {
  return getState('user') !== null;
}

export function requireAuth() {
  if (!isAuthenticated()) {
    window.location.hash = '#/login';
    return false;
  }
  return true;
}
