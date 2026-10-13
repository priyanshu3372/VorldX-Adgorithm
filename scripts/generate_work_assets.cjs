const fs = require('fs');
const path = require('path');

function createSvg(filePath, width, height, inner) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}' width='${width}' height='${height}'>${inner}</svg>`;
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, svg);
  const publicPath = filePath.replace(/^assets[\\/]/, 'public/');
  fs.mkdirSync(path.dirname(publicPath), { recursive: true });
  fs.writeFileSync(publicPath, svg);
}

fs.mkdirSync('assets/projects/covers', { recursive: true });
fs.mkdirSync('assets/projects/wovenwarp', { recursive: true });

// 1. WovenWarp Cover
createSvg('assets/projects/covers/wovenwarp.svg', 800, 500, `
  <defs>
    <radialGradient id='carpetGrad' cx='50%' cy='50%' r='70%'>
      <stop offset='0%' stop-color='#3d2314'/>
      <stop offset='50%' stop-color='#24140b'/>
      <stop offset='100%' stop-color='#120a06'/>
    </radialGradient>
    <pattern id='carpetPat' width='40' height='40' patternUnits='userSpaceOnUse'>
      <path d='M20 0 L40 20 L20 40 L0 20 Z' fill='none' stroke='#c88a4c' stroke-width='1' opacity='0.35'/>
      <circle cx='20' cy='20' r='4' fill='#c88a4c' opacity='0.4'/>
      <path d='M0 0 L40 40 M40 0 L0 40' stroke='#8b4513' stroke-width='0.7' opacity='0.25'/>
    </pattern>
  </defs>
  <rect width='800' height='500' fill='url(#carpetGrad)'/>
  <rect width='800' height='500' fill='url(#carpetPat)'/>
  <g transform='translate(150, 70)'>
    <rect x='0' y='0' width='500' height='300' rx='14' fill='#1e293b' stroke='#475569' stroke-width='3'/>
    <rect x='16' y='16' width='468' height='268' rx='8' fill='#fdfbf7'/>
    <rect x='16' y='16' width='468' height='170' fill='#2d1a0e'/>
    <rect x='16' y='16' width='468' height='170' fill='url(#carpetPat)' opacity='0.7'/>
    <path d='M250 48 L266 64 L250 80 L234 64 Z' fill='none' stroke='#d4af37' stroke-width='2'/>
    <circle cx='250' cy='64' r='4' fill='#d4af37'/>
    <text x='250' y='104' fill='#fefefe' font-family='serif' font-size='18' font-weight='bold' text-anchor='middle' letter-spacing='5'>WOVENWARP</text>
    <text x='250' y='122' fill='#d4af37' font-family='sans-serif' font-size='9' text-anchor='middle' letter-spacing='2'>TRADITION WOVEN FOR MODERN SPACES</text>
    <rect x='36' y='200' width='80' height='68' rx='4' fill='#ebdcd0'/>
    <rect x='126' y='200' width='80' height='68' rx='4' fill='#ebdcd0'/>
    <rect x='216' y='200' width='80' height='68' rx='4' fill='#ebdcd0'/>
    <path d='M-30 300 L530 300 L510 316 L-10 316 Z' fill='#334155'/>
  </g>
`);

// 2. MedCafe Cover
createSvg('assets/projects/covers/medcafe.svg', 800, 500, `
  <rect width='800' height='500' fill='#faf6f0'/>
  <g transform='translate(100, 60)'>
    <rect x='20' y='80' width='340' height='260' rx='10' fill='#ffffff' stroke='#e2e8f0' stroke-width='2'/>
    <circle cx='190' cy='180' r='36' fill='#10b981' opacity='0.15'/>
    <text x='190' y='185' fill='#047857' font-family='serif' font-size='28' font-weight='bold' text-anchor='middle'>MedCafé</text>
    <text x='190' y='205' fill='#64748b' font-family='sans-serif' font-size='11' text-anchor='middle' letter-spacing='3'>NUTRITION &amp; COFFEE</text>
    <circle cx='100' cy='310' r='45' fill='#f1f5f9' stroke='#cbd5e1' stroke-width='2'/>
    <circle cx='100' cy='310' r='32' fill='#78350f'/>
    <rect x='410' y='40' width='180' height='330' rx='28' fill='#0f172a' stroke='#334155' stroke-width='4'/>
    <rect x='422' y='56' width='156' height='298' rx='18' fill='#f8fafc'/>
    <rect x='436' y='76' width='128' height='120' rx='8' fill='#047857'/>
    <text x='500' y='140' fill='#ffffff' font-family='sans-serif' font-size='15' font-weight='bold' text-anchor='middle'>MedCafé</text>
    <text x='500' y='158' fill='#a7f3d0' font-family='sans-serif' font-size='9' text-anchor='middle'>Order in Campus</text>
  </g>
`);

