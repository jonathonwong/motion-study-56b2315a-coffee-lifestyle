import React from 'react';
import {theme} from '../theme';

/**
 * 墨绿飘带：参考片里贯穿全片的品牌绿色「带状」元素，从右上斜切到左下，
 * 把文字与实物在版面上缝起来。用 pathLength 归一化 + dashoffset 实现「刷过去」的展开。
 */
export const Ribbon: React.FC<{
  progress: number; // 0 → 1
  style?: React.CSSProperties;
  width?: number;
  height?: number;
  strokeWidth?: number;
}> = ({progress, style, width = 980, height = 1300, strokeWidth = 66}) => {
  const p = Math.max(0, Math.min(1, progress));
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{position: 'absolute', overflow: 'visible', ...style}}
    >
      <defs>
        <linearGradient id="ribbon-grad" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor={theme.greenLight} />
          <stop offset="42%" stopColor={theme.green} />
          <stop offset="100%" stopColor={theme.greenDeep} />
        </linearGradient>
      </defs>
      <path
        d="M 900 18 C 706 92, 424 116, -70 344"
        stroke="url(#ribbon-grad)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        fill="none"
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1 - p}
        style={{filter: 'drop-shadow(0 12px 18px rgba(0,67,46,0.20))'}}
      />
    </svg>
  );
};
