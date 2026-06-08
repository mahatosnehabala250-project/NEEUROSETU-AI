/* ============================================
   NeuroSetu - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  // ---- Preloader ----
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    window.addEventListener('load', function() {
      setTimeout(function() {
        preloader.classList.add('hidden');
      }, 1800);
    });
  }

  // ---- Navbar Scroll Effect ----
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // ---- Mobile Menu Toggle ----
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navbarLinks = document.querySelector('.navbar-links');
  const mobileOverlay = document.querySelector('.mobile-overlay');

  if (mobileMenuBtn && navbarLinks) {
    mobileMenuBtn.addEventListener('click', function() {
      mobileMenuBtn.classList.toggle('active');
      navbarLinks.classList.toggle('active');
      if (mobileOverlay) mobileOverlay.classList.toggle('active');
      document.body.style.overflow = navbarLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close on overlay click
    if (mobileOverlay) {
      mobileOverlay.addEventListener('click', function() {
        mobileMenuBtn.classList.remove('active');
        navbarLinks.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    // Close on link click
    navbarLinks.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        mobileMenuBtn.classList.remove('active');
        navbarLinks.classList.remove('active');
        if (mobileOverlay) mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- Scroll Reveal ----
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(function(el) {
      revealObserver.observe(el);
    });
  }

  // ---- Counter Animation ----
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
          entry.target.classList.add('counted');
          const target = parseInt(entry.target.getAttribute('data-counter'));
          const suffix = entry.target.getAttribute('data-suffix') || '';
          const prefix = entry.target.getAttribute('data-prefix') || '';
          const duration = 2000;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(easeOut * target);
            entry.target.textContent = prefix + current + suffix;

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            }
          }

          requestAnimationFrame(updateCounter);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function(counter) {
      counterObserver.observe(counter);
    });
  }

  // ---- Process Line Fill ----
  const processSection = document.querySelector('.section-process');
  if (processSection) {
    const processLineFill = processSection.querySelector('.process-line-fill');
    const steps = processSection.querySelectorAll('.process-step');

    const processObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          if (processLineFill) {
            processLineFill.style.width = '100%';
          }
          steps.forEach(function(step, index) {
            setTimeout(function() {
              step.classList.add('active');
            }, 400 + index * 300);
          });
        }
      });
    }, { threshold: 0.3 });

    processObserver.observe(processSection);
  }

  // ---- Smooth Scroll for Anchor Links ----
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = navbar ? navbar.offsetHeight : 72;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ---- Active Nav Link Highlighting ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-links a').forEach(function(link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---- Service Network Animation ----
  const networkVisual = document.querySelector('.network-visual');
  if (networkVisual) {
    const nodes = networkVisual.querySelectorAll('.network-node:not(.center)');
    let currentNode = 0;

    setInterval(function() {
      nodes.forEach(function(n) { n.classList.remove('active'); });
      nodes[currentNode].classList.add('active');
      currentNode = (currentNode + 1) % nodes.length;
    }, 1500);
  }

  // ---- Modular Grid Animation ----
  const modularGrid = document.querySelector('.modular-grid');
  if (modularGrid) {
    const blocks = modularGrid.querySelectorAll('.modular-block');
    let currentBlock = 0;

    setInterval(function() {
      blocks.forEach(function(b) { b.classList.remove('active'); });
      blocks[currentBlock].classList.add('active');
      currentBlock = (currentBlock + 1) % blocks.length;
    }, 800);
  }

  // ---- Contact Form Handler ----
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you! We will contact you within 2 hours.');
      this.reset();
    });
  }

  // ---- Funnel Dots Animation ----
  const funnelBody = document.querySelector('.funnel-body');
  if (funnelBody) {
    function createFunnelDot() {
      const dot = document.createElement('div');
      dot.className = 'funnel-dot';
      const colors = ['#CBD5E1', '#10B981', '#F59E0B'];
      dot.style.background = colors[Math.floor(Math.random() * colors.length)];
      dot.style.left = (25 + Math.random() * 50) + '%';
      dot.style.animationDuration = (1.5 + Math.random() * 1) + 's';
      funnelBody.appendChild(dot);

      setTimeout(function() {
        dot.remove();
      }, 2500);
    }

    setInterval(createFunnelDot, 300);
  }

  // ---- Floating Nodes Drift Animation ----
  const floatingNodes = document.querySelectorAll('.floating-node');
  floatingNodes.forEach(function(node, index) {
    node.style.animationDelay = (index * 2.5) + 's';
  });

  // ---- Network Lines Positioning ----
  const networkContainer = document.querySelector('.network-visual');
  if (networkContainer) {
    const centerNode = networkContainer.querySelector('.network-node.center');
    const allNodes = networkContainer.querySelectorAll('.network-node');
    const lines = networkContainer.querySelectorAll('.network-line');

    if (centerNode && lines.length > 0) {
      const centerRect = centerNode.getBoundingClientRect();
      const containerRect = networkContainer.getBoundingClientRect();
      const cX = centerRect.left - containerRect.left + centerRect.width / 2;
      const cY = centerRect.top - containerRect.top + centerRect.height / 2;

      lines.forEach(function(line, index) {
        const targetNode = allNodes[index + 1];
        if (targetNode) {
          const tRect = targetNode.getBoundingClientRect();
          const tX = tRect.left - containerRect.left + tRect.width / 2;
          const tY = tRect.top - containerRect.top + tRect.height / 2;
          const length = Math.sqrt(Math.pow(tX - cX, 2) + Math.pow(tY - cY, 2));
          const angle = Math.atan2(tY - cY, tX - cX) * 180 / Math.PI;

          line.style.width = length + 'px';
          line.style.left = cX + 'px';
          line.style.top = cY + 'px';
          line.style.transform = 'rotate(' + angle + 'deg)';
        }
      });
    }
  }
});
