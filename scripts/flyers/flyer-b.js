// Flyer A5 a doble cara, opción B: toda la carta repartida en las dos caras, con la foto de cada apartado.
// Mismos platos y precios que flyer.js (flyer-datos.js). 154x216 mm: A5 + 3 mm de sangrado por lado.
const fs = require('fs'), path = require('path');
const puppeteer = require('../../tools/node_modules/puppeteer-core'), QR = require('../../tools/node_modules/qrcode');
const root = 'C:/Users/ELPOWA/Downloads/laguaira_web/';
const out = root + 'flyer/';
const b64 = (f, m = 'image/jpeg') => `data:${m};base64,` + fs.readFileSync(root + f).toString('base64');
const logo = b64('img/logo.png', 'image/png');
const { carta: datos } = require('./flyer-datos');

// Fotos de la carta (img/carta) para cada apartado del flyer
const fotos = {
  'Desayunos': ['desayunos'], 'Tequeños': ['tequenos'], 'Empanadas': ['empanadas'], 'Cachapas': ['cachapas'],
  'Arepas': ['arepas', 'arepas-2', 'arepas-3'], 'Hamburguesas': ['hamburguesas', 'hamburguesas-2'], 'Patacones': ['patacones'],
  'Parrillas': ['parrillas', 'parrillas-2'], 'Platos': ['platos'], 'Arroces': ['arroces'], 'Postres': ['postres'],
  'Jugos naturales': ['bebidas-jugos-naturales'], 'Bebidas': ['bebidas-batidos', 'bebidas-refrescos-zumos-y-agua'], 'Cervezas y licores': ['licores'],
};
const sec = s => {
  const f = fotos[s.t];
  if (!f) throw new Error('Sin foto para el apartado ' + s.t);
  return `<section><div class="ban n${f.length}">${f.map(x => `<img src="${b64(`img/carta/${x}.jpg`)}">`).join('')}<h3>${s.t}${s.note ? `<small>${s.note}</small>` : ''}</h3></div>${s.body}</section>`;
};

