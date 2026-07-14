document.addEventListener('DOMContentLoaded', () => {

  // ---- AOS Init ----
  AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 60 });

  // ---- Navbar scroll effect ----
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
      backToTop.classList.add('visible');
    } else {
      navbar.classList.remove('scrolled');
      backToTop.classList.remove('visible');
    }
  }, { passive: true });

  // ---- Back to top ----
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ---- Mobile Hamburger menu ----
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // ---- Role cycler typing animation ----
  const roles = [
    'Full-Stack Developer',
    'Java / Spring Boot Developer',
    'Python / Django Developer',
  ];

  const roleText = document.getElementById('role-text');
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 80;
  const deletingSpeed = 45;
  const pauseAfterTyping = 1800;
  const pauseAfterDeleting = 300;

  function typeRole() {
    const current = roles[roleIndex];

    if (!isDeleting) {
      // Typing
      charIndex++;
      roleText.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        // Done typing – pause then delete
        isDeleting = true;
        setTimeout(typeRole, pauseAfterTyping);
        return;
      }
      setTimeout(typeRole, typingSpeed);
    } else {
      // Deleting
      charIndex--;
      roleText.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        // Done deleting – move to next role
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeRole, pauseAfterDeleting);
        return;
      }
      setTimeout(typeRole, deletingSpeed);
    }
  }

  // Start the typer
  typeRole();

  // ---- Floating Particles ----
  const container = document.getElementById('particles');
  const PARTICLE_COUNT = 18;

  function createParticle() {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 5 + 3;           // 3-8px
    const left = Math.random() * 100;              // 0-100%
    const delay = Math.random() * 8;              // 0-8s delay
    const duration = Math.random() * 10 + 10;    // 10-20s

    const colors = ['#6c63ff', '#f72585', '#4cc9f0', '#7b2ff7'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    p.style.cssText = `
      width:${size}px;
      height:${size}px;
      left:${left}%;
      bottom:0;
      background:radial-gradient(circle, ${color}, transparent);
      animation-duration:${duration}s;
      animation-delay:${delay}s;
    `;
    container.appendChild(p);
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    createParticle();
  }

  // ---- Active nav link on scroll ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link-custom');

  function setActiveNav() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active-nav');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active-nav');
      }
    });
  }

  window.addEventListener('scroll', setActiveNav, { passive: true });

  // ---- Smooth close mobile menu when nav link is clicked ----
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  // ---- Certificate lightbox (simple modal) ----
  const certCards = document.querySelectorAll('.cert-card');
  certCards.forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('.cert-img');
      if (!img) return;
      openLightbox(img.src, card.querySelector('.cert-title')?.textContent || '');
    });
  });

  function openLightbox(src, title) {
    // Remove existing
    document.getElementById('cert-lightbox')?.remove();

    const overlay = document.createElement('div');
    overlay.id = 'cert-lightbox';
    overlay.style.cssText = `
      position:fixed;inset:0;background:rgba(0,0,0,.88);
      z-index:9999;display:flex;align-items:center;justify-content:center;
      backdrop-filter:blur(8px);padding:20px;cursor:pointer;
      animation:fadeIn .25s ease;
    `;
    overlay.innerHTML = `
      <div style="max-width:min(800px,90vw);max-height:90vh;overflow:hidden;
                  border-radius:16px;border:2px solid rgba(108,99,255,.4);
                  box-shadow:0 0 60px rgba(108,99,255,.3);
                  animation:fadeInDown .35s ease;background:#111127;">
        <div style="padding:14px 20px;border-bottom:1px solid rgba(108,99,255,.2);
                    display:flex;justify-content:space-between;align-items:center;">
          <span style="color:#fff;font-weight:700;font-family:'Space Grotesk',sans-serif">${title}</span>
          <span style="color:#94a3b8;font-size:1.4rem;cursor:pointer;line-height:1" id="lb-close">&times;</span>
        </div>
        <img src="${src}" alt="${title}"
             style="width:100%;height:auto;max-height:80vh;object-fit:contain;display:block;" />
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target.id === 'lb-close') overlay.remove();
    });
  }

  // ---- Intersection Observer for count-up stats ----
  const statNumbers = document.querySelectorAll('.stat-number');

  function animateCount(el, target, suffix) {
    let start = 0;
    const duration = 1200;
    const step = duration / target;
    const timer = setInterval(() => {
      start++;
      el.textContent = start + suffix;
      if (start >= target) clearInterval(timer);
    }, step);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const raw = el.textContent;
        const num = parseInt(raw);
        const suffix = raw.replace(/\d/g, '');
        el.textContent = '0' + suffix;
        animateCount(el, num, suffix);
        statsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.6 });

  statNumbers.forEach(el => statsObserver.observe(el));

  // ---- EventHub Project Slideshow ----
  const ehImgs = [
    'images/EventHub/EH1.png',
    'images/EventHub/EH3.png',
    'images/EventHub/EH4.png',
    'images/EventHub/EH5.png',
    'images/EventHub/EH6.png',
    'images/EventHub/EH7.png',
    'images/EventHub/EH8.png',
    'images/EventHub/EH9.png'
  ];
  let ehIdx = 0;
  const ehEl = document.getElementById('eventhub-slide');
  if (ehEl) {
    ehEl.style.transition = 'opacity 0.4s ease';
    setInterval(() => {
      ehEl.style.opacity = '0';
      setTimeout(() => {
        ehIdx = (ehIdx + 1) % ehImgs.length;
        ehEl.src = ehImgs[ehIdx];
        ehEl.style.opacity = '1';
      }, 400);
    }, 1500);
  }

});

// Global helper for mobile menu close from HTML onclick
function closeMenu() {
  document.getElementById('mobile-menu')?.classList.remove('open');
  document.getElementById('hamburger')?.classList.remove('open');
}
