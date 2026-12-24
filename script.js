(() => {
  'use strict';

  /* ---------------- CASE STUDY DATA (real DesiCode Studio projects) ---------------- */
  const CASES = {
    ganith: {
      title: '[01 GANITH 2026]',
      liveUrl: 'https://ganith2k26.antideploy.app/#hero',
      desc: 'Our very first live client project: the official event website for GANITH 2026 — The Elementals: The Cosmic Synthesis, organized by the Mathematics and Statistics Association (MSA), Pillai College of Arts, Commerce & Science (PCACS), New Panvel.',
      specs: [
        { label: '[Client]', value: 'MSA, PCACS (New Panvel)' },
        { label: '[Type]', value: 'College Fest / Event Website' },
        { label: '[Dates]', value: 'Dec 17–18, 2026 (2 Days)' },
        { label: '[Highlights]', value: 'Three.js 3D WebGL, 8 Grand Events, 5 Elementals' }
      ],
      gallery: [
        {
          type: 'img',
          src: 'assets/work-ganith2k26.png',
          alt: 'GANITH 2026 desktop hero showcasing Three.js cosmic synthesis'
        },
        {
          type: 'card',
          heading: 'Interactive 3D Cosmic Synthesis',
          text: 'Built around five elemental forces — Akash, Vayu, Agni, Jal, and Prithvi — pairing a Three.js WebGL backdrop with the 2-day festival schedule, 8 grand events, venue guide, FAQ, and contact flow.'
        },
        {
          type: 'img',
          src: 'assets/work-ganith2k26-mobile.png',
          alt: 'GANITH 2026 mobile preview'
        }
      ]
    },
    chai: {
      title: '[02 Royal Chai Café]',
      desc: 'A warm, minimalist digital menu and table-booking landing page crafted for a local café, combining amber editorial aesthetics with fast mobile browsing and one-click WhatsApp reservations.',
      specs: [
        { label: '[Category]', value: 'Cafe & Restaurant' },
        { label: '[Focus]', value: 'Menu & WhatsApp Booking' },
        { label: '[Deliverables]', value: 'Landing Page, Booking Flow, Mobile UI' },
        { label: '[Performance]', value: 'Sub-1.5s Load · Mobile-First' }
      ],
      gallery: [
        {
          type: 'img',
          src: 'assets/work-chai.jpg',
          alt: 'Royal Chai Café editorial masala chai visual'
        },
        {
          type: 'card',
          heading: 'WhatsApp Reservation Flow',
          text: 'Designed for Indian cafe-goers browsing on mobile phones: tap a signature blend, view prices cleanly, and confirm a booking directly via WhatsApp with zero checkout friction.'
        },
        {
          type: 'img',
          src: 'assets/hero-dev-studio.jpg',
          alt: 'Designer refining warm mobile interface in studio'
        }
      ]
    },
    gym: {
      title: '[03 FitIndia Gym]',
      desc: 'An energetic, high-contrast fitness showcase featuring live class schedules, transparent membership tiers, an interactive BMI calculator, and high-converting lead capture forms.',
      specs: [
        { label: '[Category]', value: 'Fitness & Wellness' },
        { label: '[Focus]', value: 'UI Design & Lead Capture' },
        { label: '[Deliverables]', value: 'Class Schedules, Tiers, BMI Calculator' },
        { label: '[Performance]', value: 'Mobile-First · Fast 4G/3G Ready' }
      ],
      gallery: [
        {
          type: 'img',
          src: 'assets/work-gym.jpg',
          alt: 'FitIndia Gym kinetic training visual'
        },
        {
          type: 'card',
          heading: 'Built for Membership Signups',
          text: 'Clear tier comparison, bold motion hierarchy, and direct contact hooks help local studios convert casual visitors into trial sessions smoothly on any screen size.'
        },
        {
          type: 'img',
          src: 'assets/metric-silhouette.jpg',
          alt: 'High-contrast dark studio focus visual'
        }
      ]
    },
    bazaar: {
      title: '[04 Aapka Bazaar]',
      desc: 'A super-fast neighborhood grocery catalog built for everyday shoppers, pairing clean category filtering and real-time stock indicators with seamless WhatsApp ordering.',
      specs: [
        { label: '[Category]', value: 'Grocery & Retail' },
        { label: '[Focus]', value: 'Product Catalog & Ordering' },
        { label: '[Deliverables]', value: 'Inventory Grid, Filters, WhatsApp Links' },
        { label: '[Performance]', value: 'Lightweight · 3G/4G Optimized' }
      ],
      gallery: [
        {
          type: 'img',
          src: 'assets/work-bazaar.jpg',
          alt: 'Aapka Bazaar fresh grocery produce showcase'
        },
        {
          type: 'card',
          heading: 'One-Click Local Commerce',
          text: 'Shoppers search essentials, verify stock indicators, and send their basket directly to the store owner on WhatsApp — bringing the neighborhood kirana online without complex apps.'
        },
        {
          type: 'img',
          src: 'assets/studio-collab.jpg',
          alt: 'Team reviewing local retail mobile layouts'
        }
      ]
    }
  };

  /* ---------------- HERO PARALLAX + SCRUB ---------------- */
  const header = document.getElementById('siteHeader');
  const heroSection = document.getElementById('home');
  const heroSmokeImg = document.getElementById('heroSmokeImg');
  const scrubFill = document.getElementById('scrubFill');
  const scrubStart = document.getElementById('scrubStart');

  const darkSections = ['home', 'services', 'faq'].map(id => document.getElementById(id)).filter(Boolean);

  function updateHeaderState() {
    const scrollY = window.scrollY;
    header.classList.toggle('is-scrolled', scrollY > 36);
    const probeY = 42;
    const overDark = darkSections.some(sec => {
      const r = sec.getBoundingClientRect();
      return r.top <= probeY && r.bottom >= probeY;
    });
    header.classList.toggle('is-on-light', !overDark);
  }

  let tick = false;
  window.addEventListener('scroll', () => {
    if (!tick) {
      window.requestAnimationFrame(() => {
        updateHeaderState();
        if (heroSmokeImg && window.scrollY < window.innerHeight * 1.2) {
          heroSmokeImg.style.transform = `translate3d(0, ${window.scrollY * 0.18}px, 0) scale(1.04)`;
        }
        tick = false;
      });
      tick = true;
    }
  }, { passive: true });
  updateHeaderState();

  // subtle preview progress interaction
  const miniCards = document.querySelectorAll('.hero-mini-card');
  miniCards.forEach((card, idx) => {
    card.addEventListener('mouseenter', () => {
      if (scrubFill) scrubFill.style.width = `${(idx + 1) * 34 + 28}%`;
      if (scrubStart) scrubStart.textContent = `0${idx + 1}`;
    });
  });

  /* ---------------- MOBILE DRAWER ---------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');

  function setDrawer(open) {
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('modal-open', open);
  }

  menuToggle.addEventListener('click', () => setDrawer(true));
  drawerClose.addEventListener('click', () => setDrawer(false));
  mobileDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setDrawer(false)));

  /* ---------------- SCROLL REVEAL ---------------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.04, rootMargin: '0px 0px -12px 0px' });
  revealEls.forEach(el => revealObs.observe(el));

  function revealPassedElements() {
    const triggerY = window.innerHeight * 0.96;
    revealEls.forEach(el => {
      if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top <= triggerY) {
        el.classList.add('is-visible');
      }
    });
  }
  window.addEventListener('scroll', revealPassedElements, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(() => { updateHeaderState(); revealPassedElements(); }, 120));
  setTimeout(revealPassedElements, 180);

  /* ---------------- SCROLL-LIT HEADINGS ---------------- */
  const scrollLitHeadings = document.querySelectorAll('[data-scroll-lit]');
  scrollLitHeadings.forEach(heading => {
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) {
      if (walker.currentNode.nodeValue.trim().length) {
        textNodes.push(walker.currentNode);
      }
    }
    textNodes.forEach(node => {
      const frag = document.createDocumentFragment();
      const parts = node.nodeValue.split(/(\s+)/);
      parts.forEach(part => {
        if (!part.trim()) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const span = document.createElement('span');
          span.className = 'lit-word';
          span.textContent = part;
          frag.appendChild(span);
        }
      });
      node.parentNode.replaceChild(frag, node);
    });
  });

  function updateScrollLit() {
    const vh = window.innerHeight;
    scrollLitHeadings.forEach(heading => {
      const rect = heading.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (vh * 0.42)));
      const words = heading.querySelectorAll('.lit-word');
      const count = Math.ceil(progress * words.length);
      words.forEach((word, i) => word.classList.toggle('is-lit', i < count));
    });
  }
  window.addEventListener('scroll', updateScrollLit, { passive: true });
  updateScrollLit();

  /* ---------------- SERVICES ACCORDION ---------------- */
  const serviceItems = document.querySelectorAll('#servicesList .service-item');
  serviceItems.forEach(item => {
    const trigger = item.querySelector('.service-trigger');
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      serviceItems.forEach(other => {
        other.classList.remove('is-open');
        other.querySelector('.service-trigger').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------------- PROCESS ACTIVE TILT ---------------- */
  const processCards = document.querySelectorAll('#processGrid .process-card');
  processCards.forEach(card => {
    const activate = () => {
      processCards.forEach(c => c.classList.remove('is-active'));
      card.classList.add('is-active');
    };
    card.addEventListener('mouseenter', activate);
    card.addEventListener('focus', activate);
    card.addEventListener('click', activate);
  });

  /* ---------------- WHY METRIC SWITCHER (existing audit scores) ---------------- */
  const METRICS = [
    {
      title: 'PageSpeed Audit',
      index: '01/03',
      value: '97%',
      desc: 'Average performance score targeting sub-1.5s mobile load times.'
    },
    {
      title: 'SEO Score',
      index: '02/03',
      value: '100%',
      desc: 'Semantic structure, clean meta tags, and search-ready speed from day one.'
    },
    {
      title: 'Accessibility',
      index: '03/03',
      value: '98%',
      desc: 'High contrast typography, mobile-first tap targets, and clean keyboard navigation.'
    }
  ];
  let metricIdx = 0;
  const metricBtn = document.getElementById('metricSwitcher');
  if (metricBtn) {
    metricBtn.addEventListener('click', () => {
      metricIdx = (metricIdx + 1) % METRICS.length;
      const m = METRICS[metricIdx];
      document.getElementById('metricTitle').textContent = m.title;
      document.getElementById('metricIndex').textContent = m.index;
      document.getElementById('metricValue').textContent = m.value;
      document.getElementById('metricDesc').textContent = m.desc;
    });
  }

  /* ---------------- FAQ ACCORDION ---------------- */
  const faqItems = document.querySelectorAll('#faqList .faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach(other => {
        other.classList.remove('is-open');
        other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------------- CASE STUDY SPLIT DRAWER ---------------- */
  const caseModal = document.getElementById('caseModal');
  const caseTitle = document.getElementById('caseTitle');
  const caseDesc = document.getElementById('caseDesc');
  const caseSpecs = document.getElementById('caseSpecs');
  const caseGallery = document.getElementById('caseGallery');
  const caseClose = document.getElementById('caseClose');
  const caseCta = document.getElementById('caseCta');

  function openCase(key) {
    const data = CASES[key];
    if (!data) return;

    caseTitle.textContent = data.title;
    caseDesc.textContent = data.desc;
    caseSpecs.innerHTML = data.specs.map(s => `
      <div class="case-spec-row">
        <dt>${s.label}</dt>
        <dd>${s.value}</dd>
      </div>
    `).join('');

    caseGallery.innerHTML = data.gallery.map(item => {
      if (item.type === 'img') {
        return `<div class="case-shot"><img src="${item.src}" alt="${item.alt}" /></div>`;
      }
      return `<div class="case-highlight-card"><h3>${item.heading}</h3><p>${item.text}</p></div>`;
    }).join('');

    if (data.liveUrl) {
      caseCta.textContent = 'Visit Live Website ↗';
      caseCta.setAttribute('href', data.liveUrl);
      caseCta.setAttribute('target', '_blank');
      caseCta.setAttribute('rel', 'noopener noreferrer');
    } else {
      caseCta.textContent = 'Start Similar Project';
      caseCta.setAttribute('href', '#contact');
      caseCta.removeAttribute('target');
      caseCta.removeAttribute('rel');
    }

    caseModal.scrollTop = 0;
    caseModal.classList.add('is-open');
    caseModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeCase() {
    caseModal.classList.remove('is-open');
    caseModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-case], [data-open-case]').forEach(el => {
    const key = el.dataset.case || el.dataset.openCase;
    el.addEventListener('click', () => openCase(key));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCase(key);
      }
    });
  });

  caseClose.addEventListener('click', closeCase);
  caseCta.addEventListener('click', closeCase);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (caseModal.classList.contains('is-open')) closeCase();
      if (mobileDrawer.classList.contains('is-open')) setDrawer(false);
    }
  });

  /* ---------------- PLAN SELECTION & MAILTO ---------------- */
  let toastTimer = null;
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMessage');

  function showToast(msg) {
    toastMsg.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3400);
  }

  document.querySelectorAll('[data-plan]').forEach(btn => {
    btn.addEventListener('click', () => {
      const plan = btn.dataset.plan;
      const price = btn.dataset.price;
      const subject = encodeURIComponent(`Inquiry for ${plan} - DesiCode Studio`);
      const priceNote = price !== 'Custom Pricing' ? ` (${price})` : '';
      const body = encodeURIComponent(
        `Hello Team DesiCode Studio,\n\nI visited your website and I am interested in the ${plan}${priceNote}.\n\nPlease get back to me with the next steps.\n\nBest Regards`
      );
      window.location.href = `mailto:contact.desicode@gmail.com?subject=${subject}&body=${body}`;
      showToast(`Opening email for ${plan}…`);
    });
  });

  /* ---------------- ACTIVE NAV HIGHLIGHT ---------------- */
  const navLinks = document.querySelectorAll('.nav-pill a');
  const trackedSections = ['work', 'services', 'process', 'pricing'].map(id => document.getElementById(id)).filter(Boolean);
  const navObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('is-current', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  trackedSections.forEach(sec => navObs.observe(sec));
})();