(async () => {
  const qr = u => QR.toDataURL(u, { errorCorrectionLevel: 'Q', margin: 1, width: 500, color: { dark: '#0D0B0A', light: '#FFD700' } });
  const qrWeb = await qr('https://barlaguaira.es/'), qrIg = await qr('https://www.instagram.com/laguairabar.colmenar/');
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Be+Vietnam+Pro:wght@400;500&display=swap" rel="stylesheet">
<style>
@page { size: 154mm 216mm; margin: 0; }
* { box-sizing: border-box; margin: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
html, body { background: #0D0B0A; }
body { font-family: 'Be Vietnam Pro', sans-serif; color: #FFFDF5; }
.page { width: 154mm; height: 216mm; padding: 8.5mm 8.5mm 8mm; position: relative; overflow: hidden; break-after: page; display: flex; flex-direction: column;
  background: radial-gradient(90mm 70mm at 12% 0%, rgba(255,215,0,.15), transparent 70%), radial-gradient(90mm 80mm at 100% 100%, rgba(26,61,158,.28), transparent 70%), #0D0B0A; }
.page:last-child { break-after: auto; }
.tri { position: absolute; left: 0; right: 0; top: 0; height: 5mm; display: flex; } .tri i { flex: 1; }
.y { background: #FFD700; } .b { background: #1A3D9E; } .c { background: #C5221F; }
h1, h2, h3, .n, .p { font-family: 'Plus Jakarta Sans', sans-serif; }
.fijo { flex: none; }
/* Cara 1: gancho + oferta */
.head { display: flex; align-items: center; gap: 3mm; margin-top: 2mm; }
.head img { width: 23mm; height: 23mm; flex: none; }
.head .k { font-family: 'Plus Jakarta Sans'; font-weight: 800; font-size: 7pt; letter-spacing: .16em; text-transform: uppercase; color: #FFD700; }
h1 { font-size: 18.5pt; line-height: 1.05; font-weight: 800; letter-spacing: -.02em; margin-top: .6mm; }
h1 em { font-style: normal; color: #FFD700; }
.sello { margin-left: auto; flex: none; width: 31mm; height: 31mm; border-radius: 50%; background: #FFD700; color: #241A00; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; transform: rotate(7deg); box-shadow: 0 0 0 .8mm #0D0B0A, 0 0 0 1.2mm #FFD700; font-family: 'Plus Jakarta Sans'; }
.sello small { font-weight: 800; font-size: 6.3pt; letter-spacing: .08em; text-transform: uppercase; line-height: 1.15; }
.sello b { font-weight: 800; font-size: 19pt; letter-spacing: -.03em; line-height: 1; color: #A81B18; margin: .6mm 0 .4mm; }
.sello span { font-weight: 700; font-size: 5.6pt; line-height: 1.15; }
.cta { margin-top: 2.6mm; background: #C5221F; color: #FFFDF5; border-radius: 2.5mm; padding: 1.6mm 3.5mm; display: flex; align-items: center; justify-content: space-between; gap: 3mm; font-family: 'Plus Jakarta Sans'; font-weight: 700; font-size: 8.6pt; }
.cta b { font-weight: 800; font-size: 13pt; color: #FFD700; white-space: nowrap; }
/* Carta */
.cols { flex: 1; min-height: 0; display: flex; gap: 4mm; margin-top: 2.6mm; }
.col { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: space-between; }
#pool { position: absolute; left: 0; top: 0; width: 66.5mm; visibility: hidden; }
section { padding-bottom: 1mm; }
.ban { position: relative; height: 17.5mm; border-radius: 2.2mm; overflow: hidden; display: flex; gap: .5mm; margin-bottom: .9mm; border: .25mm solid rgba(255,215,0,.5); }
.ban img { flex: 1 1 0; min-width: 0; height: 100%; object-fit: cover; display: block; }
.ban::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(13,11,10,0) 30%, rgba(13,11,10,.88) 100%); }
.ban h3 { position: absolute; z-index: 1; left: 2mm; right: 2mm; bottom: 1mm; display: flex; align-items: baseline; justify-content: space-between; gap: 2mm; font-size: 11.5pt; font-weight: 800; color: #FFD700; letter-spacing: -.01em; text-shadow: 0 .3mm 1mm rgba(0,0,0,.9); }
.ban h3 small { font-size: 6.8pt; color: #FFFDF5; font-weight: 700; white-space: nowrap; }
.i { padding: .22mm 0; } .r { display: flex; align-items: baseline; gap: 1mm; }
.n { font-weight: 700; font-size: 8.3pt; line-height: 1.16; } .r i { flex: 1; min-width: 1.5mm; border-bottom: .2mm dotted rgba(255,255,255,.35); transform: translateY(-.5mm); }
.p { font-weight: 800; font-size: 8.5pt; color: #FFD700; white-space: nowrap; }
.d { font-size: 6.8pt; color: #CFC5BB; line-height: 1.18; }
.t { font-size: 7.9pt; line-height: 1.34; color: #F5EFEB; } .t b { color: #FFD700; font-family: 'Plus Jakarta Sans'; font-size: 7.9pt; }
/* Cara 2: cierre */
.cierre { margin-top: 2.4mm; display: grid; grid-template-columns: auto 1fr auto; gap: 3mm; align-items: center; background: #1C1815; border: .3mm solid rgba(255,215,0,.55); border-radius: 3mm; padding: 2mm; }
.cierre img { width: 21mm; height: 21mm; display: block; border-radius: 1.5mm; }
.cierre .qr { text-align: center; font-size: 5.8pt; color: #E8DFD8; font-weight: 500; line-height: 1.2; } .cierre .qr b { display: block; color: #FFD700; font-family: 'Plus Jakarta Sans'; font-size: 6.4pt; margin-top: .5mm; }
.cierre .dir { text-align: center; }
.cierre .kick { color: #FFD700; font-family: 'Plus Jakarta Sans'; font-weight: 800; font-size: 6.8pt; letter-spacing: .14em; text-transform: uppercase; }
.cierre .addr { font-family: 'Plus Jakarta Sans'; font-weight: 800; font-size: 15pt; line-height: 1.1; margin-top: .3mm; }
.cierre .sub { font-size: 7.6pt; color: #E8DFD8; line-height: 1.35; margin-top: .6mm; } .cierre .sub b { color: #FFD700; font-family: 'Plus Jakarta Sans'; }
.foot { margin-top: 1.2mm; display: flex; justify-content: space-between; font-size: 5.9pt; color: #CFC5BB; }
</style></head><body>
<div class="page">
  <div class="tri"><i class="y"></i><i class="b"></i><i class="c"></i></div>
  <div class="head fijo"><img src="${logo}"><div><div class="k">Bar Restaurante · Colmenar Viejo</div><h1>El auténtico sabor de <em>Venezuela</em>, cerca de ti</h1></div>
    <div class="sello"><small>Menú<br>del día</small><b>12,50€</b><span>Lunes a viernes<br>al mediodía</span></div></div>
  <div class="cta fijo"><span>🛵 Reparto a domicilio y para llevar · Reservas</span><b>919 47 20 27</b></div>
  <div class="cols"><div class="col"></div><div class="col"></div></div>
</div>
<div class="page">
  <div class="tri"><i class="y"></i><i class="b"></i><i class="c"></i></div>
  <div class="cols" style="margin-top:2mm"><div class="col"></div><div class="col"></div></div>
  <div class="cierre fijo">
    <div class="qr"><img src="${qrWeb}"><b>barlaguaira.es</b>Carta y reservas</div>
    <div class="dir"><div class="kick">📍 Te esperamos en</div><div class="addr">Av. de América, 9</div><div class="sub">Colmenar Viejo, Madrid · <b>919 47 20 27</b><br>L–V <b>8:00 – 23:00</b> · Sáb. y dom. <b>9:00 – 23:00</b><br>Menú del día <b>12,50€</b>: primero, bebida y postre o café</div></div>
    <div class="qr"><img src="${qrIg}"><b>@laguairabar.colmenar</b>Síguenos</div>
  </div>
  <div class="foot fijo"><span>Precios con IVA incluido. Contorno: acompañante a elegir.</span><span>Consulta alérgenos con nuestro equipo.</span></div>
</div>
<div id="pool">${datos.map(sec).join('')}</div>
</body></html>`;
  const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const p = await browser.newPage();
  await p.setViewport({ width: 582, height: 816, deviceScaleFactor: 2 });
  await p.setContent(html, { waitUntil: 'load', timeout: 60000 });
  await p.evaluate(() => document.fonts.ready);
  await new Promise(r => setTimeout(r, 1500));
  // Reparte los apartados, en orden, en las 4 columnas lo más equilibradas posible
  const reparto = await p.evaluate(() => {
    const cols = [...document.querySelectorAll('.col')], disp = cols.map(c => c.clientHeight);
    const secs = [...document.querySelectorAll('#pool section')], alto = secs.map(s => s.getBoundingClientRect().height);
    const n = secs.length, suma = (a, b) => alto.slice(a, b).reduce((x, y) => x + y, 0);
    let mejor = null;
    for (let a = 1; a < n - 2; a++) for (let b = a + 1; b < n - 1; b++) for (let c = b + 1; c < n; c++) {
      const tramos = [[0, a], [a, b], [b, c], [c, n]];
      const peor = Math.max(...tramos.map(([x, y], k) => suma(x, y) / disp[k]));
      if (!mejor || peor < mejor.peor) mejor = { peor, tramos };
    }
    mejor.tramos.forEach(([x, y], k) => secs.slice(x, y).forEach(s => cols[k].appendChild(s)));
    return { llenado: Math.round(mejor.peor * 100), columnas: mejor.tramos.map(([x, y]) => secs.slice(x, y).map(s => s.querySelector('h3').firstChild.textContent)), desborde: cols.some(c => c.scrollHeight > c.clientHeight + 1) };
  });
  console.log(JSON.stringify(reparto));
  if (reparto.llenado > 100 || reparto.desborde) { await browser.close(); throw new Error('El flyer B no cabe'); }
  await p.pdf({ path: out + 'flyer-la-guaira-A5-opcion-B.pdf', preferCSSPageSize: true, printBackground: true });
  const pages = await p.$$('.page');
  await pages[0].screenshot({ path: out + 'flyer-B-cara-1.png' });
  await pages[1].screenshot({ path: out + 'flyer-B-cara-2.png' });
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
