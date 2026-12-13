import { useId, type ReactNode } from 'react';
import type { ArtKind } from '../data/menu';

/**
 * Hand-built SVG food illustrations (200 × 200). They are the stand-in for photography:
 * <FoodImage> automatically swaps in /public/photos/<id>.jpg whenever that file exists.
 */

export const ART_TINT: Record<ArtKind, string> = {
  pancakes: '#F7E3C4', waffle: '#F7E3C4', waffleberry: '#FBD9DD', toast: '#E3EBCF',
  burger: '#F2DDBE', sandwich: '#F2E4C6', wrap: '#EBE1C2', fries: '#F8E4B8',
  cheesecake: '#FBD9DD', tart: '#F7E6C6', brownie: '#EAD3C6', cookie: '#F5E1C2',
  shortcake: '#FBD9DD', croissant: '#F6E0BD', tiramisu: '#EFDCC8',
  latte: '#F3E2CF', matcha: '#DCE7C8', pistachio: '#DCE7C8',
  icedcoffee: '#F3E2CF', refresher: '#FBD0D6', blueberry: '#DCE6F5', lemonade: '#FAEFB9', icedtea: '#FBE0C6', strawberrymilk: '#FBD9DD',
};

const INK = '#4A2C21';

const Shadow = ({ cy = 168, rx = 70 }: { cy?: number; rx?: number }) => (
  <ellipse cx="100" cy={cy} rx={rx} ry="9" fill="#4A2C21" opacity="0.14" />
);

const Plate = ({ y = 146 }: { y?: number }) => (
  <g>
    <ellipse cx="100" cy={y + 12} rx="86" ry="20" fill="#4A2C21" opacity="0.13" />
    <ellipse cx="100" cy={y} rx="84" ry="24" fill="#FFFAF2" />
    <ellipse cx="100" cy={y - 2} rx="66" ry="16" fill="#F2E5D2" />
  </g>
);

