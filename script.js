/* =============================================
   VENTURE IMAGINATION — FULL SITE SCRIPTS
   ============================================= */

'use strict';
 
const navbarHTML = `
<!-- ══════════════════════════════════
     NAVBAR
══════════════════════════════════ -->
<nav class="navbar" id="navbar">
  <div class="nav-brand">
    <img src="logo.png" alt="Wenzee Logo" class="nav-logo">
    <span>Wenzee</span>
  </div>
  <ul class="nav-links" id="navLinks">
    <li><a href="index.html#home">Home</a></li>
    <li><a href="index.html#about">About Us</a></li>
    <li class="dropdown">
      <a href="javascript:void(0)">Services <i class="fa-solid fa-angle-down" style="font-size:12px"></i></a>
      <ul class="dropdown-menu">
        <li><a href="graphic-design.html">Graphic Design</a></li>
        <li><a href="web-design.html">Web Design</a></li>
        <li><a href="digital-marketing.html">Digital Marketing</a></li>
        <li><a href="video-production.html">Video Production</a></li>
        <li><a href="event-management.html">Event Management</a></li>
      </ul>
    </li>
    <li><a href="index.html#why">Why Us</a></li>
    <li><a href="index.html#portfolio">Portfolio</a></li>
    <li><a href="index.html#process">Our Process</a></li>
    <li><a href="index.html#contact">Contact</a></li>
  </ul>
  <a href="index.html#contact" class="nav-cta">Get a Quote</a>
  <button class="ham-btn" id="hamBtn" aria-label="Menu">
    <span></span><span></span><span></span>
  </button>
</nav>

<!-- Mobile Drawer -->
<div class="mobile-drawer" id="mobileDrawer">
  <ul>
    <li><a href="index.html#home">Home</a></li>
    <li><a href="index.html#about">About Us</a></li>
    <li class="drawer-dropdown">
      <a href="#" id="serviceToggle">Services <i class="fa-solid fa-angle-down"></i></a>
      <ul class="drawer-submenu" id="serviceMenu">
        <li><a href="graphic-design.html">Graphic Design</a></li>
        <li><a href="web-design.html">Web Design</a></li>
        <li><a href="digital-marketing.html">Digital Marketing</a></li>
        <li><a href="video-production.html">Video Production</a></li>
        <li><a href="event-management.html">Event Management</a></li>
      </ul>
    </li>
    <li><a href="index.html#why">Why Us</a></li>
    <li><a href="index.html#portfolio">Portfolio</a></li>
    <li><a href="index.html#process">Our Process</a></li>
    <li><a href="index.html#contact">Contact</a></li>
    <li><a href="index.html#contact" class="drawer-cta">Get a Quote</a></li>
  </ul>
</div>
`;

const minimalHeaderHTML = `
<!-- ══════════════════════════════════
     MINIMAL HEADER
══════════════════════════════════ -->
<header class="min-header" id="minHeader">
  <a href="index.html" class="min-brand">
    <img src="logo.png" alt="Wenzee Logo" class="nav-logo">
    <span>Wenzee</span>
  </a>
  <a href="index.html" class="min-home-btn">
    <i class="fa-solid fa-house"></i> Home
  </a>
</header>
`;
 
