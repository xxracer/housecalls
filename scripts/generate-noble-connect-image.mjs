import sharp from 'sharp';

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
  <rect width="1200" height="800" fill="#FAF7F2"/>
  <circle cx="1050" cy="120" r="220" fill="#EFE4D3"/>
  <circle cx="120" cy="720" r="160" fill="#EFE4D3" opacity="0.6"/>

  <text x="90" y="170" font-family="Arial, Helvetica, sans-serif" font-size="24" letter-spacing="6" fill="#9E4526" font-weight="700">NOBLE CONNECT</text>
  <text x="90" y="260" font-family="Arial, Helvetica, sans-serif" font-size="64" fill="#26201C" font-weight="700">Remote</text>
  <text x="90" y="325" font-family="Arial, Helvetica, sans-serif" font-size="64" fill="#26201C" font-weight="700">monitoring,</text>
  <text x="90" y="390" font-family="Arial, Helvetica, sans-serif" font-size="64" fill="#26201C" font-weight="700">between visits.</text>
  <text x="90" y="455" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#6B5F55">Set up during a home visit.</text>
  <text x="90" y="495" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#6B5F55">Reviewed by your care team.</text>
  <text x="90" y="535" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#6B5F55">For established patients.</text>

  <rect x="640" y="170" width="470" height="460" rx="28" fill="#FFFFFF" stroke="#E2D5C2" stroke-width="2"/>
  <rect x="680" y="210" width="390" height="90" rx="16" fill="#F4ECE0"/>
  <circle cx="718" cy="255" r="14" fill="#B5532F"/>
  <text x="748" y="250" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#6B5F55">Today</text>
  <text x="748" y="278" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#26201C" font-weight="700">Readings received</text>

  <polyline points="690,400 740,400 765,350 795,445 825,385 855,400 940,400 970,365 1000,400 1040,400"
            fill="none" stroke="#B5532F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="690" y1="430" x2="1040" y2="430" stroke="#E2D5C2" stroke-width="2"/>

  <rect x="690" y="470" width="110" height="120" rx="18" fill="#F4ECE0"/>
  <rect x="712" y="490" width="66" height="70" rx="10" fill="#FFFFFF" stroke="#D8C8B4" stroke-width="2"/>
  <circle cx="745" cy="574" r="5" fill="#B5532F"/>

  <rect x="825" y="470" width="110" height="120" rx="18" fill="#F4ECE0"/>
  <rect x="847" y="500" width="66" height="34" rx="8" fill="#FFFFFF" stroke="#D8C8B4" stroke-width="2"/>
  <circle cx="880" cy="495" r="14" fill="#FFFFFF" stroke="#D8C8B4" stroke-width="2"/>

  <rect x="960" y="470" width="110" height="120" rx="18" fill="#F4ECE0"/>
  <path d="M1015 555c-26-22-42-38-42-55 0-14 11-24 24-24 8 0 14 4 18 11 4-7 10-11 18-11 13 0 24 10 24 24 0 17-16 33-42 55z" fill="#B5532F"/>

  <text x="90" y="700" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#6B5F55">(832) 263-1582  ·  mynoblehousecalls.com</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile('public/images/noble-connect.png');
console.log('wrote public/images/noble-connect.png');
