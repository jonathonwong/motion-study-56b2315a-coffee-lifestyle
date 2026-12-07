import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {font, theme} from '../theme';
import {CardKind} from './CardArt';
import {PhotoCard} from './PhotoCard';
import {Words} from './Type';

/** 背景层：奶白渐变 + 巨大低对比徽标 + 缓慢推近 */
export const Backdrop: React.FC<{markOpacity: number; markScale: number; children?: React.ReactNode}> = ({
  markOpacity,
  markScale,
  children,
}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background: `linear-gradient(158deg, ${theme.bg.from} 0%, ${theme.bg.mid} 52%, ${theme.bg.to} 100%)`,
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '46%',
        width: 1180,
        height: 1180,
        marginLeft: -590,
        marginTop: -590,
        transform: `scale(${markScale})`,
        opacity: markOpacity,
      }}
    >
      {children}
    </div>
  </div>
);

/** 场景 D：三连实拍卡轮播，每张卡带一句说明 */
export const PhotoSwap: React.FC<{
  kind: CardKind;
  caption: string;
  dur: number;
  id: string;
}> = ({kind, caption, dur, id}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 180, mass: 0.7}, durationInFrames: 20});
  const exit = interpolate(frame, [dur - 9, dur - 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const y = interpolate(enter, [0, 1], [250, 0]) - exit * 210;
  const opacity = interpolate(frame, [0, 8], [0, 1], {extrapolateRight: 'clamp'}) * (1 - exit * 1.15);
  const scale = interpolate(enter, [0, 1], [0.94, 1]) * (1 - exit * 0.06);
  const rotX = interpolate(enter, [0, 1], [9, 0]);

  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div
        style={{
          marginTop: 258,
          fontFamily: font.sans,
          fontStyle: 'italic',
          fontWeight: 300,
          fontSize: 44,
          letterSpacing: 0.4,
          color: theme.inkSoft,
          opacity,
          transform: `translateY(${y * 0.25}px)`,
        }}
      >
        {caption}
      </div>
      <div
        style={{
          marginTop: 46,
          opacity,
          transform: `translateY(${y}px) scale(${scale}) perspective(1200px) rotateX(${rotX}deg)`,
        }}
      >
        <PhotoCard kind={kind} id={id} width={426} />
      </div>
    </div>
  );
};

/** 场景 C 的单条抬头文案 */
export const CaptionLine: React.FC<{text: string; size?: number; top?: number; start?: number}> = ({
  text,
  size = 36,
  top = 232,
  start = 0,
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <Words
        frame={frame}
        start={start}
        stagger={3}
        gap={10}
        words={text.split(' ').map((t) => ({text: t, style: {size, italic: true, weight: 300, color: theme.inkSoft}}))}
      />
    </div>
  );
};
