// qr.js — Genera QR y descarga boleta bonita como imagen PNG

export function loadQRLib() {
  return new Promise((resolve) => {
    if (window.QRCode) { resolve(); return; }
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
    s.onload = resolve;
    document.head.appendChild(s);
  });
}

export function loadH2C() {
  return new Promise((resolve) => {
    if (window.html2canvas) { resolve(); return; }
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
    s.onload = resolve;
    document.head.appendChild(s);
  });
}

export async function generarQRDataURL(texto) {
  await loadQRLib();
  return new Promise((resolve) => {
    const div = document.createElement('div');
    div.style.cssText = 'position:fixed;left:-9999px;top:0;';
    document.body.appendChild(div);
    new window.QRCode(div, {
      text: texto,
      width: 220,
      height: 220,
      colorDark: '#6b2060',
      colorLight: '#ffffff',
      correctLevel: window.QRCode.CorrectLevel.H
    });
    setTimeout(() => {
      const img = div.querySelector('img') || div.querySelector('canvas');
      let src = img?.tagName === 'IMG' ? img.src : img?.toDataURL?.() || '';
      document.body.removeChild(div);
      resolve(src);
    }, 400);
  });
}

export async function descargarBoleta(invitada) {
  await loadH2C();
  const qrSrc = await generarQRDataURL(invitada.id);
  const tipoLabel = invitada.tipo === 'grupo' ? '💜 Mamá del grupo' : '🌸 Mamá de integrante';

  const boleta = document.createElement('div');
  boleta.style.cssText = `
    width:640px;background:linear-gradient(135deg,#fff0f5 0%,#fce4ec 50%,#f8bbd0 100%);
    border-radius:28px;padding:36px 32px;font-family:Georgia,serif;
    position:fixed;left:-9999px;top:0;display:flex;align-items:center;gap:32px;
    border:3px solid #e91e8c;box-shadow:0 8px 32px rgba(233,30,140,.2);
  `;

  boleta.innerHTML = `
    <div style="flex:1;">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
        <div style="width:40px;height:40px;background:#1a1a1a;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;">🧠</div>
        <div>
          <div style="font-size:9px;letter-spacing:2.5px;color:#6b2060;font-family:Arial,sans-serif;font-weight:700;text-transform:uppercase;">De Mentes Diferentes</div>
          <div style="font-size:8px;color:#aaa;font-family:Arial,sans-serif;">Grupo Social · Flandes, Colombia</div>
        </div>
      </div>
      <h2 style="margin:0 0 4px;font-size:30px;color:#6b2060;line-height:1.1;">Spa para <em>Mamá</em> 🌸</h2>
      <p style="margin:0 0 18px;font-size:13px;color:#c2185b;font-family:Arial,sans-serif;font-weight:600;">Domingo 24 de Mayo · 4:00 PM</p>
      <div style="background:rgba(255,255,255,.75);border-radius:14px;padding:14px 18px;margin-bottom:12px;">
        <div style="font-size:10px;color:#aaa;font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">Invitada especial</div>
        <div style="font-size:22px;color:#1a1a1a;font-weight:700;">${invitada.nombre}</div>
      </div>
      <div style="display:flex;gap:10px;">
        <div style="flex:1;background:rgba(255,255,255,.55);border-radius:10px;padding:10px 14px;">
          <div style="font-size:9px;color:#aaa;font-family:Arial,sans-serif;text-transform:uppercase;">Teléfono</div>
          <div style="font-size:14px;color:#6b2060;font-family:Arial,sans-serif;font-weight:600;">${invitada.telefono}</div>
        </div>
        <div style="flex:1;background:rgba(255,255,255,.55);border-radius:10px;padding:10px 14px;">
          <div style="font-size:9px;color:#aaa;font-family:Arial,sans-serif;text-transform:uppercase;">Categoría</div>
          <div style="font-size:12px;color:#6b2060;font-family:Arial,sans-serif;font-weight:600;">${tipoLabel}</div>
        </div>
      </div>
      <p style="margin:14px 0 0;font-size:11px;color:#c2185b;font-family:Arial,sans-serif;font-style:italic;">✨ Porque cuidar a mamá es consentir su alma</p>
    </div>
    <div style="display:flex;flex-direction:column;align-items:center;gap:10px;flex-shrink:0;">
      <div style="background:white;padding:12px;border-radius:18px;box-shadow:0 4px 16px rgba(107,32,96,.2);">
        <img src="${qrSrc}" width="170" height="170" style="display:block;border-radius:8px;"/>
      </div>
      <div style="font-size:9px;color:#999;font-family:Arial,sans-serif;text-align:center;max-width:130px;line-height:1.4;">Presenta este QR en la entrada del evento</div>
      <div style="font-size:9px;color:#c2185b;font-family:Arial,sans-serif;background:rgba(255,255,255,.6);padding:4px 10px;border-radius:20px;font-weight:700;letter-spacing:1px;">BOLETA VÁLIDA</div>
    </div>
  `;

  document.body.appendChild(boleta);
  await new Promise(r => setTimeout(r, 600));

  const canvas = await window.html2canvas(boleta, {
    scale: 2, useCORS: true, backgroundColor: null, logging: false
  });
  document.body.removeChild(boleta);

  const link = document.createElement('a');
  link.download = `boleta_${invitada.nombre.replace(/\s+/g,'_')}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
