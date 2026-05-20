// firebase-config.js — Configuración Firebase + funciones compartidas

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, set, get, push, update, remove, onValue } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCzySdEfLKIMaWzUYHfTBHXmA9C0IlThrg",
  authDomain: "spa-dmd.firebaseapp.com",
  databaseURL: "https://spa-dmd-default-rtdb.firebaseio.com",
  projectId: "spa-dmd",
  storageBucket: "spa-dmd.firebasestorage.app",
  messagingSenderId: "312551778135",
  appId: "1:312551778135:web:50bc865ca387bd5115c012"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// ─── CRUD de invitadas ───────────────────────────────────────────

export async function crearInvitada(datos) {
  const nuevaRef = push(ref(db, 'invitadas'));
  const id = nuevaRef.key;
  const invitada = {
    id,
    nombre: datos.nombre,
    telefono: datos.telefono,
    tipo: datos.tipo,
    fechaRegistro: new Date().toISOString(),
    asistio: false,
    horaIngreso: null,
    qrActivo: true
  };
  await set(nuevaRef, invitada);
  return invitada;
}

export async function obtenerInvitadas() {
  const snap = await get(ref(db, 'invitadas'));
  if (!snap.exists()) return [];
  return Object.values(snap.val());
}

export async function obtenerInvitada(id) {
  const snap = await get(ref(db, `invitadas/${id}`));
  return snap.exists() ? snap.val() : null;
}

export async function actualizarInvitada(id, datos) {
  await update(ref(db, `invitadas/${id}`), datos);
}

export async function eliminarInvitada(id) {
  await remove(ref(db, `invitadas/${id}`));
}

export async function validarQR(id) {
  const inv = await obtenerInvitada(id);
  if (!inv) return { ok: false, tipo: 'no_encontrada' };
  if (!inv.qrActivo || inv.asistio) return { ok: false, tipo: 'ya_usada', invitada: inv };
  const hora = new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
  await actualizarInvitada(id, { asistio: true, horaIngreso: hora, qrActivo: false });
  return { ok: true, invitada: { ...inv, horaIngreso: hora } };
}

export async function regenerarQR(id) {
  await actualizarInvitada(id, { qrActivo: true, asistio: false, horaIngreso: null });
}

export function escucharInvitadas(callback) {
  return onValue(ref(db, 'invitadas'), (snap) => {
    callback(snap.exists() ? Object.values(snap.val()) : []);
  });
}

export { db, ref };
