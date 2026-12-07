import React from 'react';
import {SirenMark} from './SirenMark';

/**
 * 白色热饮纸杯（正面平视）。
 * 体积靠四层撑：盖顶弧光、盖上沿厚度、杯身梯形收窄、右侧暗部 + 底部椭圆落影。
 */
export const Cup: React.FC<{
  width?: number;
  style?: React.CSSProperties;
  logoColor?: string;
}> = ({width = 300, style, logoColor = '#00693E'}) => {
  const h = width * 1.82;
  const lidH = width * 0.115;
  const bodyTop = lidH + width * 0.028;
  const bodyH = h - bodyTop;

  return (
    <div style={{width, height: h, position: 'relative', ...style}}>
      {/* 落影 */}
      <div
        style={{
          position: 'absolute',
          left: -width * 0.06,
          right: -width * 0.06,
          bottom: -width * 0.07,
          height: width * 0.22,
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse at center, rgba(30,57,50,0.34) 0%, rgba(30,57,50,0.14) 46%, rgba(30,57,50,0) 74%)',
          filter: 'blur(12px)',
        }}
      />

      {/* 杯身：梯形收窄 + 竖向光影 */}
      <div
        style={{
          position: 'absolute',
          top: bodyTop,
          left: 0,
          width,
          height: bodyH,
          clipPath: 'polygon(0% 0%, 100% 0%, 88.5% 100%, 11.5% 100%)',
          background: 'linear-gradient(96deg,#FFFFFF 0%,#FEFDFA 38%,#F6F3EA 72%,#E9E4D6 100%)',
          overflow: 'hidden',
        }}
      >
        {/* 左侧高光 */}
        <div
          style={{
            position: 'absolute',
            left: '6%',
            top: 0,
            bottom: 0,
            width: '16%',
            background:
              'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.9) 55%, rgba(255,255,255,0) 100%)',
          }}
        />
        {/* 右侧卷边暗部 */}
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '30%',
            background:
              'linear-gradient(90deg, rgba(30,57,50,0) 0%, rgba(30,57,50,0.06) 55%, rgba(30,57,50,0.14) 100%)',
          }}
        />
        {/* 徽标 */}
        <div
          style={{
            position: 'absolute',
            top: '27%',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
          }}
        >
          <SirenMark size={width * 0.44} color={logoColor} opacity={1} variant="seal" />
        </div>
        {/* 底部小字 */}
        <div
          style={{
            position: 'absolute',
            bottom: '7%',
            left: '16%',
            fontFamily: "'Inter', sans-serif",
            fontSize: width * 0.031,
            lineHeight: 1.32,
            color: '#4A5B52',
            letterSpacing: 0.1,
          }}
        >
          <div>100% Recyclable*</div>
          <div>Reusable</div>
        </div>
      </div>

      {/* 杯身上沿高光（白色纸口） */}
      <div
        style={{
          position: 'absolute',
          top: bodyTop - width * 0.012,
          left: '1%',
          width: '98%',
          height: width * 0.03,
          background: 'linear-gradient(180deg,#FFFFFF,#F7F4EC)',
          borderRadius: '40% / 100%',
        }}
      />

      {/* 杯盖：顶盖 */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: -width * 0.028,
          width: width * 1.056,
          height: lidH,
          borderRadius: `${width * 0.075}px ${width * 0.075}px ${width * 0.028}px ${width * 0.028}px`,
          background: 'linear-gradient(180deg,#FFFFFF 0%,#FBFAF5 42%,#E7E2D4 100%)',
          boxShadow: `0 ${width * 0.012}px ${width * 0.03}px rgba(30,57,50,0.14)`,
        }}
      />
      {/* 盖顶的圆弧光 */}
      <div
        style={{
          position: 'absolute',
          top: width * 0.008,
          left: width * 0.06,
          width: width * 0.88,
          height: lidH * 0.5,
          borderRadius: '50%',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.95), rgba(255,255,255,0))',
        }}
      />
      {/* 盖下沿（比杯身宽一圈） */}
      <div
        style={{
          position: 'absolute',
          top: lidH - width * 0.018,
          left: -width * 0.055,
          width: width * 1.11,
          height: width * 0.05,
          borderRadius: width * 0.025,
          background: 'linear-gradient(180deg,#FBF8F0 0%,#EDE7D9 55%,#DCD5C4 100%)',
          boxShadow: `0 ${width * 0.014}px ${width * 0.028}px rgba(30,57,50,0.20)`,
        }}
      />
    </div>
  );
};
