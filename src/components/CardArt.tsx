import React from 'react';

export type CardKind = 'night-store' | 'crowd' | 'cafe' | 'desk';

/**
 * 卡面「实拍图」的替代方案。
 * 参考片里的照片是广告原素材，无法在公开仓库里分发，这里用 SVG 按同一色调、同一构图
 * 重画：清晰的主体轮廓 + 局部高斯模糊 + 颗粒噪点 + 暗角，远看像一张压了暖调的照片。
 * 想换成你自己的照片：把图片放进 public/，用 <Img/> 替掉 <CardArt/> 即可。
 */
const W = 470;
const H = 588;

const NightStore: React.FC<{id: string}> = ({id}) => (
  <g>
    {/* 夜空与店面体块 */}
    <rect x={0} y={0} width={W} height={H} fill="#0B1512" />
    <rect x={0} y={0} width={W} height={H * 0.62} fill="#101E1A" />
    {/* 招牌区 */}
    <g filter={`url(#${id}-soft)`}>
      <rect x={40} y={92} width={390} height={46} fill="#1B302A" rx={4} />
      <rect x={86} y={104} width={298} height={22} fill="#E8C185" opacity={0.35} rx={11} />
    </g>
    {/* 雨棚 */}
    <rect x={34} y={148} width={402} height={30} fill="#0E3A2C" />
    {Array.from({length: 7}).map((_, i) => (
      <circle key={i} cx={34 + 28 + i * 57} cy={178} r={14} fill="#0E3A2C" />
    ))}
    {/* 橱窗 */}
    <rect x={44} y={182} width={382} height={286} fill="#C98A45" />
    <rect x={44} y={182} width={382} height={286} fill={`url(#${id}-window)`} />
    {/* 窗内：吧台与人影 */}
    <g filter={`url(#${id}-soft2)`} opacity={0.85}>
      <rect x={44} y={360} width={382} height={30} fill="#5C3517" />
      <rect x={44} y={396} width={382} height={72} fill="#3A2010" />
      <ellipse cx={150} cy={336} rx={20} ry={24} fill="#2B1609" />
      <path d="M 116 392 C 116 352, 184 352, 184 392 Z" fill="#2B1609" />
      <ellipse cx={300} cy={342} rx={17} ry={21} fill="#2B1609" />
      <path d="M 272 392 C 272 356, 328 356, 328 392 Z" fill="#2B1609" />
    </g>
    {/* 窗框 */}
    <g stroke="#0A1210" strokeWidth={9} fill="none">
      <rect x={44} y={182} width={382} height={286} />
      <path d={`M 172 182 V 468 M 298 182 V 468 M 44 330 H 426`} strokeWidth={7} />
    </g>
    {/* 人行道 + 反光 */}
    <rect x={0} y={468} width={W} height={120} fill="#141F1B" />
    <rect x={44} y={468} width={382} height={86} fill="#C98A45" opacity={0.22} filter={`url(#${id}-soft)`} />
    <rect x={0} y={560} width={W} height={28} fill="#0A1210" />
    {/* 行人剪影（近景，清晰） */}
    <g fill="#040C0A">
      <circle cx={392} cy={430} r={21} />
      <path d="M 356 588 C 356 500, 428 500, 428 588 Z" />
    </g>
  </g>
);