// 3. Healthcare Education Cover
createSvg('assets/projects/covers/healthcare.svg', 800, 500, `
  <rect width='800' height='500' fill='#081426'/>
  <g transform='translate(150, 70)'>
    <rect x='0' y='0' width='500' height='290' rx='12' fill='#0f172a' stroke='#38bdf8' stroke-width='2'/>
    <rect x='12' y='12' width='476' height='266' rx='6' fill='#0284c7' opacity='0.2'/>
    <circle cx='150' cy='120' r='40' fill='#38bdf8' opacity='0.8'/>
    <circle cx='350' cy='120' r='40' fill='#06b6d4' opacity='0.8'/>
    <path d='M100 230 C100 170 200 170 200 230 Z' fill='#38bdf8' opacity='0.8'/>
    <path d='M300 230 C300 170 400 170 400 230 Z' fill='#06b6d4' opacity='0.8'/>
    <rect x='170' y='80' width='160' height='90' rx='8' fill='#ffffff' opacity='0.95'/>
    <rect x='185' y='98' width='130' height='8' rx='4' fill='#0284c7'/>
    <rect x='185' y='114' width='110' height='6' rx='3' fill='#94a3b8'/>
    <rect x='185' y='126' width='90' height='6' rx='3' fill='#94a3b8'/>
    <rect x='185' y='142' width='60' height='14' rx='4' fill='#0284c7'/>
    <rect x='230' y='290' width='40' height='50' fill='#334155'/>
    <rect x='190' y='336' width='120' height='10' rx='5' fill='#475569'/>
  </g>
`);

// 4. Prakash Bhojnalay Cover
createSvg('assets/projects/covers/prakash.svg', 800, 500, `
  <rect width='800' height='500' fill='#241206'/>
  <g transform='translate(130, 60)'>
    <circle cx='130' cy='220' r='110' fill='#ea580c' opacity='0.15'/>
    <circle cx='130' cy='220' r='85' fill='#78350f' stroke='#d97706' stroke-width='4'/>
    <circle cx='130' cy='220' r='75' fill='#451a03'/>
    <rect x='250' y='40' width='350' height='220' rx='10' fill='#1c1917' stroke='#b45309' stroke-width='2'/>
    <rect x='262' y='52' width='326' height='196' rx='6' fill='#fffbeb'/>
    <text x='425' y='105' fill='#9a3412' font-family='serif' font-size='20' font-weight='bold' text-anchor='middle'>Prakash Bhojnalay</text>
    <text x='425' y='125' fill='#78350f' font-family='sans-serif' font-size='10' text-anchor='middle' letter-spacing='2'>HERITAGE DINING SINCE 1984</text>
    <rect x='290' y='150' width='120' height='70' rx='6' fill='#fed7aa'/>
    <rect x='440' y='150' width='120' height='70' rx='6' fill='#fed7aa'/>
    <path d='M230 260 L620 260 L600 274 L250 274 Z' fill='#292524'/>
  </g>
`);

// 5. Dr's Doc Cover
createSvg('assets/projects/covers/drsdoc.svg', 800, 500, `
  <rect width='800' height='500' fill='#f1f5f9'/>
  <g transform='translate(150, 60)'>
    <rect x='50' y='40' width='400' height='250' rx='12' fill='#0f172a' stroke='#94a3b8' stroke-width='2'/>
    <rect x='64' y='54' width='372' height='222' rx='6' fill='#ffffff'/>
    <text x='250' y='150' fill='#0284c7' font-family='sans-serif' font-size='32' font-weight='800' text-anchor='middle'>Dr's Doc</text>
    <text x='250' y='175' fill='#64748b' font-family='sans-serif' font-size='12' text-anchor='middle' letter-spacing='2'>CLINICAL CONSULTING PLATFORM</text>
    <path d='M20 290 L480 290 L460 304 L40 304 Z' fill='#334155'/>
  </g>
`);

