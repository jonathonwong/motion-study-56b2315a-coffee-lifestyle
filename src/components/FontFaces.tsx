import React, {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';

/**
 * 本地字体加载：字体文件放在 public/fonts/，用 staticFile() 取真实路径，
 * 再用 document.fonts.ready 卡住渲染，避免首帧掉字。
 */
const FACES = `
@font-face {
  font-family: 'Playfair Display';
  font-style: italic;
  font-weight: 400 700;
  font-display: block;
  src: url('${staticFile('fonts/PlayfairDisplay-400-italic.woff2')}') format('woff2');
}
@font-face {
  font-family: 'Playfair Display';
  font-style: normal;
  font-weight: 400 700;
  font-display: block;
  src: url('${staticFile('fonts/PlayfairDisplay-700-normal.woff2')}') format('woff2');
}
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 300 600;
  font-display: block;
  src: url('${staticFile('fonts/Inter-400-normal.woff2')}') format('woff2');
}
`;

export const FontFaces: React.FC = () => {
  const [handle] = useState(() => delayRender('Loading local fonts'));
  useEffect(() => {
    document.fonts.ready
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);
  return <style dangerouslySetInnerHTML={{__html: FACES}} />;
};
