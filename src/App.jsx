import { useState, useEffect, useRef } from 'react';

const F = "'DM Sans', sans-serif";

const T = {
  bgPage: '#070F21',
  bgL1: '#1B202F',
  bgL2: '#262B39',
  cian: '#22CFAB',
  cianH: '#00B188',
  cianDark: '#1C323B',
  blue: '#23A5FF',
  blueDark: 'rgba(35,165,255,.12)',
  cDef: '#FFFFFF',
  cSec: '#C6C7CB',
  dis: '#626C82',
  sDef: '#262B39',
  sInt: '#626C82',
  green: '#09A432',
  greenBg: 'rgba(9,164,50,.12)',
  red: '#FC543D',
  fg: '#070F21',
};

function LaptopSVG({
  color = '#C8C8C8',
  screen = '#0d0d1a',
  accent = '#22CFAB',
  dark = false,
  size = 130,
}) {
  const body = dark ? '#1a1a2e' : color;
  const base = dark ? '#111628' : color + 'CC';
  const h = Math.round(size * 0.69);
  return (
    <svg width={size} height={h} viewBox="0 0 130 90" fill="none">
      <rect x="8" y="3" width="114" height="70" rx="5" fill={body} />
      <rect x="12" y="7" width="106" height="62" rx="3" fill={screen} />
      <rect
        x="14"
        y="9"
        width="102"
        height="58"
        rx="2"
        fill={screen}
        opacity=".95"
      />
      <ellipse cx="65" cy="37" rx="32" ry="22" fill={accent} opacity=".07" />
      <circle cx="65" cy="37" r="6" fill={accent} opacity=".18" />
      <rect x="0" y="75" width="130" height="12" rx="2" fill={base} />
      <rect
        x="46"
        y="73"
        width="38"
        height="4"
        rx="2"
        fill={base}
        opacity=".55"
      />
      <rect
        x="54"
        y="74"
        width="22"
        height="3"
        rx="1"
        fill="#000"
        opacity=".2"
      />
    </svg>
  );
}

// Hero laptop — versión grande para la ficha
function LaptopHero({
  color = '#C8C8C8',
  screen = '#0d0d1a',
  accent = '#22CFAB',
  dark = false,
  size = 240,
}) {
  const body = dark ? '#1a1a2e' : color;
  const base = dark ? '#111628' : color + 'CC';
  const h = Math.round(size * 0.69);
  return (
    <svg width={size} height={h} viewBox="0 0 130 90" fill="none">
      <rect x="8" y="3" width="114" height="70" rx="5" fill={body} />
      <rect x="12" y="7" width="106" height="62" rx="3" fill={screen} />
      <rect
        x="14"
        y="9"
        width="102"
        height="58"
        rx="2"
        fill={screen}
        opacity=".95"
      />
      <ellipse cx="65" cy="37" rx="32" ry="22" fill={accent} opacity=".07" />
      <circle cx="65" cy="37" r="6" fill={accent} opacity=".18" />
      <rect x="0" y="75" width="130" height="12" rx="2" fill={base} />
      <rect
        x="46"
        y="73"
        width="38"
        height="4"
        rx="2"
        fill={base}
        opacity=".55"
      />
      <rect
        x="54"
        y="74"
        width="22"
        height="3"
        rx="1"
        fill="#000"
        opacity=".2"
      />
    </svg>
  );
}

const LC = {
  macAir13: { color: '#C8C8C8', screen: '#0d0d1a', accent: '#22CFAB' },
  zenBook: {
    color: '#1a1a2a',
    screen: '#080812',
    accent: '#4096F0',
    dark: true,
  },
  surface: { color: '#C8C0B8', screen: '#0d0d1a', accent: '#00A4EF' },
  macAir16: { color: '#7A7A7A', screen: '#0d0d1a', accent: '#22CFAB' },
  spectre: {
    color: '#2a2010',
    screen: '#080808',
    accent: '#E29E28',
    dark: true,
  },
  thinkpad: {
    color: '#1a1a1a',
    screen: '#050508',
    accent: '#FC3D5F',
    dark: true,
  },
};

const AppleBadge = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill={T.dis}>
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);
const HPBadge = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <text
      x="2"
      y="17"
      fontFamily="Arial"
      fontWeight="bold"
      fontSize="13"
      fill="#0096D6"
    >
      hp
    </text>
  </svg>
);
const AsusBadge = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <text
      x="0"
      y="14"
      fontFamily="Arial"
      fontWeight="bold"
      fontSize="8"
      fill={T.cSec}
    >
      ASUS
    </text>
  </svg>
);
const MSBadge = () => (
  <svg width="16" height="16" viewBox="0 0 20 20">
    <rect x="1" y="1" width="8" height="8" fill="#F25022" />
    <rect x="11" y="1" width="8" height="8" fill="#7FBA00" />
    <rect x="1" y="11" width="8" height="8" fill="#00A4EF" />
    <rect x="11" y="11" width="8" height="8" fill="#FFB900" />
  </svg>
);
const LenovoBadge = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <text
      x="0"
      y="14"
      fontFamily="Arial"
      fontWeight="bold"
      fontSize="6"
      fill="#E2001A"
    >
      LENOVO
    </text>
  </svg>
);

const ISearch = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke={T.dis}
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);
const ICart = ({ c = T.cSec, s = 14 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke={c}
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 01-8 0" />
  </svg>
);
const IFile = ({ c = T.fg }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke={c}
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="12" y1="18" x2="12" y2="12" />
    <line x1="9" y1="15" x2="15" y2="15" />
  </svg>
);
const IArrow = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke={T.cSec}
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 16 16 12 12 8" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
);
const IInfo = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke={T.blue}
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);
const IChev = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke={T.dis}
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);
const IFilter = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke={T.cDef}
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <line x1="4" y1="6" x2="20" y2="6" />
    <line x1="8" y1="12" x2="16" y2="12" />
    <line x1="11" y1="18" x2="13" y2="18" />
  </svg>
);
const IGrid = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke={T.cDef}
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);
const IXCirc = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke={T.dis}
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="15" y1="9" x2="9" y2="15" />
    <line x1="9" y1="9" x2="15" y2="15" />
  </svg>
);
const ICal = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke={T.cSec}
    strokeWidth="1.5"
    strokeLinecap="round"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);
const IX = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke={T.dis}
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
const ICopy = () => (
  <svg
    width="11"
    height="11"
    viewBox="0 0 24 24"
    fill="none"
    stroke={T.cian}
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
  </svg>
);
const ICheck = ({ c = T.cian }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke={c}
    strokeWidth="2.5"
    strokeLinecap="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const IPlus = ({ c = T.cian }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke={c}
    strokeWidth="2"
    strokeLinecap="round"
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);
const ITrash = ({ c = T.cian }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke={c}
    strokeWidth="2"
    strokeLinecap="round"
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
  </svg>
);
const IMinus = ({ c = T.cian }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke={c}
    strokeWidth="2"
    strokeLinecap="round"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);
const ILaptop = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
  >
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);
const IBox = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
  >
    <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
  </svg>
);
const IMonitor = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
  >
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </svg>
);
const IChair = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
  >
    <path d="M5 12V7a2 2 0 012-2h10a2 2 0 012 2v5" />
    <path d="M3 12h18v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4z" />
    <line x1="5" y1="18" x2="5" y2="21" />
    <line x1="19" y1="18" x2="19" y2="21" />
  </svg>
);
const IPhones = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
  >
    <path d="M3 18v-6a9 9 0 0118 0v6" />
    <path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3z" />
    <path d="M3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z" />
  </svg>
);
const IChevDown = ({ c = T.dis }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke={c}
    strokeWidth="2"
    strokeLinecap="round"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);
