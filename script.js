// script.js
// Simple interactive counter demo

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('counterBtn');
  let count = 0;
  btn.addEventListener('click', () => {
    count++;
    btn.textContent = count;
    // Add a tiny ripple effect
    btn.classList.add('clicked');
    setTimeout(() => btn.classList.remove('clicked'), 150);
  });
});
