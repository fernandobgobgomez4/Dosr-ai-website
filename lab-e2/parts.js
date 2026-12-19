// E2 lab: drawings ported line for line from the app (dosr-ai/components). Nothing here is drawn fresh.
//   obsidian()  = components/Backdrop.tsx Obsidian (BACKDROP.obsidian in lib/theme.ts)
//   syringe()   = components/SyringeBody.tsx SyringeBody, U-100 1 mL spec, viewBox 0 22 360 74 (SyringeStrip)
//   vial()      = components/VialGlyph.tsx, mixed vial, liquid in the accent
const T = { bg: '#070709', em: '#10b981', emHi: '#34d399', borderHi: '#2d2d36', muted: '#8a8a94', amber: '#f59e0b', ink: '#ffffff' };

function obsidian(accent = T.em, id = 'ob') {
  return `<svg viewBox="0 0 440 956" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
<defs>
<linearGradient id="${id}1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22222b"/><stop offset="1" stop-color="#070709"/></linearGradient>
<linearGradient id="${id}2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#191920"/><stop offset="1" stop-color="#050507"/></linearGradient>
<linearGradient id="${id}3" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#050507"/><stop offset="1" stop-color="#15151b"/></linearGradient>
</defs>
<rect width="440" height="956" fill="#050507"/>
<polygon points="520,-120 120,330 470,200" fill="url(#${id}1)"/>
<polygon points="520,-120 470,200 560,520" fill="url(#${id}2)"/>
<polygon points="520,-120 -80,60 120,330" fill="url(#${id}3)"/>
<polyline points="120,330 470,200" fill="none" stroke="${accent}" stroke-opacity="0.4" stroke-width="1.4"/>
<polyline points="-80,60 520,-120" fill="none" stroke="#fff" stroke-opacity="0.05" stroke-width="1"/>
</svg>`;
}

function syringe(frac = 0.1, fill = T.em) {
  const SY = { L: 66, R: 292, top: 40, bot: 76 }, MID = 58, INK = '#000', O = 2.2;
  const spec = { cap: 100, step: 2, label: 5 };
  const steps = Math.round(spec.cap / spec.step);
  const fx = SY.L + frac * (SY.R - SY.L), rod = 316 + frac * 30, cap = T.amber, h = SY.bot - SY.top;
  const wx = SY.R + 7, wt = SY.top - 16, wb = SY.bot + 16;
  const wings = `M${wx} ${wt + 6} Q${wx} ${wt} ${wx + 5} ${wt} H${wx + 8} V${wb} H${wx + 5} Q${wx} ${wb} ${wx} ${wb - 6} Z`;
  let ticks = '';
  for (let i = 0; i <= steps; i++) {
    const x = SY.L + (i / steps) * (SY.R - SY.L), big = i % spec.label === 0;
    ticks += `<line x1="${x}" y1="${SY.top + 1}" x2="${x}" y2="${SY.top + (big ? 14 : 6.5)}" stroke="#fafafa" stroke-width="${big ? 1.6 : 1}"/>`;
    if (big && Math.abs(x - fx) > 8) ticks += `<text x="${x}" y="${SY.top + 25}" font-size="9" fill="#fafafa" font-family="Geist Mono, monospace" text-anchor="middle">${Math.round(i * spec.step)}</text>`;
  }
  return `<svg viewBox="0 22 360 74" role="img" aria-label="U-100 syringe drawn to ${Math.round(frac * 100)} units">
<g transform="translate(3 3)"><rect x="61" y="${SY.top}" width="${SY.R - 53}" height="${h}" rx="7" fill="${INK}"/><rect x="50" y="${MID - 10}" width="11" height="20" rx="3" fill="${INK}"/><path d="${wings}" fill="${INK}"/><rect x="${rod}" y="${SY.top - 4}" width="7" height="${h + 8}" rx="3.5" fill="${INK}"/></g>
<path d="M3 ${MID + 1} L9 ${MID - 1} H44 V${MID + 1} Z" fill="#d4d4d8" stroke="${INK}" stroke-width="1"/>
<rect x="42" y="${MID - 4.5}" width="9" height="9" rx="1.5" fill="#71717a" stroke="${INK}" stroke-width="${O}"/>
<rect x="50" y="${MID - 10}" width="11" height="20" rx="3" fill="${cap}" stroke="${INK}" stroke-width="${O}"/>
<rect x="61" y="${SY.top}" width="${SY.R - 53}" height="${h}" rx="7" fill="${T.borderHi}" stroke="${INK}" stroke-width="${O}"/>
${frac > 0 ? `<rect x="${SY.L - 1}" y="${SY.top + 3}" width="${fx - SY.L + 1}" height="${h - 6}" rx="3" fill="${fill}"/>` : ''}
<rect x="${fx + 15}" y="${MID - 5}" width="${rod - fx - 15}" height="10" fill="${T.muted}" stroke="${INK}" stroke-width="${O}"/>
<line x1="${fx + 15}" y1="${MID}" x2="${rod}" y2="${MID}" stroke="#3f3f46" stroke-width="1.4"/>
<rect x="${rod}" y="${SY.top - 4}" width="7" height="${h + 8}" rx="3.5" fill="#a1a1aa" stroke="${INK}" stroke-width="${O}"/>
<rect x="${fx}" y="${SY.top + 2}" width="15" height="${h - 4}" rx="3" fill="#18181b" stroke="${INK}" stroke-width="${O}"/>
<line x1="${fx + 5}" y1="${SY.top + 3.5}" x2="${fx + 5}" y2="${SY.bot - 3.5}" stroke="#3f3f46" stroke-width="1.3"/>
<line x1="${fx + 10}" y1="${SY.top + 3.5}" x2="${fx + 10}" y2="${SY.bot - 3.5}" stroke="#3f3f46" stroke-width="1.3"/>
<line x1="${fx}" y1="${SY.top + 2}" x2="${fx}" y2="${SY.bot - 2}" stroke="#fff" stroke-width="2.4"/>
<path d="${wings}" fill="#a1a1aa" stroke="${INK}" stroke-width="${O}"/>
${ticks}</svg>`;
}

