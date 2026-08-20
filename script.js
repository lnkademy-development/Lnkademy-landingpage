const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});


/* =========================
   MOBILE NAVIGATION
========================= */

const toggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

toggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('mobile');

  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute(
    'aria-label',
    open ? 'Close menu' : 'Open menu'
  );
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('mobile');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  });
});


/* =========================
   COMING SOON MODAL
========================= */

const modal = document.getElementById('comingSoonModal');
const closeBtn = document.getElementById('modalClose');
const toast = document.getElementById('toast');

const form = document.getElementById('notifyForm');
const success = document.getElementById('formSuccess');

const nameInput = document.getElementById('notifyName');
const emailInput = document.getElementById('notifyEmail');


function openModal() {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');

  document.body.style.overflow = 'hidden';

  // Reset form state every time the modal opens
  if (form) {
    form.style.display = 'grid';
  }

  if (success) {
    success.style.display = 'none';
  }

  setTimeout(() => {
    if (nameInput) {
      nameInput.focus();
    }
  }, 80);
}


function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');

  document.body.style.overflow = '';
}


/* =========================
   OPEN MODAL BUTTONS
========================= */

document
  .querySelectorAll('.notify-trigger')
  .forEach((element) => {
    element.addEventListener('click', openModal);
  });


/* =========================
   CLOSE MODAL
========================= */

closeBtn.addEventListener('click', closeModal);

modal
  .querySelector('.modal-backdrop')
  .addEventListener('click', closeModal);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('open')) {
    closeModal();
  }
});


/* =========================
   TOAST
========================= */

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}


/* =========================
   WEB3FORMS SUBMISSION
========================= */

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const submitButton = form.querySelector('button[type="submit"]');

  if (!submitButton) return;

  // Prevent double submission
  submitButton.disabled = true;
  submitButton.dataset.originalText = submitButton.innerHTML;

  submitButton.innerHTML = 'Sending...';

  try {
    const formData = new FormData(form);

    const response = await fetch(form.action, {
      method: 'POST',
      body: formData,
      headers: {
        Accept: 'application/json'
      }
    });

    const result = await response.json();

    if (response.ok && result.success) {

      // Hide form
      form.style.display = 'none';

      // Show success message
      success.style.display = 'block';

      // Clear inputs
      form.reset();

      // Close modal after success
      setTimeout(() => {
        closeModal();

        // Reset UI for next opening
        setTimeout(() => {
          form.style.display = 'grid';
          success.style.display = 'none';

          submitButton.disabled = false;
          submitButton.innerHTML =
            submitButton.dataset.originalText || 'Notify me';
        }, 300);

      }, 2600);

    } else {
      throw new Error(
        result.message || 'Something went wrong.'
      );
    }

  } catch (error) {

    console.error('Web3Forms error:', error);

    showToast(
      'Something went wrong. Please try again.'
    );

    submitButton.disabled = false;

    submitButton.innerHTML =
      submitButton.dataset.originalText || 'Notify me';
  }
});


/* =========================
   SCROLL REVEAL
========================= */

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {

      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        observer.unobserve(entry.target);
      }

    });
  },
  {
    threshold: 0.1
  }
);


document
  .querySelectorAll('.reveal')
  .forEach((element) => {
    observer.observe(element);
  });

  /* =========================================
   LNKademy LAUNCH COUNTDOWN
========================================= */

/*
  CHANGE THIS DATE TO YOUR REAL LAUNCH DATE.

  Format:
  YYYY-MM-DDTHH:MM:SS

  Example:
  August 31, 2026 at 12:00 PM
*/

const launchDate = new Date("2026-09-15T12:00:00+03:00").getTime();

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const countdownElement = document.getElementById("countdown");


function updateCountdown() {

  const now = new Date().getTime();

  const distance = launchDate - now;


  /* Launch date reached */

  if (distance <= 0) {

    countdownElement.innerHTML = `
      <div class="countdown-finished">
        Lnkademy is live.
      </div>
    `;

    return;
  }


  /* Calculate remaining time */

  const days = Math.floor(
    distance / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) /
    (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) /
    (1000 * 60)
  );

  const seconds = Math.floor(
    (distance % (1000 * 60)) /
    1000
  );


  /* Update UI */

  daysElement.textContent = String(days).padStart(2, "0");

  hoursElement.textContent = String(hours).padStart(2, "0");

  minutesElement.textContent = String(minutes).padStart(2, "0");

  secondsElement.textContent = String(seconds).padStart(2, "0");
}


/* Initial update */

updateCountdown();


/* Update every second */

const countdownInterval = setInterval(() => {

  updateCountdown();

  if (new Date().getTime() >= launchDate) {
    clearInterval(countdownInterval);
  }

}, 1000);