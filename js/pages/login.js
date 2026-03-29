import { renderHeader } from '../components/header.js';
import { icons } from '../components/icons.js';
import { login } from '../services/auth.js';
import { validateForm } from '../utils/validators.js';
import { showToast } from '../components/toast.js';
import { navigate } from '../router.js';

export function render() {
  return `
    ${renderHeader()}
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-card__logo">
          ${icons.logo}
          <div class="auth-card__logo-text">Primo</div>
        </div>
        <h1 class="auth-card__title">Welcome back</h1>
        <p class="auth-card__subtitle">Log in to your bias detection dashboard</p>
        <form class="auth-card__form" id="login-form">
          <div class="form-group">
            <label class="form-label" for="email">Email address</label>
            <input class="form-input" type="email" id="email" name="email" placeholder="you@research-lab.com" required>
            <div class="form-error" id="email-error"></div>
          </div>
          <div class="form-group">
            <label class="form-label" for="password">Password</label>
            <input class="form-input" type="password" id="password" name="password" placeholder="Enter your password" required>
            <div class="form-error" id="password-error"></div>
          </div>
          <div class="auth-card__extras">
            <label class="checkbox-wrapper">
              <input type="checkbox" name="remember">
              <span class="checkbox-label">Remember me</span>
            </label>
            <a href="#" class="auth-card__forgot" id="forgot-link">Forgot password?</a>
          </div>
          <button type="submit" class="btn btn--primary auth-card__submit">Log in</button>
        </form>
        <div class="auth-card__footer">
          Don't have an account? <a href="#/signup">Sign up free</a>
        </div>
      </div>
    </div>
  `;
}

export function mount() {
  const form = document.getElementById('login-form');
  const forgot = document.getElementById('forgot-link');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.email.value;
    const password = form.password.value;

    const { valid, errors } = validateForm({
      email: { value: email, rules: [{ type: 'required' }, { type: 'email' }] },
      password: { value: password, rules: [{ type: 'required' }, { type: 'minLength', value: 8, message: 'Password must be at least 8 characters' }] },
    });

    document.getElementById('email-error').textContent = errors.email || '';
    document.getElementById('password-error').textContent = errors.password || '';

    if (valid) {
      login({ email, password });
      showToast('Welcome back!', 'success');
      navigate('/dashboard');
    }
  });

  forgot.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('Password reset link sent to your email.', 'info');
  });
}