const Crowd: React.FC<{id: string}> = ({id}) => (
  <g>
    <rect x={0} y={0} width={W} height={H} fill="#0A2A31" />
    <rect x={0} y={0} width={W} height={H} fill={`url(#${id}-teal)`} />
    {/* 顶部光带 / 地面反光 */}
    <g filter={`url(#${id}-soft)`} opacity={0.55}>
      <rect x={-20} y={28} width={W + 40} height={84} fill="#8FE0E4" opacity={0.30} />
      <rect x={-20} y={486} width={W + 40} height={54} fill="#2A6B72" opacity={0.55} />
    </g>
    {/* 右侧霓虹条 */}
    <rect x={418} y={0} width={52} height={H} fill="#D9503F" opacity={0.26} filter={`url(#${id}-soft)`} />
    {/* 远景人流（虚） */}
    <g filter={`url(#${id}-soft)`} opacity={0.42}>
      {[[54, 268, 0.72], [142, 252, 0.66], [318, 262, 0.6], [388, 244, 0.56]].map(([x, y, sc], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${sc})`}>
          <circle cx={0} cy={-40} r={34} fill="#020A0C" />
          <path d="M -58 200 C -58 66, 58 66, 58 200 Z" fill="#020A0C" />
        </g>
      ))}
    </g>
    {/* 中景（半实） */}
    <g fill="#010607">
      {[[196, 300, 0.92], [88, 318, 0.86], [330, 312, 0.82]].map(([x, y, sc], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${sc})`}>
          <circle cx={0} cy={-44} r={36} />
          <path d="M -62 210 C -62 72, 62 72, 62 210 Z" />
        </g>
      ))}
    </g>
    {/* 近景主人物：带轮廓光 */}
    <g>
      <circle cx={244} cy={452} r={46} fill="#000505" />
      <path d="M 146 620 C 146 486, 342 486, 342 620 Z" fill="#000505" />
      <path d="M 200 410 C 222 396, 268 396, 290 412" stroke="#7FCFD6" strokeWidth={5} fill="none" opacity={0.45} strokeLinecap="round" />
    </g>
  </g>
);

const Cafe: React.FC<{id: string}> = ({id}) => (
  <g>
    <rect x={0} y={0} width={W} height={H} fill="#1B0E07" />
    <rect x={0} y={0} width={W} height={H} fill={`url(#${id}-warm)`} />
    {/* 吊灯 */}
    {[104, 236, 366].map((x, i) => (
      <g key={i}>
        <line x1={x} y1={0} x2={x} y2={128 + i * 10} stroke="#120802" strokeWidth={3} />
        <circle cx={x} cy={148 + i * 10} r={56} fill={`url(#${id}-bulb)`} opacity={0.9} />
        <circle cx={x} cy={148 + i * 10} r={13} fill="#FFE2B4" />
        <path d={`M ${x - 22} ${132 + i * 10} L ${x + 22} ${132 + i * 10} L ${x + 13} ${142 + i * 10} L ${x - 13} ${142 + i * 10} Z`} fill="#24130A" />
      </g>
    ))}
    {/* 背景虚化：架子与咖啡机 */}
    <g filter={`url(#${id}-soft)`} opacity={0.95}>
      <rect x={0} y={246} width={W} height={40} fill="#2E1A0D" />
      <rect x={286} y={186} width={140} height={60} rx={7} fill="#150A04" />
      <rect x={304} y={198} width={104} height={16} fill="#E0A25B" opacity={0.32} />
      <rect x={0} y={286} width={W} height={12} fill="#0F0703" />
    </g>
    {/* 吧台 */}
    <rect x={0} y={298} width={W} height={70} fill="#6B4126" />
    <rect x={0} y={298} width={W} height={9} fill="#96643A" />
    {/* 前景桌面 */}
    <rect x={0} y={368} width={W} height={220} fill="#2E1B0C" />
    <rect x={0} y={368} width={W} height={22} fill="#4A2C13" />
    {/* 桌上杯碗剪影 */}
    <g>
      <path d="M 112 384 L 214 378 L 206 470 L 120 476 Z" fill="#0E0602" />
      <ellipse cx={163} cy={381} rx={51} ry={10} fill="#241207" />
      <ellipse cx={163} cy={383} rx={42} ry={7} fill="#C79A6B" opacity={0.45} />
      <path d="M 214 400 C 244 400, 244 442, 212 442" stroke="#0E0602" strokeWidth={11} fill="none" />
      <ellipse cx={330} cy={432} rx={58} ry={18} fill="#120802" />
      <ellipse cx={330} cy={428} rx={46} ry={12} fill="#3B2211" />
    </g>
    <g filter={`url(#${id}-soft)`} opacity={0.35}>
      <ellipse cx={240} cy={492} rx={210} ry={42} fill="#0A0402" />
    </g>
  </g>
);

