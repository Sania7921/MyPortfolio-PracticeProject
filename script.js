// Enable optional scroll animations only when JavaScript is available.
document.documentElement.classList.add('js');

// Mobile navigation: open, close, and update accessibility labels.
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
function closeMenu() {
  navLinks.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation menu');
}
menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => {
  if (!event.target.closest('.nav')) closeMenu();
});

// Show sections gently as they enter the viewport.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}

// Contact form: client-side validation only (no email is sent).
const form = document.querySelector('#contact-form');
const feedback = document.querySelector('#form-feedback');
const fields = ['name', 'email', 'message'];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function validateField(id) {
  const input = document.getElementById(id);
  const value = input.value.trim();
  let error = '';
  if (!value) error = `Please enter your ${id}.`;
  else if (id === 'name' && value.length < 2) error = 'Name must be at least 2 characters.';
  else if (id === 'email' && !emailPattern.test(value)) error = 'Enter a valid email address.';
  else if (id === 'message' && value.length < 10) error = 'Message must be at least 10 characters.';
  document.getElementById(`${id}-error`).textContent = error;
  input.setAttribute('aria-invalid', String(Boolean(error)));
  input.setAttribute('aria-describedby', `${id}-error`);
  return !error;
}
fields.forEach(id => document.getElementById(id).addEventListener('blur', () => validateField(id)));
fields.forEach(id => document.getElementById(id).addEventListener('input', () => {
  if (document.getElementById(id).getAttribute('aria-invalid') === 'true') validateField(id);
  feedback.textContent = '';
}));
form.addEventListener('submit', event => {
  event.preventDefault();
  const results = fields.map(validateField);
  const valid = results.every(Boolean);
  feedback.classList.toggle('success', valid);
  feedback.textContent = valid
    ? 'Your message looks good! This demo does not send emails yet. Connect a form service to enable delivery.'
    : 'Please correct the highlighted fields.';
  if (!valid) document.getElementById(fields[results.indexOf(false)]).focus();
});

// Keep the footer year current.
document.getElementById('year').textContent = new Date().getFullYear();
