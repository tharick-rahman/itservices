document.addEventListener('DOMContentLoaded', () => {
  // --- Page Loader ---
  const loader = document.querySelector('.loader-wrapper');
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => loader.style.display = 'none', 500);
    }, 500); // 500ms delay for visual effect
  }

  // --- Theme Toggle ---
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;
  const currentTheme = localStorage.getItem('theme') || 'light';
  
  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeIcon) {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      let theme = document.documentElement.getAttribute('data-theme');
      if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        if (themeIcon) {
          themeIcon.classList.remove('fa-sun');
          themeIcon.classList.add('fa-moon');
        }
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        if (themeIcon) {
          themeIcon.classList.remove('fa-moon');
          themeIcon.classList.add('fa-sun');
        }
      }
    });
  }

  // --- Navbar Scroll Effect ---
  const navbar = document.querySelector('.navbar');
  const scrollTopBtn = document.querySelector('.scroll-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      if(navbar) navbar.classList.add('scrolled');
      if(scrollTopBtn) scrollTopBtn.classList.add('show');
    } else {
      if(navbar) navbar.classList.remove('scrolled');
      if(scrollTopBtn) scrollTopBtn.classList.remove('show');
    }
  });

  // --- Hamburger Menu ---
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navOverlay = document.querySelector('.nav-overlay');
  const navLinks = document.querySelectorAll('.nav-link');

  function toggleMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    navOverlay.classList.toggle('active');
    
    // Accessibility
    const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', !isExpanded);
  }

  if (hamburger) hamburger.addEventListener('click', toggleMenu);
  if (navOverlay) navOverlay.addEventListener('click', toggleMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });

  // --- Smooth Scroll for Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        window.scrollTo({
          top: targetElement.offsetTop - 70, // 70px offset for fixed navbar
          behavior: 'smooth'
        });
      }
    });
  });

  // Scroll to Top action
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- Intersection Observer for Animations ---
  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        return;
      }
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    });
  }, revealOptions);

  const reveals = document.querySelectorAll('.reveal, .stagger-container');
  reveals.forEach(reveal => {
    revealObserver.observe(reveal);
  });

  // --- Accordion Logic (FAQ) ---
  const accordions = document.querySelectorAll('.accordion-header');
  accordions.forEach(acc => {
    acc.addEventListener('click', function() {
      // Close other open accordions optionally
      const parent = this.parentElement;
      const isActive = parent.classList.contains('active');
      
      /* Optional: Close all others
      document.querySelectorAll('.accordion-item').forEach(item => {
        item.classList.remove('active');
      });
      */

      if (!isActive) {
        parent.classList.add('active');
      } else {
        parent.classList.remove('active');
      }
    });
  });

  // --- Form Validation (Contact Page) ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      let isValid = true;
      const inputs = this.querySelectorAll('input[required], textarea[required]');
      
      inputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.classList.add('error');
        } else {
          input.classList.remove('error');
        }
      });

      if (isValid) {
        // Show success message
        const btn = this.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent';
        btn.classList.add('success');
        
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.classList.remove('success');
          contactForm.reset();
        }, 3000);
      }
    });

    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
      input.addEventListener('input', function() {
        if (this.value.trim()) {
          this.classList.remove('error');
        }
      });
    });
  }

  // --- Auth & Dashboard Logic ---
  const loginForm = document.getElementById('loginForm');
  const authWrapper = document.getElementById('authWrapper');
  const dashboardWrapper = document.getElementById('dashboardWrapper');
  const logoutBtn = document.getElementById('logoutBtn');
  const roleDisplay = document.getElementById('roleDisplay');

  if (loginForm && dashboardWrapper) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      // Basic validation
      const email = document.getElementById('email').value;
      const pass = document.getElementById('password').value;
      const role = document.getElementById('role').value;
      
      if (email && pass) {
        // Simple mock authentication success
        let btn = this.querySelector('button[type="submit"]');
        let origText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Authenticating...';
        
        setTimeout(() => {
          authWrapper.classList.add('fade-out');
          setTimeout(() => {
            authWrapper.style.display = 'none';
            dashboardWrapper.style.display = 'flex';
            // Trigger animation for dashboard
            dashboardWrapper.classList.add('fade-in');
            
            // Set role dynamically
            if(roleDisplay) {
              roleDisplay.textContent = role === 'admin' ? 'Administrator' : 'Employee';
            }
          }, 300); // match css transition
        }, 1200);
      }
    });

    if (logoutBtn) {
      logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        dashboardWrapper.classList.remove('fade-in');
        dashboardWrapper.classList.add('fade-out');
        
        setTimeout(() => {
          dashboardWrapper.style.display = 'none';
          dashboardWrapper.classList.remove('fade-out');
          authWrapper.style.display = 'flex';
          authWrapper.classList.remove('fade-out');
          authWrapper.classList.add('fade-in');
          loginForm.querySelector('button[type="submit"]').innerHTML = 'Login to Account <i class="fa-solid fa-arrow-right"></i>';
          loginForm.reset();
        }, 300);
      });
    }
  }
  
});
