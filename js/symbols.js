/**
 * 16 種客製化「星月 × 神聖幾何」向量圖騰 (SVG)
 * 同時提供給網頁卡片展示，以及轉成圖片繪製到 IG 限動分享圖卡上！
 */

window.LUMINA_SYMBOLS = {
  getSvgMarkup(key, color = '#DFC086') {
    const inner = this.paths[key] || this.paths['crescent-sanctuary'];
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="glow-${key}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${color}" stop-opacity="0.28"/>
            <stop offset="65%" stop-color="${color}" stop-opacity="0.06"/>
            <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="88" fill="url(#glow-${key})"/>
        <circle cx="100" cy="100" r="82" stroke="${color}" stroke-opacity="0.24" stroke-width="0.9" stroke-dasharray="2 5"/>
        <circle cx="100" cy="100" r="72" stroke="${color}" stroke-opacity="0.38" stroke-width="0.8"/>
        <g stroke="${color}" stroke-linecap="round" stroke-linejoin="round">
          ${inner(color)}
        </g>
      </svg>
    `.trim();
  },

  paths: {
    'crescent-sanctuary': (c) => `
      <path d="M116 44 A56 56 0 1 0 152 132 A44 44 0 1 1 116 44 Z" fill="${c}" fill-opacity="0.16" stroke-width="1.6"/>
      <path d="M132 62 L135 72 L145 75 L135 78 L132 88 L129 78 L119 75 L129 72 Z" fill="${c}" stroke="none"/>
      <circle cx="148" cy="96" r="2.2" fill="${c}" stroke="none"/>
      <circle cx="116" cy="54" r="1.6" fill="${c}" stroke="none" opacity="0.7"/>
      <path d="M64 148 Q100 134 136 148" stroke-width="1" opacity="0.6"/>
    `,
    'heart-lotus': (c) => `
      <path d="M100 50 C118 76 118 112 100 138 C82 112 82 76 100 50 Z" fill="${c}" fill-opacity="0.15" stroke-width="1.5"/>
      <path d="M100 138 C74 128 54 104 54 78 C74 82 90 100 100 138 Z" fill="${c}" fill-opacity="0.1" stroke-width="1.3"/>
      <path d="M100 138 C126 128 146 104 146 78 C126 82 110 100 100 138 Z" fill="${c}" fill-opacity="0.1" stroke-width="1.3"/>
      <path d="M100 138 C64 140 44 126 40 106 C62 106 82 118 100 138 Z" stroke-width="1.1" opacity="0.75"/>
      <path d="M100 138 C136 140 156 126 160 106 C138 106 118 118 100 138 Z" stroke-width="1.1" opacity="0.75"/>
      <circle cx="100" cy="40" r="3" fill="${c}" stroke="none"/>
      <line x1="68" y1="150" x2="132" y2="150" stroke-width="1" opacity="0.6"/>
    `,
    'stardust-river': (c) => `
      <path d="M36 118 C64 78 86 132 114 92 C132 66 150 86 166 74" stroke-width="1.6"/>
      <path d="M34 132 C66 94 90 144 118 104 C136 80 152 98 168 88" stroke-width="1.1" opacity="0.65"/>
      <path d="M44 104 C72 68 92 118 116 82" stroke-width="0.9" opacity="0.45" stroke-dasharray="3 4"/>
      <path d="M100 44 L103 54 L113 57 L103 60 L100 70 L97 60 L87 57 L97 54 Z" fill="${c}" stroke="none"/>
      <circle cx="64" cy="72" r="2.2" fill="${c}" stroke="none"/>
      <circle cx="140" cy="128" r="2.5" fill="${c}" stroke="none"/>
      <circle cx="122" cy="144" r="1.5" fill="${c}" stroke="none" opacity="0.7"/>
    `,
    'golden-portal': (c) => `
      <path d="M64 152 L64 96 A36 36 0 0 1 136 96 L136 152 Z" fill="${c}" fill-opacity="0.1" stroke-width="1.6"/>
      <path d="M76 152 L76 98 A24 24 0 0 1 124 98 L124 152" stroke-width="1.1" opacity="0.7"/>
      <circle cx="100" cy="86" r="10" fill="${c}" fill-opacity="0.22" stroke-width="1.3"/>
      <line x1="100" y1="50" x2="100" y2="68" stroke-width="1.1"/>
      <line x1="100" y1="104" x2="100" y2="152" stroke-width="0.9" stroke-dasharray="2 4"/>
      <line x1="50" y1="152" x2="150" y2="152" stroke-width="1.3"/>
      <path d="M100 36 L102 42 L108 44 L102 46 L100 52 L98 46 L92 44 L98 42 Z" fill="${c}" stroke="none"/>
    `,
    'quiet-compass': (c) => `
      <circle cx="100" cy="100" r="48" stroke-width="1.2" opacity="0.75"/>
      <polygon points="100,40 110,90 160,100 110,110 100,160 90,110 40,100 90,90" fill="${c}" fill-opacity="0.16" stroke-width="1.4"/>
      <polygon points="100,66 106,94 134,100 106,106 100,134 94,106 66,100 94,94" stroke-width="1" opacity="0.75"/>
      <circle cx="100" cy="100" r="5" fill="${c}" stroke="none"/>
    `,
    'abundance-orbit': (c) => `
      <ellipse cx="100" cy="100" rx="64" ry="26" transform="rotate(-28 100 100)" stroke-width="1.2" opacity="0.8"/>
      <ellipse cx="100" cy="100" rx="64" ry="26" transform="rotate(28 100 100)" stroke-width="1.2" opacity="0.8"/>
      <circle cx="100" cy="100" r="22" fill="${c}" fill-opacity="0.18" stroke-width="1.6"/>
      <circle cx="100" cy="100" r="8" fill="${c}" stroke="none" opacity="0.85"/>
      <circle cx="52" cy="74" r="3.5" fill="${c}" stroke="none"/>
      <circle cx="148" cy="126" r="3.5" fill="${c}" stroke="none"/>
      <circle cx="148" cy="74" r="2.2" fill="${c}" stroke="none" opacity="0.7"/>
    `,
    'harmonic-rings': (c) => `
      <circle cx="80" cy="100" r="38" fill="${c}" fill-opacity="0.09" stroke-width="1.5"/>
      <circle cx="120" cy="100" r="38" fill="${c}" fill-opacity="0.09" stroke-width="1.5"/>
      <circle cx="100" cy="100" r="14" stroke-width="1" stroke-dasharray="2 3" opacity="0.8"/>
      <path d="M100 68 L103 78 L113 81 L103 84 L100 94 L97 84 L87 81 L97 78 Z" fill="${c}" stroke="none" opacity="0.9"/>
      <circle cx="100" cy="126" r="2.4" fill="${c}" stroke="none"/>
    `,
    'silent-seed': (c) => `
      <path d="M100 54 C122 80 122 118 100 144 C78 118 78 80 100 54 Z" fill="${c}" fill-opacity="0.15" stroke-width="1.6"/>
      <line x1="100" y1="68" x2="100" y2="156" stroke-width="1.1"/>
      <path d="M100 116 C86 106 78 96 72 84" stroke-width="1.1" opacity="0.75"/>
      <path d="M100 116 C114 106 122 96 128 84" stroke-width="1.1" opacity="0.75"/>
      <path d="M62 146 Q100 136 138 146" stroke-width="1.1" opacity="0.6"/>
      <circle cx="100" cy="42" r="2.6" fill="${c}" stroke="none"/>
    `,
    'merkaba-light': (c) => `
      <polygon points="100,40 152,130 48,130" fill="${c}" fill-opacity="0.12" stroke-width="1.5"/>
      <polygon points="100,160 152,70 48,70" fill="${c}" fill-opacity="0.12" stroke-width="1.5"/>
      <circle cx="100" cy="100" r="18" stroke-width="1.1" opacity="0.8"/>
      <circle cx="100" cy="100" r="4" fill="${c}" stroke="none"/>
    `,
    'cloud-breath': (c) => `
      <path d="M52 116 H148 C158 116 164 108 162 98 C160 90 152 86 144 88 C140 72 124 62 108 66 C98 68 92 74 88 80 C76 76 62 84 60 96 C50 96 44 104 46 112 C47 115 49 116 52 116 Z" fill="${c}" fill-opacity="0.14" stroke-width="1.5"/>
      <path d="M64 132 Q100 144 136 132" stroke-width="1.2" opacity="0.7"/>
      <path d="M78 144 Q100 152 122 144" stroke-width="1" opacity="0.45"/>
      <circle cx="62" cy="58" r="2.2" fill="${c}" stroke="none"/>
      <circle cx="144" cy="56" r="1.8" fill="${c}" stroke="none" opacity="0.8"/>
    `,
    'synchronicity-star': (c) => `
      <circle cx="100" cy="100" r="56" stroke-width="1" stroke-dasharray="4 6" opacity="0.6"/>
      <circle cx="100" cy="100" r="34" stroke-width="1.1" opacity="0.75"/>
      <polyline points="56,126 84,82 114,114 146,66" stroke-width="1.5"/>
      <circle cx="56" cy="126" r="4" fill="${c}" stroke="none"/>
      <circle cx="84" cy="82" r="4.5" fill="${c}" stroke="none"/>
      <circle cx="114" cy="114" r="4" fill="${c}" stroke="none"/>
      <circle cx="146" cy="66" r="5.5" fill="${c}" stroke="none"/>
    `,
    'inner-child-moon': (c) => `
      <path d="M64 128 A52 52 0 0 0 146 112 A42 42 0 0 1 64 128 Z" fill="${c}" fill-opacity="0.18" stroke-width="1.6"/>
      <circle cx="100" cy="82" r="16" fill="${c}" fill-opacity="0.2" stroke-width="1.4"/>
      <path d="M100 50 L102 58 L110 60 L102 62 L100 70 L98 62 L90 60 L98 58 Z" fill="${c}" stroke="none"/>
      <circle cx="64" cy="84" r="2.2" fill="${c}" stroke="none"/>
      <circle cx="136" cy="76" r="2.2" fill="${c}" stroke="none"/>
    `,
    'mirror-lake': (c) => `
      <circle cx="100" cy="72" r="22" fill="${c}" fill-opacity="0.18" stroke-width="1.5"/>
      <line x1="42" y1="106" x2="158" y2="106" stroke-width="1.4"/>
      <line x1="58" y1="120" x2="142" y2="120" stroke-width="1.1" opacity="0.75"/>
      <line x1="74" y1="134" x2="126" y2="134" stroke-width="1" opacity="0.55"/>
      <line x1="88" y1="146" x2="112" y2="146" stroke-width="0.9" opacity="0.38"/>
      <circle cx="64" cy="64" r="2" fill="${c}" stroke="none"/>
      <circle cx="138" cy="68" r="2.2" fill="${c}" stroke="none"/>
    `,
    'aurora-bridge': (c) => `
      <path d="M40 132 A60 60 0 0 1 160 132" stroke-width="1.8"/>
      <path d="M54 132 A46 46 0 0 1 146 132" stroke-width="1.2" opacity="0.75"/>
      <path d="M68 132 A32 32 0 0 1 132 132" stroke-width="1" opacity="0.5"/>
      <path d="M100 44 L103 54 L113 57 L103 60 L100 70 L97 60 L87 57 L97 54 Z" fill="${c}" stroke="none"/>
      <line x1="36" y1="132" x2="164" y2="132" stroke-width="1" opacity="0.5"/>
    `,
    'unity-web': (c) => `
      <circle cx="100" cy="100" r="24" stroke-width="1.3"/>
      <circle cx="100" cy="76" r="24" stroke-width="1.1" opacity="0.75"/>
      <circle cx="100" cy="124" r="24" stroke-width="1.1" opacity="0.75"/>
      <circle cx="79" cy="88" r="24" stroke-width="1.1" opacity="0.75"/>
      <circle cx="121" cy="88" r="24" stroke-width="1.1" opacity="0.75"/>
      <circle cx="79" cy="112" r="24" stroke-width="1.1" opacity="0.75"/>
      <circle cx="121" cy="112" r="24" stroke-width="1.1" opacity="0.75"/>
      <circle cx="100" cy="100" r="4" fill="${c}" stroke="none"/>
    `,
    'golden-feather': (c) => `
      <path d="M142 52 C116 56 84 76 68 106 C60 120 58 134 58 144 C70 142 84 138 98 130 C124 114 142 84 142 52 Z" fill="${c}" fill-opacity="0.16" stroke-width="1.5"/>
      <path d="M138 56 C108 86 80 116 48 152" stroke-width="1.4"/>
      <line x1="94" y1="84" x2="108" y2="80" stroke-width="1" opacity="0.7"/>
      <line x1="80" y1="102" x2="98" y2="98" stroke-width="1" opacity="0.7"/>
      <line x1="72" y1="120" x2="88" y2="116" stroke-width="1" opacity="0.7"/>
      <circle cx="148" cy="46" r="2.5" fill="${c}" stroke="none"/>
      <circle cx="128" cy="136" r="2" fill="${c}" stroke="none" opacity="0.75"/>
    `
  }
};