function vial(frac = 0.8, label = '5 MG') {
  const BX = 4, BW = 32, BTOP = 30, BBOT = 92, FT = 38, FB = 89, top = FB - (FB - FT) * frac;
  const body = `M${BX} ${BTOP + 4} Q${BX} ${BTOP} ${BX + 4} ${BTOP} H${BX + BW - 4} Q${BX + BW} ${BTOP} ${BX + BW} ${BTOP + 4} V${BBOT - 5} Q${BX + BW} ${BBOT} ${BX + BW - 5} ${BBOT} H${BX + 5} Q${BX} ${BBOT} ${BX} ${BBOT - 5} Z`;
  return `<svg viewBox="0 0 40 96" role="img" aria-label="Mixed vial">
<defs><clipPath id="vc"><path d="${body}"/></clipPath>
<linearGradient id="vg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".25" stop-color="#fff" stop-opacity=".02"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".08"/></linearGradient></defs>
<rect x="11" y="7" width="18" height="6" rx="2" fill="#4b5563"/><circle cx="20" cy="10" r="1.3" fill="#1f2937"/>
<rect x="10" y="12" width="20" height="9" rx="1.5" fill="#9ca3af"/><line x1="10" y1="16.5" x2="30" y2="16.5" stroke="#6b7280" stroke-width=".6"/>
<path d="M13 21 V25 Q${BX} 26 ${BX} ${BTOP + 4} H${BX + BW} Q${BX + BW} 26 27 25 V21 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.22)" stroke-width=".8"/>
<g clip-path="url(#vc)"><rect x="${BX}" y="${BTOP}" width="${BW}" height="${BBOT - BTOP}" fill="rgba(255,255,255,0.04)"/>
<rect x="${BX}" y="${top}" width="${BW}" height="${BBOT - top}" fill="${T.em}" opacity=".78"/><line x1="${BX}" y1="${top}" x2="${BX + BW}" y2="${top}" stroke="${T.emHi}"/>
<rect x="${BX}" y="${BTOP + 1}" width="${BW}" height="${FT - BTOP - 1}" fill="#f4f4f5"/>
<text x="20" y="${BTOP + 6.6}" font-size="4.6" font-family="Geist, sans-serif" font-weight="700" fill="#18181b" text-anchor="middle">${label}</text>
<rect x="${BX}" y="${BTOP}" width="${BW}" height="${BBOT - BTOP}" fill="url(#vg)"/></g>
<path d="${body}" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width=".9"/></svg>`;
}

document.querySelectorAll('[data-draw]').forEach((el) => {
  const [k, ...a] = el.dataset.draw.split(':');
  el.innerHTML = k === 'obsidian' ? obsidian(a[0] || T.em, 'ob' + Math.random().toString(36).slice(2, 6))
    : k === 'syringe' ? syringe(+(a[0] || 0.1)) : k === 'vial' ? vial(+(a[0] || 0.8), a[1] || '5 MG') : '';
});
