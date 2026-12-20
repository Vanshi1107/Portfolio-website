const fs = require('fs');
const path = require('path');
const dir = __dirname;
const out = path.join(dir, '..', 'canvas');
fs.mkdirSync(out, { recursive: true });
const tpl = fs.readFileSync(path.join(dir, 'board.tpl.html'), 'utf8');

const P = [
  { ID: 'A', file: 'Main', MOOD: 'Elegant, condensed', SERIF: 'Instrument Serif', SANS: 'Space Grotesk', MONO: 'IBM Plex Mono',
    FONTS: 'family=Instrument+Serif:ital@0;1&amp;family=Space+Grotesk:wght@400;500;700&amp;family=IBM+Plex+Mono:wght@400;500',
    SYNTH: 'none', SERIFX: '',
    SERIFNOTE: 'Regular and Italic only. Narrow and delicate; beautiful large, thin at small sizes.',
    SANSNOTE: 'Weights 300–700, no italic. Quirky and technical, but very common on developer portfolios.',
    MONONOTE: 'Weights 100–700 with italics. Calm, very legible, IBM engineering heritage.' },
  { ID: 'B', file: 'Pairing-B', MOOD: 'Sturdy, warm, flexible', SERIF: 'Fraunces', SANS: 'IBM Plex Sans', MONO: 'IBM Plex Mono',
    FONTS: 'family=Fraunces:ital,opsz,wght@0,9..144,300..800;1,9..144,300..800&amp;family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&amp;family=IBM+Plex+Mono:wght@400;500',
    SYNTH: 'none', SERIFX: '',
    SERIFNOTE: 'Variable weight and optical size, with italics. Sturdy like reference 1; works from 14 px to 140 px.',
    SANSNOTE: 'Full family with italics. Plain and engineered; pairs naturally with Plex Mono.',
    MONONOTE: 'Same family as the text face, so labels and body feel related.' },
  { ID: 'C', file: 'Pairing-C', MOOD: 'Closest to reference 1', SERIF: 'Gloock', SANS: 'Instrument Sans', MONO: 'JetBrains Mono',
    FONTS: 'family=Gloock&amp;family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400&amp;family=JetBrains+Mono:wght@400;500',
    SYNTH: 'none', SERIFX: '',
    SERIFNOTE: 'One weight, no italic: the emphasis above falls back to colour only. High contrast, very editorial.',
    SANSNOTE: 'Weights 400–700 with italics and a width axis. Clean, slightly narrow.',
    MONONOTE: 'Built for code; tall letters, clear 0/O and 1/l/I.' },
  { ID: 'D', file: 'Pairing-D', MOOD: 'Soft, friendly, sturdy', SERIF: 'Young Serif', SANS: 'DM Sans', MONO: 'DM Mono',
    FONTS: 'family=Young+Serif&amp;family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400&amp;family=DM+Mono:wght@400;500',
    SYNTH: 'none', SERIFX: '',
    SERIFNOTE: 'One weight, no italic: emphasis falls back to colour. Rounded and warm, slightly retro.',
    SANSNOTE: 'Variable weight with italics. Geometric and friendly.',
    MONONOTE: 'Weights 300–500. Softer than Plex; matches DM Sans.' },
];

for (const p of P) {
  let s = tpl;
  for (const [k, v] of Object.entries(p)) s = s.split(`__${k}__`).join(v);
  if (/__[A-Z]+__/.test(s)) throw new Error('unfilled placeholder in ' + p.ID + ': ' + s.match(/__[A-Z]+__/)[0]);
  fs.writeFileSync(path.join(out, p.file + '.dc.html'), s);
}
console.log('ok');