const footerHTML = `
<!-- FOOTER -->
<footer class="footer">
  <div class="foot-top">
    <div class="ft-brand">
      <div class="ft-logo-wrap">
        <img src="logo.png" alt="Wenzee Logo" style="height: 36px; width: auto; object-fit: contain;">
        <span>Wenzee</span>
      </div>
      <p class="ft-tagline">Design • Web • Video</p>
      <p class="ft-desc">We create impactful branding, design, and marketing solutions for businesses looking to stand
        out and grow online.</p>
    </div>
 
    <div class="ft-col">
      <h4>Company</h4>
      <ul>
        <li><a href="index.html#home">Home</a></li>
        <li><a href="index.html#about">About Us</a></li>
        <li><a href="index.html#services">Services</a></li>
        <li><a href="index.html#portfolio">Portfolio</a></li>
        <li><a href="index.html#contact">Contact</a></li>
      </ul>
    </div>
 
    <div class="ft-col">
      <h4>Services</h4>
      <ul>
        <li><a href="graphic-design.html">Graphic Design</a></li>
        <li><a href="web-design.html">Web Design</a></li>
        <li><a href="video-production.html">Video Production</a></li>
        <li><a href="digital-marketing.html">Digital Marketing</a></li>
        <li><a href="event-management.html">Event Management</a></li>
      </ul>
    </div>
 
    <div class="ft-col">
      <h4>Follow Us</h4>
      <div class="ft-socials">
        <a href="#"><i class="fab fa-facebook"></i></a>
        <a href="#"><i class="fab fa-instagram"></i></a>
        <a href="#"><i class="fab fa-linkedin-in"></i></a>
        <a href="#"><i class="fab fa-youtube"></i></a>
      </div>
      <div class="ft-newsletter">
        <p>Stay updated</p>
        <div class="nl-row">
          <input type="email" placeholder="Your email">
          <button><i class="fa-solid fa-arrow-right"></i></button>
        </div>
      </div>
    </div>
  </div>
 
  <div class="foot-bottom">
    <span>© 2026 Wenzee. All Rights Reserved.</span>
    <span>Made with <i class="fa-solid fa-heart" style="color:var(--orange)"></i> in Chennai</span>
  </div>
</footer>
`;

/* ── AOS Init ───────────────────────────────── */
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 50
    });
  }
}

/* ── Component Loader ────────────────────────── */
function loadComponents() {
  const path = window.location.pathname;
  const isHome = path === '/' || path.endsWith('index.html') || path === '';
  const isEventPage = path.endsWith('event-management.html');
  const needsFullComponents = isHome || isEventPage;
  
  const components = [
    { id: 'navbar-placeholder', html: needsFullComponents ? navbarHTML : minimalHeaderHTML },
    { id: 'footer-placeholder', html: needsFullComponents ? footerHTML : '' }
  ];
 
  components.forEach(component => {
    const placeholder = document.getElementById(component.id);
    if (placeholder) {
      placeholder.innerHTML = component.html;
    }
  });

  // Initialize logic that depends on loaded components
  if (needsFullComponents) {
    initNavbar();
    initSmoothScroll();
  } else {
    initMinimalHeader();
  }
  
  // Refresh AOS to detect new elements
  if (typeof AOS !== 'undefined') {
    AOS.refresh();
  }
}

/* ── Minimal Header Logic ────────────────────── */
function initMinimalHeader() {
  const minHeader = document.getElementById('minHeader');
  if (!minHeader) return;

  window.addEventListener('scroll', () => {
    minHeader.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ── Navbar Logic ────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // Mobile menu
  const hamBtn = document.getElementById('hamBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (hamBtn && mobileDrawer) {
    const toggleDrawer = (open) => {
      mobileDrawer.classList.toggle('open', open);
      hamBtn.classList.toggle('open', open);
      document.body.classList.toggle('drawer-open', open);
    };

    hamBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('open');
      toggleDrawer(!isOpen);
    });

    document.querySelectorAll('.mobile-drawer a:not(#serviceToggle)').forEach(a =>
      a.addEventListener('click', () => {
        toggleDrawer(false);
      })
    );

    // Close drawer when tapping outside on smaller screens
    document.addEventListener('click', (e) => {
      if (!mobileDrawer.contains(e.target) && !hamBtn.contains(e.target)) {
        toggleDrawer(false);
      }
    });
  }

  // Mobile services dropdown
  const serviceToggle = document.getElementById('serviceToggle');
  const serviceMenu = document.getElementById('serviceMenu');
  if (serviceToggle && serviceMenu) {
    const icon = serviceToggle.querySelector('i');
    if (icon) icon.style.transition = '0.3s';
    
    serviceToggle.addEventListener('click', (e) => {
      e.preventDefault();
      if (serviceMenu.style.display === 'flex') {
        serviceMenu.style.display = 'none';
        if (icon) icon.style.transform = 'rotate(0deg)';
      } else {
        serviceMenu.style.display = 'flex';
        serviceMenu.style.flexDirection = 'column';
        if (icon) icon.style.transform = 'rotate(180deg)';
      }
    });
  }

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a');
  if (sections.length && navItems.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          navItems.forEach(a => {
            // Match hash only for active state
            const href = a.getAttribute('href');
            const hash = href.includes('#') ? '#' + href.split('#')[1] : href;
            a.classList.toggle('active', hash === '#' + e.target.id);
          });
        }
      });
    }, { threshold: 0.4 });
    sections.forEach(s => observer.observe(s));
  }
}

