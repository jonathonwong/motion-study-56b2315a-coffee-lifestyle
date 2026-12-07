import React from 'react';

/**
 * 圆形徽标水印（自绘向量版）
 * 参考片背景是一枚巨大的低对比品牌圆形徽标。第三方商标图形不适合放进公开仓库，
 * 这里重画了一枚「双环 + 五芒冠 + 双翼弧线」的咖啡徽章，只保留它在水印层面起作用的
 * 体量感与对称性 —— 远看是一枚压印徽章，近看是几何图形。
 */
const starPoints = (cx: number, cy: number, outer: number, inner: number, spikes = 5) => {
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / spikes) * i - Math.PI / 2;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`);
  }
  return pts.join(' ');
};

export const SirenMark: React.FC<{
  size?: number;
  color?: string;
  opacity?: number;
  variant?: 'crest' | 'seal';
  style?: React.CSSProperties;
}> = ({size = 1000, color = '#D6D1C3', opacity = 1, variant = 'crest', style}) => {
  if (variant === 'seal') {
    return (
      <svg width={size} height={size} viewBox="0 0 1000 1000" style={{opacity, ...style}} aria-hidden>
        <circle cx={500} cy={500} r={452} fill="none" stroke={color} strokeWidth={44} />
        <circle cx={500} cy={500} r={360} fill="none" stroke={color} strokeWidth={10} />
        <polygon points={starPoints(500, 470, 168, 64)} fill={color} />
        <g fill="none" stroke={color} strokeWidth={34} strokeLinecap="round">
          <path d="M 372 690 C 430 742, 570 742, 628 690" />
          <path d="M 418 770 C 462 800, 538 800, 582 770" />
        </g>
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 1000 1000" style={{opacity, ...style}} aria-hidden>
      <g fill="none" stroke={color} strokeLinecap="round">
        <circle cx={500} cy={500} r={468} strokeWidth={20} />
        <circle cx={500} cy={500} r={412} strokeWidth={5} />
      </g>

      <polygon points={starPoints(500, 292, 96, 38)} fill={color} />

      <g fill="none" stroke={color} strokeWidth={30} strokeLinecap="round">
        <path d="M 404 430 C 318 486, 288 588, 344 682 C 384 748, 434 782, 442 848" />
        <path d="M 596 430 C 682 486, 712 588, 656 682 C 616 748, 566 782, 558 848" />
        <path d="M 336 500 C 272 560, 258 636, 300 700" />
        <path d="M 664 500 C 728 560, 742 636, 700 700" />
      </g>

      <g fill="none" stroke={color} strokeWidth={16} strokeLinecap="round">
        <path d="M 430 880 C 470 916, 530 916, 570 880" />
      </g>
    </svg>
  );
};
