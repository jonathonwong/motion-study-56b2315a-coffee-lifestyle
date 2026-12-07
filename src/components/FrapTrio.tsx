import React from 'react';

type Drink = {
  body: string;
  bodyLight: string;
  bodyDark: string;
  cream: string;
  drizzle: string;
  straw: string;
};

const DRINKS: Drink[] = [
  {body: '#71441F', bodyLight: '#8F5B2E', bodyDark: '#442512', cream: '#F8EDDC', drizzle: '#3A2010', straw: '#00754A'},
  {body: '#83512A', bodyLight: '#A26839', bodyDark: '#4F3018', cream: '#FBF3E2', drizzle: '#37200F', straw: '#006241'},
  {body: '#8AA05C', bodyLight: '#A8BC78', bodyDark: '#5B7040', cream: '#F6F6E4', drizzle: '#556B33', straw: '#00754A'},
];

/**
 * 一杯冷饮（Frappuccino 形制）：杯身收窄 → 奶油堆 → 半透明圆顶盖 → 吸管。
 * 圆顶盖用「极淡填充 + 可见描边」表现，避免在浅色背景上消失。
 */
const Frap: React.FC<{d: Drink; w: number; id: string}> = ({d, w, id}) => {
  const h = w * 2.04;
  const top = h * 0.385;
  const bottom = h * 0.965;
  const topHalf = w * 0.44;
  const botHalf = w * 0.335;
  const cx = w * 0.5;

  const bodyPath = `M ${cx - topHalf} ${top} L ${cx + topHalf} ${top} L ${cx + botHalf} ${bottom} Q ${cx} ${bottom + w * 0.028} ${cx - botHalf} ${bottom} Z`;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{overflow: 'visible'}}>
      <defs>
        <linearGradient id={`${id}-drink`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={d.bodyLight} />
          <stop offset="30%" stopColor={d.body} />
          <stop offset="88%" stopColor={d.bodyDark} />
          <stop offset="100%" stopColor={d.body} />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
          <stop offset="10%" stopColor="rgba(255,255,255,0.10)" />
          <stop offset="52%" stopColor="rgba(255,255,255,0)" />
          <stop offset="84%" stopColor="rgba(255,255,255,0.14)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.42)" />
        </linearGradient>
      </defs>

      <ellipse cx={cx} cy={bottom + w * 0.05} rx={w * 0.32} ry={w * 0.05} fill="rgba(30,57,50,0.20)" />

      {/* 杯身 */}
      <path d={bodyPath} fill={`url(#${id}-drink)`} />
      <path d={bodyPath} fill={`url(#${id}-glass)`} />
      {/* 冰沙颗粒 */}
      <g fill="rgba(255,255,255,0.10)">
        {[[0.35,0.55],[0.62,0.62],[0.48,0.7],[0.7,0.78],[0.4,0.82],[0.58,0.5],[0.33,0.72],[0.66,0.9],[0.45,0.6],[0.55,0.86]].map(([px,py],i)=>(
          <circle key={i} cx={cx - topHalf + px * topHalf * 2} cy={top + (py - 0.4) * (bottom - top)} r={w * 0.016} />
        ))}
      </g>
      {/* 杯口 */}
      <ellipse cx={cx} cy={top} rx={topHalf} ry={w * 0.055} fill="rgba(255,255,255,0.28)" />
      <ellipse cx={cx} cy={top} rx={topHalf} ry={w * 0.055} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={1.4} />

      {/* 奶油堆 */}
      <ellipse cx={cx} cy={top - w * 0.005} rx={w * 0.355} ry={w * 0.09} fill={d.cream} />
      <ellipse cx={cx} cy={top - w * 0.075} rx={w * 0.295} ry={w * 0.095} fill={d.cream} />
      <ellipse cx={cx} cy={top - w * 0.145} rx={w * 0.195} ry={w * 0.07} fill={d.cream} />
      {/* 淋酱 */}
      <path
        d={`M ${cx - w * 0.07} ${top - w * 0.19} C ${cx - w * 0.1} ${top - w * 0.1} ${cx - w * 0.03} ${top - w * 0.05} ${cx + w * 0.03} ${top - w * 0.02}`}
        stroke={d.drizzle}
        strokeWidth={w * 0.028}
        fill="none"
        strokeLinecap="round"
        opacity={0.7}
      />
      <path
        d={`M ${cx + w * 0.09} ${top - w * 0.14} C ${cx + w * 0.12} ${top - w * 0.07} ${cx + w * 0.08} ${top - w * 0.02} ${cx + w * 0.04} ${top}`}
        stroke={d.drizzle}
        strokeWidth={w * 0.022}
        fill="none"
        strokeLinecap="round"
        opacity={0.55}
      />

      {/* 圆顶盖 */}
      <path
        d={`M ${cx - topHalf} ${top - w * 0.04} C ${cx - topHalf} ${top - w * 0.42}, ${cx + topHalf} ${top - w * 0.42}, ${cx + topHalf} ${top - w * 0.04}`}
        fill="rgba(255,255,255,0.20)"
        stroke="rgba(118,134,124,0.34)"
        strokeWidth={2.2}
      />
      <path
        d={`M ${cx - topHalf * 0.72} ${top - w * 0.16} C ${cx - topHalf * 0.7} ${top - w * 0.38}, ${cx - topHalf * 0.2} ${top - w * 0.46}, ${cx + topHalf * 0.08} ${top - w * 0.44}`}
        stroke="rgba(255,255,255,0.75)"
        strokeWidth={w * 0.03}
        fill="none"
        strokeLinecap="round"
      />
      <ellipse
        cx={cx}
        cy={top - w * 0.04}
        rx={topHalf + w * 0.01}
        ry={w * 0.05}
        fill="none"
        stroke="rgba(255,255,255,0.62)"
        strokeWidth={w * 0.016}
      />

      {/* 吸管 */}
      <g transform={`rotate(7 ${cx} ${top})`}>
        <rect x={cx - w * 0.042} y={top - w * 0.6} width={w * 0.084} height={w * 0.56} rx={w * 0.02} fill={d.straw} />
        <rect x={cx - w * 0.042} y={top - w * 0.6} width={w * 0.028} height={w * 0.56} rx={w * 0.014} fill="rgba(255,255,255,0.30)" />
      </g>
    </svg>
  );
};

/** 三杯冷饮组合：中间为主，两侧略小并轻微退焦 */
export const FrapTrio: React.FC<{width?: number; style?: React.CSSProperties}> = ({
  width = 330,
  style,
}) => {
  const side = width * 0.62;
  const main = width * 0.86;
  return (
    <div style={{position: 'relative', width, height: width * 1.62, ...style}}>
      <div style={{position: 'absolute', left: -width * 0.05, top: width * 0.44, transform: 'rotate(-4deg)', filter: 'blur(2px)', opacity: 0.96}}>
        <Frap d={DRINKS[0]} w={side} id="frap1" />
      </div>
      <div style={{position: 'absolute', right: -width * 0.05, top: width * 0.44, transform: 'rotate(4deg)', filter: 'blur(2px)', opacity: 0.96}}>
        <Frap d={DRINKS[2]} w={side} id="frap3" />
      </div>
      <div style={{position: 'absolute', left: width * 0.5 - main / 2, top: 0}}>
        <Frap d={DRINKS[1]} w={main} id="frap2" />
      </div>
    </div>
  );
};
