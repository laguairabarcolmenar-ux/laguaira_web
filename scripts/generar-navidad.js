// Especial de temporada (Navidad): genera en code.html
//   1) la sección destacada de la portada, entre <!-- TEMPORADA:INICIO --> y <!-- TEMPORADA:FIN --> (justo después del hero)
//   2) el aviso dentro de la carta, entre <!-- TEMPORADA-CARTA:INICIO --> y <!-- TEMPORADA-CARTA:FIN -->
// Los datos salen de carta.json → "temporada". Con "activa": false, los dos bloques quedan vacíos.
// Lo llama generar-carta.js; también se puede ejecutar solo: node scripts/generar-navidad.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const htmlFile = path.join(root, 'code.html');
const carta = JSON.parse(fs.readFileSync(path.join(root, 'carta.json'), 'utf8'));
const t = carta.temporada || { activa: false };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const wa = txt => `https://api.whatsapp.com/send?phone=34643128808&amp;text=${encodeURIComponent(txt)}`;
const precio = p => esc(p).replace(/,00€$/, '€');

// Estrellas doradas decorativas (posiciones fijas)
const estrellas = [[6, 12, 1.4], [18, 70, .9], [30, 24, .7], [52, 8, 1.1], [70, 80, .8], [88, 18, 1.5], [94, 62, .9], [78, 40, .6], [10, 90, 1], [44, 92, .7]]
  .map(([x, y, s]) => `<svg aria-hidden="true" class="absolute pointer-events-none" style="left:${x}%;top:${y}%;width:${Math.round(22 * s)}px;height:${Math.round(22 * s)}px;opacity:.55" viewBox="-10 -10 20 20"><path d="M0,-10 L2.4,-2.4 10,0 2.4,2.4 0,10 -2.4,2.4 -10,0 -2.4,-2.4Z" fill="#FFD700"/></svg>`).join('');

const tarjeta = p => `<article class="group relative bg-[#FFFDF5] text-[#241A00] rounded-[32px] overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.45)] flex flex-col">
<div class="relative aspect-[4/3] overflow-hidden">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="${esc(p.foto)}" alt="${esc(p.alt || p.nombre)}" loading="lazy" decoding="async" width="960" height="720"/>
${p.etiqueta ? `<span class="absolute top-4 left-4 bg-[#C5221F] text-[#FFFDF5] font-label-sm text-label-sm font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow">${esc(p.etiqueta)}</span>` : ''}
<span class="absolute bottom-4 right-4 w-28 h-28 rounded-full bg-[#FFD700] text-[#7A1012] flex flex-col items-center justify-center shadow-[0_14px_30px_rgba(0,0,0,0.35)] border-4 border-[#FFFDF5] z-10 rotate-[-8deg]"><span class="text-[11px] font-extrabold uppercase tracking-widest">Solo</span><span class="font-display-lg text-[36px] leading-none font-black">${precio(p.precio)}</span></span>
</div>
<div class="p-space-lg flex flex-col gap-space-sm flex-1">
<h3 class="font-headline-md text-headline-md font-extrabold">${esc(p.nombre)}</h3>
<p class="font-body-md text-body-md text-[#5A4632]">${esc(p.detalle)}</p>
<a class="warm-btn mt-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5A] text-[#0D2B17] font-label-lg text-label-lg font-extrabold px-space-lg py-3.5 rounded-2xl shadow-[0_10px_25px_rgba(37,211,102,0.35)] transition-colors" href="${wa(p.whatsapp)}" target="_blank" rel="noopener noreferrer">
<span class="material-symbols-outlined text-[20px]">chat</span> Encargar por WhatsApp</a>
</div>
</article>`;

