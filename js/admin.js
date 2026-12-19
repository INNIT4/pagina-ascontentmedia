// Entrada del admin: iniciar y cerrar sesión, menú "Panel" y arranque de las secciones (js/admin/rutas.js).
import { auth } from './firebase-config.js';
import {
  signInWithEmailAndPassword, signOut, onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js';
import { iniciarRutas } from './admin/rutas.js';

const $ = id => document.getElementById(id);
let arrancado = false;

onAuthStateChanged(auth, user => {
  $('arranque').hidden = true;
  $('loginScreen').hidden = Boolean(user);
  $('dashboard').hidden = !user;
  if (user && !arrancado) { arrancado = true; iniciarRutas(); }
  if (!user) $('loginEmail').focus();
});

$('loginForm').addEventListener('submit', async e => {
  e.preventDefault();
  const boton = $('loginBtn');
  $('loginError').textContent = '';
  boton.disabled = true;
  boton.textContent = 'Entrando…';
  try {
    await signInWithEmailAndPassword(auth, $('loginEmail').value.trim(), $('loginPass').value);
  } catch {
    $('loginError').textContent = 'Correo o contraseña incorrectos.';
  } finally {
    boton.disabled = false;
    boton.textContent = 'Entrar';
  }
});

$('logoutBtn').addEventListener('click', () => signOut(auth));

/* Menú "Panel": se abre con el botón y se cierra al elegir, al hacer clic fuera o con Escape */
const panelBtn = $('panelBtn'), panelMenu = $('panelMenu');
const abrirMenu = abrir => {
  panelMenu.hidden = !abrir;
  panelBtn.setAttribute('aria-expanded', String(abrir));
};
panelBtn.addEventListener('click', () => {
  abrirMenu(panelMenu.hidden);
  if (!panelMenu.hidden) panelMenu.querySelector('a').focus();
});
panelMenu.addEventListener('click', e => { if (e.target.closest('a')) abrirMenu(false); });
document.addEventListener('click', e => { if (!e.target.closest('.barra__panel')) abrirMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !panelMenu.hidden) { abrirMenu(false); panelBtn.focus(); }
});