const Strawberry = ({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 -10 C 12 -10 14 4 0 16 C -14 4 -12 -10 0 -10 Z" fill="#E0455F" />
    <path d="M-7 -10 L0 -15 L7 -10 L3 -8 L0 -11 L-3 -8 Z" fill="#6F8F4A" />
    <circle cx="-4" cy="-1" r="1" fill="#FBD5DB" /><circle cx="4" cy="1" r="1" fill="#FBD5DB" /><circle cx="0" cy="7" r="1" fill="#FBD5DB" />
  </g>
);

const Blueberry = ({ x, y }: { x: number; y: number }) => (
  <g><circle cx={x} cy={y} r="4.5" fill="#4A5A8F" /><circle cx={x - 1.2} cy={y - 1.4} r="1.2" fill="#8E9CCB" /></g>
);

/* ------------------------------ glasses & mugs ------------------------------ */

interface Layer { c: string; h: number }
const GLASS_D = 'M62 38 L138 38 L129 160 Q129 166 123 166 L77 166 Q71 166 71 160 Z';

function Glass({
  layers, ice = false, straw, top, extras, uid,
}: { layers: Layer[]; ice?: boolean; straw?: string; top?: ReactNode; extras?: ReactNode; uid: string }) {
  const topY = 40, botY = 166, H = botY - topY;
  let y = botY;
  const rects = layers.map((l, i) => {
    const h = l.h * H;
    y -= h;
    return <rect key={i} x="55" y={y} width="90" height={h + 0.6} fill={l.c} />;
  });
  return (
    <g>
    <ellipse cx="100" cy="171" rx="42" ry="7" fill="#4A2C21" opacity="0.14" />
      <defs><clipPath id={`gl-${uid}`}><path d={GLASS_D} /></clipPath></defs>
      {straw && <line x1="118" y1="14" x2="104" y2="150" stroke={straw} strokeWidth="6" strokeLinecap="round" />}
      <g clipPath={`url(#gl-${uid})`}>
        {rects}
        {extras}
        {ice && (
          <g fill="#fff" fillOpacity="0.4" stroke="#fff" strokeOpacity="0.8" strokeWidth="1.2">
            <rect x="78" y="62" width="22" height="22" rx="5" transform="rotate(-12 89 73)" />
            <rect x="104" y="72" width="22" height="22" rx="5" transform="rotate(10 115 83)" />
            <rect x="86" y="96" width="22" height="22" rx="5" transform="rotate(8 97 107)" />
          </g>
        )}
      </g>
      <path d={GLASS_D} fill="#fff" fillOpacity="0.16" stroke="#fff" strokeOpacity="0.85" strokeWidth="2.2" />
      <path d="M70 48 L74 150" stroke="#fff" strokeOpacity="0.55" strokeWidth="3.5" strokeLinecap="round" />
      {top}
    </g>
  );
}

function Mug({ liquid, body = '#FFFAF2', children, handle = true }: { liquid: string; body?: string; children?: ReactNode; handle?: boolean }) {
  return (
    <g>
      <ellipse cx="100" cy="168" rx="58" ry="9" fill="#4A2C21" opacity="0.14" />
      {handle && <path d="M148 80 q28 0 28 26 q0 26 -28 26" fill="none" stroke={body} strokeWidth="9" strokeLinecap="round" />}
      <path d="M50 66 H150 V132 Q150 166 100 166 Q50 166 50 132 Z" fill={body} />
      <path d="M50 66 H150 V74 H50 Z" fill="#4A2C21" opacity="0.08" />
      <path d="M60 84 V140" stroke="#fff" strokeOpacity="0.5" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="100" cy="68" rx="50" ry="10" fill={body} /><ellipse cx="100" cy="68" rx="50" ry="10" fill="#4A2C21" opacity="0.1" />
      <ellipse cx="100" cy="68" rx="44" ry="7.5" fill={liquid} />
      {children}
    </g>
  );
}

/* ------------------------------ the art ------------------------------ */

function art(kind: ArtKind, uid: string): ReactNode {
  switch (kind) {
    case 'pancakes':
      return (
        <g>
          <Plate />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="46" y={108 - i * 17} width="108" height="20" rx="10" fill="#D9974C" />
              <ellipse cx="100" cy={108 - i * 17} rx="54" ry="9" fill="#EBB46A" />
            </g>
          ))}
          <path d="M60 78 C 62 98 70 96 72 112 C 76 126 84 116 88 108 C 94 120 104 124 110 108 C 118 118 130 112 134 96 C 138 88 142 86 140 78 Z" fill="#B5651D" opacity="0.88" />
          <rect x="88" y="52" width="24" height="14" rx="3" fill="#FCE7A0" transform="rotate(-6 100 59)" />
          <Strawberry x={70} y={72} s={0.9} r={-15} />
          <Strawberry x={130} y={74} s={0.9} r={14} />
          <Blueberry x={112} y={74} /><Blueberry x={88} y={76} />
        </g>
      );
    case 'waffle':
    case 'waffleberry':
      return (
        <g>
          <Plate />
          <defs><clipPath id={`w-${uid}`}><ellipse cx="100" cy="116" rx="62" ry="24" /></clipPath></defs>
          <ellipse cx="100" cy="126" rx="62" ry="24" fill="#B9772F" />
          <ellipse cx="100" cy="116" rx="62" ry="24" fill="#E3A650" />
          <g clipPath={`url(#w-${uid})`} stroke="#B9772F" strokeWidth="2.4" opacity="0.8">
            {[-40, -20, 0, 20, 40].map((d) => <line key={`a${d}`} x1={100 + d - 30} y1="90" x2={100 + d + 30} y2="144" />)}
            {[-40, -20, 0, 20, 40].map((d) => <line key={`b${d}`} x1={100 + d + 30} y1="90" x2={100 + d - 30} y2="144" />)}
          </g>
          {kind === 'waffleberry' ? (
            <g>
              <path d="M66 100 q34 -50 68 0 q6 12 -8 12 H74 q-14 0 -8 -12 Z" fill="#fff" />
              <path d="M78 88 q22 -34 44 0" fill="none" stroke="#F6EAD8" strokeWidth="5" strokeLinecap="round" />
              <path d="M90 66 q10 -18 20 0 q-10 6 -20 0 Z" fill="#fff" />
              <Strawberry x={72} y={100} s={0.95} r={-18} /><Strawberry x={128} y={102} s={0.95} r={18} />
              <Strawberry x={100} y={62} s={0.85} />
            </g>
          ) : (
            <g>
              <rect x="86" y="92" width="26" height="14" rx="3" fill="#FCE7A0" transform="rotate(-5 99 99)" />
              <path d="M70 104 C 84 120 96 108 104 122 C 112 108 126 122 134 104" fill="none" stroke="#B5651D" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
              <Strawberry x={134} y={98} s={0.8} r={12} /><Blueberry x={72} y={98} /><Blueberry x={80} y={104} />
            </g>
          )}
        </g>
      );
    case 'toast':
      return (
        <g>
          <Plate />
          <rect x="44" y="82" width="112" height="58" rx="14" fill="#D9A55E" />
          <rect x="50" y="87" width="100" height="48" rx="10" fill="#F2D49B" />
          <path d="M54 96 Q100 80 146 96 L146 118 Q100 134 54 118 Z" fill="#9CBF6A" />
          <path d="M60 100 Q100 88 140 100" stroke="#B7D488" strokeWidth="5" fill="none" strokeLinecap="round" />
          {[[74, 104], [100, 110], [126, 102]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="9" fill="#E0455F" />)}
          {[[74, 104], [100, 110], [126, 102]].map(([x, y]) => <circle key={`s${x}`} cx={x} cy={y} r="4" fill="#F27A8C" />)}
          <g fill={INK} opacity="0.6"><circle cx="88" cy="122" r="1.2" /><circle cx="114" cy="124" r="1.2" /><circle cx="64" cy="112" r="1.2" /></g>
        </g>
      );
    case 'burger':
      return (
        <g>
          <Shadow cy={164} rx={66} />
          <path d="M44 100 Q44 56 100 56 Q156 56 156 100 Z" fill="#DC9A4E" />
          <path d="M60 80 Q100 62 140 80" stroke="#F0BE7C" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.8" />
          <g fill="#FFF3D6">{[[78, 76], [96, 68], [116, 72], [130, 84], [88, 86], [108, 82]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="3" ry="1.8" transform={`rotate(${i * 25} ${x} ${y})`} />)}</g>
          <path d="M38 100 q10 10 20 0 q10 10 20 0 q10 10 20 0 q10 10 20 0 q10 10 20 0 q10 10 20 0 L162 108 H38 Z" fill="#7DAA4E" />
          <rect x="44" y="108" width="112" height="9" rx="4" fill="#E0455F" />
          <path d="M42 117 H158 L152 126 H48 Z" fill="#F4C84A" />
          <rect x="44" y="124" width="112" height="14" rx="7" fill="#C4852F" />
          <path d="M46 138 H154 Q154 160 100 160 Q46 160 46 138 Z" fill="#DC9A4E" />
        </g>
      );
    case 'sandwich':
      return (
        <g>
          <Plate />
          <g transform="rotate(-6 100 110)">
            <path d="M40 126 L102 76 L102 126 Z" fill="#F2D49B" /><path d="M40 126 L102 76" stroke="#D9A55E" strokeWidth="5" />
            <path d="M104 126 L164 86 L164 126 Z" fill="#F2D49B" /><path d="M104 126 L164 86" stroke="#D9A55E" strokeWidth="5" />
            <path d="M44 120 L98 80" stroke="#7DAA4E" strokeWidth="6" strokeLinecap="round" />
            <path d="M52 124 L98 90" stroke="#E0455F" strokeWidth="6" strokeLinecap="round" />
            <path d="M60 128 L98 100" stroke="#F4A9A0" strokeWidth="6" strokeLinecap="round" />
            <path d="M110 122 L160 90" stroke="#7DAA4E" strokeWidth="6" strokeLinecap="round" />
            <path d="M116 126 L160 98" stroke="#F4C84A" strokeWidth="6" strokeLinecap="round" />
          </g>
          <circle cx="100" cy="76" r="4" fill="#E0455F" /><line x1="100" y1="76" x2="100" y2="104" stroke="#C4852F" strokeWidth="2" />
        </g>
      );
    case 'wrap':
      return (
        <g>
          <Plate />
          <g transform="rotate(-14 100 110)">
            <rect x="46" y="84" width="108" height="50" rx="25" fill="#E8C98F" />
            <rect x="46" y="84" width="40" height="50" rx="22" fill="#D9B574" />
            <circle cx="152" cy="109" r="22" fill="#F4EAD0" />
            <circle cx="152" cy="109" r="16" fill="#7DAA4E" />
            <circle cx="148" cy="106" r="7" fill="#C4852F" /><circle cx="157" cy="113" r="6" fill="#C4852F" />
            <circle cx="153" cy="100" r="4" fill="#E0455F" />
            <path d="M52 100 Q100 92 148 100" stroke="#B88A4B" strokeWidth="2" fill="none" opacity="0.6" />
          </g>
        </g>
      );
    case 'fries':
      return (
        <g>
          <Shadow cy={168} rx={52} />
          {[[64, 20, -9], [78, 14, -4], [92, 8, 2], [106, 12, 5], [120, 18, 9], [134, 26, 14], [86, 24, -2], [112, 28, 6]].map(([x, y, r], i) => (
            <rect key={i} x={x - 5} y={34 + y} width="10" height="62" rx="3" fill={i % 2 ? '#F4C84A' : '#E9B63A'} transform={`rotate(${r} ${x} ${96 + y})`} />
          ))}
          <path d="M52 92 L148 92 L138 166 Q137 170 132 170 L68 170 Q63 170 62 166 Z" fill="#E0455F" />
          <path d="M52 92 L148 92 L146 106 L54 106 Z" fill="#fff" opacity="0.9" />
          <circle cx="100" cy="136" r="16" fill="#FFFAF2" />
          <path d="M92 136 q4 -10 8 0 t8 0" stroke="#E0455F" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'cheesecake':
      return (
        <g>
          <Plate />
          <path d="M46 118 L110 80 L158 100 L158 126 L98 146 L46 138 Z" fill="#F7E7D2" />
          <path d="M46 118 L110 80 L158 100 L98 120 Z" fill="#FFF7EA" />
          <path d="M46 118 L98 120 L98 146 L46 138 Z" fill="#F0D8B8" />
          <path d="M98 120 L158 100 L158 126 L98 146 Z" fill="#F7E7D2" />
          <path d="M46 132 L98 140 L158 120" stroke="#C98F5F" strokeWidth="9" fill="none" opacity="0.65" />
          <path d="M56 114 L104 86 L146 102 L100 118 Z" fill="#E0455F" opacity="0.88" />
          <Strawberry x={84} y={96} s={0.85} r={-20} /><Strawberry x={120} y={96} s={0.85} r={16} />
          <Blueberry x={102} y={98} /><Blueberry x={132} y={106} />
        </g>
      );
    case 'tart':
      return (
        <g>
          <Plate />
          <ellipse cx="100" cy="124" rx="64" ry="22" fill="#C9894A" />
          <ellipse cx="100" cy="116" rx="64" ry="22" fill="#E2AA68" />
          <ellipse cx="100" cy="114" rx="54" ry="17" fill="#FFF3D1" />
          {[[78, 108], [100, 102], [122, 108], [90, 120], [112, 120]].map(([x, y], i) => i % 2 ? <Blueberry key={i} x={x} y={y} /> : <Strawberry key={i} x={x} y={y - 4} s={0.6} r={i * 20} />)}
          <g fill={INK} opacity="0.5"><circle cx="86" cy="114" r="0.9" /><circle cx="110" cy="112" r="0.9" /><circle cx="100" cy="124" r="0.9" /></g>
        </g>
      );
    case 'brownie':
      return (
        <g>
          <Plate />
          <rect x="52" y="92" width="56" height="42" rx="6" fill="#3E2014" transform="rotate(-8 80 113)" />
          <rect x="52" y="86" width="56" height="42" rx="6" fill="#5B3320" transform="rotate(-8 80 107)" />
          <rect x="94" y="84" width="56" height="42" rx="6" fill="#3E2014" transform="rotate(6 122 105)" />
          <rect x="94" y="78" width="56" height="42" rx="6" fill="#5B3320" transform="rotate(6 122 99)" />
          <g fill="#7A4B32"><circle cx="70" cy="100" r="3" /><circle cx="90" cy="108" r="2.5" /><circle cx="114" cy="92" r="3" /><circle cx="136" cy="98" r="2.5" /></g>
          <g fill="#fff" opacity="0.75"><circle cx="78" cy="94" r="1.2" /><circle cx="130" cy="88" r="1.2" /><circle cx="108" cy="104" r="1.2" /></g>
        </g>
      );
    case 'cookie':
      return (
        <g>
          <Plate />
          <ellipse cx="100" cy="118" rx="52" ry="26" fill="#B5762F" />
          <ellipse cx="100" cy="110" rx="52" ry="26" fill="#DDA55C" />
          {[[76, 104], [104, 96], [124, 112], [92, 118], [112, 124], [70, 118], [136, 100]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="7" ry="4.5" fill="#4A2416" transform={`rotate(${i * 30} ${x} ${y})`} />)}
        </g>
      );
    case 'shortcake':
      return (
        <g>
          <Plate />
          <rect x="58" y="108" width="84" height="26" rx="8" fill="#F1D79E" />
          <rect x="62" y="92" width="76" height="14" rx="6" fill="#FFF7EA" />
          <rect x="58" y="76" width="84" height="18" rx="8" fill="#F1D79E" />
          <rect x="62" y="104" width="76" height="6" rx="3" fill="#E0455F" opacity="0.8" />
          <path d="M62 76 q10 -18 38 -16 q28 -2 38 16 Z" fill="#fff" />
          <Strawberry x={80} y={66} s={0.9} r={-15} /><Strawberry x={120} y={66} s={0.9} r={15} /><Strawberry x={100} y={56} s={0.8} />
          <Blueberry x={90} y={72} /><Blueberry x={110} y={74} />
        </g>
      );
    case 'croissant':
      return (
        <g>
          <Plate />
          <g transform="rotate(-8 100 112)">
            <path d="M36 128 C 30 96 58 76 100 76 C 142 76 170 96 164 128 C 150 120 140 124 130 128 C 120 118 110 118 100 126 C 90 118 80 118 70 128 C 60 124 50 120 36 128 Z" fill="#C97D2E" />
            <path d="M40 124 C 38 100 62 82 100 82 C 138 82 162 100 160 124" fill="#E3A04B" />
            {[[62, 122, 70, 88], [82, 118, 86, 84], [100, 118, 100, 82], [118, 118, 114, 84], [138, 122, 130, 88]].map(([x1, y1, x2, y2], i) => <path key={i} d={`M${x1} ${y1} Q${(x1 + x2) / 2 + (i - 2) * 3} ${(y1 + y2) / 2} ${x2} ${y2}`} stroke="#B3641E" strokeWidth="3" fill="none" strokeLinecap="round" />)}
            <path d="M54 100 Q100 78 146 100" stroke="#F4C77E" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.8" />
          </g>
          <g fill="#FBEFD5" opacity="0.9"><ellipse cx="86" cy="94" rx="4" ry="2" transform="rotate(-30 86 94)" /><ellipse cx="108" cy="90" rx="4" ry="2" /><ellipse cx="128" cy="98" rx="4" ry="2" transform="rotate(30 128 98)" /></g>
        </g>
      );

    /* ----- drinks ----- */
    case 'latte':
      return (
        <g>
          <ellipse cx="100" cy="162" rx="76" ry="16" fill="#FFFAF2" /><ellipse cx="100" cy="160" rx="60" ry="11" fill="#F2E5D2" />
          <Mug liquid="#A8683A" body="#F6C9C4"><path d="M100 76 C 84 66 76 74 100 88 C 124 74 116 66 100 76 Z" fill="#FFF3E0" /></Mug>
        </g>
      );
    case 'pistachio':
      return (
        <g>
          <Glass uid={uid} layers={[{ c: '#F6EEDD', h: 0.5 }, { c: '#9CBF6A', h: 0.34 }]} straw="#E0657B"
            top={<path d="M64 38 q10 -20 36 -18 q28 -2 36 18 Z" fill="#fff" />}
            extras={<path d="M76 130 q10 -30 24 -6 q14 24 24 -16" stroke="#B7D488" strokeWidth="6" fill="none" opacity="0.8" />} />
          <g fill="#9CBF6A"><circle cx="90" cy="26" r="3" /><circle cx="104" cy="22" r="3" /><circle cx="116" cy="28" r="3" /></g>
        </g>
      );
    case 'matcha':
      return (
        <Glass uid={uid} ice straw="#fff"
          layers={[{ c: '#F6EEDD', h: 0.34 }, { c: '#9CBF6A', h: 0.48 }]}
          extras={<g stroke="#F6EEDD" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.85"><path d="M80 104 q6 20 2 40" /><path d="M100 100 q-6 24 0 46" /><path d="M120 104 q6 16 -2 36" /></g>} />
      );
    case 'icedcoffee':
      return (
        <Glass uid={uid} ice straw="#6B3A25"
          layers={[{ c: '#F6EEDD', h: 0.36 }, { c: '#A8683A', h: 0.46 }]}
          extras={<g stroke="#F6EEDD" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.9"><path d="M80 100 q6 20 2 42" /><path d="M102 98 q-6 26 0 48" /><path d="M122 102 q6 18 -2 36" /></g>} />
      );
    case 'refresher':
      return (
        <Glass uid={uid} ice straw="#fff"
          layers={[{ c: '#D9344F', h: 0.28 }, { c: '#F0728A', h: 0.28 }, { c: '#F9B6BF', h: 0.28 }]}
          extras={<g><Strawberry x={86} y={90} s={0.9} r={-20} /><Strawberry x={116} y={80} s={0.8} r={18} /><circle cx="100" cy="118" r="9" fill="#FFF1B8" stroke="#F4C84A" strokeWidth="2" /></g>}
          top={<path d="M122 36 q16 -12 26 -4 q-10 14 -26 4 Z" fill="#7DAA4E" />} />
      );
    case 'lemonade':
      return (
        <Glass uid={uid} ice straw="#7DAA4E"
          layers={[{ c: '#F7E27A', h: 0.78 }]}
          extras={<g><circle cx="100" cy="90" r="17" fill="#FFF3A6" stroke="#F4C84A" strokeWidth="3" /><path d="M100 73 V107 M83 90 H117 M88 78 L112 102 M112 78 L88 102" stroke="#F4C84A" strokeWidth="1.6" /></g>}
          top={<g fill="#7DAA4E"><path d="M64 36 q8 -16 22 -10 q-4 12 -22 10 Z" /><path d="M76 34 q14 -18 28 -8 q-8 12 -28 8 Z" /></g>} />
      );
    case 'icedtea':
      return (
        <Glass uid={uid} ice straw="#E0657B"
          layers={[{ c: '#F2A55E', h: 0.5 }, { c: '#F7BE7D', h: 0.3 }]}
          extras={<g><ellipse cx="100" cy="86" rx="16" ry="14" fill="#FFB38A" stroke="#F58A5E" strokeWidth="2.5" /><path d="M100 74 q-2 12 0 24" stroke="#F58A5E" strokeWidth="1.6" fill="none" /></g>} />
      );
    case 'strawberrymilk':
      return (
        <Glass uid={uid} straw="#fff"
          layers={[{ c: '#F4A3B4', h: 0.42 }, { c: '#FAD0D8', h: 0.38 }]}
          extras={<g stroke="#F6EEDD" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.8"><path d="M82 100 q6 18 0 40" /><path d="M118 96 q-6 22 2 44" /></g>}
          top={<g><path d="M62 38 q8 -22 38 -20 q30 -2 38 20 Z" fill="#fff" /><Strawberry x={100} y={14} s={0.9} /></g>} />
      );
    case 'blueberry':
      return (
        <Glass uid={uid} ice straw="#fff"
          layers={[{ c: '#3F4C8F', h: 0.28 }, { c: '#7C8CC9', h: 0.28 }, { c: '#D5DFF5', h: 0.28 }]}
          extras={<g><Blueberry x={86} y={92} /><Blueberry x={96} y={100} /><Blueberry x={116} y={86} /><circle cx="104" cy="120" r="9" fill="#FFF1B8" stroke="#F4C84A" strokeWidth="2" /></g>}
          top={<path d="M122 36 q16 -12 26 -4 q-10 14 -26 4 Z" fill="#7DAA4E" />} />
      );
    case 'tiramisu':
      return (
        <g>
          <Plate />
          <path d="M56 104 L96 84 L148 98 L148 130 L98 148 L56 134 Z" fill="#F3E3C3" />
          <path d="M56 104 L96 84 L148 98 L106 114 Z" fill="#7A4A2E" />
          <path d="M56 118 L100 134 L148 116" stroke="#7A4A2E" strokeWidth="7" fill="none" />
          <path d="M56 128 L100 143 L148 124" stroke="#FFF7EA" strokeWidth="6" fill="none" />
          <g fill="#4A2C21" opacity="0.55"><circle cx="86" cy="98" r="1.4" /><circle cx="108" cy="102" r="1.4" /><circle cx="128" cy="104" r="1.4" /><circle cx="98" cy="92" r="1.2" /></g>
          <path d="M72 78 q6 -10 14 -4 q-4 8 -14 4 Z" fill="#7DAA4E" />
        </g>
      );
    default:
      return null;
  }
}

export default function FoodArt({ kind, className }: { kind: ArtKind; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-hidden="true" focusable="false">
      {art(kind, uid)}
    </svg>
  );
}