const IChevL = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke={T.cDef}
    strokeWidth="2"
    strokeLinecap="round"
  >
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const PRODUCTS = [
  {
    id: 1,
    name: 'MacBook Air 13',
    price: '$1,299.00',
    disc: '3% off',
    specs: ['Medios', '8GB', 'M1', '256GB SSD'],
    lc: 'macAir13',
    Badge: AppleBadge,
    cotiza: false,
    avColors: ['Silver', 'Space Gray', 'Starlight'],
    avLangs: ['ES-LA', 'EN-US'],
  },
  {
    id: 2,
    name: 'Asus ZenBook 14',
    price: '$1,199.00',
    disc: '3% off',
    specs: ['Medios', '8GB', 'Ryzen 7', '512GB SSD'],
    lc: 'zenBook',
    Badge: AsusBadge,
    cotiza: false,
    avColors: ['Midnight', 'Space Gray'],
    avLangs: ['EN-US', 'EN-UK'],
  },
  {
    id: 3,
    name: 'Microsoft Surface Laptop 4',
    price: '$999.00',
    disc: '3% off',
    specs: ['Medios', '16GB', 'i5', '512GB SSD'],
    lc: 'surface',
    Badge: MSBadge,
    cotiza: false,
    avColors: ['Silver', 'Starlight'],
    avLangs: ['ES-LA', 'EN-US', 'EN-UK'],
  },
  {
    id: 4,
    name: 'MacBook Air 16',
    price: '$2,299.00',
    disc: '3% off',
    specs: ['Medios', '32GB', 'M5', '1TB SSD'],
    lc: 'macAir16',
    Badge: AppleBadge,
    cotiza: false,
    avColors: ['Space Gray', 'Midnight', 'Sky Blue'],
    avLangs: ['ES-LA', 'EN-US'],
  },
  {
    id: 5,
    name: 'HP Spectre x360',
    price: '$1,000.00',
    disc: '3% off',
    specs: ['Medios', '8GB', 'i5', '128GB SSD'],
    lc: 'spectre',
    Badge: HPBadge,
    cotiza: false,
    avColors: ['Space Gray'],
    avLangs: ['ES-LA'],
  },
  {
    id: 6,
    name: 'Lenovo ThinkPad X1 Carbon',
    price: null,
    disc: null,
    specs: ['Medios', '16GB', 'i5', '512GB SSD'],
    lc: 'thinkpad',
    Badge: LenovoBadge,
    cotiza: true,
    avColors: [],
    avLangs: [],
  },
  {
    id: 7,
    name: 'MacBook Air 13',
    price: null,
    disc: null,
    specs: ['Altos', '16GB', 'M3', '512GB SSD'],
    lc: 'macAir13',
    Badge: AppleBadge,
    cotiza: true,
    avColors: [],
    avLangs: [],
  },
  {
    id: 8,
    name: 'HP Spectre x360',
    price: null,
    disc: null,
    specs: ['Altos', '16GB', 'i7', '512GB SSD'],
    lc: 'spectre',
    Badge: HPBadge,
    cotiza: true,
    avColors: [],
    avLangs: [],
  },
];

const CH = {
  Silver: '#C8C8C8',
  Midnight: '#252A4A',
  'Space Gray': '#7A7A7A',
  Starlight: '#EDE8DC',
  'Sky Blue': '#87CEEB',
};
const ALL_C = ['Silver', 'Space Gray', 'Starlight', 'Midnight', 'Sky Blue'];
const ALL_L = ['ES-LA', 'EN-US', 'EN-UK', 'PT-BR'];
const FL = { 'ES-LA': '🇲🇽', 'EN-US': '🇺🇸', 'EN-UK': '🇬🇧', 'PT-BR': '🇧🇷' };

function makeMPN(productId, c, l) {
  if (!c || !l) return null;
  const cc = {
    Silver: 'SL',
    'Space Gray': 'SG',
    Starlight: 'ST',
    Midnight: 'MN',
    'Sky Blue': 'SB',
  }[c];
  const lc = { 'ES-LA': 'ES', 'EN-US': 'US', 'EN-UK': 'UK', 'PT-BR': 'BR' }[l];
  const prefix =
    {
      1: 'MBA13-M1',
      2: 'ZNB14-R7',
      3: 'SRF4-I5',
      4: 'MBA16-M5',
      5: 'SPC-I5',
      7: 'MBA13-M3',
      8: 'SPC-I7',
    }[productId] || 'PROD';
  return prefix + '-' + cc + '-' + lc;
}

function ColorChip({ color, selected, avail, onClick }) {
  const border = selected ? (avail ? T.cian : T.blue) : T.sDef;
  const bg = selected
    ? avail
      ? 'rgba(34,207,171,.1)'
      : 'rgba(35,165,255,.08)'
    : T.bgL2;
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '7px 11px',
        borderRadius: 8,
        border: '0.5px solid ' + border,
        background: bg,
        cursor: 'pointer',
        fontSize: 12,
        fontFamily: F,
        color: T.cDef,
        transition: 'all .12s',
        userSelect: 'none',
      }}
    >
      <div
        style={{
          width: 13,
          height: 13,
          borderRadius: '50%',
          flexShrink: 0,
          background: CH[color],
          border: '1.5px solid rgba(255,255,255,.18)',
        }}
      />
      <span>{color}</span>
      {selected && <ICheck c={avail ? T.cian : T.blue} />}
    </div>
  );
}

function LangChip({ lang, selected, avail, onClick }) {
  const border = selected ? (avail ? T.cian : T.blue) : T.sDef;
  const bg = selected
    ? avail
      ? 'rgba(34,207,171,.1)'
      : 'rgba(35,165,255,.08)'
    : T.bgL2;
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '7px 11px',
        borderRadius: 8,
        border: '0.5px solid ' + border,
        background: bg,
        cursor: 'pointer',
        fontSize: 12,
        fontFamily: F,
        color: T.cDef,
        transition: 'all .12s',
        userSelect: 'none',
      }}
    >
      <span style={{ fontSize: 14 }}>{FL[lang]}</span>
      <span>{lang}</span>
      {selected && <ICheck c={avail ? T.cian : T.blue} />}
    </div>
  );
}

