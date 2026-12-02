/* =========================================================
   art.js — original hand-drawn SVG stickers used in the page
   (no images needed, so they stay sharp on every screen)
   ========================================================= */
const ART = {
  // two cute little bears with a floating heart
  friends: `
  <svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#1F2A44" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <!-- left bear -->
      <circle cx="70" cy="48" r="15" fill="#C9A27E"/><circle cx="70" cy="48" r="7" fill="#F2C9C2" stroke="none"/>
      <circle cx="126" cy="48" r="15" fill="#C9A27E"/><circle cx="126" cy="48" r="7" fill="#F2C9C2" stroke="none"/>
      <ellipse cx="98" cy="90" rx="50" ry="46" fill="#D9B793"/>
      <ellipse cx="102" cy="104" rx="20" ry="15" fill="#F4E3CF"/>
      <circle cx="82" cy="86" r="4.5" fill="#1F2A44" stroke="none"/><circle cx="114" cy="86" r="4.5" fill="#1F2A44" stroke="none"/>
      <path d="M97 100 q5 4 10 0" fill="none"/>
      <!-- right bunny -->
      <path d="M160 52 q-6 -46 12 -44 q14 2 6 48" fill="#FFFFFF"/>
      <path d="M196 52 q4 -46 20 -40 q14 6 -2 46" fill="#FFFFFF"/>
      <ellipse cx="188" cy="92" rx="48" ry="44" fill="#FFFFFF"/>
      <circle cx="172" cy="88" r="4.5" fill="#1F2A44" stroke="none"/><circle cx="204" cy="88" r="4.5" fill="#1F2A44" stroke="none"/>
      <path d="M183 100 q5 5 10 0" fill="none"/>
    </g>
    <ellipse cx="72" cy="104" rx="9" ry="5" fill="#F4A6B4" opacity=".75"/>
    <ellipse cx="128" cy="104" rx="9" ry="5" fill="#F4A6B4" opacity=".75"/>
    <ellipse cx="160" cy="104" rx="9" ry="5" fill="#F4A6B4" opacity=".75"/>
    <ellipse cx="216" cy="104" rx="9" ry="5" fill="#F4A6B4" opacity=".75"/>
    <path class="float-heart" d="M143 40 c-8 -12 -26 -4 -16 10 l16 14 l16 -14 c10 -14 -8 -22 -16 -10z" fill="#E8546E" stroke="#1F2A44" stroke-width="2.5"/>
  </svg>`,

  // small blue bouquet sticker
  bouquetBlue: `
  <svg viewBox="0 0 120 130" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#1F2A44" stroke-width="2.5" stroke-linejoin="round">
      <path d="M38 70 L60 126 L82 70 Z" fill="#FFFFFF"/>
      <path d="M60 126 L48 90 M60 126 L72 90" fill="none"/>
      ${[[40,52],[60,40],[80,52],[50,66],[70,66],[60,56]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="13" fill="${i%2?'#7FA3E8':'#3E63C6'}"/><circle cx="${x}" cy="${y}" r="4" fill="#FFFFFF"/>`).join('')}
      <path d="M52 108 q8 8 16 0 l-8 14 z" fill="#E8546E"/>
    </g>
  </svg>`,

  // red rose bouquet
  bouquetRed: `
  <svg viewBox="0 0 160 190" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#1F2A44" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <path d="M44 92 L80 182 L116 92 Z" fill="#F4E7C9"/>
      <path d="M80 182 L62 120 M80 182 L98 120" fill="none"/>
      <path d="M30 80 q-12 -10 -2 -22 q12 6 14 18z" fill="#7FB48A"/>
      <path d="M130 80 q12 -10 2 -22 q-12 6 -14 18z" fill="#7FB48A"/>
      ${[[56,70],[104,70],[80,56],[66,96],[96,96],[80,80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="18" fill="#D63C55"/><path d="M${x-8} ${y} q8 -10 16 0 q-8 8 -16 0z M${x-4} ${y-6} q6 4 0 10" fill="none" stroke="#8E1F33" stroke-width="2.2"/>`).join('')}
      <path d="M66 150 q14 10 28 0 l-14 22 z" fill="#3E63C6"/>
    </g>
  </svg>`,

  // birthday cake with a candle (flame has its own id)
  cake: `
  <svg viewBox="0 0 170 190" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#1F2A44" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="85" cy="172" rx="76" ry="12" fill="#CFE0F7"/>
      <path d="M22 110 v54 q63 18 126 0 v-54 z" fill="#FBF3EA"/>
      <path d="M22 132 q16 10 31 0 q16 10 31 0 q16 10 32 0 q16 10 32 0" fill="none" stroke="#D63C55"/>
      <ellipse cx="85" cy="110" rx="63" ry="16" fill="#F7C9D2"/>
      <path d="M36 74 v38 q49 14 98 0 v-38 z" fill="#FFFFFF"/>
      <path d="M36 82 q12 16 24 0 q12 16 25 0 q12 16 25 0 q12 16 24 0" fill="#D63C55"/>
      <ellipse cx="85" cy="74" rx="49" ry="12" fill="#D63C55"/>
      <rect x="79" y="34" width="12" height="40" rx="3" fill="#7FA3E8"/>
      <path d="M79 44 l12 -6 M79 56 l12 -6 M79 68 l12 -6" fill="none" stroke="#FFFFFF" stroke-width="2.5"/>
      ${[[52,104],[118,104],[70,118],[100,118]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#3E63C6" stroke="none"/>`).join('')}
    </g>
    <g id="flame"><path d="M85 8 q-12 14 -4 22 q4 4 8 0 q8 -8 -4 -22z" fill="#FFC94A" stroke="#E8863A" stroke-width="2.5"/></g>
    <g id="smoke" opacity="0"><path d="M85 28 q-8 -8 0 -14 q8 -6 0 -14" fill="none" stroke="#A9B4C8" stroke-width="3" stroke-linecap="round"/></g>
  </svg>`,

  // gift box; the lid is its own group so it can fly off
  giftbox: `
  <svg viewBox="0 0 170 190" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#1F2A44" stroke-width="3" stroke-linejoin="round">
      <rect x="24" y="86" width="122" height="94" rx="6" fill="#FBF3EA"/>
      <path d="M24 108 h122 M24 132 h122 M24 156 h122" stroke="#D63C55" stroke-width="4"/>
      <rect x="74" y="86" width="22" height="94" fill="#3E63C6"/>
    </g>
    <g id="lid" stroke="#1F2A44" stroke-width="3" stroke-linejoin="round">
      <path d="M85 62 q-30 -40 -44 -16 q-6 18 44 16z" fill="#3E63C6"/>
      <path d="M85 62 q30 -40 44 -16 q6 18 -44 16z" fill="#3E63C6"/>
      <rect x="14" y="60" width="142" height="30" rx="6" fill="#FBF3EA"/>
      <path d="M14 74 h142" stroke="#D63C55" stroke-width="4"/>
      <rect x="74" y="60" width="22" height="30" fill="#3E63C6"/>
    </g>
  </svg>`,

  camera: `
  <svg viewBox="0 0 150 110" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#1F2A44" stroke-width="3" stroke-linejoin="round">
      <rect x="50" y="10" width="40" height="18" rx="4" fill="#3A3F4B"/>
      <rect x="8" y="22" width="134" height="80" rx="12" fill="#2B303B"/>
      <rect x="8" y="40" width="134" height="44" fill="#4A505E"/>
      <circle cx="75" cy="62" r="34" fill="#1C2029"/>
      <circle cx="75" cy="62" r="24" fill="#3E63C6"/>
      <circle cx="75" cy="62" r="13" fill="#0F1320"/>
      <circle cx="68" cy="55" r="5" fill="#FFFFFF" stroke="none" opacity=".8"/>
      <rect x="112" y="28" width="18" height="9" rx="2" fill="#E8546E"/>
    </g>
  </svg>`,

  plane: `
  <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#1F2A44" stroke-width="2.5" stroke-linejoin="round">
      <path d="M6 40 L112 6 L70 74 L56 50 Z" fill="#FFFFFF"/>
      <path d="M112 6 L56 50 L50 70 L70 58" fill="#CFE0F7"/>
    </g>
    <path d="M6 40 q-10 20 10 32" fill="none" stroke="#7FA3E8" stroke-width="2" stroke-dasharray="4 5"/>
  </svg>`
};