// 6. Adgorithm Internal Brand Cover
createSvg('assets/projects/covers/adgorithm-brand.svg', 800, 500, `
  <rect width='800' height='500' fill='#070a14'/>
  <defs>
    <radialGradient id='brandGlow' cx='50%' cy='50%' r='60%'>
      <stop offset='0%' stop-color='#6366f1' stop-opacity='0.4'/>
      <stop offset='100%' stop-color='#070a14' stop-opacity='0'/>
    </radialGradient>
  </defs>
  <circle cx='400' cy='240' r='200' fill='url(#brandGlow)'/>
  <g transform='translate(330, 130)'>
    <path d='M70 20 L130 140 L95 140 L70 90 L45 140 L10 140 Z' fill='none' stroke='#38bdf8' stroke-width='10' stroke-linejoin='round'/>
    <path d='M70 45 L95 100 L45 100 Z' fill='#6366f1'/>
    <text x='70' y='180' fill='#ffffff' font-family='sans-serif' font-size='16' font-weight='800' text-anchor='middle' letter-spacing='6'>ADGORITHM</text>
    <text x='70' y='200' fill='#38bdf8' font-family='sans-serif' font-size='10' font-weight='bold' text-anchor='middle' letter-spacing='8'>LAB</text>
  </g>
`);

// Case Study WovenWarp Detailed Assets
createSvg('assets/projects/wovenwarp/hero.svg', 1200, 600, `
  <defs>
    <radialGradient id='wHeroGrad' cx='50%' cy='50%' r='70%'>
      <stop offset='0%' stop-color='#3b2212'/>
      <stop offset='45%' stop-color='#26150b'/>
      <stop offset='100%' stop-color='#0f0704'/>
    </radialGradient>
    <pattern id='wCarpetHero' width='60' height='60' patternUnits='userSpaceOnUse'>
      <path d='M30 0 L60 30 L30 60 L0 30 Z' fill='none' stroke='#c88a4c' stroke-width='1.5' opacity='0.35'/>
      <circle cx='30' cy='30' r='6' fill='#c88a4c' opacity='0.45'/>
      <path d='M0 0 L60 60 M60 0 L0 60' stroke='#a0522d' stroke-width='1' opacity='0.25'/>
    </pattern>
  </defs>
  <rect width='1200' height='600' fill='url(#wHeroGrad)'/>
  <rect width='1200' height='600' fill='url(#wCarpetHero)'/>
  <g transform='translate(600, 260)'>
    <g transform='scale(1.5) translate(-30, -50)'>
      <path d='M30 10 L45 25 L30 40 L15 25 Z' fill='none' stroke='#dfaf7a' stroke-width='3'/>
      <circle cx='30' cy='25' r='5' fill='#dfaf7a'/>
      <path d='M10 30 L25 45 L10 60 L-5 45 Z' fill='none' stroke='#dfaf7a' stroke-width='3'/>
      <path d='M50 30 L65 45 L50 60 L35 45 Z' fill='none' stroke='#dfaf7a' stroke-width='3'/>
      <path d='M30 50 L45 65 L30 80 L15 65 Z' fill='none' stroke='#dfaf7a' stroke-width='3'/>
    </g>
    <text x='0' y='90' fill='#ffffff' font-family='serif' font-size='44' font-weight='bold' text-anchor='middle' letter-spacing='10'>WOVENWARP</text>
    <text x='0' y='130' fill='#d8b088' font-family='sans-serif' font-size='16' text-anchor='middle' letter-spacing='4'>Tradition Woven for Modern Spaces</text>
  </g>
`);

let warpLines = '';
for (let i = 0; i < 30; i++) {
  warpLines += `<line x1='${120 + i * 12}' y1='95' x2='${120 + i * 12}' y2='315'/>`;
}

createSvg('assets/projects/wovenwarp/challenge.svg', 600, 400, `
  <rect width='600' height='400' fill='#1a100a'/>
  <defs>
    <radialGradient id='loomGlow' cx='60%' cy='50%' r='60%'>
      <stop offset='0%' stop-color='#d97706' stop-opacity='0.45'/>
      <stop offset='100%' stop-color='#1a100a' stop-opacity='0'/>
    </radialGradient>
  </defs>
  <rect width='600' height='400' fill='url(#loomGlow)'/>
  <line x1='100' y1='60' x2='100' y2='340' stroke='#78350f' stroke-width='14'/>
  <line x1='500' y1='60' x2='500' y2='340' stroke='#78350f' stroke-width='14'/>
  <line x1='80' y1='90' x2='520' y2='90' stroke='#92400e' stroke-width='10'/>
  <line x1='80' y1='320' x2='520' y2='320' stroke='#92400e' stroke-width='10'/>
  <g stroke='#dfaf7a' stroke-width='1' opacity='0.4'>
    ${warpLines}
  </g>
  <circle cx='380' cy='200' r='28' fill='#0f0906'/>
  <path d='M340 300 C340 240 420 240 420 300 Z' fill='#0f0906'/>
  <text x='300' y='370' fill='#f59e0b' font-family='sans-serif' font-size='13' font-weight='600' letter-spacing='2' text-anchor='middle'>ARTISAN HERITAGE &amp; HANDLOOM CRAFT</text>
`);

