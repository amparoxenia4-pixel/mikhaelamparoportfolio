/* ============================================================
   MIKHAELA AMPARO — VA PORTFOLIO
   Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── NAVBAR SCROLL EFFECT ─── */
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scrollTop');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    // Navbar shrink
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll-to-top button
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }

    // Active nav link highlight
    highlightActiveNav();

    // Skill bars animation
    animateSkillBars();

    // Section animations
    animateSections();
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ─── MOBILE NAV TOGGLE ─── */
  const navToggle = document.getElementById('navToggle');
  const navLinksList = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navLinksList.classList.toggle('open');
    const spans = navToggle.querySelectorAll('span');
    navLinksList.classList.contains('open')
      ? toggleHamburger(spans, true)
      : toggleHamburger(spans, false);
  });

  // Close mobile nav on link click
  navLinksList.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinksList.classList.remove('open');
      toggleHamburger(navToggle.querySelectorAll('span'), false);
    });
  });

  function toggleHamburger(spans, open) {
    if (open) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  }

  /* ─── SMOOTH SCROLL FOR NAV LINKS ─── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        window.scrollTo({
          top: target.offsetTop - offset,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ─── ACTIVE NAV HIGHLIGHT ─── */
  function highlightActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  /* ─── SKILL BARS ANIMATION ─── */
  let skillsAnimated = false;
  function animateSkillBars() {
    if (skillsAnimated) return;
    const skillsSection = document.getElementById('skills');
    if (!skillsSection) return;
    const sectionTop = skillsSection.offsetTop - window.innerHeight + 100;
    if (window.scrollY >= sectionTop) {
      skillsAnimated = true;
      document.querySelectorAll('.skill-fill').forEach((bar, i) => {
        const width = bar.getAttribute('data-width');
        setTimeout(() => {
          bar.style.width = width + '%';
        }, i * 120);
      });
    }
  }

  /* ─── SECTION ENTRY ANIMATIONS ─── */
  function animateSections() {
    document.querySelectorAll('.animate-up').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        el.classList.add('visible');
      }
    });
  }

  // Add animate-up to cards on page load
  function addAnimateClasses() {
    const animatables = [
      '.service-card', '.tools-category', '.skill-item',
      '.timeline-card', '.achievement-card', '.edu-card'
    ];
    animatables.forEach((sel, gIdx) => {
      document.querySelectorAll(sel).forEach((el, i) => {
        el.classList.add('animate-up');
        el.style.transitionDelay = (i * 80) + 'ms';
      });
    });
  }
  addAnimateClasses();

  /* ─── TABS (SAMPLE WORK) ─── */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(tc => tc.classList.remove('active'));

      btn.classList.add('active');
      const targetContent = document.getElementById('tab-' + target);
      if (targetContent) targetContent.classList.add('active');

      // Re-trigger skill animations if on page
      animateSections();
    });
  });

  /* ─── PHOTO UPLOAD HELPERS (GLOBAL) ─── */
  // These are already defined globally below, but here for clarity

  /* ─── INITIAL TRIGGERS ─── */
  animateSkillBars();
  animateSections();
  highlightActiveNav();

  /* ─── TYPING EFFECT on Cover Subtitle ─── */
  const subtitleEl = document.querySelector('.cover-subtitle');
  if (subtitleEl) {
    const texts = [
      'Detail-Oriented · Patient-Focused · Data & Admin Expert',
      'Remote Healthcare VA · Scheduling & Coordination Expert',
      'Data Entry Specialist · Record Management Professional',
    ];
    let tIdx = 0;
    let charIdx = 0;
    let deleting = false;

    subtitleEl.textContent = '';

    function typeLoop() {
      const current = texts[tIdx];
      if (!deleting) {
        subtitleEl.textContent = current.slice(0, charIdx + 1);
        charIdx++;
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(typeLoop, 2200);
          return;
        }
        setTimeout(typeLoop, 40);
      } else {
        subtitleEl.textContent = current.slice(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          deleting = false;
          tIdx = (tIdx + 1) % texts.length;
          setTimeout(typeLoop, 400);
          return;
        }
        setTimeout(typeLoop, 22);
      }
    }
    setTimeout(typeLoop, 800);
  }

  /* ─── STATS COUNTER ANIMATION ─── */
  function animateCounter(el, target, duration = 1800) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { start = target; clearInterval(timer); }
      el.textContent = Math.floor(start) + (el.dataset.suffix || '');
    }, 16);
  }

  /* ─── HOVER TILT for service cards ─── */
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const tiltX = (y / rect.height) * 6;
      const tiltY = -(x / rect.width) * 6;
      card.style.transform = `translateY(-6px) perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ─── SCROLL REVEAL for timeline ─── */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.animate-up').forEach(el => observer.observe(el));

});

/* ─── PHOTO UPLOAD (GLOBAL FUNCTIONS) ─── */

/**
 * Trigger hidden file input
 */
function triggerUpload(inputId) {
  const input = document.getElementById(inputId);
  if (input) input.click();
}

/**
 * Preview uploaded photo in placeholder
 */
function previewPhoto(input, wrapId) {
  const wrap = document.getElementById(wrapId);
  if (!input.files || !input.files[0]) return;

  const file = input.files[0];
  const reader = new FileReader();

  reader.onload = (e) => {
    // Find the corresponding img element
    const imgId = wrapId.replace('Wrap', 'Img');
    const img = document.getElementById(imgId);
    if (img) {
      img.src = e.target.result;
      wrap.classList.add('has-photo');

      // Show a brief success toast
      showToast('📸 Photo updated successfully!');
    }
  };
  reader.readAsDataURL(file);
}

/**
 * Show toast notification
 */
function showToast(message) {
  // Remove existing toast if any
  const existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.innerHTML = message;
  toast.style.cssText = `
    position: fixed; bottom: 80px; right: 28px; z-index: 9999;
    background: linear-gradient(135deg, #e879a0, #b08968);
    color: #fff; padding: 12px 22px; border-radius: 50px;
    font-family: 'Montserrat', sans-serif; font-size: 0.85rem; font-weight: 600;
    box-shadow: 0 8px 24px rgba(232,121,160,0.4);
    animation: toastIn 0.4s ease forwards;
  `;

  const style = document.createElement('style');
  style.textContent = `
    @keyframes toastIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.4s';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}
