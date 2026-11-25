// Sabetay, Lola · interacciones del portfolio (sin librerías)
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Índice: al elegir una sección se cierra solo
const indice = document.getElementById('indice');
indice.addEventListener('click', (e) => { if (e.target.closest('a')) indice.hidePopover(); });

// Portada: el sello de lacre se parte y se entra al sitio
const sello = document.querySelector('.sello');
sello.addEventListener('click', () => {
  if (sello.classList.contains('roto')) return;
  sello.classList.add('roto');
  const entrar = () => document.querySelector('main').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' });
  setTimeout(entrar, quieto ? 0 : 650);
  setTimeout(() => sello.classList.remove('roto'), 3100);
});

// Portada: una vela que sigue al cursor por la nave
const escena = document.querySelector('.escena');
escena.addEventListener('pointermove', (e) => {
  escena.style.setProperty('--x', `${e.clientX}px`);
  escena.style.setProperty('--y', `${e.clientY}px`);
});
