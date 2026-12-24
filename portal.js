/**
 * Shared Hub Navigation Injector & Theme Helper
 * Works cleanly on GitHub Pages (relative paths) and local file:// preview
 */
(function () {
  const isSubPage = window.location.pathname.includes('/pages/') ||
    window.location.href.includes('/pages/') ||
    window.location.href.includes('\\pages\\');
  const prefix = isSubPage ? '../' : './';

  const pages = [
    { id: 'home', label: 'হোম হাব', icon: '🏠', href: `${prefix}index.html`, tip: 'সকল মডিউল ও ড্যাশবোর্ড' },
    { id: 'number-system', label: 'সংখ্যা পদ্ধতি', icon: '🔢', href: `${prefix}pages/number-system.html`, tip: 'HSC ICT অধ্যায়-৩ কনভার্টার ও কুইজ' },
    { id: 'binary-add-sub', label: 'বাইনারি যোগ-বিয়োগ', icon: '➕', href: `${prefix}pages/binary-add-sub.html`, tip: 'ধাপে ধাপে Carry ভিজ্যুয়ালাইজার' },
    { id: 'binary-to-hex', label: 'বাইনারি ↔ হেক্সা', icon: 'HEX', href: `${prefix}pages/binary-to-hex.html`, tip: '8-4-2-1 শর্টকাট পদ্ধতি' },
    { id: 'binary-to-octal', label: 'বাইনারি → অকটাল', icon: 'OCT', href: `${prefix}pages/binary-to-octal.html`, tip: '4-2-1 চকবোর্ড ল্যাব ও কুইজ' },
    { id: 'python-loops', label: 'পাইথন লুপ', icon: '🔁', href: `${prefix}pages/python-loops.html`, tip: 'while, break, continue, pass, Nested' },
    { id: 'python-conditionals', label: 'পাইথন কন্ডিশনাল', icon: '⚡', href: `${prefix}pages/python-conditionals.html`, tip: 'if, elif, else ও Nested সিমুলেটর' },
    { id: 'student-form', label: 'শিক্ষার্থী তথ্য ফর্ম', icon: '📝', href: `${prefix}pages/student-form.html`, tip: 'শিক্ষার্থীর তথ্য সংগ্রহ ও Excel ডাউনলোড' },
  ];

  function detectActiveId() {
    const href = window.location.href.toLowerCase();
    for (const p of pages) {
      if (p.id !== 'home' && href.includes(p.id + '.html')) return p.id;
    }
    return 'home';
  }

  function injectHubNav() {
    if (document.getElementById('global-hub-nav')) return;
    const activeId = detectActiveId();

    const nav = document.createElement('div');
    nav.id = 'global-hub-nav';
    nav.setAttribute('role', 'navigation');
    nav.setAttribute('aria-label', 'গ্লোবাল মডিউল নেভিগেশন');

    const linksHTML = pages.map((p) => {
      const isActive = p.id === activeId;
      const isTextIcon = p.icon === 'HEX' || p.icon === 'OCT';
      const iconHTML = isTextIcon
        ? `<span style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;font-weight:800;padding:1px 4px;border-radius:4px;background:rgba(255,255,255,0.16);">${p.icon}</span>`
        : `<span>${p.icon}</span>`;
      return `
        <a href="${p.href}" class="hub-link ${isActive ? 'active' : ''}" title="${p.tip}">
          ${iconHTML}
          <span>${p.label}</span>
        </a>
      `;
    }).join('');

    nav.innerHTML = `
      <div class="hub-nav-inner">
        <a href="${prefix}index.html" class="hub-brand" title="মূল পেজে ফিরে যান">
          <span class="hub-brand-badge">🎓</span>
          <span>Haque Learning Academy</span>
        </a>
        <div class="hub-links">
          ${linksHTML}
        </div>
      </div>
    `;

    document.body.prepend(nav);
    document.body.classList.add('has-hub-nav');

    // Keep global nav height and total sticky header height synced for sub-headers & scroll offsets
    const syncNavHeight = () => {
      const h = Math.ceil(nav.getBoundingClientRect().height);
      document.documentElement.style.setProperty('--hub-nav-h', `${h}px`);
      let total = h;
      document.querySelectorAll('body.has-hub-nav header.sticky').forEach((hdr) => {
        hdr.style.top = `${h}px`;
        total += Math.ceil(hdr.getBoundingClientRect().height);
      });
      document.documentElement.style.setProperty('--total-sticky-h', `${total}px`);
    };
    syncNavHeight();
    window.addEventListener('resize', syncNavHeight);
    window.addEventListener('load', syncNavHeight);
  }

  // Spotlight hover glow tracker for .portal-card elements
  function initSpotlightCards() {
    document.querySelectorAll('.portal-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      injectHubNav();
      initSpotlightCards();
    });
  } else {
    injectHubNav();
    initSpotlightCards();
  }
})();
