/* ================================================
   BALAJI M — PORTFOLIO JAVASCRIPT
   ================================================ */

// ---- Typed Text Effect ----
const typedTexts = [
  'AI Full Stack Engineer',
  'Python Developer',
  'Agentic AI Developer',
  'LangChain & RAG Specialist',
  'React.js & FastAPI Expert',
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 120;
let deletingDelay = 60;
let pauseDelay = 2000;

function typeText() {
  const typedEl = document.getElementById('typed');
  if (!typedEl) return;

  const current = typedTexts[textIndex];

  if (!isDeleting) {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeText, pauseDelay);
      return;
    }
  } else {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % typedTexts.length;
    }
  }

  setTimeout(typeText, isDeleting ? deletingDelay : typingDelay);
}

// ---- Scroll Progress Bar ----
function updateProgressBar() {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  bar.style.width = progress + '%';
}

// ---- Navbar Scroll Behavior ----
function handleNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// ---- Active Nav Link Highlighting ----
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionBottom = sectionTop + section.offsetHeight;
    if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

// ---- Scroll Reveal Animations ----
function setupScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay based on position in its parent
        const siblings = Array.from(entry.target.parentElement.children).filter(c =>
          c.classList.contains('reveal') || c.classList.contains('reveal-left') || c.classList.contains('reveal-right')
        );
        const index = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = (index * 80) + 'ms';
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
}

// ---- Mobile Nav Toggle ----
function setupMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !toggle.contains(e.target)) {
      toggle.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

// ---- Back to Top ----
function setupBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---- Smooth Scroll for nav links ----
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ---- Contact Form Handler ----
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('contact-send-btn');
  const name = document.getElementById('contact-name').value;
  const email = document.getElementById('contact-email-field').value;
  const subject = document.getElementById('contact-subject').value;
  const message = document.getElementById('contact-message').value;

  // Open mail client
  const mailtoLink = `mailto:balajikrishna44589@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Hi Balaji,\n\nMy name is ${name} (${email}).\n\n${message}`)}`;

  window.location.href = mailtoLink;

  // Feedback
  if (btn) {
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
    btn.style.background = 'linear-gradient(135deg, #34d399, #059669)';
    setTimeout(() => {
      btn.innerHTML = original;
      btn.style.background = '';
    }, 3000);
  }
}

// ---- Skill Pill Hover Glow ----
function addSkillPillInteractivity() {
  document.querySelectorAll('.skill-pill').forEach(pill => {
    pill.addEventListener('mouseenter', function () {
      this.style.boxShadow = '0 0 12px rgba(56,189,248,0.4)';
    });
    pill.addEventListener('mouseleave', function () {
      this.style.boxShadow = '';
    });
  });
}

// ---- Parallax Hero Orbs ----
function setupParallax() {
  const orb1 = document.querySelector('#hero .orb-1');
  const orb2 = document.querySelector('#hero .orb-2');

  window.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;

    const x = (clientX / innerWidth - 0.5) * 30;
    const y = (clientY / innerHeight - 0.5) * 30;

    if (orb1) orb1.style.transform = `translate(${x}px, ${y}px)`;
    if (orb2) orb2.style.transform = `translate(${-x}px, ${-y}px)`;
  });
}

// ---- Cursor Glow on Cards ----
function setupCardCursorGlow() {
  document.querySelectorAll('.project-card, .skill-category, .exp-card, .edu-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', x + '%');
      card.style.setProperty('--mouse-y', y + '%');
    });
  });
}

// ---- Counter Animation for Stats ----
function animateCounter(el, target, duration = 1500) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const update = () => {
    current += increment;
    if (current >= target) {
      el.textContent = target % 1 !== 0 ? target.toFixed(1) : target;
      return;
    }
    el.textContent = current % 1 !== 0 ? current.toFixed(1) : Math.floor(current);
    requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

function setupStatCounters() {
  const statEls = document.querySelectorAll('.stat-number');
  const targets = [3.7, 5, 3, 15];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target, targets[i]);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statEls.forEach(el => observer.observe(el));
}

// ---- Main Init ----
document.addEventListener('DOMContentLoaded', () => {
  // Start typed text
  setTimeout(typeText, 500);

  // Setup all interactions
  setupScrollReveal();
  setupMobileNav();
  setupBackToTop();
  setupSmoothScroll();
  addSkillPillInteractivity();
  setupParallax();
  setupCardCursorGlow();
  setupStatCounters();

  // Scroll event listeners
  window.addEventListener('scroll', () => {
    updateProgressBar();
    handleNavbarScroll();
    updateActiveNavLink();
  }, { passive: true });

  // Initial calls
  handleNavbarScroll();
  updateActiveNavLink();
});

// ---- Page load animation ----
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});