/* ── Smooth Scroll ──────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"], a[href*="index.html#"]').forEach(a =>
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      const hash = href.includes('#') ? '#' + href.split('#')[1] : null;

      if (hash) {
        const target = document.querySelector(hash);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
          // If in mobile drawer, close it
          const mobileDrawer = document.getElementById('mobileDrawer');
          const hamBtn = document.getElementById('hamBtn');
          if (mobileDrawer) mobileDrawer.classList.remove('open');
          if (hamBtn) hamBtn.classList.remove('open');
        }
      }
    })
  );
}

// Start loading components
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initAOS();
    loadComponents();
  });
} else {
  initAOS();
  loadComponents();
}

/* ── Dotted canvas ──────────────────────────── */
(function () {
  const canvas = document.getElementById('dotCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = canvas.parentElement.offsetHeight;
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const spacing = 28, dotR = 1.3;
    const cols = Math.ceil(canvas.width / spacing) + 1;
    const rows = Math.ceil(canvas.height / spacing) + 1;
    const cx = canvas.width / 2, cy = canvas.height / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * spacing, y = r * spacing;
        const dx = (x - cx) / (canvas.width * 0.55);
        const dy = (y - cy) / (canvas.height * 0.55);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const alpha = Math.max(0.05, 0.22 - dist * 0.18);
        ctx.beginPath();
        ctx.arc(x, y, dotR, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(100,70,200,${alpha})`;
        ctx.fill();
      }
    }
  }

  window.addEventListener('resize', resize);
  resize();
})();

/* ══════════════════════════════════════════════
   PANIKO PARALLAX ENGINE
══════════════════════════════════════════════ */
const parallaxItems = [
  { img: document.getElementById('svcBgImg'), speed: 0.3 },
  { img: document.getElementById('whyBgImg'), speed: 0.28 },
  { img: document.getElementById('procBgImg'), speed: 0.32 },
  { img: document.getElementById('aboutImgInner'), speed: 0.22 },
  { img: document.getElementById('aboutFloatImg'), speed: 0.38 },
];

function runParallax() {
  parallaxItems.forEach(({ img, speed }) => {
    if (!img) return;
    const rect = img.closest('section, .about-img-frame, .about-float-img')?.getBoundingClientRect()
      ?? img.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    const delta = (window.innerHeight / 2 - center) * speed;
    img.style.transform = `translateY(${delta}px)`;
  });
}

let isScrolling = false;
window.addEventListener('scroll', () => {
  if (!isScrolling) {
    window.requestAnimationFrame(() => {
      runParallax();
      
      const sy = window.scrollY;
      document.querySelectorAll('.fcard').forEach((c, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        c.style.transform = `translateY(${sy * (0.04 + i * 0.008) * dir}px)`;
      });
      const wrap = document.getElementById('heroIconWrap');
      if (wrap) wrap.style.transform = `translateX(-50%) translateY(${sy * 0.1}px)`;
      
      isScrolling = false;
    });
    isScrolling = true;
  }
}, { passive: true });
runParallax();

/* Hero mouse parallax */
let isMouseMoving = false;
document.addEventListener('mousemove', e => {
  if (!isMouseMoving) {
    window.requestAnimationFrame(() => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;

      document.querySelectorAll('.fcard').forEach((c, i) => {
        const depth = 8 + i * 2;
        c.style.marginLeft = `${dx * depth * 0.4}px`;
      });

      const wi = document.getElementById('heroIconWrap');
      if (wi) { wi.style.marginLeft = `${dx * 10}px`; }
      
      isMouseMoving = false;
    });
    isMouseMoving = true;
  }
});

/* ══════════════════════════════════════════════
   FLOATING CARD ENTRANCE
══════════════════════════════════════════════ */
document.querySelectorAll('.fcard').forEach((card, i) => {
  card.style.opacity = '0';
  setTimeout(() => {
    card.style.transition = 'opacity .6s ease, transform .6s ease';
    card.style.opacity = '1';
  }, 400 + i * 100);
});

/* ══════════════════════════════════════════════
   COUNTER ANIMATION
══════════════════════════════════════════════ */
function animCount(el) {
  const target = +el.dataset.t;
  const dur = 1800;
  const t0 = performance.now();
  (function tick(now) {
    const p = Math.min((now - t0) / dur, 1);
    el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target);
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}

const cntObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sn, .ab-num').forEach(animCount);
      cntObs.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.about-stats, .about-badge').forEach(el => cntObs.observe(el));

/* ══════════════════════════════════════════════
   PROCESS LINE PROGRESS
══════════════════════════════════════════════ */
const procLine = document.querySelector('.proc-line');
if (procLine) {
  const lineObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        procLine.style.setProperty('--prog', '100%');
        lineObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  lineObs.observe(document.querySelector('.proc-steps'));
}

/* ══════════════════════════════════════════════
   PORTFOLIO FILTER
══════════════════════════════════════════════ */
document.querySelectorAll('.ptab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.ptab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.dataset.filter;
    document.querySelectorAll('.port-item').forEach(item => {
      const match = filter === 'all' || item.dataset.cat === filter;
      item.style.transition = 'opacity .35s ease, transform .35s ease';
      if (match) {
        item.style.opacity = '1';
        item.style.transform = 'scale(1)';
        item.style.display = '';
      } else {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.95)';
        setTimeout(() => { if (!match) item.style.display = 'none'; }, 350);
      }
    });
  });
});

/* ══════════════════════════════════════════════
   SERVICE CARD TILT
══════════════════════════════════════════════ */
document.querySelectorAll('.svc-card').forEach(card => {
  const shine = document.createElement('div');
  shine.style.cssText = 'position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.07) 0%,transparent 60%);';
  card.appendChild(shine);

  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const tx = ((y - r.height / 2) / r.height) * 4;
    const ty = ((r.width / 2 - x) / r.width) * 4;
    card.style.transform = `perspective(700px) rotateX(${tx}deg) rotateY(${ty}deg) scale(1.01)`;
    card.style.transition = 'transform .05s';
    shine.style.opacity = '1';
    shine.style.setProperty('--mx', ((x / r.width) * 100) + '%');
    shine.style.setProperty('--my', ((y / r.height) * 100) + '%');
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform .45s ease, background .3s';
    shine.style.opacity = '0';
  });
});

/* ── Contact form WhatsApp Integration ──────────────── */
const sendMessageBtn = document.getElementById('sendMessageBtn');
if (sendMessageBtn) {
  sendMessageBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const name = document.getElementById('userName')?.value || 'Not provided';
    const email = document.getElementById('userEmail')?.value || 'Not provided';
    const phone = document.getElementById('userPhone')?.value || 'Not provided';
    const message = document.getElementById('userMessage')?.value || 'No message';

    const formattedMessage = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`;
    const encodedMessage = encodeURIComponent(formattedMessage);
    const whatsappNumber = '917708796480';
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    const originalContent = sendMessageBtn.innerHTML;
    sendMessageBtn.innerHTML = '✓ Redirecting to WhatsApp... <i class="fa-solid fa-check"></i>';
    sendMessageBtn.style.background = '#22c55e';

    setTimeout(() => {
      window.open(whatsappURL, '_blank');
      sendMessageBtn.innerHTML = originalContent;
      sendMessageBtn.style.background = '';
    }, 1000);
  });
}

const counters = document.querySelectorAll('.sn');
let started = false;

function startCounting() {
  if (started) return;
  started = true;

  counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    let count = 0;
    let speed = target / 60;
    const symbol = counter.querySelector("b")?.textContent || "";

    function update() {
      count += speed;
      if (count < target) {
        counter.innerHTML = Math.floor(count) + "<b>" + symbol + "</b>";
        requestAnimationFrame(update);
      } else {
        counter.innerHTML = target + "<b>" + symbol + "</b>";
      }
    }
    update();
  });
}

