// Flyer A5 a doble cara para buzones (154x216 mm: A5 + 3 mm de sangrado por lado)
const fs = require('fs'), path = require('path');
const puppeteer = require('../../tools/node_modules/puppeteer-core'), QR = require('../../tools/node_modules/qrcode');
const root = 'C:/Users/ELPOWA/Downloads/laguaira_web/';
const out = root + 'flyer/';
fs.mkdirSync(out, { recursive: true });
const b64 = (f, m = 'image/jpeg') => `data:${m};base64,` + fs.readFileSync(root + f).toString('base64');
const logo = b64('img/logo.png', 'image/png');
const { carta: datos } = require('./flyer-datos');
const sec = (e, t, body, note) => `<section><h3><span>${e}</span> ${t}${note ? `<small>${note}</small>` : ''}</h3>${body}</section>`;

const carta = datos.map(s => sec(s.e, s.t, s.body, s.note));
const mid = 7;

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
.page { width: 154mm; height: 216mm; padding: 9mm; position: relative; overflow: hidden; break-after: page; background: radial-gradient(90mm 70mm at 12% 0%, rgba(255,215,0,.17), transparent 70%), radial-gradient(90mm 80mm at 100% 100%, rgba(26,61,158,.32), transparent 70%), #0D0B0A; display: flex; flex-direction: column; }
.page:last-child { break-after: auto; }
.tri { position: absolute; left: 0; right: 0; top: 0; height: 5mm; display: flex; } .tri i { flex: 1; }
.y { background: #FFD700; } .b { background: #1A3D9E; } .c { background: #C5221F; }
h1, h2, h3, .n, .p, .big { font-family: 'Plus Jakarta Sans', sans-serif; }
.head { display: flex; align-items: center; gap: 3.5mm; margin-top: 2mm; }
.head img { width: 25mm; height: 25mm; flex: none; }
h1 { font-size: 22pt; line-height: 1.04; font-weight: 800; letter-spacing: -.02em; }
h1 em { font-style: normal; color: #FFD700; }
.photos { display: grid; grid-template-columns: 1.15fr 1fr 1fr; gap: 1.8mm; margin-top: 3.5mm; height: 33mm; }
.photos img { width: 100%; height: 33mm; object-fit: cover; border-radius: 3mm; display: block; }
.md { margin-top: 3.5mm; background: #FFD700; color: #241A00; border-radius: 4mm; padding: 3.2mm 4.5mm; display: flex; align-items: center; justify-content: space-between; gap: 3mm; }
.md .k { font-family: 'Plus Jakarta Sans'; font-weight: 800; font-size: 7.5pt; letter-spacing: .13em; text-transform: uppercase; color: #8F1512; }
.md h2 { font-size: 25pt; font-weight: 800; line-height: 1.05; letter-spacing: -.02em; }
.md p { font-size: 9.2pt; font-weight: 500; line-height: 1.3; margin-top: .8mm; }
.big { font-weight: 800; font-size: 36pt; letter-spacing: -.03em; white-space: nowrap; color: #A81B18; }
.loc { margin-top: 3.5mm; display: grid; grid-template-columns: 56mm 1fr; gap: 3mm; flex: 1; min-height: 0; }
.loc .fachada { width: 100%; height: 100%; object-fit: cover; border-radius: 3mm; display: block; min-height: 0; }
.where { background: #1C1815; border: .3mm solid rgba(255,215,0,.35); border-radius: 3mm; padding: 2.8mm 3.5mm; display: flex; flex-direction: column; justify-content: center; }
.where .kick { color: #FFD700; font-family: 'Plus Jakarta Sans'; font-weight: 800; font-size: 8pt; letter-spacing: .12em; text-transform: uppercase; }
.where .addr { font-family: 'Plus Jakarta Sans'; font-weight: 800; font-size: 21pt; line-height: 1.1; margin-top: .6mm; }
.where .sub { font-size: 9.4pt; color: #E8DFD8; line-height: 1.32; margin-top: .9mm; } .where .sub b { color: #FFD700; font-family: 'Plus Jakarta Sans'; }
.links { margin-top: 3mm; display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; }
.link { display: flex; align-items: center; gap: 2.8mm; background: #1C1815; color: #FFFDF5; border: .3mm solid rgba(255,215,0,.55); border-radius: 3mm; padding: 1.8mm; }
.link img { width: 23mm; height: 23mm; flex: none; border-radius: 1.5mm; }
.link span { font-size: 7.6pt; color: #E8DFD8; display: block; font-weight: 500; line-height: 1.2; }
.link b { color: #FFD700; font-family: 'Plus Jakarta Sans'; font-weight: 800; font-size: 10.5pt; display: block; margin-top: .5mm; word-break: break-word; line-height: 1.12; }
.bhead { display: flex; align-items: center; gap: 2.6mm; margin-top: 2mm; } .bhead img { width: 12mm; height: 12mm; }
.bhead h2 { font-size: 17pt; font-weight: 800; letter-spacing: -.02em; } .bhead h2 em { font-style: normal; color: #FFD700; }
.bhead .u { margin-left: auto; text-align: right; font-size: 7.4pt; color: #E8DFD8; line-height: 1.3; } .bhead .u b { color: #FFD700; font-family: 'Plus Jakarta Sans'; }
.mdbar { margin-top: 2mm; background: #FFD700; color: #241A00; border-radius: 2mm; padding: 1.1mm 3mm; display: flex; justify-content: space-between; align-items: center; font-family: 'Plus Jakarta Sans'; font-weight: 800; font-size: 8.7pt; }
.mdbar em { font-style: normal; white-space: nowrap; } .mdbar span { font-weight: 600; font-size: 7pt; line-height: 1.25; flex: 1; padding: 0 3mm; } .mdbar b { white-space: nowrap; } .mdbar b { color: #A81B18; font-size: 11pt; }
.cols { flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; margin-top: 1.8mm; }
section { margin-bottom: .75mm; }
h3 { font-size: 9.4pt; font-weight: 800; color: #FFD700; border-bottom: .3mm solid rgba(255,215,0,.5); padding-bottom: .45mm; margin-bottom: .35mm; display: flex; align-items: baseline; gap: 1mm; }
h3 span { font-size: 7.5pt; } h3 small { margin-left: auto; font-size: 6.4pt; color: #FFFDF5; font-weight: 700; }
.i { padding: .05mm 0; } .r { display: flex; align-items: baseline; gap: 1mm; }
.n { font-weight: 700; font-size: 7.7pt; line-height: 1.15; } .r i { flex: 1; min-width: 1.5mm; border-bottom: .2mm dotted rgba(255,255,255,.35); transform: translateY(-.5mm); }
.p { font-weight: 800; font-size: 7.7pt; color: #FFD700; white-space: nowrap; }
.d { font-size: 6.4pt; color: #CFC5BB; line-height: 1.16; }
.t { font-size: 7.4pt; line-height: 1.34; color: #F5EFEB; } .t b { color: #FFD700; font-family: 'Plus Jakarta Sans'; font-size: 7.4pt; }
.foot { margin-top: 1.2mm; display: flex; justify-content: space-between; font-size: 5.9pt; color: #CFC5BB; }
</style></head><body>
<div class="page">
  <div class="tri"><i class="y"></i><i class="b"></i><i class="c"></i></div>
  <div class="head"><img src="${logo}"><h1>El auténtico sabor de <em>Venezuela</em>, en Colmenar Viejo</h1></div>
  <div class="photos"><img src="${b64('img/arepa-reina-pepiada.jpg')}"><img src="${b64('img/carta/parrillas.jpg')}"><img src="${b64('img/carta/hamburguesas.jpg')}"></div>
  <div class="md"><div><div class="k">De lunes a viernes, al mediodía</div><h2>Menú del Día</h2><p>Primero, bebida y postre o café.<br>Varía según el día: ¡pregúntanos!</p></div><div class="big">12,50€</div></div>
  <div class="loc"><img class="fachada" src="${b64('img/fachada-la-guaira.jpg')}"><div class="where"><div class="kick">📍 Te esperamos en</div><div class="addr">Av. de América, 9</div><div class="sub">Colmenar Viejo, Madrid</div><div class="sub">Lunes a viernes · <b>8:00 – 23:00</b><br>Sábados y domingos · <b>9:00 – 23:00</b><br>Reservas y pedidos: <b>919 47 20 27</b><br>🛵 Reparto a domicilio</div></div></div>
  <div class="links"><div class="link"><img src="${qrWeb}"><div><span>Carta completa y reservas</span><b>barlaguaira.es</b></div></div><div class="link"><img src="${qrIg}"><div><span>Síguenos en Instagram</span><b>@laguairabar<br>.colmenar</b></div></div></div>
</div>
<div class="page">
  <div class="tri"><i class="y"></i><i class="b"></i><i class="c"></i></div>
  <div class="bhead"><img src="${logo}"><h2>Nuestra <em>Carta</em></h2><div class="u"><b>Av. de América, 9 · Colmenar Viejo</b><br>919 47 20 27 · barlaguaira.es · @laguairabar.colmenar</div></div>
  <div class="mdbar"><em>⭐ Menú del Día</em> <span>Lunes a viernes, mediodía. Primero, bebida y postre o café.<br>Varía según el día: ¡pregúntanos!</span> <b>12,50€</b></div>
  <div class="cols"><div>${carta.slice(0, mid).join('')}</div><div>${carta.slice(mid).join('')}</div></div>
  <div class="foot"><span>Precios con IVA incluido. Contorno: acompañante a elegir.</span><span>Consulta alérgenos con nuestro equipo.</span></div>
</div>
</body></html>`;
  fs.writeFileSync(path.join(__dirname, 'flyer.html'), html);
  const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const p = await browser.newPage();
  await p.setViewport({ width: 582, height: 816, deviceScaleFactor: 2 });
  await p.setContent(html, { waitUntil: 'load', timeout: 60000 });
  await p.evaluate(() => document.fonts.ready);
  await new Promise(r => setTimeout(r, 1500));
  const over = await p.evaluate(() => [...document.querySelectorAll('.page')].map(pg => {
    const pr = pg.getBoundingClientRect();
    const bottoms = [...pg.querySelectorAll('section,.links')].map(e => e.getBoundingClientRect().bottom - pr.top);
    const f = pg.querySelector('.foot'); return { pie: f ? Math.round(f.getBoundingClientRect().top - pr.top) : null, alto: Math.round(pr.height), contenidoHasta: Math.round(Math.max(...bottoms)), scroll: pg.scrollHeight, cliente: pg.clientHeight };
  }));
  console.log(JSON.stringify(over));
  await p.pdf({ path: out + 'flyer-la-guaira-A5.pdf', preferCSSPageSize: true, printBackground: true });
  const pages = await p.$$('.page');
  await pages[0].screenshot({ path: out + 'flyer-cara-delantera.png' });
  await pages[1].screenshot({ path: out + 'flyer-carta.png' });
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
