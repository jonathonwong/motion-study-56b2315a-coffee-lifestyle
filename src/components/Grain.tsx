import React from 'react';
import {theme} from '../theme';

/** 全屏颗粒 + 暗角：让整片有「胶片底」质感，压住纯 CSS 的塑料感 */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.055}) => {
  return (
    <svg
      width={theme.width}
      height={theme.height}
      viewBox={`0 0 ${theme.width} ${theme.height}`}
      style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}
    >
      <defs>
        <filter id="global-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <radialGradient id="global-vignette" cx="50%" cy="46%" r="72%">
          <stop offset="55%" stopColor="rgba(30,57,50,0)" />
          <stop offset="100%" stopColor="rgba(30,57,50,0.16)" />
        </radialGradient>
      </defs>
      <rect width={theme.width} height={theme.height} filter="url(#global-grain)" opacity={opacity} />
      <rect width={theme.width} height={theme.height} fill="url(#global-vignette)" />
    </svg>
  );
};
