// Carrusel: la foto del frente sale a la derecha y pasa al fondo
const fotos = [...document.querySelectorAll('.foto')];
const contador = document.querySelector('.contador');
const avance = document.getElementById('avance');
const orden = fotos.map((_, i) => i);
const dos = n => String(n).padStart(2, '0');
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
let ocupado = false;
let reloj;

function pintar() {
  orden.forEach((indice, pos) => fotos[indice].dataset.pos = pos);
  contador.textContent = `${dos(orden[0] + 1)} / ${dos(fotos.length)}`;
  avance.style.width = `${((orden[0] + 1) / fotos.length) * 100}%`;
}

function siguiente() {
  if (ocupado) return;
  ocupado = true;
  const frente = fotos[orden[0]];
  frente.classList.add('sale');
  setTimeout(() => {
    orden.push(orden.shift());
    pintar();
    frente.classList.remove('sale');
    ocupado = false;
  }, sinMovimiento ? 0 : 650);
}

function iniciar() {
  clearInterval(reloj);
  if (!sinMovimiento) reloj = setInterval(siguiente, 3500);
}

document.getElementById('siguiente').addEventListener('click', () => { siguiente(); iniciar(); });
document.addEventListener('visibilitychange', () => document.hidden ? clearInterval(reloj) : iniciar());

// Modo noche
const boton = document.getElementById('tema');
const raiz = document.documentElement;
const rotular = () => boton.textContent = raiz.dataset.bsTheme === 'dark' ? 'Modo día' : 'Modo noche';

boton.addEventListener('click', () => {
  raiz.dataset.bsTheme = raiz.dataset.bsTheme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('amafka-tema', raiz.dataset.bsTheme);
  rotular();
});

pintar();
rotular();
iniciar();