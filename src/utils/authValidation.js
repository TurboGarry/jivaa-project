export function validatePassword(password) {
  if (password.length < 8) return "Use at least 8 characters.";
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) return "Use uppercase, lowercase, and a number.";
  return "";
}

export function validateRegistration(form) {
  const errors = {};
  if (!form.fullName.trim()) errors.fullName = "Enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Enter a valid email address.";
  if (!/^\d{10}$/.test(form.mobile.replace(/\D/g, ""))) errors.mobile = "Enter a valid 10-digit mobile number.";
  const passwordError = validatePassword(form.password);
  if (passwordError) errors.password = passwordError;
  if (form.password !== form.confirmPassword) errors.confirmPassword = "Passwords do not match.";
  if (!form.terms) errors.terms = "Accept the Terms and Privacy Policy to continue.";
  return errors;
}
