const menu = document.querySelector('header button');
const nav = document.querySelector('nav');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = () => setMenu(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

// Midnight in Pittsburgh on the first day of CHI. Workshop time is still pending.
const opening = Date.parse('2027-05-10T00:00:00-04:00');
const digits = document.querySelectorAll('[role="timer"] b');

function updateCountdown() {
  const remaining = Math.ceil((opening - Date.now()) / 1000);
  if (remaining <= 0) {
    document.querySelector('.countdown').hidden = true;
    return;
  }
  const units = [remaining / 86400, remaining / 3600 % 24, remaining / 60 % 60, remaining % 60];
  digits.forEach((digit, i) => {
    digit.textContent = String(Math.floor(units[i])).padStart(2, '0');
  });
  setTimeout(updateCountdown, 1000);
}

updateCountdown();
