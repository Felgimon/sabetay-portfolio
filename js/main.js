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

// Medicina: las fichas se adelantan y ocupan la pantalla
const conTransicion = (cambio) =>
  document.startViewTransition && !quieto
    ? document.startViewTransition(cambio).finished
    : (cambio(), Promise.resolve());

for (const ficha of document.querySelectorAll('[data-ficha]')) {
  const dialogo = document.getElementById(`ficha-${ficha.dataset.ficha}`);
  const papel = dialogo.querySelector('.lamina-abierta__papel');
  const abrir = () => {
    ficha.style.viewTransitionName = 'ficha';
    conTransicion(() => {
      ficha.style.viewTransitionName = '';
      papel.style.viewTransitionName = 'ficha';
      dialogo.showModal();
    }).then(() => { papel.style.viewTransitionName = ''; });
  };
  const cerrar = () => {
    papel.style.viewTransitionName = 'ficha';
    conTransicion(() => {
      papel.style.viewTransitionName = '';
      dialogo.close();
      ficha.style.viewTransitionName = 'ficha';
    }).then(() => { ficha.style.viewTransitionName = ''; });
  };
  ficha.addEventListener('click', abrir);
  dialogo.querySelector('[data-cerrar]').addEventListener('click', cerrar);
  dialogo.addEventListener('cancel', (e) => { e.preventDefault(); cerrar(); });
  dialogo.addEventListener('click', (e) => { if (e.target === dialogo) cerrar(); });
}