window.addEventListener("scroll", () => {
  const stats = document.querySelector(".gd-stats");
  if (!stats) return;
  const pos = stats.getBoundingClientRect().top;
  if (pos < window.innerHeight - 100) {
    startCounting();
  }
});

/* ══════════════════════════════════════════════
   FAQ ACCORDION
══════════════════════════════════════════════ */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

/* ══════════════════════════════════════════════
   GLOBAL CONTACT WIDGET (EXPANDABLE)
══════════════════════════════════════════════ */
(function () {
  const contactHTML = `
    <div class="contact-widget-container">
      <div id="contactMenu" class="contact-menu">
        <a href="tel:+917871764601" class="contact-btn call" aria-label="Call Us">
          <i class="fa-solid fa-phone"></i>
        </a>
        <a href="https://wa.me/917871764601" target="_blank" class="contact-btn whatsapp" aria-label="WhatsApp">
          <i class="fa-brands fa-whatsapp"></i>
        </a>
        <a href="mailto:hello@wenzee.in" class="contact-btn email" aria-label="Email Us">
          <i class="fa-solid fa-envelope"></i>
        </a>
      </div>
      <button id="contactTrigger" class="contact-trigger" aria-label="Toggle Contact Menu">
        <i class="fa-solid fa-comment main-icon"></i>
        <i class="fa-solid fa-xmark close-icon"></i>
      </button>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', contactHTML);

  const trigger = document.getElementById('contactTrigger');
  const menu = document.getElementById('contactMenu');

  if (!trigger || !menu) return;

  function toggleMenu() {
    menu.classList.toggle('show');
    trigger.classList.toggle('active');
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.contact-widget-container')) {
      if (menu.classList.contains('show')) {
        toggleMenu();
      }
    }
  });
})();

/* ══════════════════════════════════════════════
   PREMIUM SERVICES MODAL LOGIC
══════════════════════════════════════════════ */
const serviceData = {
  'web-design': {
    title: 'Precision Web Engineering',
    price: '$2,499+',
    desc: 'Beyond aesthetics, we build high-performance digital engines. Our web design process integrates advanced UI/UX principles with lightning-fast architecture to ensure your brand dominates the digital landscape.',
    features: [
      'Next-Gen Responsive Architecture',
      'Cognitive UI/UX Flow Optimization',
      'Core Web Vitals Perfection',
      'Custom API & Headless CMS Integration',
      'Advanced Interaction Design'
    ],
    timeline: '4-6 Weeks',
    installment: 'Flexible Phased Payments (30/40/30)'
  },
  'digital-marketing': {
    title: 'AI-Driven Growth Marketing',
    price: '$1,200/mo',
    desc: 'Scale your reach with precision-targeted campaigns. We leverage advanced analytics and AI-driven insights to minimize spend while maximizing conversion and brand resonance across all platforms.',
    features: [
      'Hyper-Targeted Acquisition Strategy',
      'Predictive Conversion Optimization',
      'Omnichannel Content Symphony',
      'Advanced Data Attribution Modeling',
      'Real-Time Performance Dashboard'
    ],
    timeline: 'Scale Optimized',
    installment: 'Performance-Tiered Monthly Subscriptions'
  },
  'graphic-design': {
    title: 'Visual Identity & Brand Systems',
    price: '$899+',
    desc: 'We don\'t just design logos; we architect visual languages. Our branding systems are built to be timeless, scalable, and deeply resonant with your core mission and audience.',
    features: [
      'Strategic Brand Component Systems',
      'Emotional Color & Type Theory',
      'Multi-Platform Asset Ecosystem',
      'Cinematic Motion Brand Guidelines',
      'Interactive Design Language'
    ],
    timeline: '2-3 Weeks',
    installment: 'Classic Branding Packages Available'
  },
  'video-production': {
    title: 'Cinematic Narrative Production',
    price: '$2,999+',
    desc: 'Tell your story through a cinematic lens. Our production team delivers high-fidelity video content that captures attention and drives emotional engagement at an elite level.',
    features: [
      '4K/8K Cinematic Brand Stories',
      'Advanced Post-Production & Color Grading',
      'Dynamic Motion Graphics & VFX',
      'Strategic Distribution Strategy',
      'Aerial & specialized Cinematography'
    ],
    timeline: '3-5 Weeks',
    installment: 'Production Milestone Scheduling'
  },
  'event-management': {
    title: 'Experiential Event Architecture',
    price: 'Bespoke Quote',
    desc: 'Transform your corporate presence into an immersive experience. We handle end-to-end event architecture, from conceptual stands to fully integrated tech-driven exhibitions.',
    features: [
      'Immersive Booth & Stand Design',
      'End-to-End Operational Logistics',
      'Interactive Tech & AV Integration',
      'Strategic Audience Flow Engineering',
      'Post-Event Engagement Systems'
    ],
    timeline: 'Strategic Timeline',
    installment: 'Project-Based Milestones'
  },
  'branding-solutions': {
    title: 'Strategic Brand Innovation',
    price: '$1,899+',
    desc: 'Define your voice in a crowded market. Our branding solutions are deep-dive strategic efforts that establish your market position and build long-term equity through consistent innovation.',
    features: [
      'Market Position & Equity Analysis',
      'Voice, Tone & Narrative Frameworks',
      'Scalable Design System Development',
      'Internal & External Brand Alignment',
      'Long-Term Brand Growth Consulting'
    ],
    timeline: '6-8 Weeks',
    installment: 'Phased Strategy & Delivery Payments'
  }
};

function initServiceModal() {
  const modal = document.getElementById('serviceModal');
  const cards = document.querySelectorAll('.p-card');
  const closeBtn = document.getElementById('closeModal');

  if (!modal || !cards.length || !closeBtn) return;

  const modalTitle = document.getElementById('modalTitle');
  const modalPrice = document.getElementById('modalPrice');
  const modalDesc = document.getElementById('modalDesc');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalTimeline = document.getElementById('modalTimeline');
  const modalInstallment = document.getElementById('modalInstallment');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const serviceId = card.getAttribute('data-service');
      const data = serviceData[serviceId];

      if (data) {
        modalTitle.textContent = data.title;
        modalPrice.textContent = data.price;
        modalDesc.textContent = data.desc;
        modalTimeline.textContent = data.timeline;
        modalInstallment.textContent = data.installment;

        // Clear and populate features
        modalFeatures.innerHTML = '';
        data.features.forEach(feat => {
          const li = document.createElement('li');
          li.textContent = feat;
          modalFeatures.appendChild(li);
        });

        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop scrolling
      }
    });
  });

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Resume scrolling
  };

  closeBtn.addEventListener('click', closeModal);

  // Close on outside click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  initServiceModal();
});
// If DOM already loaded (e.g. from loadComponents timing), run it
if (document.readyState !== 'loading') {
  initServiceModal();
}


