# 🌸 Spa para Mamá — Sistema de Boletas con QR
**De Mentes Diferentes · 24 de Mayo 2026**

Sistema multi-dispositivo con Firebase. Los datos se sincronizan en tiempo real entre todos los celulares y computadores.

---

## 📱 Páginas del sistema

| Página | Función |
|--------|---------|
| `index.html` | Menú principal |
| `registro.html` | Registrar nueva invitada + generar boleta |
| `lista.html` | Ver, editar, eliminar, ver QR, regenerar QR |
| `validar.html` | Escanear QR el día del evento |
| `reporte.html` | Estadísticas + exportar CSV |

---

## 🚀 Cómo publicar en GitHub + Netlify

### PASO 1 — Subir a GitHub
1. Ve a **github.com** e inicia sesión
2. Clic en **"New repository"** (botón verde arriba a la derecha)
3. Nombre: `spa-dmd` → clic en **"Create repository"**
4. En la siguiente pantalla, clic en **"uploading an existing file"**
5. Descomprime el ZIP y arrastra TODOS los archivos y carpetas
6. Clic en **"Commit changes"** → ¡listo!

### PASO 2 — Publicar en Netlify (gratis)
1. Ve a **netlify.com** → clic en **"Sign up"** → elige **"GitHub"**
2. Clic en **"Add new site"** → **"Import an existing project"**
3. Conecta con GitHub → selecciona el repositorio `spa-dmd`
4. Deja todo por defecto → clic en **"Deploy site"**
5. En 1 minuto tienes la URL pública, ejemplo:
   `https://spa-mama-dmd.netlify.app`

> 💡 Puedes personalizar la URL en: Site configuration → Change site name

---

## 📋 Flujo de uso

```
ANTES DEL EVENTO:
  registro.html → llena nombre, teléfono, tipo
  → descarga boleta PNG → envía por WhatsApp

DÍA DEL EVENTO:
  validar.html (desde cualquier celular) → escanea QR
  → ✅ Válida / ⚠️ Ya usada / ❌ No encontrada

GESTIÓN:
  lista.html → ver todas, editar datos, eliminar,
               ver QR, regenerar QR si fue usado

REPORTE:
  reporte.html → estadísticas en tiempo real + exportar CSV
```

---

## ⚙️ Tecnologías
- HTML / CSS / JavaScript puro
- Firebase Realtime Database (datos en la nube, gratis)
- QRCode.js — generación de QR
- jsQR — lectura de QR por cámara
- html2canvas — exportar boleta como imagen PNG

---

*Hecho con 💜 para De Mentes Diferentes · Flandes, Colombia*
