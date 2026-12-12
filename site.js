const header = document.querySelector('header');
const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));

function highlightSection() {
  const threshold = header.offsetHeight + 40;
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  const index = atBottom ? sections.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= threshold);
  const current = links[Math.max(0, index)];
  for (const link of links) {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

function updateHeader() {
  document.documentElement.style.scrollPaddingTop = header.offsetHeight + 'px';
  highlightSection();
}

updateHeader();
new ResizeObserver(updateHeader).observe(header);
window.addEventListener('scroll', highlightSection, { passive: true });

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
