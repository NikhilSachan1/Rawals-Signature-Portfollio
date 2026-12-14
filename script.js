(function () {
  'use strict';

  const WHATSAPP_NUMBER = '919232084970';

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Header + mobile menu */
  const header = document.getElementById('siteHeader');
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('mainNav');

  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menuBtn.classList.toggle('open', open);
    header.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* Reveal on scroll */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (!entry.isIntersecting) return;
        setTimeout(() => entry.target.classList.add('visible'), i * 90);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* Enquiry form -> WhatsApp */
  const form = document.getElementById('enquiryForm');
  const errorEl = document.getElementById('formError');
  if (!form) return;

  const showError = (msg) => {
    errorEl.textContent = msg;
    errorEl.hidden = !msg;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showError('');

    const data = new FormData(form);
    const name = (data.get('name') || '').trim();
    const city = (data.get('city') || '').trim();
    const qty = (data.get('qty') || '').trim();
    const products = data.getAll('product');

    form.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
    const missing = [];
    if (!name) missing.push(form.elements.name);
    if (!city) missing.push(form.elements.city);
    if (!qty || Number(qty) <= 0) missing.push(form.elements.qty);

    if (missing.length || !products.length) {
      missing.forEach((el) => el.classList.add('is-invalid'));
      showError(!products.length && !missing.length
        ? 'Kam se kam ek masala chuniye.'
        : 'Naam, shehar aur quantity bhar dijiye, aur ek masala chuniye.');
      (missing[0] || form.querySelector('.chip input')).focus();
      return;
    }

    const business = (data.get('business') || '').trim();
    const note = (data.get('note') || '').trim();

    const text = [
      'Namaste F2Y, mujhe bulk mein masala chahiye.',
      '',
      `Naam: ${name}`,
      ...(business ? [`Business: ${business}`] : []),
      `Shehar: ${city}`,
      `Masala: ${products.join(', ')}`,
      `Roop: ${data.get('form')}`,
      `Quantity: ${qty} ${data.get('unit')}`,
      ...(note ? [`Note: ${note}`] : []),
    ].join('\n');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
})();
