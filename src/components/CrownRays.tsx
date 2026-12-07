import React from 'react';
import {theme} from '../theme';

/**
 * 前景「失焦星冠」暗块：参考片四角反复出现一个虚焦的深色星形/冠形，
 * 用来制造「有东西在镜头前面划过」的纵深错觉。这里用 6 芒星 + 高斯模糊 + 缓慢旋转还原。
 */
export const CrownRays: React.FC<{
  size?: number;
  rotate?: number;
  opacity?: number;
  style?: React.CSSProperties;
}> = ({size = 420, rotate = 0, opacity = 0.9, style}) => {
  const R = size / 2;
  const pts: string[] = [];
  const arms = 6;
  for (let i = 0; i < arms; i++) {
    const a = (i / arms) * Math.PI * 2 - Math.PI / 2;
    const a1 = a - 0.28;
    const a2 = a + 0.28;
    pts.push(`${R + Math.cos(a) * R} ${R + Math.sin(a) * R}`);
    pts.push(`${R + Math.cos(a1) * R * 0.22} ${R + Math.sin(a1) * R * 0.22}`);
    pts.push(`${R + Math.cos(a2) * R * 0.22} ${R + Math.sin(a2) * R * 0.22}`);
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{transform: `rotate(${rotate}deg)`, opacity, filter: 'blur(26px)', ...style}}
    >
      <polygon points={pts.join(' ')} fill={theme.shade} opacity={0.92} />
    </svg>
  );
};