createSvg('assets/projects/wovenwarp/before-shop.svg', 500, 360, `
  <rect width='500' height='360' fill='#f3efe6'/>
  <rect x='40' y='30' width='420' height='300' rx='8' fill='#ded7c8' stroke='#c2b8a3' stroke-width='2'/>
  <rect x='60' y='60' width='100' height='220' fill='#8b5a2b'/>
  <rect x='180' y='60' width='100' height='220' fill='#a0522d'/>
  <rect x='300' y='60' width='140' height='120' fill='#b8860b'/>
  <rect x='300' y='190' width='140' height='90' fill='#6b4226'/>
  <rect x='140' y='240' width='220' height='40' rx='4' fill='#ffffff' opacity='0.9'/>
  <text x='250' y='265' fill='#333333' font-family='serif' font-size='16' font-weight='bold' text-anchor='middle'>Raj Carpet House</text>
`);

createSvg('assets/projects/wovenwarp/after-digital.svg', 500, 360, `
  <rect width='500' height='360' fill='#1b120c'/>
  <rect x='30' y='30' width='440' height='300' rx='8' fill='#281910' stroke='#8b5a2b' stroke-width='2'/>
  <text x='250' y='110' fill='#ffffff' font-family='serif' font-size='22' font-weight='bold' text-anchor='middle'>Textures that Transform Spaces</text>
  <rect x='190' y='130' width='120' height='30' rx='15' fill='#c88a4c'/>
  <text x='250' y='150' fill='#ffffff' font-family='sans-serif' font-size='11' font-weight='bold' text-anchor='middle'>Shop Collection →</text>
  <rect x='60' y='180' width='110' height='110' rx='6' fill='#3e2415'/>
  <rect x='195' y='180' width='110' height='110' rx='6' fill='#3e2415'/>
  <rect x='330' y='180' width='110' height='110' rx='6' fill='#3e2415'/>
`);

createSvg('assets/projects/wovenwarp/pattern.svg', 600, 400, `
  <defs>
    <pattern id='densePat' width='40' height='40' patternUnits='userSpaceOnUse'>
      <path d='M20 0 L40 20 L20 40 L0 20 Z' fill='#8b4513' opacity='0.7'/>
      <path d='M20 6 L34 20 L20 34 L6 20 Z' fill='#c88a4c' opacity='0.8'/>
      <circle cx='20' cy='20' r='4' fill='#f5deb3'/>
    </pattern>
  </defs>
  <rect width='600' height='400' fill='url(#densePat)'/>
`);

