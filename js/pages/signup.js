import { renderHeader } from '../components/header.js';
import { icons } from '../components/icons.js';
import { signup } from '../services/auth.js';
import { validateForm } from '../utils/validators.js';
import { showToast } from '../components/toast.js';
import { navigate } from '../router.js';

export function render() {
  return `
    ${renderHeader()}
    <div class="auth-page">
      <div class="auth-card" style="max-width:500px">
        <div class="auth-card__logo">
          ${icons.logo}
          <div class="auth-card__logo-text">Primo</div>
        </div>
        <h1 class="auth-card__title">Create your account</h1>
        <p class="auth-card__subtitle">Start detecting bias in your research papers</p>
        <form class="auth-card__form" id="signup-form">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="name">Full name</label>
              <input class="form-input" type="text" id="name" name="name" placeholder="Dr. Jane Smith" required>
              <div class="form-error" id="name-error"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="organization">Organization</label>
              <input class="form-input" type="text" id="organization" name="organization" placeholder="Research Lab Inc.">
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="email">Email address</label>
            <input class="form-input" type="email" id="email" name="email" placeholder="you@research-lab.com" required>
            <div class="form-error" id="email-error"></div>
          </div>
          <div class="form-group">
            <label class="form-label" for="role">Role</label>
            <select class="form-select" id="role" name="role">
              <option value="researcher">Researcher</option>
              <option value="lab_director">Lab Director</option>
              <option value="qa_compliance">QA / Compliance</option>
              <option value="editor">Journal Editor</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="password">Password</label>
              <input class="form-input" type="password" id="password" name="password" placeholder="Min. 8 characters" required>
              <div class="form-error" id="password-error"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="confirm">Confirm password</label>
              <input class="form-input" type="password" id="confirm" name="confirm" placeholder="Repeat password" required>
              <div class="form-error" id="confirm-error"></div>
            </div>
          </div>
          <div class="form-group">
            <label class="checkbox-wrapper">
              <input type="checkbox" name="terms" id="terms" required>
              <span class="checkbox-label">I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></span>
            </label>
            <div class="form-error" id="terms-error"></div>
          </div>
          <button type="submit" class="btn btn--primary auth-card__submit">Create Account</button>
        </form>
        <div class="auth-card__footer">
          Already have an account? <a href="#/login">Log in</a>
        </div>
      </div>
    </div>
  `;
}

export function mount() {
  const form = document.getElementById('signup-form');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const confirm = form.confirm.value;
    const organization = form.organization.value;
    const role = form.role.value;
    const terms = form.terms.checked;

    const { valid, errors } = validateForm({
      name: { value: name, rules: [{ type: 'required', message: 'Name is required' }] },
      email: { value: email, rules: [{ type: 'required' }, { type: 'email' }] },
      password: { value: password, rules: [{ type: 'required' }, { type: 'minLength', value: 8, message: 'Min. 8 characters' }] },
      confirm: { value: confirm, rules: [{ type: 'match', value: password, message: 'Passwords do not match' }] },
    });

    if (!terms) errors.terms = 'You must accept the terms';

    document.getElementById('name-error').textContent = errors.name || '';
    document.getElementById('email-error').textContent = errors.email || '';
    document.getElementById('password-error').textContent = errors.password || '';
    document.getElementById('confirm-error').textContent = errors.confirm || '';
    document.getElementById('terms-error').textContent = errors.terms || '';

    if (valid && !errors.terms) {
      signup({ name, email, password, organization, role });
      showToast('Account created! Welcome to Primo.', 'success');
      navigate('/dashboard');
    }
  });
}
