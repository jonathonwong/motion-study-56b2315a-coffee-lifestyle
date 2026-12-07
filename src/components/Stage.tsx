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
  const enter = spring({frame, fps, config: {damping: 15, mass: 0.6, stiffness: 200}, durationInFrames: 9});
  const exit = interpolate(frame, [dur - 3, dur - 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const y = interpolate(enter, [0, 1], [330, 0]) - exit * 430;
  const opacity = 1 - exit;
  const scale = interpolate(enter, [0, 1], [0.9, 1]) * (1 - exit * 0.1);
  const rotX = interpolate(enter, [0, 1], [9, 0]);
  const breathe = 1 + 0.075 * Math.min(1, frame / Math.max(1, dur));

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
          transform: `translateY(${y}px) scale(${scale * breathe}) perspective(1200px) rotateX(${rotX}deg)`,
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