createSvg('assets/projects/wovenwarp/mockup.svg', 1000, 600, `
  <rect width='1000' height='600' fill='transparent'/>
  <g transform='translate(60, 80)'>
    <rect x='0' y='0' width='580' height='360' rx='16' fill='#1e293b' stroke='#475569' stroke-width='3'/>
    <rect x='18' y='18' width='544' height='324' rx='8' fill='#24140a'/>
    <rect x='18' y='18' width='544' height='44' fill='#170b05'/>
    <text x='48' y='44' fill='#dfaf7a' font-family='serif' font-size='15' font-weight='bold'>WOVENWARP</text>
    <text x='300' y='43' fill='#e2e8f0' font-family='sans-serif' font-size='10' letter-spacing='3'>COLLECTIONS   CRAFT   STORY   CONTACT</text>
    <text x='290' y='150' fill='#ffffff' font-family='serif' font-size='32' font-weight='bold' text-anchor='middle'>Textures that Transform Spaces</text>
    <rect x='230' y='180' width='120' height='32' rx='16' fill='#c88a4c'/>
    <text x='290' y='201' fill='#ffffff' font-family='sans-serif' font-size='11' font-weight='600' text-anchor='middle'>Shop Collection →</text>
    <path d='M-30 360 L610 360 L590 380 L-10 380 Z' fill='#334155'/>
  </g>
  <g transform='translate(680, 50)'>
    <rect x='0' y='0' width='240' height='450' rx='36' fill='#0f172a' stroke='#334155' stroke-width='5'/>
    <rect x='14' y='18' width='212' height='414' rx='26' fill='#24140a'/>
    <rect x='80' y='24' width='80' height='16' rx='8' fill='#0f172a'/>
    <text x='120' y='90' fill='#dfaf7a' font-family='serif' font-size='13' font-weight='bold' text-anchor='middle'>WOVENWARP</text>
    <text x='120' y='170' fill='#ffffff' font-family='serif' font-size='18' font-weight='bold' text-anchor='middle'>Textures that</text>
    <text x='120' y='194' fill='#ffffff' font-family='serif' font-size='18' font-weight='bold' text-anchor='middle'>Transform Spaces</text>
    <rect x='65' y='220' width='110' height='28' rx='14' fill='#c88a4c'/>
    <text x='120' y='238' fill='#ffffff' font-family='sans-serif' font-size='9' font-weight='600' text-anchor='middle'>Shop Collection →</text>
    <rect x='30' y='270' width='180' height='130' rx='10' fill='#381f11'/>
  </g>
`);

createSvg('assets/projects/wovenwarp/deliv-1.svg', 400, 400, `
  <rect width='400' height='400' fill='#2b180d'/>
  <circle cx='200' cy='200' r='140' fill='#170b04' stroke='#c88a4c' stroke-width='6'/>
  <circle cx='200' cy='200' r='110' fill='#2b180d' stroke='#a0522d' stroke-width='8'/>
  <circle cx='200' cy='200' r='80' fill='#170b04' stroke='#c88a4c' stroke-width='6'/>
  <circle cx='200' cy='200' r='50' fill='#2b180d' stroke='#a0522d' stroke-width='6'/>
  <circle cx='200' cy='200' r='20' fill='#dfaf7a'/>
`);

createSvg('assets/projects/wovenwarp/deliv-2.svg', 400, 400, `
  <rect width='400' height='400' fill='#e2d9cc'/>
  <rect x='60' y='80' width='260' height='160' rx='8' fill='#543825' transform='rotate(-8 190 160)'/>
  <text x='170' y='160' fill='#dfaf7a' font-family='serif' font-size='14' font-weight='bold' letter-spacing='3' transform='rotate(-8 170 160)'>WOVENWARP</text>
  <rect x='80' y='140' width='260' height='160' rx='8' fill='#ffffff' transform='rotate(6 210 220)'/>
  <text x='200' y='210' fill='#543825' font-family='serif' font-size='14' font-weight='bold' letter-spacing='3' transform='rotate(6 200 210)'>WOVENWARP</text>
`);

createSvg('assets/projects/wovenwarp/deliv-3.svg', 400, 400, `
  <rect width='400' height='400' fill='#f5f0eb'/>
  <path d='M110 110 L290 110 L310 340 L90 340 Z' fill='#ebdcd0' stroke='#d5c4b5' stroke-width='2'/>
  <path d='M160 110 C160 60 240 60 240 110' fill='none' stroke='#a0522d' stroke-width='4'/>
  <circle cx='200' cy='210' r='18' fill='#8b4513'/>
  <text x='200' y='250' fill='#543825' font-family='serif' font-size='15' font-weight='bold' letter-spacing='3' text-anchor='middle'>WOVENWARP</text>
`);

createSvg('assets/projects/wovenwarp/deliv-4.svg', 400, 400, `
  <rect width='400' height='400' fill='#1e130c'/>
  <text x='200' y='130' fill='#ffffff' font-family='serif' font-size='26' font-weight='bold' text-anchor='middle'>Crafted</text>
  <text x='200' y='165' fill='#ffffff' font-family='serif' font-size='22' font-weight='bold' text-anchor='middle'>for Beautiful</text>
  <text x='200' y='198' fill='#dfaf7a' font-family='serif' font-size='22' font-weight='bold' text-anchor='middle'>Homes.</text>
  <circle cx='340' cy='340' r='24' fill='#ffffff' opacity='0.9'/>
  <polygon points='334,330 352,340 334,350' fill='#1e130c'/>
`);

console.log('All SVGs generated successfully!');