const seccion = !t.activa ? '' : `<section class="relative w-full py-space-xl px-margin-mobile lg:px-margin overflow-hidden scroll-mt-20" id="${esc(t.id)}" style="background: radial-gradient(1100px 600px at 50% 0%, #D42A26 0%, #A8191A 50%, #6E0E10 100%);">
${estrellas}
<div class="absolute top-0 left-0 right-0 h-2 flex" aria-hidden="true"><i class="flex-1 bg-[#FFD700]"></i><i class="flex-1 bg-[#1A3D9E]"></i><i class="flex-1 bg-[#FFFDF5]"></i></div>
<div class="relative max-w-6xl mx-auto">
<div class="grid lg:grid-cols-[1fr_1.35fr] gap-space-xl items-center">
<div class="text-[#FFFDF5]">
<span class="inline-flex items-center gap-2 bg-[#FFD700] text-[#7A1012] font-label-md text-label-md font-extrabold uppercase tracking-widest px-4 py-2 rounded-full shadow-lg"><span aria-hidden="true">${esc(t.emoji)}</span> ${esc(t.sobre)}</span>
<h2 class="fx-rise font-headline-xl text-headline-xl lg:text-[56px] lg:leading-[1.05] font-extrabold mt-space-md drop-shadow-[0_4px_18px_rgba(0,0,0,0.35)]">${esc(t.titulo)}</h2>
<p class="font-body-lg text-body-lg text-[#FFE1D6] mt-space-md max-w-md">${esc(t.texto)}</p>
<ul class="mt-space-lg flex flex-col gap-2 font-label-lg text-label-lg">
${t.productos.map(p => `<li class="flex items-center justify-between gap-4 bg-[#0D0B0A]/25 border border-[#FFD700]/30 rounded-2xl px-space-md py-3"><span class="font-bold">${esc(p.nombre)}</span><span class="font-extrabold text-[#FFD700] text-[20px]">${precio(p.precio)}</span></li>`).join('\n')}
</ul>
<a class="warm-btn mt-space-lg inline-flex items-center gap-2 bg-[#FFFDF5] text-[#A8191A] font-label-lg text-label-lg font-extrabold px-space-lg py-3.5 rounded-2xl shadow-xl" href="${wa('Hola, quiero hacer un encargo de Navidad')}" target="_blank" rel="noopener noreferrer">
<span class="material-symbols-outlined text-[20px]">chat</span> Encargos: 643 12 88 08</a>
</div>
<div class="grid sm:grid-cols-2 gap-space-lg">
${t.productos.map(tarjeta).join('\n')}
</div>
</div>
</div>
</section>`;

const aviso = !t.activa ? '' : `<a class="group flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm rounded-[24px] px-space-lg py-space-md text-[#FFFDF5] shadow-xl border border-[#FFD700]/40" href="#${esc(t.id)}" style="background: linear-gradient(110deg, #A8191A 0%, #C5221F 60%, #8E1416 100%);">
<span class="flex items-center gap-3"><span class="text-[28px]" aria-hidden="true">${esc(t.emoji)}</span><span><span class="block font-label-sm text-label-sm uppercase tracking-widest text-[#FFD700] font-extrabold">${esc(t.sobre)}</span><span class="font-title-md text-title-md font-bold">${t.productos.map(p => `${esc(p.nombre)} <b class="text-[#FFD700]">${precio(p.precio)}</b>`).join(' · ')}</span></span></span>
<span class="inline-flex items-center gap-1 font-label-md text-label-md font-extrabold text-[#FFD700] group-hover:gap-2 transition-all">Ver y encargar <span class="material-symbols-outlined text-[18px]">arrow_forward</span></span>
</a>`;

let html = fs.readFileSync(htmlFile, 'utf8');
const NL = html.includes('\r\n') ? '\r\n' : '\n';
html = html.replace(/\r\n/g, '\n');
const entre = (a, b, contenido) => {
  const i = html.indexOf(a), j = html.indexOf(b);
  if (i < 0 || j < i) throw new Error(`No encuentro los marcadores ${a} / ${b} en code.html`);
  html = html.slice(0, i + a.length) + '\n' + contenido + '\n' + html.slice(j);
};
entre('<!-- TEMPORADA:INICIO -->', '<!-- TEMPORADA:FIN -->', seccion);
entre('<!-- TEMPORADA-CARTA:INICIO -->', '<!-- TEMPORADA-CARTA:FIN -->', aviso);
html = require('./webp').usarWebp(html);
fs.writeFileSync(htmlFile, html.replace(/\n/g, NL));
console.log(t.activa ? `Temporada "${t.sobre}": ${t.productos.length} productos en portada y carta.` : 'Temporada desactivada.');
