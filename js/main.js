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

// Literatura: las citas se escriben con tinta fresca al aparecer
for (const p of document.querySelectorAll('.cita blockquote p')) {
  const palabras = p.textContent.trim().split(/\s+/);
  p.textContent = '';
  palabras.forEach((texto, i) => {
    const palabra = document.createElement('span');
    palabra.className = 'palabra';
    palabra.style.setProperty('--d', `${(i * 0.071).toFixed(3)}s`);
    palabra.textContent = texto;
    p.append(palabra, ' ');
  });
}
const lector = new IntersectionObserver((vistas) => {
  for (const vista of vistas) {
    if (!vista.isIntersecting) continue;
    vista.target.classList.add('escrita');
    lector.unobserve(vista.target);
  }
}, { threshold: 0.41 });
document.querySelectorAll('.cita').forEach((cita) => lector.observe(cita));

// Música: cada vinilo carga su playlist de Spotify recién cuando se elige
const tocadiscos = document.querySelector('.tocadiscos');
const vinilos = document.querySelectorAll('.vinilo');
for (const vinilo of vinilos) {
  vinilo.addEventListener('click', () => {
    vinilos.forEach((otro) => otro.setAttribute('aria-pressed', String(otro === vinilo)));
    const reproductor = document.createElement('iframe');
    reproductor.src = `https://open.spotify.com/embed/playlist/${vinilo.dataset.lista}?utm_source=generator&theme=0`;
    reproductor.title = `Playlist ${vinilo.dataset.nombre} en Spotify`;
    reproductor.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
    tocadiscos.replaceChildren(reproductor);
  });
}
