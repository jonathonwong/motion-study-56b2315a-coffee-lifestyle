import React from 'react';
import {CardArt, CardKind} from './CardArt';

/** 圆角影卡：4:5 竖幅，重落影 + 内高光，模拟「贴在纸面上的一块实拍图」 */
export const PhotoCard: React.FC<{
  kind: CardKind;
  width?: number;
  style?: React.CSSProperties;
  id: string;
}> = ({kind, width = 430, style, id}) => {
  const height = width * 1.252;
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 26,
        overflow: 'hidden',
        position: 'relative',
        boxShadow:
          '0 38px 70px rgba(30,57,50,0.30), 0 8px 18px rgba(30,57,50,0.16), 0 0 0 1px rgba(255,255,255,0.45) inset',
        ...style,
      }}
    >
      <CardArt kind={kind} id={id} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 26,
          background: 'linear-gradient(155deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 34%)',
        }}
      />
    </div>
  );
};
