/* ============================================
   IRONWAY FORGE — Products Data
   ============================================ */

const SVG_IMAGES = {

  halter: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g_steel_h" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#4a4a4a"/><stop offset="40%" style="stop-color:#888"/><stop offset="60%" style="stop-color:#555"/><stop offset="100%" style="stop-color:#2a2a2a"/></linearGradient>
      <linearGradient id="g_rubber_h" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#1a1a1a"/><stop offset="50%" style="stop-color:#333"/><stop offset="100%" style="stop-color:#111"/></linearGradient>
    </defs>
    <rect width="400" height="300" fill="#141414"/>
    <rect x="40" y="110" width="70" height="80" rx="8" fill="url(#g_rubber_h)"/><rect x="50" y="120" width="50" height="60" rx="4" fill="#222"/><text x="75" y="158" text-anchor="middle" fill="#c9501e" font-family="monospace" font-size="11" font-weight="bold">20</text><text x="75" y="170" text-anchor="middle" fill="#666" font-family="monospace" font-size="8">KG</text>
    <rect x="110" y="130" width="180" height="40" rx="20" fill="url(#g_steel_h)"/>
    <line x1="130" y1="135" x2="130" y2="165" stroke="#333" stroke-width="1.5" opacity="0.7"/><line x1="145" y1="133" x2="145" y2="167" stroke="#333" stroke-width="1.5" opacity="0.7"/><line x1="160" y1="132" x2="160" y2="168" stroke="#555" stroke-width="1.5" opacity="0.7"/><line x1="240" y1="132" x2="240" y2="168" stroke="#555" stroke-width="1.5" opacity="0.7"/><line x1="255" y1="133" x2="255" y2="167" stroke="#333" stroke-width="1.5" opacity="0.7"/><line x1="270" y1="135" x2="270" y2="165" stroke="#333" stroke-width="1.5" opacity="0.7"/>
    <rect x="190" y="132" width="20" height="36" rx="3" fill="rgba(255,255,255,0.06)"/>
    <rect x="290" y="110" width="70" height="80" rx="8" fill="url(#g_rubber_h)"/><rect x="300" y="120" width="50" height="60" rx="4" fill="#222"/><text x="325" y="158" text-anchor="middle" fill="#c9501e" font-family="monospace" font-size="11" font-weight="bold">20</text><text x="325" y="170" text-anchor="middle" fill="#666" font-family="monospace" font-size="8">KG</text>
    <ellipse cx="200" cy="225" rx="130" ry="12" fill="rgba(0,0,0,0.6)"/>
  </svg>`,

  barra: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g_chrome_b" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:#aaa"/><stop offset="25%" style="stop-color:#eee"/><stop offset="50%" style="stop-color:#ccc"/><stop offset="75%" style="stop-color:#888"/><stop offset="100%" style="stop-color:#555"/></linearGradient>
      <linearGradient id="g_plate_b" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#222"/><stop offset="50%" style="stop-color:#3a3a3a"/><stop offset="100%" style="stop-color:#111"/></linearGradient>
    </defs>
    <rect width="400" height="300" fill="#141414"/>
    <rect x="30" y="143" width="340" height="14" rx="7" fill="url(#g_chrome_b)"/>
    <g opacity="0.4" stroke="#333" stroke-width="1"><line x1="100" y1="144" x2="98" y2="156"/><line x1="107" y1="144" x2="105" y2="156"/><line x1="114" y1="144" x2="112" y2="156"/><line x1="121" y1="144" x2="119" y2="156"/><line x1="128" y1="144" x2="126" y2="156"/><line x1="135" y1="144" x2="133" y2="156"/><line x1="142" y1="144" x2="140" y2="156"/><line x1="265" y1="144" x2="263" y2="156"/><line x1="272" y1="144" x2="270" y2="156"/><line x1="279" y1="144" x2="277" y2="156"/><line x1="286" y1="144" x2="284" y2="156"/><line x1="293" y1="144" x2="291" y2="156"/><line x1="300" y1="144" x2="298" y2="156"/></g>
    <rect x="30" y="105" width="22" height="90" rx="3" fill="url(#g_plate_b)"/><rect x="58" y="112" width="18" height="76" rx="3" fill="#1a1a1a"/>
    <rect x="348" y="105" width="22" height="90" rx="3" fill="url(#g_plate_b)"/><rect x="324" y="112" width="18" height="76" rx="3" fill="#1a1a1a"/>
    <rect x="30" y="143" width="340" height="4" rx="2" fill="rgba(255,255,255,0.15)"/>
    <ellipse cx="200" cy="240" rx="170" ry="10" fill="rgba(0,0,0,0.7)"/>
  </svg>`,

  whey: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g_can_w" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#1e1e1e"/><stop offset="20%" style="stop-color:#2a2a2a"/><stop offset="50%" style="stop-color:#333"/><stop offset="80%" style="stop-color:#2a2a2a"/><stop offset="100%" style="stop-color:#1e1e1e"/></linearGradient>
      <linearGradient id="g_lbl_w" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#8a1a05"/><stop offset="50%" style="stop-color:#c9501e"/><stop offset="100%" style="stop-color:#8a1a05"/></linearGradient>
      <linearGradient id="g_lid_w" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:#444"/><stop offset="100%" style="stop-color:#222"/></linearGradient>
    </defs>
    <rect width="400" height="400" fill="#141414"/>
    <ellipse cx="200" cy="360" rx="100" ry="18" fill="rgba(0,0,0,0.7)"/>
    <rect x="100" y="80" width="200" height="260" rx="12" fill="url(#g_can_w)"/>
    <rect x="100" y="150" width="200" height="120" fill="url(#g_lbl_w)"/>
    <text x="200" y="195" text-anchor="middle" fill="white" font-family="Impact, sans-serif" font-size="28" font-weight="bold" letter-spacing="3">IRONWAY</text>
    <text x="200" y="220" text-anchor="middle" fill="#ffe" font-family="Arial, sans-serif" font-size="11" font-weight="bold" letter-spacing="6">WHEY PROTEIN</text>
    <text x="200" y="240" text-anchor="middle" fill="#ffcc88" font-family="Arial, sans-serif" font-size="9" letter-spacing="3">ISOLADO 2KG</text>
    <rect x="100" y="270" width="200" height="35" fill="rgba(0,0,0,0.4)"/>
    <text x="145" y="285" text-anchor="middle" fill="white" font-family="Arial" font-size="14" font-weight="bold">27g</text><text x="145" y="297" text-anchor="middle" fill="#aaa" font-family="Arial" font-size="8">PROTEÍNA</text>
    <text x="200" y="285" text-anchor="middle" fill="white" font-family="Arial" font-size="14" font-weight="bold">110</text><text x="200" y="297" text-anchor="middle" fill="#aaa" font-family="Arial" font-size="8">KCAL</text>
    <text x="255" y="285" text-anchor="middle" fill="white" font-family="Arial" font-size="14" font-weight="bold">0g</text><text x="255" y="297" text-anchor="middle" fill="#aaa" font-family="Arial" font-size="8">GORDURA</text>
    <rect x="95" y="68" width="210" height="22" rx="8" fill="url(#g_lid_w)"/><rect x="95" y="68" width="210" height="8" rx="4" fill="rgba(255,255,255,0.1)"/>
    <rect x="160" y="60" width="80" height="14" rx="7" fill="#333"/>
    <rect x="110" y="80" width="8" height="260" rx="4" fill="rgba(255,255,255,0.06)"/>
    <rect x="130" y="315" width="140" height="20" rx="10" fill="rgba(212,160,23,0.2)" stroke="#d4a017" stroke-width="1"/>
    <text x="200" y="329" text-anchor="middle" fill="#d4a017" font-family="Arial" font-size="9" font-weight="bold" letter-spacing="2">CHOCOLATE · 66 DOSES</text>
  </svg>`,

  creatina: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g_cc" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#0a1a0a"/><stop offset="50%" style="stop-color:#122212"/><stop offset="100%" style="stop-color:#0a1a0a"/></linearGradient>
      <linearGradient id="g_cl" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#1a4a1a"/><stop offset="50%" style="stop-color:#2a7a2a"/><stop offset="100%" style="stop-color:#1a4a1a"/></linearGradient>
    </defs>
    <rect width="400" height="400" fill="#141414"/>
    <ellipse cx="200" cy="362" rx="95" ry="16" fill="rgba(0,0,0,0.7)"/>
    <rect x="105" y="85" width="190" height="255" rx="10" fill="url(#g_cc)"/>
    <rect x="105" y="160" width="190" height="110" fill="url(#g_cl)"/>
    <text x="200" y="200" text-anchor="middle" fill="white" font-family="Impact" font-size="26" font-weight="bold" letter-spacing="2">IRONWAY</text>
    <text x="200" y="222" text-anchor="middle" fill="#aaffaa" font-family="Arial" font-size="11" font-weight="bold" letter-spacing="5">CREATINA</text>
    <text x="200" y="240" text-anchor="middle" fill="#88cc88" font-family="Arial" font-size="9" letter-spacing="3">MONOHIDRATADA 300G</text>
    <rect x="105" y="270" width="190" height="30" fill="rgba(0,0,0,0.3)"/>
    <text x="200" y="282" text-anchor="middle" fill="white" font-family="Arial" font-size="10" font-weight="bold">99.9% PURO · MICRONIZADO</text>
    <text x="200" y="295" text-anchor="middle" fill="#aaa" font-family="Arial" font-size="8">60 DOSES · 5G POR DOSE</text>
    <rect x="100" y="73" width="200" height="20" rx="7" fill="#1e2e1e"/><rect x="100" y="73" width="200" height="7" rx="4" fill="rgba(255,255,255,0.08)"/>
    <rect x="155" y="62" width="90" height="16" rx="8" fill="#2a3a2a"/>
    <rect x="115" y="85" width="7" height="255" rx="3" fill="rgba(255,255,255,0.05)"/>
  </svg>`,

  preWorkout: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g_pw" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#1a0a00"/><stop offset="50%" style="stop-color:#2a1400"/><stop offset="100%" style="stop-color:#1a0a00"/></linearGradient>
      <linearGradient id="g_pwl" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#7a2a00"/><stop offset="50%" style="stop-color:#c9501e"/><stop offset="100%" style="stop-color:#8a1a00"/></linearGradient>
    </defs>
    <rect width="400" height="400" fill="#141414"/>
    <ellipse cx="200" cy="362" rx="90" ry="15" fill="rgba(0,0,0,0.7)"/>
    <rect x="110" y="90" width="180" height="250" rx="10" fill="url(#g_pw)"/>
    <rect x="110" y="155" width="180" height="115" fill="url(#g_pwl)"/>
    <polygon points="180,162 190,185 175,185 195,205 185,205 205,182 195,182 210,162" fill="rgba(255,200,0,0.3)"/>
    <text x="200" y="193" text-anchor="middle" fill="white" font-family="Impact" font-size="22" font-weight="bold" letter-spacing="1">IRONWAY</text>
    <text x="200" y="212" text-anchor="middle" fill="#ffcc44" font-family="Arial" font-size="9" font-weight="bold" letter-spacing="4">PRE-WORKOUT</text>
    <text x="200" y="228" text-anchor="middle" fill="#ffaa88" font-family="Arial" font-size="8" letter-spacing="2">EXPLOSIVE 300G</text>
    <rect x="110" y="270" width="180" height="32" fill="rgba(0,0,0,0.4)"/>
    <text x="200" y="284" text-anchor="middle" fill="white" font-family="Arial" font-size="9" font-weight="bold">CAFEÍNA · BETA-ALANINA · CITRULINA</text>
    <text x="200" y="296" text-anchor="middle" fill="#aaa" font-family="Arial" font-size="8">30 DOSES · MÁXIMA ENERGIA</text>
    <rect x="105" y="78" width="190" height="20" rx="8" fill="#2a1800"/>
    <rect x="155" y="66" width="90" height="16" rx="8" fill="#1e1200"/>
    <rect x="120" y="90" width="7" height="250" rx="3" fill="rgba(255,255,255,0.06)"/>
  </svg>`,

  bcaa: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g_ba" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#0a001a"/><stop offset="50%" style="stop-color:#130028"/><stop offset="100%" style="stop-color:#0a001a"/></linearGradient>
      <linearGradient id="g_bal" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#2a0060"/><stop offset="50%" style="stop-color:#6020aa"/><stop offset="100%" style="stop-color:#2a0060"/></linearGradient>
    </defs>
    <rect width="400" height="400" fill="#141414"/>
    <ellipse cx="200" cy="362" rx="90" ry="15" fill="rgba(0,0,0,0.7)"/>
    <rect x="110" y="90" width="180" height="250" rx="10" fill="url(#g_ba)"/>
    <rect x="110" y="158" width="180" height="110" fill="url(#g_bal)"/>
    <text x="200" y="196" text-anchor="middle" fill="white" font-family="Impact" font-size="24" font-weight="bold" letter-spacing="2">IRONWAY</text>
    <text x="200" y="215" text-anchor="middle" fill="#cc88ff" font-family="Arial" font-size="11" font-weight="bold" letter-spacing="6">BCAA 2:1:1</text>
    <text x="200" y="232" text-anchor="middle" fill="#aa66dd" font-family="Arial" font-size="8" letter-spacing="3">AMINOÁCIDOS 300G</text>
    <rect x="110" y="268" width="180" height="32" fill="rgba(0,0,0,0.4)"/>
    <text x="200" y="282" text-anchor="middle" fill="white" font-family="Arial" font-size="8" font-weight="bold">LEUCINA · ISOLEUCINA · VALINA</text>
    <text x="200" y="294" text-anchor="middle" fill="#aaa" font-family="Arial" font-size="8">60 DOSES · RECUPERAÇÃO MUSCULAR</text>
    <rect x="105" y="78" width="190" height="20" rx="8" fill="#1a003a"/>
    <rect x="155" y="66" width="90" height="16" rx="8" fill="#130028"/>
    <rect x="120" y="90" width="7" height="250" rx="3" fill="rgba(255,255,255,0.05)"/>
  </svg>`,

  kettlebell: `<svg viewBox="0 0 400 350" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g_kb" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#3a3a3a"/><stop offset="40%" style="stop-color:#555"/><stop offset="100%" style="stop-color:#1a1a1a"/></linearGradient>
      <radialGradient id="g_kbs" cx="35%" cy="30%" r="40%"><stop offset="0%" style="stop-color:rgba(255,255,255,0.12)"/><stop offset="100%" style="stop-color:rgba(255,255,255,0)"/></radialGradient>
    </defs>
    <rect width="400" height="350" fill="#141414"/>
    <ellipse cx="200" cy="330" rx="90" ry="12" fill="rgba(0,0,0,0.7)"/>
    <path d="M155,90 Q155,50 200,50 Q245,50 245,90" fill="none" stroke="url(#g_kb)" stroke-width="28" stroke-linecap="round"/>
    <rect x="172" y="88" width="56" height="30" rx="4" fill="url(#g_kb)"/>
    <circle cx="200" cy="198" r="90" fill="url(#g_kb)"/>
    <circle cx="200" cy="198" r="90" fill="url(#g_kbs)"/>
    <text x="200" y="193" text-anchor="middle" fill="rgba(255,255,255,0.6)" font-family="Impact, sans-serif" font-size="32" font-weight="bold">24</text>
    <text x="200" y="215" text-anchor="middle" fill="rgba(255,255,255,0.4)" font-family="Arial" font-size="13" letter-spacing="2">KG</text>
    <path d="M130,275 Q200,285 270,275" fill="none" stroke="rgba(0,0,0,0.8)" stroke-width="6"/>
  </svg>`,

  cinto: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g_cou" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#3a2010"/><stop offset="40%" style="stop-color:#5a3018"/><stop offset="100%" style="stop-color:#2a1808"/></linearGradient>
      <linearGradient id="g_bck" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:#ccc"/><stop offset="50%" style="stop-color:#888"/><stop offset="100%" style="stop-color:#555"/></linearGradient>
    </defs>
    <rect width="400" height="300" fill="#141414"/>
    <ellipse cx="200" cy="275" rx="160" ry="12" fill="rgba(0,0,0,0.6)"/>
    <rect x="40" y="110" width="240" height="80" rx="8" fill="url(#g_cou)"/>
    <line x1="40" y1="125" x2="280" y2="125" stroke="rgba(0,0,0,0.2)" stroke-width="1"/><line x1="40" y1="145" x2="280" y2="145" stroke="rgba(0,0,0,0.2)" stroke-width="1"/><line x1="40" y1="165" x2="280" y2="165" stroke="rgba(0,0,0,0.2)" stroke-width="1"/>
    <rect x="48" y="118" width="224" height="64" rx="4" fill="none" stroke="rgba(180,140,80,0.5)" stroke-width="1.5" stroke-dasharray="6,4"/>
    <text x="155" y="156" text-anchor="middle" fill="rgba(180,140,80,0.7)" font-family="Impact" font-size="14" letter-spacing="3">IRONWAY FORGE</text>
    <rect x="280" y="100" width="80" height="100" rx="8" fill="url(#g_bck)"/>
    <rect x="292" y="112" width="56" height="76" rx="4" fill="rgba(0,0,0,0.3)"/>
    <rect x="296" y="125" width="4" height="50" rx="2" fill="#aaa"/>
    <rect x="310" y="148" width="28" height="4" rx="2" fill="#888"/>
    <circle cx="248" cy="150" r="5" fill="#1e1008"/><circle cx="230" cy="150" r="5" fill="#1e1008"/><circle cx="212" cy="150" r="5" fill="#1e1008"/>
    <text x="100" y="100" text-anchor="middle" fill="rgba(180,140,80,0.6)" font-family="monospace" font-size="10">10mm COURO GENUÍNO</text>
  </svg>`,

  luvas: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g_neo" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#1a1a1a"/><stop offset="50%" style="stop-color:#2a2a2a"/><stop offset="100%" style="stop-color:#111"/></linearGradient>
      <linearGradient id="g_emb" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#c9501e"/><stop offset="100%" style="stop-color:#8a2a0a"/></linearGradient>
    </defs>
    <rect width="400" height="300" fill="#141414"/>
    <g transform="translate(60,40)">
      <rect x="20" y="100" width="90" height="130" rx="15" fill="url(#g_neo)"/>
      <rect x="20" y="80" width="16" height="45" rx="8" fill="url(#g_neo)"/><rect x="40" y="65" width="16" height="58" rx="8" fill="url(#g_neo)"/><rect x="60" y="70" width="16" height="53" rx="8" fill="url(#g_neo)"/><rect x="80" y="80" width="16" height="45" rx="8" fill="url(#g_neo)"/>
      <rect x="5" y="110" width="18" height="38" rx="9" fill="url(#g_neo)" transform="rotate(-20, 14, 129)"/>
      <ellipse cx="65" cy="180" rx="35" ry="30" fill="#222" opacity="0.6"/>
      <rect x="10" y="210" width="110" height="30" rx="8" fill="url(#g_emb)"/>
      <text x="65" y="230" text-anchor="middle" fill="white" font-family="Impact" font-size="10" letter-spacing="2">IRONWAY</text>
    </g>
    <g transform="translate(250,40) scale(-1,1) translate(-130,0)">
      <rect x="20" y="100" width="90" height="130" rx="15" fill="url(#g_neo)"/>
      <rect x="20" y="80" width="16" height="45" rx="8" fill="url(#g_neo)"/><rect x="40" y="65" width="16" height="58" rx="8" fill="url(#g_neo)"/><rect x="60" y="70" width="16" height="53" rx="8" fill="url(#g_neo)"/><rect x="80" y="80" width="16" height="45" rx="8" fill="url(#g_neo)"/>
      <rect x="5" y="110" width="18" height="38" rx="9" fill="url(#g_neo)" transform="rotate(-20, 14, 129)"/>
      <ellipse cx="65" cy="180" rx="35" ry="30" fill="#222" opacity="0.6"/>
      <rect x="10" y="210" width="110" height="30" rx="8" fill="url(#g_emb)"/>
    </g>
    <ellipse cx="200" cy="285" rx="150" ry="8" fill="rgba(0,0,0,0.5)"/>
  </svg>`,

  joelheira: `<svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g_jn" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#1a1a1a"/><stop offset="50%" style="stop-color:#2c2c2c"/><stop offset="100%" style="stop-color:#111"/></linearGradient>
    </defs>
    <rect width="400" height="320" fill="#141414"/>
    <g transform="translate(55,25)">
      <rect x="20" y="40" width="100" height="220" rx="20" fill="url(#g_jn)"/>
      <line x1="20" y1="80" x2="120" y2="80" stroke="rgba(255,255,255,0.1)" stroke-width="2"/><line x1="20" y1="110" x2="120" y2="110" stroke="rgba(255,255,255,0.1)" stroke-width="2"/><line x1="20" y1="140" x2="120" y2="140" stroke="rgba(255,255,255,0.1)" stroke-width="2"/><line x1="20" y1="200" x2="120" y2="200" stroke="rgba(255,255,255,0.1)" stroke-width="2"/><line x1="20" y1="230" x2="120" y2="230" stroke="rgba(255,255,255,0.1)" stroke-width="2"/>
      <ellipse cx="70" cy="160" rx="30" ry="35" fill="rgba(201,80,30,0.15)" stroke="rgba(201,80,30,0.3)" stroke-width="1.5"/>
      <text x="70" y="165" text-anchor="middle" fill="rgba(201,80,30,0.6)" font-family="Impact" font-size="14">IW</text>
      <rect x="15" y="40" width="110" height="30" rx="15" fill="#333"/><rect x="15" y="230" width="110" height="30" rx="15" fill="#333"/>
    </g>
    <g transform="translate(245,25)">
      <rect x="20" y="40" width="100" height="220" rx="20" fill="url(#g_jn)"/>
      <line x1="20" y1="80" x2="120" y2="80" stroke="rgba(255,255,255,0.1)" stroke-width="2"/><line x1="20" y1="110" x2="120" y2="110" stroke="rgba(255,255,255,0.1)" stroke-width="2"/><line x1="20" y1="140" x2="120" y2="140" stroke="rgba(255,255,255,0.1)" stroke-width="2"/><line x1="20" y1="200" x2="120" y2="200" stroke="rgba(255,255,255,0.1)" stroke-width="2"/><line x1="20" y1="230" x2="120" y2="230" stroke="rgba(255,255,255,0.1)" stroke-width="2"/>
      <ellipse cx="70" cy="160" rx="30" ry="35" fill="rgba(201,80,30,0.15)" stroke="rgba(201,80,30,0.3)" stroke-width="1.5"/>
      <text x="70" y="165" text-anchor="middle" fill="rgba(201,80,30,0.6)" font-family="Impact" font-size="14">IW</text>
      <rect x="15" y="40" width="110" height="30" rx="15" fill="#333"/><rect x="15" y="230" width="110" height="30" rx="15" fill="#333"/>
    </g>
    <ellipse cx="200" cy="312" rx="140" ry="6" fill="rgba(0,0,0,0.5)"/>
  </svg>`,

  anilha: `<svg viewBox="0 0 400 350" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="g_an" cx="50%" cy="50%" r="50%"><stop offset="0%" style="stop-color:#3a3a3a"/><stop offset="60%" style="stop-color:#2a2a2a"/><stop offset="80%" style="stop-color:#1a1a1a"/><stop offset="100%" style="stop-color:#0a0a0a"/></radialGradient>
      <radialGradient id="g_ans" cx="35%" cy="30%" r="40%"><stop offset="0%" style="stop-color:rgba(255,255,255,0.15)"/><stop offset="100%" style="stop-color:rgba(255,255,255,0)"/></radialGradient>
    </defs>
    <rect width="400" height="350" fill="#141414"/>
    <ellipse cx="200" cy="330" rx="120" ry="12" fill="rgba(0,0,0,0.7)"/>
    <circle cx="200" cy="170" r="130" fill="url(#g_an)"/>
    <circle cx="200" cy="170" r="130" fill="url(#g_ans)"/>
    <circle cx="200" cy="170" r="100" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2"/>
    <circle cx="200" cy="170" r="70" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="2"/>
    <circle cx="200" cy="170" r="26" fill="#0a0a0a"/>
    <circle cx="200" cy="170" r="24" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1.5"/>
    <text x="200" y="162" text-anchor="middle" fill="rgba(255,255,255,0.5)" font-family="Impact" font-size="28">25</text>
    <text x="200" y="180" text-anchor="middle" fill="rgba(255,255,255,0.3)" font-family="Arial" font-size="11" letter-spacing="2">KG</text>
    <circle cx="200" cy="85" r="8" fill="#0a0a0a"/><circle cx="200" cy="255" r="8" fill="#0a0a0a"/><circle cx="115" cy="170" r="8" fill="#0a0a0a"/><circle cx="285" cy="170" r="8" fill="#0a0a0a"/>
  </svg>`,

  suporte: `<svg viewBox="0 0 400 350" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g_st" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#444"/><stop offset="50%" style="stop-color:#666"/><stop offset="100%" style="stop-color:#222"/></linearGradient>
    </defs>
    <rect width="400" height="350" fill="#141414"/>
    <ellipse cx="200" cy="340" rx="140" ry="8" fill="rgba(0,0,0,0.7)"/>
    <rect x="80" y="295" width="240" height="25" rx="6" fill="url(#g_st)"/>
    <rect x="60" y="310" width="280" height="15" rx="4" fill="#1a1a1a"/>
    <rect x="108" y="80" width="22" height="230" rx="4" fill="url(#g_st)"/>
    <rect x="270" y="80" width="22" height="230" rx="4" fill="url(#g_st)"/>
    <rect x="100" y="68" width="200" height="20" rx="5" fill="url(#g_st)"/>
    <rect x="100" y="185" width="35" height="10" rx="3" fill="#888"/><rect x="265" y="185" width="35" height="10" rx="3" fill="#888"/>
    <path d="M130,155 Q145,155 145,170 L145,195" fill="none" stroke="#999" stroke-width="10" stroke-linecap="round"/>
    <path d="M270,155 Q255,155 255,170 L255,195" fill="none" stroke="#999" stroke-width="10" stroke-linecap="round"/>
    <rect x="60" y="158" width="280" height="12" rx="6" fill="#aaa"/>
    <rect x="60" y="160" width="280" height="4" rx="2" fill="rgba(255,255,255,0.2)"/>
    <rect x="62" y="135" width="18" height="58" rx="3" fill="#1a1a1a" stroke="#333" stroke-width="1"/>
    <rect x="84" y="140" width="14" height="48" rx="2" fill="#222"/>
    <rect x="304" y="135" width="18" height="58" rx="3" fill="#1a1a1a" stroke="#333" stroke-width="1"/>
    <rect x="302" y="140" width="14" height="48" rx="2" fill="#222"/>
    <text x="200" y="100" text-anchor="middle" fill="rgba(201,80,30,0.4)" font-family="Impact" font-size="11" letter-spacing="2">IRONWAY POWER RACK</text>
  </svg>`,

  corda: `<svg viewBox="0 0 400 350" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="350" fill="#141414"/>
    <ellipse cx="200" cy="340" rx="120" ry="8" fill="rgba(0,0,0,0.6)"/>
    <g fill="none" stroke-linecap="round">
      <ellipse cx="200" cy="175" rx="110" ry="60" stroke="#333" stroke-width="14"/>
      <ellipse cx="200" cy="175" rx="85" ry="46" stroke="#1a1a1a" stroke-width="14"/>
      <ellipse cx="200" cy="175" rx="60" ry="32" stroke="#333" stroke-width="14"/>
      <ellipse cx="200" cy="175" rx="35" ry="18" stroke="#1a1a1a" stroke-width="14"/>
      <ellipse cx="200" cy="175" rx="110" ry="60" stroke="rgba(201,80,30,0.5)" stroke-width="3"/>
      <ellipse cx="200" cy="175" rx="85" ry="46" stroke="rgba(201,80,30,0.3)" stroke-width="3"/>
    </g>
    <rect x="175" y="50" width="50" height="85" rx="12" fill="#222" stroke="#333" stroke-width="1"/>
    <rect x="182" y="58" width="36" height="70" rx="8" fill="#c9501e"/>
    <rect x="182" y="58" width="36" height="12" rx="6" fill="#8a2a0a"/>
    <line x1="182" y1="76" x2="218" y2="76" stroke="rgba(0,0,0,0.3)" stroke-width="2"/><line x1="182" y1="84" x2="218" y2="84" stroke="rgba(0,0,0,0.3)" stroke-width="2"/><line x1="182" y1="92" x2="218" y2="92" stroke="rgba(0,0,0,0.3)" stroke-width="2"/><line x1="182" y1="100" x2="218" y2="100" stroke="rgba(0,0,0,0.3)" stroke-width="2"/>
    <text x="200" y="295" text-anchor="middle" fill="#555" font-family="Arial" font-size="9" letter-spacing="3">CORDA SPEED · ROLAMENTO INDUSTRIAL</text>
  </svg>`,

  wheyConcentrado: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g_wc" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#001a2a"/><stop offset="50%" style="stop-color:#002a40"/><stop offset="100%" style="stop-color:#001a2a"/></linearGradient>
      <linearGradient id="g_wcl" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#003060"/><stop offset="50%" style="stop-color:#0050a0"/><stop offset="100%" style="stop-color:#003060"/></linearGradient>
    </defs>
    <rect width="400" height="400" fill="#141414"/>
    <ellipse cx="200" cy="362" rx="95" ry="16" fill="rgba(0,0,0,0.7)"/>
    <rect x="105" y="82" width="190" height="258" rx="12" fill="url(#g_wc)"/>
    <rect x="105" y="150" width="190" height="118" fill="url(#g_wcl)"/>
    <text x="200" y="193" text-anchor="middle" fill="white" font-family="Impact, sans-serif" font-size="28" font-weight="bold" letter-spacing="3">IRONWAY</text>
    <text x="200" y="215" text-anchor="middle" fill="#88ccff" font-family="Arial, sans-serif" font-size="11" font-weight="bold" letter-spacing="5">WHEY PROTEIN</text>
    <text x="200" y="233" text-anchor="middle" fill="#6699cc" font-family="Arial, sans-serif" font-size="9" letter-spacing="3">CONCENTRADO 3KG</text>
    <rect x="105" y="268" width="190" height="34" fill="rgba(0,0,0,0.4)"/>
    <text x="148" y="283" text-anchor="middle" fill="white" font-family="Arial" font-size="14" font-weight="bold">24g</text><text x="148" y="295" text-anchor="middle" fill="#aaa" font-family="Arial" font-size="8">PROTEÍNA</text>
    <text x="200" y="283" text-anchor="middle" fill="white" font-family="Arial" font-size="14" font-weight="bold">130</text><text x="200" y="295" text-anchor="middle" fill="#aaa" font-family="Arial" font-size="8">KCAL</text>
    <text x="252" y="283" text-anchor="middle" fill="white" font-family="Arial" font-size="14" font-weight="bold">100</text><text x="252" y="295" text-anchor="middle" fill="#aaa" font-family="Arial" font-size="8">DOSES</text>
    <rect x="100" y="70" width="200" height="22" rx="8" fill="#001830"/>
    <rect x="155" y="58" width="90" height="16" rx="8" fill="#002240"/>
    <rect x="115" y="82" width="7" height="258" rx="3" fill="rgba(255,255,255,0.05)"/>
  </svg>`,

  glutamina: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g_gl" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#1a1a00"/><stop offset="50%" style="stop-color:#2a2a00"/><stop offset="100%" style="stop-color:#1a1a00"/></linearGradient>
      <linearGradient id="g_gll" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#5a5a00"/><stop offset="50%" style="stop-color:#aaaa00"/><stop offset="100%" style="stop-color:#5a5a00"/></linearGradient>
    </defs>
    <rect width="400" height="400" fill="#141414"/>
    <ellipse cx="200" cy="362" rx="90" ry="15" fill="rgba(0,0,0,0.7)"/>
    <rect x="110" y="88" width="180" height="250" rx="10" fill="url(#g_gl)"/>
    <rect x="110" y="155" width="180" height="112" fill="url(#g_gll)"/>
    <text x="200" y="196" text-anchor="middle" fill="white" font-family="Impact" font-size="24" font-weight="bold" letter-spacing="2">IRONWAY</text>
    <text x="200" y="216" text-anchor="middle" fill="#ffffaa" font-family="Arial" font-size="11" font-weight="bold" letter-spacing="4">GLUTAMINA</text>
    <text x="200" y="234" text-anchor="middle" fill="#cccc66" font-family="Arial" font-size="8" letter-spacing="3">L-GLUTAMINE 300G</text>
    <rect x="110" y="267" width="180" height="32" fill="rgba(0,0,0,0.4)"/>
    <text x="200" y="282" text-anchor="middle" fill="white" font-family="Arial" font-size="9" font-weight="bold">RECUPERAÇÃO IMUNIDADE</text>
    <text x="200" y="294" text-anchor="middle" fill="#aaa" font-family="Arial" font-size="8">60 DOSES · 5G POR DOSE</text>
    <rect x="105" y="76" width="190" height="20" rx="7" fill="#1a1a00"/>
    <rect x="155" y="64" width="90" height="16" rx="8" fill="#111100"/>
    <rect x="120" y="88" width="7" height="250" rx="3" fill="rgba(255,255,255,0.05)"/>
  </svg>`,

  multivitaminico: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g_mv" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#1a0000"/><stop offset="50%" style="stop-color:#2a0808"/><stop offset="100%" style="stop-color:#1a0000"/></linearGradient>
    </defs>
    <rect width="400" height="400" fill="#141414"/>
    <ellipse cx="200" cy="362" rx="85" ry="14" fill="rgba(0,0,0,0.7)"/>
    <rect x="120" y="95" width="160" height="240" rx="12" fill="url(#g_mv)"/>
    <rect x="120" y="155" width="160" height="110" fill="#8a0000"/>
    <text x="200" y="196" text-anchor="middle" fill="white" font-family="Impact" font-size="20" font-weight="bold" letter-spacing="2">IRONWAY</text>
    <text x="200" y="214" text-anchor="middle" fill="#ffaaaa" font-family="Arial" font-size="9" font-weight="bold" letter-spacing="3">MULTIVITAMÍNICO</text>
    <text x="200" y="230" text-anchor="middle" fill="#cc8888" font-family="Arial" font-size="8" letter-spacing="2">90 CÁPSULAS</text>
    <rect x="120" y="265" width="160" height="30" fill="rgba(0,0,0,0.4)"/>
    <text x="200" y="278" text-anchor="middle" fill="white" font-family="Arial" font-size="8" font-weight="bold">VITAMINAS A B C D E · MINERAIS</text>
    <text x="200" y="290" text-anchor="middle" fill="#aaa" font-family="Arial" font-size="7.5">90 DIAS DE SUPLEMENTAÇÃO</text>
    <rect x="115" y="80" width="170" height="24" rx="10" fill="#660000"/>
    <circle cx="168" cy="122" r="7" fill="#cc4444" opacity="0.6"/>
    <circle cx="188" cy="118" r="7" fill="#4444cc" opacity="0.6"/>
    <circle cx="208" cy="122" r="7" fill="#44aa44" opacity="0.6"/>
    <circle cx="228" cy="118" r="7" fill="#ccaa00" opacity="0.6"/>
  </svg>`,
};

const PRODUCTS = [
  { id:1, name:'Par de Halteres Pro 20kg', category:'halteres', categoryLabel:'Halteres', price:289, oldPrice:359, discount:20, badge:'SALE', rating:4.8, reviews:312, desc:'Ferro fundido com acabamento antiferruginoso e grip emborrachado. Ideal para treinos intensos.', fullDesc:'Desenvolvido para atletas exigentes, este par de halteres combina durabilidade máxima com ergonomia superior. O acabamento antiferruginoso garante longa vida útil mesmo em ambientes úmidos, enquanto o grip emborrachado proporciona aderência perfeita durante exercícios intensos.', specs:['Material: Ferro fundido','Peso: 20kg por halter','Grip: Emborrachado antiderrapante','Acabamento: Antiferruginoso','Garantia: 2 anos'], svgKey:'halter', image:null, featured:true },
  { id:2, name:'Anilhas Olímpicas 25kg — Par', category:'halteres', categoryLabel:'Halteres', price:349, oldPrice:null, discount:0, badge:null, rating:4.7, reviews:145, desc:'Aço fundido. Diâmetro olímpico 50mm. Acabamento powder coat resistente a impactos.', fullDesc:'Par de anilhas olímpicas fundidas em aço de alta resistência. O acabamento powder coat garante proteção contra corrosão e impactos do dia a dia. Compatíveis com todas as barras olímpicas do mercado.', specs:['Material: Aço fundido','Peso: 25kg por unidade','Furo: 50mm olímpico','Acabamento: Powder coat','Garantia: 3 anos'], svgKey:'anilha', image:null, featured:false },
  { id:3, name:'Barra Olímpica 180cm', category:'barras', categoryLabel:'Barras', price:649, oldPrice:820, discount:21, badge:'SALE', rating:4.9, reviews:187, desc:'Aço temperado de alta resistência, capacidade 320kg. Acabamento cromado com knurling duplo.', fullDesc:'A barra olímpica que todo atleta sério precisa. Fabricada em aço temperado com acabamento cromado de alta qualidade, suporta até 320kg sem deformações. O knurling duplo oferece tração precisa para agachamento e levantamento.', specs:['Comprimento: 180cm','Capacidade: 320kg','Material: Aço temperado','Acabamento: Cromado','Knurling: Duplo','Garantia: 5 anos'], svgKey:'barra', image:null, featured:true },
  { id:4, name:'Power Rack Completo', category:'barras', categoryLabel:'Barras', price:2890, oldPrice:3400, discount:15, badge:'SALE', rating:4.9, reviews:68, desc:'Suporte de agachamento em aço 3mm. Pinos de segurança, J-hooks ajustáveis em 18 alturas.', fullDesc:'Power rack profissional de aço carbono 3mm de espessura. Sistema de pinos de segurança em 18 posições ajustáveis, J-hooks com proteção de polietileno para a barra. Capacidade de carga: 500kg. Inclui barra pull-up integrada.', specs:['Material: Aço carbono 3mm','Capacidade: 500kg','Alturas de ajuste: 18 posições','Inclui: J-hooks + pinos de segurança','Dimensões: 130x120x220cm','Garantia: 5 anos'], svgKey:'suporte', image:null, featured:false },
  { id:5, name:'Whey Protein Isolado 2kg', category:'suplementos', categoryLabel:'Suplementos', price:219, oldPrice:null, discount:0, badge:'NOVO', rating:4.7, reviews:543, desc:'27g de proteína por dose. Zero lactose, zero glúten. 5 sabores disponíveis.', fullDesc:'O Whey Protein Isolado IronWay é produzido pelo processo de ultrafiltração a frio, preservando todos os aminoácidos essenciais. Com 27g de proteína por dose e praticamente zero gordura e carboidrato, é ideal para recuperação muscular e ganho de massa.', specs:['Proteína por dose: 27g','Calorias: 110kcal','Zero lactose','Zero glúten','Sabores: 5 opções','Doses: ~66 por pote'], svgKey:'whey', image:null, featured:false },
  { id:6, name:'Whey Protein Concentrado 3kg', category:'suplementos', categoryLabel:'Suplementos', price:179, oldPrice:219, discount:18, badge:'SALE', rating:4.6, reviews:892, desc:'24g de proteína por dose. Melhor custo-benefício. 100 doses por pote.', fullDesc:'O Whey Concentrado IronWay oferece o melhor custo-benefício para quem busca aumento de massa muscular. Com 24g de proteína por dose e 100 doses por pote de 3kg, é a escolha ideal para uso diário.', specs:['Proteína por dose: 24g','Calorias: 130kcal','Doses: ~100 por pote','Sabores: Baunilha, Chocolate, Morango'], svgKey:'wheyConcentrado', image:null, featured:false },
  { id:7, name:'Creatina Monohidratada 300g', category:'suplementos', categoryLabel:'Suplementos', price:89, oldPrice:119, discount:25, badge:'SALE', rating:4.9, reviews:892, desc:'Creatina micronizada 99.9% pura. Aumento de força e performance comprovados.', fullDesc:'A creatina monohidratada IronWay é produzida com pureza de 99.9% e passa por processo de micronização para máxima absorção. Comprovada cientificamente para aumento de força, potência e recuperação muscular.', specs:['Pureza: 99.9%','Processo: Micronizado','Doses: 60 por pote','Por dose: 5g','Sabor: Sem sabor'], svgKey:'creatina', image:null, featured:false },
  { id:8, name:'Pre-Workout Explosive 300g', category:'suplementos', categoryLabel:'Suplementos', price:129, oldPrice:159, discount:19, badge:'SALE', rating:4.8, reviews:456, desc:'Cafeína 300mg + Beta-alanina + Citrulina. Máxima energia, foco e bomba muscular.', fullDesc:'O Pre-Workout Explosive IronWay é formulado com os ingredientes mais eficazes disponíveis. 300mg de cafeína anidra, beta-alanina para resistência, citrulina malato para vasodilatação e taurina para foco mental.', specs:['Cafeína: 300mg','Beta-alanina: 3.2g','Citrulina Malato: 6g','Taurina: 2g','Doses: 30 por pote'], svgKey:'preWorkout', image:null, featured:false },
  { id:9, name:'BCAA 2:1:1 — 300g', category:'suplementos', categoryLabel:'Suplementos', price:79, oldPrice:null, discount:0, badge:'NOVO', rating:4.5, reviews:238, desc:'Leucina, Isoleucina e Valina na proporção ideal. Anti-catabólico. Recuperação acelerada.', fullDesc:'Os BCAAs IronWay fornecem a proporção ideal de aminoácidos essenciais para proteger a musculatura durante e após o treino. A fórmula 2:1:1 maximiza a síntese proteica e acelera a recuperação muscular.', specs:['Leucina: 2g','Isoleucina: 1g','Valina: 1g','Doses: ~37 por pote','Por dose: 8g'], svgKey:'bcaa', image:null, featured:false },
  { id:10, name:'Glutamina L-Glutamine 300g', category:'suplementos', categoryLabel:'Suplementos', price:59, oldPrice:null, discount:0, badge:null, rating:4.6, reviews:174, desc:'Glutamina pura. Suporte imunológico e recuperação muscular. 60 doses.', fullDesc:'A Glutamina IronWay fornece suporte essencial ao sistema imunológico e acelera a recuperação muscular pós-treino. Aminoácido mais abundante no organismo, essencial para atletas em treinos de alta intensidade.', specs:['Glutamina: 5g por dose','Doses: 60 por pote','Pureza: 100%','Sabor: Sem sabor'], svgKey:'glutamina', image:null, featured:false },
  { id:11, name:'Multivitamínico Atleta — 90 Caps', category:'suplementos', categoryLabel:'Suplementos', price:69, oldPrice:89, discount:22, badge:'SALE', rating:4.7, reviews:312, desc:'Complexo completo de vitaminas e minerais para atletas. 90 dias de suplementação.', fullDesc:'Formulado especialmente para atletas que treinam com alta intensidade. Inclui vitaminas A, B-complex, C, D, E e K, além de minerais como Zinco, Magnésio e Selênio.', specs:['Cápsulas: 90 por pote','1 cápsula por dia','Vitaminas: A, B1-B12, C, D3, E, K2','Minerais: Zinco, Mg, Fe, Se'], svgKey:'multivitaminico', image:null, featured:false },
  { id:12, name:'Cinto Lombar Couro Premium', category:'acessorios', categoryLabel:'Acessórios', price:189, oldPrice:null, discount:0, badge:'TOP', rating:4.9, reviews:98, desc:'Couro genuíno 10mm de espessura. Fivela dupla de aço. Suporte máximo para levantamento.', fullDesc:'Proteção profissional para seus treinos de força. Fabricado em couro genuíno de 10mm de espessura, distribuindo uniformemente a pressão na região lombar. A fivela dupla de aço inox garante ajuste preciso e segurança absoluta.', specs:['Material: Couro genuíno','Espessura: 10mm','Fivela: Dupla em aço inox','Tamanhos: P, M, G, GG','Garantia: 1 ano'], svgKey:'cinto', image:null, featured:false },
  { id:13, name:'Joelheira Compressão Elite — Par', category:'acessorios', categoryLabel:'Acessórios', price:149, oldPrice:null, discount:0, badge:null, rating:4.7, reviews:134, desc:'Neoprene 5mm premium. Compressão uniforme, suporte máximo sem restringir movimento.', fullDesc:'Projetada para atletas que exigem máximo desempenho sem comprometer a segurança. O neoprene de 5mm oferece compressão uniforme e calor terapêutico, reduzindo o risco de lesões e acelerando a recuperação.', specs:['Material: Neoprene 5mm','Compressão: Uniforme','Tamanhos: P ao GGG','Par: Vendido em par','Lavável: Sim'], svgKey:'joelheira', image:null, featured:false },
  { id:14, name:'Kettlebell Fundição 24kg', category:'acessorios', categoryLabel:'Acessórios', price:329, oldPrice:null, discount:0, badge:'NOVO', rating:4.8, reviews:76, desc:'Ferro fundido de uma peça. Base plana para estabilidade. Acabamento powder coat.', fullDesc:'Kettlebell profissional fundido em uma única peça de ferro, eliminando pontos de fragilidade. A base plana garante estabilidade perfeita quando apoiado, e o acabamento powder coat proporciona durabilidade e aderência superiores.', specs:['Material: Ferro fundido','Peso: 24kg','Base: Plana','Acabamento: Powder coat'], svgKey:'kettlebell', image:null, featured:false },
  { id:15, name:'Luvas de Treino Tático', category:'vestuario', categoryLabel:'Vestuário', price:79, oldPrice:99, discount:20, badge:'SALE', rating:4.6, reviews:215, desc:'Neoprene reforçado com palmeira antiderrapante. Proteção total para punhos e palmas.', fullDesc:'Desenvolvidas para atletas que não abrem mão de performance e proteção. Confeccionadas em neoprene de alta densidade com palmeira antiderrapante, protegem suas palmas e punhos durante os treinos mais exigentes.', specs:['Material: Neoprene reforçado','Palmeira: Antiderrapante','Proteção: Palmas e punhos','Tamanhos: P, M, G','Lavável: Sim'], svgKey:'luvas', image:null, featured:false },
  { id:16, name:'Corda de Pular Speed Pro', category:'acessorios', categoryLabel:'Acessórios', price:89, oldPrice:119, discount:25, badge:'SALE', rating:4.7, reviews:189, desc:'Cabo de aço com rolamento industrial. Ajustável até 3m. Ideal para HIIT e crossfit.', fullDesc:'A corda de pular Speed Pro IronWay é equipada com rolamento industrial de alta precisão para máxima velocidade de rotação. O cabo de aço revestido garante durabilidade e as alças ergonômicas absorvem impacto nas mãos.', specs:['Cabo: Aço revestido','Comprimento: 3 metros (ajustável)','Rolamento: Industrial','Alças: Ergonômicas antiderrapantes'], svgKey:'corda', image:null, featured:false },
];

const CATEGORIES = [
  { id:'all',          label:'Todos',       count:PRODUCTS.length },
  { id:'halteres',    label:'Halteres',    count:PRODUCTS.filter(p=>p.category==='halteres').length },
  { id:'barras',      label:'Barras',      count:PRODUCTS.filter(p=>p.category==='barras').length },
  { id:'suplementos', label:'Suplementos', count:PRODUCTS.filter(p=>p.category==='suplementos').length },
  { id:'acessorios',  label:'Acessórios',  count:PRODUCTS.filter(p=>p.category==='acessorios').length },
  { id:'vestuario',   label:'Vestuário',   count:PRODUCTS.filter(p=>p.category==='vestuario').length },
];

const PREMIUM_PERKS = [
  { title:'15% de Desconto Permanente', desc:'Em todos os produtos da loja, sempre. Sem necessidade de cupom — o desconto é aplicado automaticamente.' },
  { title:'Frete Grátis Ilimitado', desc:'Envio gratuito em qualquer pedido, para qualquer lugar do Brasil.' },
  { title:'Acesso Antecipado', desc:'Compre novos produtos 48h antes do lançamento público, com estoque garantido.' },
  { title:'Planos de Treino Exclusivos', desc:'Biblioteca com mais de 50 planos desenvolvidos por atletas profissionais parceiros.' },
  { title:'Suporte Prioritário 24/7', desc:'Atendimento dedicado com resposta em até 2 horas, 7 dias por semana.' },
  { title:'Brindes Mensais', desc:'Todo mês, receba amostras de suplementos e acessórios exclusivos para membros.' },
];

const PLANS = [
  { id:'monthly', name:'Mensal', price:49, per:'/mês', desc:'Comece sem compromisso. Cancele quando quiser, sem multa ou burocracia.', featured:false, save:null },
  { id:'annual',  name:'Anual',  price:29, per:'/mês — R$349/ano', desc:'Economize R$240 por ano. O melhor custo-benefício para quem treina a sério.', featured:true, save:'Economize R$240' },
];

const TESTIMONIALS = [
  { quote:'Melhor loja de equipamentos que já comprei. Qualidade absurda, chegou antes do prazo e o atendimento premium foi excepcional.', name:'Rafael M.', role:'Powerlifter Amador · SP', avatarFallback:'RM', stars:5 },
  { quote:'O plano anual vale muito a pena. Só no desconto de 15% já paguei o plano inteiro. Recomendo de olhos fechados.', name:'Amanda S.', role:'Personal Trainer · RJ', avatarFallback:'AS', stars:5 },
  { quote:'A barra olímpica é sensacional. Treinei 2 anos em academia e nunca tive equipamento com essa qualidade em casa.', name:'Carlos F.', role:'Crossfitter · MG', avatarFallback:'CF', stars:5 },
];

function getAdminData() {
  try { return JSON.parse(localStorage.getItem('ironway_admin_v2') || 'null'); } catch { return null; }
}
function saveAdminData(data) {
  try { localStorage.setItem('ironway_admin_v2', JSON.stringify(data)); } catch {}
}

(function initProductList() {
  const saved = getAdminData();
  let merged = [...PRODUCTS];
  if (saved && saved.products) {
    saved.products.forEach(sp => {
      const idx = merged.findIndex(p => p.id === sp.id);
      if (idx !== -1) merged[idx] = { ...merged[idx], ...sp };
      else merged.push(sp);
    });
  }
  const updatedCats = [...CATEGORIES];
  updatedCats.forEach(c => {
    if (c.id === 'all') c.count = merged.length;
    else c.count = merged.filter(p => p.category === c.id).length;
  });
  window.IRONWAY = { PRODUCTS: merged, CATEGORIES: updatedCats, PREMIUM_PERKS, PLANS, TESTIMONIALS, SVG_IMAGES, getAdminData, saveAdminData };
})();
