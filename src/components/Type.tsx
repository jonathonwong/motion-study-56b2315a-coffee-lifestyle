import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {font, theme} from '../theme';

type WordStyle = {
  serif?: boolean;
  italic?: boolean;
  weight?: number;
  size?: number;
  color?: string;
  letterSpacing?: number;
  uppercase?: boolean;
};

export const Word: React.FC<WordStyle & {children: React.ReactNode}> = ({
  children,
  serif,
  italic,
  weight = 400,
  size = 48,
  color = theme.ink,
  letterSpacing = 0,
  uppercase,
}) => (
  <span
    style={{
      display: 'inline-block',
      fontFamily: serif ? font.serif : font.sans,
      fontStyle: italic ? 'italic' : 'normal',
      fontWeight: weight,
      fontSize: size,
      lineHeight: 1.06,
      color,
      letterSpacing,
      textTransform: uppercase ? 'uppercase' : undefined,
      whiteSpace: 'pre',
    }}
  >
    {children}
  </span>
);

/**
 * 逐词上浮 + 去模糊。参考片所有文案都是「一个词一个词淡入、轻微上移 8-14px」，
 * 没有整体位移，只有节奏差，所以这里只做 opacity / translateY / blur 三件事。
 */
export const Words: React.FC<{
  words: {text: string; style?: WordStyle}[];
  frame: number;
  start?: number;
  stagger?: number;
  gap?: number;
  align?: React.CSSProperties['justifyContent'];
  style?: React.CSSProperties;
}> = ({words, frame, start = 0, stagger = 4, gap = 12, align = 'center', style}) => {
  const {fps} = useVideoConfig();
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: align, alignItems: 'baseline', gap: `0 ${gap}px`, ...style}}>
      {words.map((w, i) => {
        const d = start + i * stagger;
        const p = spring({frame: frame - d, fps, config: {damping: 200, mass: 0.4}, durationInFrames: 18});
        const op = interpolate(frame - d, [0, 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const blur = interpolate(frame - d, [0, 10], [6, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const y = interpolate(p, [0, 1], [16, 0]);
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity: op,
              transform: `translateY(${y}px)`,
              filter: `blur(${blur}px)`,
            }}
          >
            <Word {...(w.style || {})}>{w.text}</Word>
          </span>
        );
      })}
    </div>
  );
};