function MPNSelector({ product, selectedColor, selectedLang, onSelect }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const currentMPN = makeMPN(product.id, selectedColor, selectedLang);
  const options = [];
  ALL_C.forEach((c) =>
    ALL_L.forEach((l) => {
      const isAvail =
        product.avColors.includes(c) && product.avLangs.includes(l);
      options.push({
        mpn: makeMPN(product.id, c, l),
        color: c,
        lang: l,
        avail: isAvail,
      });
    })
  );
  return (
    <div style={{ position: 'relative' }}>
      <div
        style={{
          fontSize: 10,
          fontWeight: 700,
          color: T.dis,
          textTransform: 'uppercase',
          letterSpacing: '.7px',
          marginBottom: 6,
          fontFamily: F,
        }}
      >
        MPN{' '}
        <span
          style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}
        >
          — o elige manualmente abajo
        </span>
      </div>
      <div
        onClick={() => setOpen((o) => !o)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: T.bgPage,
          border: '0.5px solid ' + (currentMPN ? T.cian + '55' : T.sDef),
          borderRadius: 8,
          padding: '9px 12px',
          cursor: 'pointer',
        }}
      >
        <span
          style={{
            fontSize: 12,
            fontFamily: 'monospace',
            letterSpacing: '.3px',
            color: currentMPN ? T.cDef : T.dis,
          }}
        >
          {currentMPN || 'Selecciona un MPN...'}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {currentMPN && (
            <div
              onClick={(e) => {
                e.stopPropagation();
                navigator.clipboard?.writeText(currentMPN);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              style={{ display: 'flex', cursor: 'pointer' }}
            >
              {copied ? <ICheck c={T.cian} /> : <ICopy />}
            </div>
          )}
          <div
            style={{
              transform: open ? 'rotate(180deg)' : 'none',
              transition: 'transform .2s',
            }}
          >
            <IChevDown />
          </div>
        </div>
      </div>
      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 4px)',
            left: 0,
            right: 0,
            zIndex: 50,
            background: T.bgL1,
            border: '0.5px solid ' + T.sInt,
            borderRadius: 8,
            overflow: 'hidden',
            boxShadow: '0 8px 24px rgba(0,0,0,.5)',
            maxHeight: 200,
            overflowY: 'auto',
          }}
        >
          {options.map((opt) => (
            <div
              key={opt.mpn}
              onClick={() => {
                onSelect(opt.color, opt.lang);
                setOpen(false);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '9px 12px',
                cursor: 'pointer',
                borderBottom: '0.5px solid ' + T.sDef,
                background:
                  currentMPN === opt.mpn
                    ? 'rgba(34,207,171,.08)'
                    : 'transparent',
              }}
              onMouseEnter={(e) => {
                if (currentMPN !== opt.mpn)
                  e.currentTarget.style.background = 'rgba(255,255,255,.04)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background =
                  currentMPN === opt.mpn
                    ? 'rgba(34,207,171,.08)'
                    : 'transparent';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: CH[opt.color],
                    border: '1px solid rgba(255,255,255,.2)',
                  }}
                />
                <span
                  style={{
                    fontSize: 11,
                    fontFamily: 'monospace',
                    letterSpacing: '.3px',
                    color: T.cDef,
                  }}
                >
                  {opt.mpn}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 10, color: T.dis }}>
                  {FL[opt.lang]}
                </span>
                {!opt.avail && (
                  <span
                    style={{
                      fontSize: 9,
                      color: T.blue,
                      background: T.blueDark,
                      borderRadius: 20,
                      padding: '1px 6px',
                      fontFamily: F,
                    }}
                  >
                    Cotización
                  </span>
                )}
                {currentMPN === opt.mpn && <ICheck c={T.cian} />}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CartFlyAnim({ onDone }) {
  const [fly, setFly] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setFly(true), 50);
    const t2 = setTimeout(onDone, 700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  return (
    <div
      style={{
        position: 'fixed',
        zIndex: 9999,
        pointerEvents: 'none',
        top: '50%',
        left: '50%',
        transform:
          'translate(calc(-50% + ' +
          (fly ? 220 : 0) +
          'px), calc(-50% + ' +
          (fly ? -220 : 0) +
          'px)) scale(' +
          (fly ? 0.2 : 1) +
          ')',
        opacity: fly ? 0 : 1,
        transition: 'all .65s cubic-bezier(.4,0,.2,1)',
        background: T.cian,
        borderRadius: '50%',
        width: 44,
        height: 44,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <ICart c={T.fg} s={22} />
    </div>
  );
}

function ConfigModal({ product, onClose, cartItems, onCartChange }) {
  const [sc, setSc] = useState(null);
  const [sl, setSl] = useState(null);
  const [shakeC, setShakeC] = useState(false);
  const [shakeL, setShakeL] = useState(false);
  const [flyAnim, setFlyAnim] = useState(false);
  const pendingRef = useRef(null);

  const mpn = makeMPN(product.id, sc, sl);
  const both = sc && sl;
  const avail =
    both && product.avColors.includes(sc) && product.avLangs.includes(sl);
  const isCot = both && !avail;
  const cfg = LC[product.lc];

  const currentQty = mpn && cartItems[mpn] ? cartItems[mpn].qty : 0;
  const inCart = currentQty > 0;

  const handleAdd = () => {
    if (!sc) {
      setShakeC(true);
      setTimeout(() => setShakeC(false), 600);
    }
    if (!sl) {
      setShakeL(true);
      setTimeout(() => setShakeL(false), 600);
    }
    if (!both) return;
    pendingRef.current = {
      mpn,
      sc,
      sl,
      tipo: avail ? 'carrito' : 'cotizacion',
    };
    setFlyAnim(true);
  };

  const handleFlyDone = () => {
    setFlyAnim(false);
    const p = pendingRef.current;
    if (p) {
      onCartChange(p.mpn, 1, p.tipo, p.sc, p.sl);
    }
    pendingRef.current = null;
  };

  const handleQtyChange = (delta) => {
    const newQty = currentQty + delta;
    if (newQty <= 0) {
      onCartChange(mpn, 0, null, sc, sl);
    } else {
      onCartChange(mpn, newQty, cartItems[mpn].tipo, sc, sl);
    }
  };

  return (
    <>
      <style>{`@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}} @keyframes slideUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}`}</style>
      {flyAnim && <CartFlyAnim onDone={handleFlyDone} />}
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 300,
          background: 'rgba(7,15,33,.88)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
          fontFamily: F,
        }}
      >
        <div
          style={{
            background: T.bgL1,
            borderRadius: 12,
            border: '0.5px solid ' + T.sInt,
            width: '100%',
            maxWidth: 500,
            boxShadow: '0 24px 64px rgba(0,0,0,.7)',
            overflow: 'hidden',
            animation: 'slideUp .25s ease',
          }}
        >
          <div
            style={{
              padding: '18px 20px 0',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 500,
                  color: T.cDef,
                  marginBottom: 3,
                  fontFamily: F,
                }}
              >
                {product.name}
              </div>
              <div style={{ fontSize: 12, color: T.dis, fontFamily: F }}>
                Elige color e idioma del teclado para continuar
              </div>
            </div>
            <button
              onClick={onClose}
              style={{
                background: 'transparent',
                border: '0.5px solid ' + T.sDef,
                borderRadius: 8,
                width: 32,
                height: 32,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <IX />
            </button>
          </div>
          <div
            style={{
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              borderBottom: '0.5px solid ' + T.sDef,
            }}
          >
            <div
              style={{
                background: '#F4F5F6',
                borderRadius: 10,
                width: 100,
                height: 72,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <LaptopSVG {...cfg} size={90} />
            </div>
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 500,
                    color: T.cDef,
                    fontFamily: F,
                  }}
                >
                  {product.price} USD
                </span>
                <span
                  style={{
                    background: T.cianDark,
                    border: '0.5px solid ' + T.cian,
                    borderRadius: 24,
                    padding: '2px 8px',
                    fontSize: 10,
                    color: T.cDef,
                    fontFamily: F,
                  }}
                >
                  {product.disc}
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {product.specs.map((s) => (
                  <span
                    key={s}
                    style={{
                      background: T.bgL2,
                      borderRadius: 24,
                      padding: '3px 8px',
                      fontSize: 10,
                      color: T.cDef,
                      fontFamily: F,
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                  marginTop: 6,
                  fontSize: 11,
                  color: T.dis,
                  fontFamily: F,
                }}
              >
                <ICal /> Colombia: 2–5 días hábiles
              </div>
            </div>
          </div>
          <div
            style={{
              padding: '14px 20px 0',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <MPNSelector
              product={product}
              selectedColor={sc}
              selectedLang={sl}
              onSelect={(c, l) => {
                setSc(c);
                setSl(l);
              }}
            />
            <div style={{ height: '0.5px', background: T.sDef }} />
            <div style={shakeC ? { animation: 'shake .4s ease' } : {}}>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: shakeC ? T.red : T.dis,
                  textTransform: 'uppercase',
                  letterSpacing: '.7px',
                  marginBottom: 8,
                  display: 'flex',
                  gap: 6,
                  transition: 'color .2s',
                  fontFamily: F,
                }}
              >
                Color
                {sc ? (
                  <span
                    style={{
                      fontWeight: 400,
                      textTransform: 'none',
                      letterSpacing: 0,
                      color: T.cSec,
                    }}
                  >
                    {' '}
                    — {sc}
                  </span>
                ) : (
                  <span
                    style={{
                      fontWeight: 400,
                      textTransform: 'none',
                      letterSpacing: 0,
                    }}
                  >
                    {' '}
                    — Obligatorio
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {ALL_C.map((c) => (
                  <ColorChip
                    key={c}
                    color={c}
                    selected={sc === c}
                    avail={product.avColors.includes(c)}
                    onClick={() => setSc(sc === c ? null : c)}
                  />
                ))}
              </div>
            </div>
            <div style={{ height: '0.5px', background: T.sDef }} />
            <div style={shakeL ? { animation: 'shake .4s ease' } : {}}>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: shakeL ? T.red : T.dis,
                  textTransform: 'uppercase',
                  letterSpacing: '.7px',
                  marginBottom: 8,
                  display: 'flex',
                  gap: 6,
                  transition: 'color .2s',
                  fontFamily: F,
                }}
              >
                Idioma del teclado
                {sl ? (
                  <span
                    style={{
                      fontWeight: 400,
                      textTransform: 'none',
                      letterSpacing: 0,
                      color: T.cSec,
                    }}
                  >
                    {' '}
                    — {sl}
                  </span>
                ) : (
                  <span
                    style={{
                      fontWeight: 400,
                      textTransform: 'none',
                      letterSpacing: 0,
                    }}
                  >
                    {' '}
                    — Obligatorio
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {ALL_L.map((l) => (
                  <LangChip
                    key={l}
                    lang={l}
                    selected={sl === l}
                    avail={product.avLangs.includes(l)}
                    onClick={() => setSl(sl === l ? null : l)}
                  />
                ))}
              </div>
            </div>
            {isCot && (
              <div
                style={{
                  fontSize: 11,
                  color: T.dis,
                  lineHeight: 1.5,
                  background: T.blueDark,
                  borderRadius: 7,
                  padding: '8px 11px',
                  fontFamily: F,
                }}
              >
                <span style={{ color: T.blue }}>
                  Esta combinación va a cotización
                </span>{' '}
                — recibirás una propuesta de precio para Colombia.
              </div>
            )}
          </div>
          <div style={{ padding: '14px 20px 20px' }}>
            {both && inCart ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: avail ? T.greenBg : T.blueDark,
                  border: '0.5px solid ' + (avail ? T.cian : T.blue),
                  borderRadius: 8,
                  overflow: 'hidden',
                }}
              >
                <button
                  onClick={() => handleQtyChange(-1)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '11px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    borderRight: '0.5px solid ' + T.sDef,
                  }}
                >
                  {currentQty === 1 ? (
                    <ITrash c={avail ? T.cian : T.blue} />
                  ) : (
                    <IMinus c={avail ? T.cian : T.blue} />
                  )}
                </button>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: T.cDef,
                    flex: 1,
                    textAlign: 'center',
                    fontFamily: F,
                  }}
                >
                  {currentQty}
                </span>
                <button
                  onClick={() => handleQtyChange(1)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '11px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    borderLeft: '0.5px solid ' + T.sDef,
                  }}
                >
                  <IPlus c={avail ? T.cian : T.blue} />
                </button>
              </div>
            ) : (
              <button
                onClick={handleAdd}
                style={{
                  width: '100%',
                  border: 'none',
                  borderRadius: 8,
                  padding: '13px 0',
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: F,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  background: both && isCot ? T.blue : T.cian,
                  color: T.fg,
                  transition: 'all .2s',
                }}
              >
                {both && isCot ? (
                  <>
                    <IFile c={T.fg} /> Agregar a cotización
                  </>
                ) : (
                  <>
                    <ICart c={T.fg} s={14} /> Agregar al carrito
                  </>
                )}
              </button>
            )}
          </div>
          {both && inCart && (
            <div style={{ padding: '0 20px 20px' }}>
              <button
                onClick={onClose}
                style={{
                  width: '100%',
                  background: 'transparent',
                  color: T.cian,
                  border: '1px solid ' + T.cian,
                  borderRadius: 8,
                  padding: '12px 0',
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: F,
                  transition: 'background .15s',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = 'rgba(34,207,171,.08)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = 'transparent')
                }
              >
                Seguir comprando
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function ProductCard({ product, onOpenModal, onGoDetail, cartItems }) {
  const cfg = LC[product.lc];
  const prefixMap = {
    1: 'MBA13-M1',
    2: 'ZNB14-R7',
    3: 'SRF4-I5',
    4: 'MBA16-M5',
    5: 'SPC-I5',
    7: 'MBA13-M3',
    8: 'SPC-I7',
  };
  const prefix = prefixMap[product.id];
  const badgeQty = prefix
    ? Object.entries(cartItems).reduce(
        (s, [mpn, v]) => s + (mpn.startsWith(prefix) ? v.qty : 0),
        0
      )
    : 0;
  const isCart = Object.entries(cartItems).some(
    ([mpn, v]) => prefix && mpn.startsWith(prefix) && v.tipo === 'carrito'
  );

  return (
    <div
      style={{
        background: T.bgL1,
        borderRadius: 12,
        border:
          '0.5px solid ' + (badgeQty > 0 ? (isCart ? T.cian : T.blue) : T.sInt),
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        paddingBottom: 12,
        cursor: 'pointer',
        fontFamily: F,
        transition: 'box-shadow .2s, border-color .2s',
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,.4)')
      }
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
    >
      <div
        style={{
          background: '#F4F5F6',
          height: 120,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          borderBottom: '0.5px solid ' + T.sInt,
          flexShrink: 0,
        }}
      >
        <div style={{ opacity: product.cotiza ? 0.22 : 1 }}>
          <LaptopSVG {...cfg} />
        </div>
        <div
          style={{
            position: 'absolute',
            top: 7,
            left: 7,
            width: 32,
            height: 32,
            borderRadius: 10,
            border: '0.5px solid ' + T.cSec,
            background: T.bgL1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <product.Badge />
        </div>
        {badgeQty > 0 && (
          <div
            style={{
              position: 'absolute',
              bottom: 8,
              right: 8,
              background: isCart ? T.cian : T.blue,
              color: T.fg,
              borderRadius: 20,
              padding: '2px 9px',
              fontSize: 11,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              fontFamily: F,
            }}
          >
            <ICart c={T.fg} s={11} /> {badgeQty}
          </div>
        )}
      </div>
      <div
        style={{
          padding: '0 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div
          style={{
            fontSize: 14,
            fontWeight: 500,
            color: T.cDef,
            fontFamily: F,
          }}
        >
          {product.name}
        </div>
        {product.cotiza ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ fontSize: 12, color: T.blue, fontFamily: F }}>
              Cotiza para recibir precio
            </span>
            <IInfo />
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 12, color: T.cDef, fontFamily: F }}>
              {product.price} USD
            </span>
            <span
              style={{
                background: T.cianDark,
                border: '0.5px solid ' + T.cian,
                borderRadius: 24,
                padding: '1px 7px',
                fontSize: 10,
                color: T.cDef,
                fontFamily: F,
              }}
            >
              {product.disc}
            </span>
          </div>
        )}
      </div>
      <div style={{ height: '0.5px', background: T.sDef }} />
      <div
        style={{ padding: '0 12px', display: 'flex', flexWrap: 'wrap', gap: 4 }}
      >
        {product.specs.map((s) => (
          <span
            key={s}
            style={{
              background: T.bgL2,
              borderRadius: 24,
              padding: '3px 8px',
              fontSize: 10,
              color: T.cDef,
              fontFamily: F,
            }}
          >
            {s}
          </span>
        ))}
      </div>
      <div
        style={{
          padding: '0 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        {/* "Conocer más" navega a la ficha */}
        <button
          onClick={() => onGoDetail(product)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            fontSize: 12,
            fontWeight: 500,
            color: T.cSec,
            fontFamily: F,
            padding: '8px 0',
            flexShrink: 0,
          }}
        >
          Conocer más <IArrow />
        </button>
        {product.cotiza ? (
          <button
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              background: T.blue,
              border: 'none',
              borderRadius: 8,
              padding: '8px 0',
              width: 120,
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: 12,
              fontWeight: 500,
              color: T.fg,
              fontFamily: F,
            }}
          >
            Cotizar <IFile c={T.fg} />
          </button>
        ) : (
          <button
            onClick={() => onOpenModal(product)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              background: T.cian,
              border: 'none',
              borderRadius: 8,
              padding: '8px 0',
              width: 120,
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: 12,
              fontWeight: 500,
              color: T.fg,
              fontFamily: F,
              transition: 'background .15s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = T.cianH)}
            onMouseLeave={(e) => (e.currentTarget.style.background = T.cian)}
          >
            Agregar <ICart c={T.fg} s={12} />
          </button>
        )}
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <div
      style={{
        width: 200,
        flexShrink: 0,
        background: T.bgL1,
        borderRight: '0.5px solid ' + T.sDef,
        minHeight: 'calc(100vh - 88px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '24px 16px 16px',
        fontFamily: F,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <span
            style={{
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: -1,
              fontFamily: F,
            }}
          >
            <span style={{ color: T.cian }}>.</span>
            <span style={{ color: T.cDef }}>bord</span>
          </span>
        </div>
        <div
          style={{ height: '0.5px', background: T.sDef, marginBottom: 16 }}
        />
        <button
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            border: '0.5px solid ' + T.cDef,
            background: 'transparent',
            borderRadius: 8,
            padding: '12px',
            cursor: 'pointer',
            fontFamily: F,
            color: T.cDef,
            fontSize: 14,
            fontWeight: 500,
            width: '100%',
            justifyContent: 'center',
            marginBottom: 24,
          }}
        >
          <IGrid /> Dash.bord
        </button>
        <div
          style={{ height: '0.5px', background: T.sDef, marginBottom: 16 }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <IFilter />
            <span
              style={{
                fontSize: 16,
                fontWeight: 500,
                color: T.cDef,
                fontFamily: F,
              }}
            >
              Filtros
            </span>
          </div>
          {[
            'Marca',
            'Procesador',
            'Memoria',
            'Almacenamiento',
            'Color',
            'Idioma',
          ].map((item) => (
            <div
              key={item}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
              }}
            >
              <span style={{ fontSize: 14, color: T.cDef, fontFamily: F }}>
                {item}
              </span>
              <IChev />
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div
          style={{
            background: T.bgL2,
            borderRadius: 8,
            padding: '16px 12px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <p
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: T.cSec,
              textAlign: 'center',
              fontFamily: F,
            }}
          >
            ¿No sabes qué producto comprar?
          </p>
          <div>
            <p
              style={{
                fontSize: 12,
                fontWeight: 500,
                color: T.cSec,
                marginBottom: 8,
                fontFamily: F,
              }}
            >
              Perfil
            </p>
            {[
              'Tecnología',
              'Diseño',
              'Producto',
              'Financiero/ Adm',
              'Operativo',
              'Comercial',
            ].map((p) => (
              <div
                key={p}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  marginBottom: 4,
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 3,
                    border: '0.5px solid ' + T.dis,
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontSize: 12, color: T.cSec, fontFamily: F }}>
                  {p}
                </span>
              </div>
            ))}
          </div>
          <div>
            <p
              style={{
                fontSize: 12,
                fontWeight: 500,
                color: T.cSec,
                marginBottom: 8,
                fontFamily: F,
              }}
            >
              Cargos
            </p>
            {['Básicos', 'Medios', 'Altos'].map((c) => (
              <div
                key={c}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  marginBottom: 4,
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 3,
                    border: '0.5px solid ' + T.dis,
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontSize: 12, color: T.cSec, fontFamily: F }}>
                  {c}
                </span>
              </div>
            ))}
          </div>
        </div>
        <button
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            fontFamily: F,
            color: T.dis,
            fontSize: 14,
            fontWeight: 500,
            justifyContent: 'center',
            padding: '8px',
          }}
        >
          Limpiar filtros <IXCirc />
        </button>
      </div>
    </div>
  );
}

const CATS = [
  { label: 'Laptops', IC: ILaptop, active: true },
  { label: 'Laptops con DEP', IC: ILaptop },
  { label: 'Bajo pedido', IC: IBox },
  { label: 'Monitores', IC: IMonitor },
  { label: 'Mobiliario', IC: IChair },
  { label: 'Accesorios', IC: IPhones },
];

// ── DETAIL PAGE ───────────────────────────────────────────────────────────────
// Layout fiel al Figma 1.0: info izquierda, foto+CTA derecha.
// Sin scroll — todo cabe en viewport. Selectores en columna derecha bajo la foto.
function DetailPage({ product, cartItems, onCartChange, onBack, cartTotal }) {
  const [sc, setSc] = useState(null);
  const [sl, setSl] = useState(null);
  const [shakeC, setShakeC] = useState(false);
  const [shakeL, setShakeL] = useState(false);
  const [flyAnim, setFlyAnim] = useState(false);
  const pendingRef = useRef(null);

  const cfg = LC[product.lc];
  const mpn = makeMPN(product.id, sc, sl);
  const both = sc && sl;
  const avail =
    both && product.avColors.includes(sc) && product.avLangs.includes(sl);
  const isCot = both && !avail;
  const curQty = mpn && cartItems[mpn] ? cartItems[mpn].qty : 0;
  const inCart = curQty > 0;

  // La imagen reactiva al color seleccionado
  const heroColor = sc ? CH[sc] : cfg.color;
  const heroScreen = cfg.screen;
  const heroAccent = cfg.accent;
  const heroDark = cfg.dark;

  const handleAdd = () => {
    if (!sc) {
      setShakeC(true);
      setTimeout(() => setShakeC(false), 600);
    }
    if (!sl) {
      setShakeL(true);
      setTimeout(() => setShakeL(false), 600);
    }
    if (!both) return;
    pendingRef.current = {
      mpn,
      sc,
      sl,
      tipo: avail ? 'carrito' : 'cotizacion',
    };
    setFlyAnim(true);
  };
  const handleFlyDone = () => {
    setFlyAnim(false);
    const p = pendingRef.current;
    if (p) {
      onCartChange(p.mpn, 1, p.tipo, p.sc, p.sl);
    }
    pendingRef.current = null;
  };
  const handleQtyChange = (delta) => {
    const next = curQty + delta;
    if (next <= 0) {
      onCartChange(mpn, 0, null, sc, sl);
    } else {
      onCartChange(mpn, next, cartItems[mpn].tipo, sc, sl);
    }
  };

  // Spec table values — extraídos directamente de product.specs
  const specStorage =
    product.specs.find((s) => s.includes('SSD') || s.includes('TB')) || '—';
  const specChip =
    product.specs.find((s) => /^(M\d|i\d|Ryzen)/.test(s)) ||
    product.specs[2] ||
    '—';
  const specMem =
    product.specs.find((s) => s.includes('GB') && !s.includes('SSD')) || '—';
  const specs1 = [
    ['Almacenamiento', specStorage],
    ['Procesador', specChip],
    ['Pantalla', '13.6″ Retina'],
    ['Memoria', specMem],
  ];
  const specs2 = [
    ['Garantía', '1 año'],
    ['Accesorios', 'Cargador'],
    ['Sistema operativo', 'macOS'],
  ];

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap'); *{box-sizing:border-box;margin:0;padding:0;} body{font-family:'DM Sans',sans-serif;background:#070F21;} ::-webkit-scrollbar{width:4px;} ::-webkit-scrollbar-track{background:#070F21;} ::-webkit-scrollbar-thumb{background:#262B39;border-radius:4px;} input::placeholder{color:#626C82;} @keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}} @keyframes fadeIn{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:scale(1)}}`}</style>
      {flyAnim && <CartFlyAnim onDone={handleFlyDone} />}
      <div
        style={{
          background: T.bgPage,
          color: T.cDef,
          minHeight: '100vh',
          fontFamily: F,
        }}
      >
        <div
          style={{
            background: T.bgL1,
            borderBottom: '0.5px solid ' + T.sDef,
            padding: '0 20px',
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            gap: 16,
          }}
        >
          <span
            style={{
              fontSize: 16,
              fontWeight: 500,
              color: T.cSec,
              flexShrink: 0,
              fontFamily: F,
            }}
          >
            .bord Store
          </span>
          <div style={{ flex: 1, maxWidth: 580, position: 'relative' }}>
            <div
              style={{
                background: T.bgPage,
                border: '1px solid ' + T.sInt,
                borderRadius: 6,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                padding: '0 12px 0 36px',
                gap: 8,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  pointerEvents: 'none',
                  display: 'flex',
                }}
              >
                <ISearch />
              </div>
              <input
                placeholder="Busca por nombre, marca o MPN"
                readOnly
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: 14,
                  color: T.cDef,
                  fontFamily: F,
                }}
              />
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              flexShrink: 0,
            }}
          >
            <div style={{ position: 'relative' }}>
              <button
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 8,
                  border: '0.5px solid ' + T.cSec,
                  background: 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <ICart c={T.cSec} s={14} />
              </button>
              {cartTotal > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: -6,
                    right: -6,
                    background: T.cian,
                    color: T.fg,
                    borderRadius: '50%',
                    width: 18,
                    height: 18,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 10,
                    fontWeight: 700,
                    fontFamily: F,
                  }}
                >
                  {cartTotal}
                </div>
              )}
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 12,
                fontFamily: F,
              }}
            >
              {FL['ES-LA']} <span style={{ color: T.cSec }}>Tienda</span>{' '}
              <span
                style={{
                  color: T.cian,
                  textDecoration: 'underline',
                  cursor: 'pointer',
                }}
              >
                Colombia
              </span>
            </div>
          </div>
        </div>

        {/* Contenido — padding 130px lateral como en el Figma */}
        <div style={{ padding: '20px 130px 0', fontFamily: F }}>
          {/* Back */}
          <button
            onClick={onBack}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontSize: 12,
              color: T.cDef,
              fontFamily: F,
              padding: 0,
              marginBottom: 20,
            }}
          >
            <IChevL /> Volver a la tienda
          </button>

          {/* Grid 2 cols: info izq · foto+CTA der */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 580px',
              gap: 60,
              alignItems: 'start',
            }}
          >
            {/* ── IZQUIERDA — info del producto (sin tocar) ── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {/* Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    border: '0.5px solid ' + T.sInt,
                    background: T.bgL2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <product.Badge />
                </div>
                <h1
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    color: T.cDef,
                    margin: 0,
                    lineHeight: 1.2,
                    fontFamily: F,
                  }}
                >
                  {product.name}
                </h1>
              </div>
              {/* Spec badges */}
              <div
                style={{
                  display: 'flex',
                  gap: 4,
                  flexWrap: 'wrap',
                  marginBottom: 12,
                }}
              >
                {product.specs.map((s) => (
                  <span
                    key={s}
                    style={{
                      background: T.bgL2,
                      borderRadius: 24,
                      padding: '3px 9px',
                      fontSize: 10,
                      color: T.cDef,
                      fontFamily: F,
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
              {/* Tags — sin overflow hidden para que los labels se vean */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 14,
                }}
              >
                <span style={{ fontSize: 12, color: T.cSec, fontFamily: F }}>
                  Tags:
                </span>
                <div
                  style={{
                    display: 'flex',
                    border: '1px solid ' + T.sDef,
                    borderRadius: 8,
                  }}
                >
                  {['Producto', 'Tecnología', 'Directivo', 'Diseño'].map(
                    (tag, i, arr) => (
                      <div
                        key={tag}
                        style={{ display: 'flex', alignItems: 'center' }}
                      >
                        <span
                          style={{
                            padding: '6px 12px',
                            fontSize: 12,
                            color: T.cDef,
                            whiteSpace: 'nowrap',
                            fontFamily: F,
                          }}
                        >
                          {tag}
                        </span>
                        {i < arr.length - 1 && (
                          <div
                            style={{
                              width: '0.5px',
                              alignSelf: 'stretch',
                              background: T.sDef,
                            }}
                          />
                        )}
                      </div>
                    )
                  )}
                </div>
              </div>
              {/* Description */}
              <p
                style={{
                  fontSize: 14,
                  color: T.cSec,
                  lineHeight: 1.55,
                  marginBottom: 14,
                  maxWidth: 480,
                  fontFamily: F,
                }}
              >
                {product.name} con chip {specChip}, diseñado para quienes
                necesitan potencia y portabilidad. Hasta 18 horas de batería con
                un diseño ultradelgado de tan solo 1.24 kg.
              </p>
              {/* ETA */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  background: '#052143',
                  border: '1px solid rgba(35,165,255,.1)',
                  borderRadius: 8,
                  padding: '8px 12px',
                  marginBottom: 16,
                  alignSelf: 'flex-start',
                }}
              >
                <ICal />
                <span style={{ fontSize: 12, color: T.cSec, fontFamily: F }}>
                  Entrega estimada:
                </span>
                <span style={{ fontSize: 12, color: T.cDef, fontFamily: F }}>
                  🇨🇴 Colombia: 2–5 Días hábiles
                </span>
              </div>
              {/* Spec table */}
              <div
                style={{
                  display: 'flex',
                  gap: 12,
                  alignItems: 'flex-start',
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    width: 200,
                  }}
                >
                  {specs1.map(([l, v]) => (
                    <div
                      key={l}
                      style={{
                        display: 'flex',
                        gap: 8,
                        alignItems: 'center',
                        fontSize: 12,
                        fontFamily: F,
                      }}
                    >
                      <span style={{ color: T.cSec, whiteSpace: 'nowrap' }}>
                        {l}
                      </span>
                      <span style={{ color: T.cDef, fontWeight: 700 }}>
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    width: '0.5px',
                    alignSelf: 'stretch',
                    background: T.sDef,
                    flexShrink: 0,
                  }}
                />
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    width: 200,
                  }}
                >
                  {specs2.map(([l, v]) => (
                    <div
                      key={l}
                      style={{
                        display: 'flex',
                        gap: 8,
                        alignItems: 'center',
                        fontSize: 12,
                        fontFamily: F,
                      }}
                    >
                      <span style={{ color: T.cSec, whiteSpace: 'nowrap' }}>
                        {l}
                      </span>
                      <span style={{ color: T.cDef, fontWeight: 700 }}>
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ height: '0.5px', background: T.sDef }} />
            </div>

            {/* ── DERECHA — foto + selectores + CTA ── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* Foto + thumbnails — igual al Figma */}
              <div
                style={{
                  background: T.bgL1,
                  borderRadius: 12,
                  padding: 16,
                  display: 'flex',
                  gap: 16,
                  opacity: 0.9,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    background: 'white',
                    borderRadius: 12,
                    border: '1px solid ' + T.sInt,
                    height: 220,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    key={sc || '__'}
                    style={{ animation: 'fadeIn .25s ease' }}
                  >
                    <LaptopHero
                      color={heroColor}
                      screen={heroScreen}
                      accent={heroAccent}
                      dark={heroDark}
                      size={240}
                    />
                  </div>
                </div>
                <div
                  style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                >
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      style={{
                        width: 72,
                        height: 60,
                        background: 'white',
                        borderRadius: 10,
                        border: '1.5px solid ' + T.sInt,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        overflow: 'hidden',
                        flexShrink: 0,
                      }}
                    >
                      <LaptopSVG
                        color={heroColor}
                        screen={heroScreen}
                        accent={heroAccent}
                        dark={heroDark}
                        size={60}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* MPN selector — mismo componente que en el modal */}
              <MPNSelector
                product={product}
                selectedColor={sc}
                selectedLang={sl}
                onSelect={(c, l) => {
                  setSc(c);
                  setSl(l);
                }}
              />

              <div style={{ height: '0.5px', background: T.sDef }} />

              {/* Color chips */}
              <div style={shakeC ? { animation: 'shake .4s ease' } : {}}>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: shakeC ? T.red : T.dis,
                    textTransform: 'uppercase',
                    letterSpacing: '.7px',
                    marginBottom: 8,
                    display: 'flex',
                    gap: 6,
                    transition: 'color .2s',
                    fontFamily: F,
                  }}
                >
                  Color
                  {sc ? (
                    <span
                      style={{
                        fontWeight: 400,
                        textTransform: 'none',
                        letterSpacing: 0,
                        color: T.cSec,
                      }}
                    >
                      {' '}
                      — {sc}
                    </span>
                  ) : (
                    <span
                      style={{
                        fontWeight: 400,
                        textTransform: 'none',
                        letterSpacing: 0,
                      }}
                    >
                      {' '}
                      — Obligatorio
                    </span>
                  )}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {ALL_C.map((c) => (
                    <ColorChip
                      key={c}
                      color={c}
                      selected={sc === c}
                      avail={product.avColors.includes(c)}
                      onClick={() => setSc(sc === c ? null : c)}
                    />
                  ))}
                </div>
              </div>

              <div style={{ height: '0.5px', background: T.sDef }} />

              {/* Lang chips */}
              <div style={shakeL ? { animation: 'shake .4s ease' } : {}}>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: shakeL ? T.red : T.dis,
                    textTransform: 'uppercase',
                    letterSpacing: '.7px',
                    marginBottom: 8,
                    display: 'flex',
                    gap: 6,
                    transition: 'color .2s',
                    fontFamily: F,
                  }}
                >
                  Idioma del teclado
                  {sl ? (
                    <span
                      style={{
                        fontWeight: 400,
                        textTransform: 'none',
                        letterSpacing: 0,
                        color: T.cSec,
                      }}
                    >
                      {' '}
                      — {sl}
                    </span>
                  ) : (
                    <span
                      style={{
                        fontWeight: 400,
                        textTransform: 'none',
                        letterSpacing: 0,
                      }}
                    >
                      {' '}
                      — Obligatorio
                    </span>
                  )}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {ALL_L.map((l) => (
                    <LangChip
                      key={l}
                      lang={l}
                      selected={sl === l}
                      avail={product.avLangs.includes(l)}
                      onClick={() => setSl(sl === l ? null : l)}
                    />
                  ))}
                </div>
              </div>

              {isCot && (
                <div
                  style={{
                    fontSize: 11,
                    color: T.dis,
                    lineHeight: 1.5,
                    background: T.blueDark,
                    borderRadius: 7,
                    padding: '8px 11px',
                    fontFamily: F,
                  }}
                >
                  <span style={{ color: T.blue }}>
                    Esta combinación va a cotización
                  </span>{' '}
                  — recibirás una propuesta de precio para Colombia.
                </div>
              )}

              <div style={{ height: '0.5px', background: T.sDef }} />

              {/* CTA + precio — igual al Figma: botón izq, precio derecha */}
              <div
                style={{ display: 'flex', gap: 32, alignItems: 'flex-start' }}
              >
                {/* Botón — deshabilitado si no hay selección completa */}
                <div style={{ flexShrink: 0 }}>
                  {inCart ? (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        background: avail ? T.greenBg : T.blueDark,
                        border: '0.5px solid ' + (avail ? T.cian : T.blue),
                        borderRadius: 8,
                        overflow: 'hidden',
                        width: 180,
                      }}
                    >
                      <button
                        onClick={() => handleQtyChange(-1)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '10px 14px',
                          borderRight: '0.5px solid ' + T.sDef,
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        {curQty === 1 ? (
                          <ITrash c={avail ? T.cian : T.blue} />
                        ) : (
                          <IMinus c={avail ? T.cian : T.blue} />
                        )}
                      </button>
                      <span
                        style={{
                          flex: 1,
                          textAlign: 'center',
                          fontSize: 14,
                          fontWeight: 700,
                          color: T.cDef,
                          fontFamily: F,
                        }}
                      >
                        {curQty}
                      </span>
                      <button
                        onClick={() => handleQtyChange(1)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '10px 14px',
                          borderLeft: '0.5px solid ' + T.sDef,
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <IPlus c={avail ? T.cian : T.blue} />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={handleAdd}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 8,
                        background: !both ? T.bgL2 : isCot ? T.blue : T.cian,
                        border: !both ? '0.5px solid ' + T.sDef : 'none',
                        borderRadius: 8,
                        padding: '10px 0',
                        width: 180,
                        cursor: both ? 'pointer' : 'not-allowed',
                        fontSize: 14,
                        fontWeight: 500,
                        color: !both ? T.dis : T.fg,
                        fontFamily: F,
                        transition: 'all .15s',
                      }}
                      onMouseEnter={(e) => {
                        if (both) e.currentTarget.style.opacity = '.88';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.opacity = '1';
                      }}
                    >
                      {!both ? (
                        'Selecciona opciones'
                      ) : isCot ? (
                        <>
                          <IFile c={T.fg} /> Agregar a cotización
                        </>
                      ) : (
                        <>
                          <ICart c={T.fg} s={14} /> Agregar al carrito
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* Precio */}
                <div
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    alignItems: 'flex-end',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                      width: '100%',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div
                        style={{
                          fontSize: 16,
                          fontWeight: 500,
                          color: T.dis,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4,
                          fontFamily: F,
                        }}
                      >
                        Total en Colombia{' '}
                        <span style={{ opacity: 0.4 }}>🇨🇴</span>
                      </div>
                      <span
                        style={{
                          fontSize: 16,
                          fontWeight: 700,
                          color: curQty > 0 ? T.cDef : T.dis,
                          fontFamily: F,
                        }}
                      >
                        {curQty > 0 && product.price
                          ? `$${(
                              parseFloat(product.price.replace(/[$,]/g, '')) *
                              curQty
                            ).toLocaleString('es')} USD`
                          : '$0 USD'}
                      </span>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span
                        style={{ fontSize: 14, color: T.cDef, fontFamily: F }}
                      >
                        Precio por producto
                      </span>
                      <span
                        style={{
                          fontSize: 14,
                          fontWeight: 500,
                          color: T.cDef,
                          fontFamily: F,
                        }}
                      >
                        {product.price ? product.price + ' USD' : '—'}
                      </span>
                    </div>
                  </div>
                  <div
                    style={{
                      height: '0.5px',
                      background: T.sDef,
                      width: '100%',
                    }}
                  />
                  <span style={{ fontSize: 10, color: T.cSec, fontFamily: F }}>
                    *Todos los precios incluyen impuestos
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ── ROOT ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [modal, setModal] = useState(null);
  const [query, setQuery] = useState('');
  const [cartItems, setCartItems] = useState({});
  const [detailProduct, setDetailProduct] = useState(null); // null = listado

  const cartTotal = Object.values(cartItems).reduce((s, v) => s + v.qty, 0);

  const handleCartChange = (mpn, qty, tipo, sc, sl) => {
    setCartItems((prev) => {
      const next = { ...prev };
      if (qty <= 0) {
        delete next[mpn];
      } else {
        next[mpn] = { qty, tipo, sc, sl };
      }
      return next;
    });
  };

  const filtered = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.specs.some((s) => s.toLowerCase().includes(query.toLowerCase()))
      )
    : PRODUCTS;

  // Vista de detalle
  if (detailProduct) {
    return (
      <DetailPage
        product={detailProduct}
        cartItems={cartItems}
        onCartChange={handleCartChange}
        onBack={() => setDetailProduct(null)}
        cartTotal={cartTotal}
      />
    );
  }

  // Vista de listado — idéntica al original de Julio
  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap'); *{box-sizing:border-box;margin:0;padding:0;} body{font-family:'DM Sans',sans-serif;background:#070F21;color:#FFFFFF;} ::-webkit-scrollbar{width:4px;} ::-webkit-scrollbar-track{background:#070F21;} ::-webkit-scrollbar-thumb{background:#262B39;border-radius:4px;} input::placeholder{color:#626C82;}`}</style>
      <div
        style={{
          fontFamily: F,
          background: T.bgPage,
          color: T.cDef,
          minHeight: '100vh',
        }}
      >
        {modal && (
          <ConfigModal
            product={modal}
            onClose={() => setModal(null)}
            cartItems={cartItems}
            onCartChange={handleCartChange}
          />
        )}

        <div
          style={{
            background: T.bgL1,
            borderBottom: '0.5px solid ' + T.sDef,
            padding: '0 20px',
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            gap: 16,
          }}
        >
          <span
            style={{
              fontSize: 16,
              fontWeight: 500,
              color: T.cSec,
              flexShrink: 0,
              fontFamily: F,
            }}
          >
            .bord Store
          </span>
          <div style={{ flex: 1, maxWidth: 580, position: 'relative' }}>
            <div
              style={{
                background: T.bgPage,
                border: '1px solid ' + T.sInt,
                borderRadius: 6,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                padding: '0 12px 0 36px',
                gap: 8,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  pointerEvents: 'none',
                  display: 'flex',
                }}
              >
                <ISearch />
              </div>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Busca por nombre, marca o MPN"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: 14,
                  color: T.cDef,
                  fontFamily: F,
                }}
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    padding: 0,
                    flexShrink: 0,
                  }}
                >
                  <IX />
                </button>
              )}
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              flexShrink: 0,
            }}
          >
            <div style={{ position: 'relative' }}>
              <button
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 8,
                  border: '0.5px solid ' + T.cSec,
                  background: 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <ICart c={T.cSec} s={14} />
              </button>
              {cartTotal > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: -6,
                    right: -6,
                    background: T.cian,
                    color: T.fg,
                    borderRadius: '50%',
                    width: 18,
                    height: 18,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 10,
                    fontWeight: 700,
                    fontFamily: F,
                  }}
                >
                  {cartTotal}
                </div>
              )}
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 12,
                fontFamily: F,
              }}
            >
              {FL['ES-LA']} <span style={{ color: T.cSec }}>Tienda</span>{' '}
              <span
                style={{
                  color: T.cian,
                  textDecoration: 'underline',
                  cursor: 'pointer',
                }}
              >
                Colombia
              </span>
            </div>
          </div>
        </div>

        <div
          style={{
            background: '#0D1F38',
            borderBottom: '0.5px solid #1a2d4a',
            padding: '9px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            fontSize: 12,
            color: T.cSec,
            fontFamily: F,
          }}
        >
          <ICal /> SLA: {FL['ES-LA']}{' '}
          <strong style={{ color: T.cDef, fontFamily: F }}>
            Colombia: 2–5 Días hábiles
          </strong>
        </div>

        <div style={{ display: 'flex' }}>
          <Sidebar />
          <div style={{ flex: 1, padding: '20px 20px' }}>
            <div
              style={{
                display: 'flex',
                gap: 8,
                marginBottom: 20,
                overflowX: 'auto',
                paddingBottom: 2,
              }}
            >
              {CATS.map((c) => (
                <div
                  key={c.label}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 6,
                    padding: '14px 16px',
                    borderRadius: 8,
                    border: '0.5px solid ' + (c.active ? T.cian : T.sDef),
                    background: c.active ? T.cianDark : T.bgL1,
                    minWidth: 100,
                    flexShrink: 0,
                    fontSize: 12,
                    color: c.active ? T.cDef : T.dis,
                    cursor: 'pointer',
                    fontFamily: F,
                  }}
                >
                  <c.IC /> {c.label}
                </div>
              ))}
            </div>
            {query && (
              <div
                style={{
                  fontSize: 12,
                  color: T.dis,
                  marginBottom: 14,
                  fontFamily: F,
                }}
              >
                <strong style={{ color: T.cDef }}>{filtered.length}</strong>{' '}
                resultado{filtered.length !== 1 ? 's' : ''} para{' '}
                <strong style={{ color: T.cDef }}>"{query}"</strong>
              </div>
            )}
            {filtered.length > 0 ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4,1fr)',
                  gap: 12,
                  paddingBottom: 40,
                }}
              >
                {filtered.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    cartItems={cartItems}
                    onOpenModal={(prod) => setModal(prod)}
                    onGoDetail={(prod) => {
                      setDetailProduct(prod);
                      window.scrollTo(0, 0);
                    }}
                  />
                ))}
              </div>
            ) : (
              <div
                style={{
                  textAlign: 'center',
                  padding: '60px 0',
                  color: T.dis,
                  fontFamily: F,
                }}
              >
                <div style={{ fontSize: 14, marginBottom: 6 }}>
                  Sin resultados para{' '}
                  <strong style={{ color: T.cDef }}>"{query}"</strong>
                </div>
                <div style={{ fontSize: 12 }}>
                  Intenta con otro nombre, marca o MPN
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