const Desk: React.FC<{id: string}> = ({id}) => (
  <g>
    <rect x={0} y={0} width={W} height={H} fill="#241610" />
    {/* 顶部暖光 */}
    <ellipse cx={W * 0.5} cy={40} rx={W * 0.7} ry={140} fill={`url(#${id}-lamp)`} />
    {/* 木桌面（透视） */}
    <path d={`M 0 ${H * 0.34} L ${W} ${H * 0.28} L ${W} ${H} L 0 ${H} Z`} fill="#7A4F2C" />
    <path d={`M 0 ${H * 0.34} L ${W} ${H * 0.28} L ${W} ${H * 0.36} L 0 ${H * 0.43} Z`} fill="#96643A" opacity={0.9} />
    <g opacity={0.22} stroke="#3E2410" strokeWidth={2}>
      <path d={`M 0 ${H * 0.52} L ${W} ${H * 0.46}`} />
      <path d={`M 0 ${H * 0.66} L ${W} ${H * 0.6}`} />
      <path d={`M 0 ${H * 0.8} L ${W} ${H * 0.74}`} />
    </g>
    {/* 笔记本 */}
    <g>
      <path d={`M 86 250 L 330 236 L 344 300 L 100 316 Z`} fill="#1B1714" />
      <path d={`M 96 252 L 322 239 L 334 292 L 106 305 Z`} fill={`url(#${id}-screen)`} />
      <path d={`M 86 250 L 330 236 L 334 250 L 92 264 Z`} fill="#2C2622" />
    </g>
    {/* 薯条 */}
    <g>
      <path d={`M 322 356 L 404 350 L 414 448 L 332 454 Z`} fill="#C0392B" />
      <path d={`M 322 356 L 404 350 L 406 372 L 324 378 Z`} fill="#A93024" />
      {[338, 356, 374, 392].map((x, i) => (
        <rect key={i} x={x} y={330 - i * 6} width={11} height={44} rx={4} fill="#F0C25E" transform={`rotate(${i * 3 - 4} ${x} 350)`} />
      ))}
    </g>
    {/* 咖啡杯 */}
    <g>
      <path d={`M 118 372 L 200 366 L 194 452 L 126 458 Z`} fill="#F7F4EC" />
      <ellipse cx={159} cy={369} rx={41} ry={9} fill="#E8E2D4" />
      <ellipse cx={159} cy={372} rx={34} ry={7} fill="#5A3A22" />
      <path d={`M 200 386 C 226 386, 226 424, 198 424`} stroke="#F7F4EC" strokeWidth={9} fill="none" />
    </g>
    <g filter={`url(#${id}-soft)`} opacity={0.4}>
      <ellipse cx={240} cy={470} rx={200} ry={40} fill="#2A1608" />
    </g>
  </g>
);

const SUBJECTS: Record<CardKind, React.FC<{id: string}>> = {
  'night-store': NightStore,
  crowd: Crowd,
  cafe: Cafe,
  desk: Desk,
};

export const CardArt: React.FC<{kind: CardKind; id: string}> = ({kind, id}) => {
  const Subject = SUBJECTS[kind];
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{display: 'block'}}>
      <defs>
        <filter id={`${id}-soft`} x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id={`${id}-soft2`} x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={`${id}-grain`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <linearGradient id={`${id}-window`} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#FFD79A" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#D99A4E" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#8A5424" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`${id}-teal`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#3F8E96" />
          <stop offset="45%" stopColor="#1B4A52" />
          <stop offset="100%" stopColor="#08202A" />
        </linearGradient>
        <linearGradient id={`${id}-warm`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#5A3520" />
          <stop offset="55%" stopColor="#2A1509" />
          <stop offset="100%" stopColor="#190D06" />
        </linearGradient>
        <radialGradient id={`${id}-bulb`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFDCA6" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#F0B56B" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#F0B56B" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-lamp`} cx="50%" cy="0%" r="70%">
          <stop offset="0%" stopColor="#FFD9A0" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFD9A0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-screen`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#E9E2D2" />
          <stop offset="70%" stopColor="#A79C88" />
          <stop offset="100%" stopColor="#6E6759" />
        </linearGradient>
        <radialGradient id={`${id}-vig`} cx="50%" cy="46%" r="72%">
          <stop offset="55%" stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.42)" />
        </radialGradient>
      </defs>

      <Subject id={id} />

      <rect width={W} height={H} fill={`url(#${id}-vig)`} />
      <rect width={W} height={H} filter={`url(#${id}-grain)`} opacity={0.16} style={{mixBlendMode: 'overlay'}} />
    </svg>
  );
};
