document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Typing animation in hero code block ---------- */
  const typedNameEl = document.getElementById('typedName');
  const nameToType = 'Kalavani A';
  if (typedNameEl) {
    let i = 0;
    const typeSpeed = 110;
    function typeChar() {
      if (i <= nameToType.length) {
        typedNameEl.textContent = nameToType.slice(0, i);
        i++;
        setTimeout(typeChar, typeSpeed);
      }
    }
    setTimeout(typeChar, 500);
  }

  /* ---------- Navbar: scrolled state + active link highlight ---------- */
  const nav = document.getElementById('mainNav');
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  function onScroll() {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    let currentId = '';
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom >= 120) {
        currentId = sec.getAttribute('id');
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });

    // back to top button
    if (backToTop) {
      backToTop.classList.toggle('show', window.scrollY > 500);
    }
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  // collapse mobile menu after clicking a link
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const collapseEl = document.getElementById('navMenu');
      if (collapseEl && collapseEl.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(collapseEl);
        bsCollapse.hide();
      }
    });
  });

  /* ---------- Editor tabs in hero: click to switch active tab + scroll ---------- */
  const editorTabs = document.querySelectorAll('.editor-tab[data-target]');
  editorTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetSelector = tab.getAttribute('data-target');
      const targetEl = document.querySelector(targetSelector);
      editorTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---------- Cursor glow follow ---------- */
  const glow = document.getElementById('cursorGlow');
  if (glow && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    '.about-card, .lead-text, .stat-card, .package-json-card, .skill-chip, ' +
    '.internship-card, .project-card, .terminal-window, .section-head'
  );
  revealTargets.forEach((el) => el.setAttribute('data-reveal', ''));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealTargets.forEach((el) => io.observe(el));

  /* ---------- Internship progress bar animate on view ---------- */
  const progressFill = document.querySelector('.progress-fill');
  if (progressFill) {
    const targetWidth = progressFill.style.width;
    progressFill.style.width = '0%';
    const progressIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            progressFill.style.width = targetWidth;
            progressIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    progressIO.observe(progressFill);
  }

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Contact form (client-side only) ---------- */
  const form = document.getElementById('contactForm');
  const formResult = document.getElementById('formResult');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('nameInput');
      const emailInput = document.getElementById('emailInput');
      const messageInput = document.getElementById('messageInput');

      const isValid = form.checkValidity();
      form.classList.toggle('was-validated-custom', true);

      if (!isValid) {
        formResult.textContent = '✗ Please fill in every field correctly before sending.';
        formResult.style.color = '#ff8080';
        return;
      }

      // NOTE: This form is front-end only. To actually deliver messages,
      // connect it to a small Express.js backend, e.g.:
      //
      // app.post('/contact', (req, res) => {
      //   const { name, email, message } = req.body;
      //   // send email via nodemailer, save to DB, etc.
      //   res.json({ success: true });
      // });
      //
      // and replace the block below with a fetch('/contact', { method: 'POST', ... }) call.

      formResult.style.color = '#7ee787';
      formResult.textContent = `✓ Thanks ${nameInput.value.split(' ')[0]}! Your message is ready — connect a backend (Express.js) to deliver it automatically.`;

      form.reset();
      form.classList.remove('was-validated-custom');
    });
  }

});
