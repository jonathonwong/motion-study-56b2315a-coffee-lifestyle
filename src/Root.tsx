import React from 'react';
import {Composition} from 'remotion';
import {CoffeeLifestyle} from './CoffeeLifestyle';
import {theme} from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CoffeeLifestyle"
        component={CoffeeLifestyle}
        durationInFrames={theme.durationInFrames}
        fps={theme.fps}
        width={theme.width}
        height={theme.height}
      />
    </>
  );
};
