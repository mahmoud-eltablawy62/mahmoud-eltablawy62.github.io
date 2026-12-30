// ==========================================================================
// Mahmoud Eltablawy — Portfolio Interactive Behaviors
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ------------------------------------------------------------------------
  // 1. Ambient Cursor Glow (Desktop / Pointer devices)
  // ------------------------------------------------------------------------
  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      cursorGlow.style.opacity = '1';
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
    document.addEventListener('mouseleave', () => {
      cursorGlow.style.opacity = '0';
    });
  }

  // ------------------------------------------------------------------------
  // 2. Scroll Progress Bar, Navbar State & Active Nav Links
  // ------------------------------------------------------------------------
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) scrollProgress.style.width = `${progress}%`;
    if (navbar) navbar.classList.toggle('scrolled', scrollTop > 30);

    // Highlight current section
    let currentId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 140;
      if (scrollTop >= top) currentId = sec.getAttribute('id');
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ------------------------------------------------------------------------
  // 3. Mobile Menu Toggle
  // ------------------------------------------------------------------------
  const menuToggle = document.getElementById('menuToggle');
  const navLinksContainer = document.getElementById('navLinks');

  if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinksContainer.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 4. Typing Effect in Hero
  // ------------------------------------------------------------------------
  const typingEl = document.getElementById('typingText');
  const phrases = [
    'Clean Architecture & FinTech Systems',
    'High-Concurrency SQL & MySQL',
    'Distributed .NET 8 Microservices',
    'Real-Time WebSockets & APIs'
  ];

  if (typingEl) {
    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let isDeleting = true;

    const tick = () => {
      const current = phrases[phraseIdx];
      if (isDeleting) {
        charIdx--;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          setTimeout(tick, 350);
          return;
        }
        setTimeout(tick, 32);
      } else {
        charIdx++;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          isDeleting = true;
          setTimeout(tick, 2200);
          return;
        }
        setTimeout(tick, 55);
      }
    };

    setTimeout(tick, 2400);
  }

  // ------------------------------------------------------------------------
  // 5. Interactive Terminal Tabs
  // ------------------------------------------------------------------------
  const tabs = document.querySelectorAll('.t-tab');
  const codeBlocks = document.querySelectorAll('.code-block');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      codeBlocks.forEach((block) => {
        block.classList.toggle('active', block.id === `tab-${target}`);
      });
    });
  });

  // ------------------------------------------------------------------------
  // 6. Scroll Reveal & Animated Metric Counters
  // ------------------------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.target);
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const duration = 1300;
        const start = performance.now();

        const update = (now) => {
          const elapsed = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - elapsed, 3);
          const val = (target * eased).toFixed(decimals);
          el.textContent = val;
          if (elapsed < 1) {
            requestAnimationFrame(update);
          } else {
            el.textContent = target.toFixed(decimals);
          }
        };

        requestAnimationFrame(update);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((c) => counterObserver.observe(c));

  // ------------------------------------------------------------------------
  // 7. Subtle Magnetic Hover on Primary Buttons
  // ------------------------------------------------------------------------
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.14}px, ${y * 0.14}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // ------------------------------------------------------------------------
  // 8. Toast Notification & Copy-to-Clipboard
  // ------------------------------------------------------------------------
  const toast = document.getElementById('toast');
  let toastTimer;

  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  };

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast(`Contact: ${text}`);
      }
    });
  });

  // ------------------------------------------------------------------------
  // 9. Contact Form Handler (mailto fallback + confirmation)
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:mahmoudeltablawy702@gmail.com?subject=${subject}&body=${body}`;

      showToast('Opening your email client to send message...');
      contactForm.reset();
    });
  }
});
