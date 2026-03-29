export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePassword(password) {
  return password.length >= 8;
}

export function validateRequired(value) {
  return value.trim().length > 0;
}

export function validateForm(fields) {
  const errors = {};
  for (const [name, { value, rules }] of Object.entries(fields)) {
    for (const rule of rules) {
      if (rule.type === 'required' && !validateRequired(value)) {
        errors[name] = rule.message || 'This field is required';
        break;
      }
      if (rule.type === 'email' && !validateEmail(value)) {
        errors[name] = rule.message || 'Invalid email address';
        break;
      }
      if (rule.type === 'minLength' && value.length < rule.value) {
        errors[name] = rule.message || `Minimum ${rule.value} characters`;
        break;
      }
      if (rule.type === 'match' && value !== rule.value) {
        errors[name] = rule.message || 'Fields do not match';
        break;
      }
    }
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
