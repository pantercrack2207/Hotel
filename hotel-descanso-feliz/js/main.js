// =============================================
// HOTEL DESCANSO FELIZ — main.js
// Manejo de: navbar, hamburger, datos locales
// =============================================

/* ── Navbar scroll ── */
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

/* ── Hamburger ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

/* ── Data Store (localStorage) ── */
const Store = {
  get: (key) => JSON.parse(localStorage.getItem(key) || '[]'),
  set: (key, val) => localStorage.setItem(key, JSON.stringify(val)),
  push: (key, item) => {
    const arr = Store.get(key);
    arr.push(item);
    Store.set(key, arr);
    return arr;
  }
};

/* ── Seed habitaciones if empty ── */
(function seedRooms() {
  if (Store.get('habitaciones').length) return;
  const rooms = [
    { id:'101', tipo:'Sencilla',       capacidad:1, precio:120000, estado:'libre',    piso:1 },
    { id:'102', tipo:'Sencilla',       capacidad:1, precio:120000, estado:'ocupada',  piso:1 },
    { id:'103', tipo:'Doble',          capacidad:2, precio:180000, estado:'libre',    piso:1 },
    { id:'104', tipo:'Doble',          capacidad:2, precio:180000, estado:'reservada',piso:1 },
    { id:'201', tipo:'Suite Doble',    capacidad:3, precio:210000, estado:'libre',    piso:2 },
    { id:'202', tipo:'Suite Doble',    capacidad:3, precio:210000, estado:'ocupada',  piso:2 },
    { id:'203', tipo:'Triple',         capacidad:3, precio:240000, estado:'libre',    piso:2 },
    { id:'301', tipo:'Suite Premium',  capacidad:4, precio:320000, estado:'libre',    piso:3 },
    { id:'302', tipo:'Suite Premium',  capacidad:4, precio:320000, estado:'reservada',piso:3 },
    { id:'401', tipo:'Suite Presidencial', capacidad:5, precio:380000, estado:'libre', piso:4 },
  ];
  Store.set('habitaciones', rooms);
})();

/* ── Expose Store globally ── */
window.HotelStore = Store;

/* ── Animate on scroll ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.room-card, .service-item, .stat').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});
