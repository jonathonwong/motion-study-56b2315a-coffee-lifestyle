import React from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme, font} from './theme';
import {SirenMark} from './components/SirenMark';
import {Cup} from './components/Cup';
import {FrapTrio} from './components/FrapTrio';
import {Ribbon} from './components/Ribbon';
import {CrownRays} from './components/CrownRays';
import {Grain} from './components/Grain';
import {Words} from './components/Type';
import {Backdrop, CaptionLine, PhotoSwap} from './components/Stage';
import {PhotoCard} from './components/PhotoCard';
import {FontFaces} from './components/FontFaces';
import './global.css';

const FPS = theme.fps;

/* ---------------------------------------------------------------- 场景 1：开场 */
const SceneOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 16, mass: 0.6, stiffness: 190}, durationInFrames: 13});
  const out = interpolate(frame, [46, 64], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cupY = interpolate(enter, [0, 1], [300, 0]) - out * 420;
  const cupScale = interpolate(enter, [0, 1], [0.9, 1]) * (1 - out * 0.45);
  const cupRot = interpolate(enter, [0, 1], [4, 0]) - out * 6;
  const cupOpacity = interpolate(frame, [0, 8], [0, 1], {extrapolateRight: 'clamp'}) * (1 - out);

  const pushA = interpolate(frame, [0, 66], [1, 1.045]);
  return (
    <AbsoluteFill style={{transform: `scale(${pushA})`}}>
      <Ribbon
        progress={interpolate(frame, [10, 52], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
        style={{left: -34, top: -52}}
      />
      <div
        style={{
          position: 'absolute',
          left: 140,
          top: 648,
          transform: `translateY(${cupY}px) rotate(${cupRot}deg) scale(${cupScale})`,
          opacity: cupOpacity,
        }}
      >
        <Cup width={286} />
      </div>

      <div
        style={{
          position: 'absolute',
          right: 54,
          top: 246,
          width: 430,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: 8,
        }}
      >
        <Words
          frame={frame}
          start={4}
          stagger={2}
          gap={9}
          align="flex-end"
          words={[
            {text: 'This', style: {size: 38, serif: true, italic: true}},
            {text: 'is', style: {size: 38, serif: true, italic: true}},
            {text: 'how', style: {size: 38, serif: true, italic: true}},
          ]}
        />
        <Words
          frame={frame}
          start={10}
          stagger={2}
          align="flex-end"
          words={[{text: 'Starbucks', style: {size: 58, serif: true, weight: 700}}]}
        />
        <Words
          frame={frame}
          start={20}
          stagger={2}
          gap={8}
          align="flex-end"
          words={[
            {text: 'built', style: {size: 33, serif: true, italic: true}},
            {text: 'a', style: {size: 33, serif: true, italic: true}},
          ]}
        />
        <Words
          frame={frame}
          start={24}
          stagger={2}
          align="flex-end"
          words={[{text: 'lifestyle', style: {size: 70, serif: true, italic: true}}]}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- 场景 2：More than just coffee */
const SceneTrio: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 16, mass: 0.75, stiffness: 180}, durationInFrames: 13});
  const exit = interpolate(frame, [46, 56], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const pushB = interpolate(frame, [0, 58], [1.03, 1]);
  return (
    <AbsoluteFill style={{transform: `scale(${pushB})`}}>
      <div
        style={{
          position: 'absolute',
          left: 360 - 200,
          top: 432,
          width: 400,
          height: 400,
          opacity: 0.4 * (1 - exit),
          transform: `rotate(${frame * -0.55}deg)`,
        }}
      >
        <svg width={400} height={400} viewBox="0 0 400 400">
          <circle cx={200} cy={200} r={194} fill="none" stroke={theme.ink} strokeWidth={2} strokeDasharray="7 11" />
        </svg>
      </div>

      <Words
        frame={frame}
        start={6}
        stagger={2}
        gap={10}
        style={{position: 'absolute', top: 296, left: 0, right: 0}}
        words={[
          {text: 'More', style: {size: 42, serif: true, italic: true}},
          {text: 'than', style: {size: 42, serif: true, italic: true}},
        ]}
      />

      <div
        style={{
          position: 'absolute',
          left: 360 - 150,
          top: 424 + interpolate(enter, [0, 1], [40, 0]),
          transform: `scale(${interpolate(enter, [0, 1], [0.88, 1]) * (1 - exit * 0.04)})`,
          opacity: interpolate(enter, [0, 1], [0, 1]) * (1 - exit),
        }}
      >
        <FrapTrio width={292} />
      </div>

      <Words
        frame={frame}
        start={16}
        stagger={3}
        gap={12}
        style={{position: 'absolute', top: 936, left: 0, right: 0}}
        words={[
          {text: 'just', style: {size: 56, serif: true, italic: true}},
          {text: 'coffee', style: {size: 56, serif: true, italic: true}},
        ]}
      />

      <div style={{position: 'absolute', right: -230, top: -190, transform: `rotate(${frame * 0.4}deg)`}}>
        <CrownRays size={430} opacity={0.5} />
      </div>
      <div style={{position: 'absolute', left: -240, bottom: -190, transform: `rotate(${-frame * 0.3}deg)`}}>
        <CrownRays size={380} opacity={0.45} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- 场景 3：They focused on experience */
const SceneExperience: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame: frame - 4, fps, config: {damping: 16, mass: 0.7, stiffness: 190}, durationInFrames: 13});
  const exit = interpolate(frame, [46, 54], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <CaptionLine text="They focused on experience" size={34} top={230} start={0} />
      <div
        style={{
          position: 'absolute',
          left: 360 - 210,
          top: 420,
          opacity: interpolate(enter, [0, 1], [0, 1]) * (1 - exit),
          transform: `translateY(${interpolate(enter, [0, 1], [120, 0]) - exit * 140}px) scale(${interpolate(enter, [0, 1], [0.93, 1])}) perspective(1200px) rotateX(${interpolate(enter, [0, 1], [10, 0])}deg)`,
        }}
      >
        <PhotoCard kind="night-store" id="night" width={420} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- 场景 5：It wasn't */
const SceneWasnt: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 16, mass: 0.7, stiffness: 190}, durationInFrames: 12});
  const exit = interpolate(frame, [34, 44], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          left: 360 - 130,
          top: 690,
          opacity: interpolate(enter, [0, 1], [0, 1]) * (1 - exit),
          transform: `translateY(${interpolate(enter, [0, 1], [60, 0]) - exit * 40}px) scale(${interpolate(enter, [0, 1], [0.94, 1])})`,
        }}
      >
        <Cup width={260} />
      </div>
      <Words
        frame={frame}
        start={1}
        stagger={3}
        gap={10}
        style={{position: 'absolute', top: 392, left: 0, right: 0}}
        words={[
          {text: "It", style: {size: 42, serif: true, italic: true}},
          {text: "wasn't", style: {size: 42, serif: true, italic: true}},
        ]}
      />
      <Words
        frame={frame}
        start={6}
        stagger={2}
        gap={12}
        style={{position: 'absolute', top: 452, left: 0, right: 0}}
        words={[
          {text: "about", style: {size: 62, serif: true, weight: 700}},
          {text: "coffee", style: {size: 96, serif: true, italic: true}},
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- 场景 6：It was about the feeling */
const SceneFeeling: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const push = interpolate(frame, [0, 56], [1, 1.03]);
  const enter = spring({frame, fps, config: {damping: 16, mass: 0.8, stiffness: 180}, durationInFrames: 13});
  const fade = interpolate(frame, [46, 56], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{transform: `scale(${push})`}}>
      <div
        style={{
          position: 'absolute',
          left: -196 + interpolate(enter, [0, 1], [40, 0]),
          top: 632,
          opacity: interpolate(enter, [0, 1], [0, 1]) * fade,
        }}
      >
        <Cup width={470} />
      </div>

      <div
        style={{
          position: 'absolute',
          right: 40,
          top: 402,
          width: 450,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 2,
          opacity: fade,
        }}
      >
        <Words
          frame={frame}
          start={2}
          stagger={2}
          gap={9}
          align="flex-start"
          words={[
            {text: 'It', style: {size: 44, serif: true, italic: true}},
            {text: 'was', style: {size: 44, serif: true, italic: true}},
          ]}
        />
        <Words
          frame={frame}
          start={8}
          align="flex-start"
          words={[{text: 'about', style: {size: 76, serif: true, weight: 700}}]}
        />
        <Words
          frame={frame}
          start={14}
          align="flex-start"
          words={[{text: 'the', style: {size: 34, serif: false, weight: 400}}]}
        />
        <Words
          frame={frame}
          start={18}
          align="flex-start"
          words={[{text: 'feeling', style: {size: 120, serif: true, italic: true}}]}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          right: -170,
          top: -130,
          transform: `rotate(${interpolate(frame, [0, 95], [-8, 14])}deg)`,
          opacity: 0.9,
        }}
      >
        <CrownRays size={520} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- 主时间线 */
export const CoffeeLifestyle: React.FC = () => {
  const frame = useCurrentFrame();
  const markOpacity = interpolate(
    frame,
    [0, 46, 150, 230, 300, 360],
    [0, 0.5, 0.42, 0.34, 0.42, 0.38],
    {extrapolateRight: 'clamp'}
  );
  const markScale = interpolate(frame, [0, 361], [1.06, 1.0]);

  return (
    <AbsoluteFill style={{background: theme.bg.from, overflow: 'hidden'}}>
      <FontFaces />
      <Backdrop markOpacity={markOpacity} markScale={markScale}>
        <SirenMark size={1180} color="#DED9CB" opacity={1} />
      </Backdrop>

      <Sequence from={0} durationInFrames={66} name="01-open">
        <SceneOpen />
      </Sequence>
      <Sequence from={58} durationInFrames={58} name="02-trio">
        <SceneTrio />
      </Sequence>
      <Sequence from={118} durationInFrames={56} name="03-experience">
        <SceneExperience />
      </Sequence>
      <Sequence from={174} durationInFrames={30} name="04-card-1">
        <PhotoSwap kind="crowd" caption="Morning routines" dur={30} id="crowd" />
      </Sequence>
      <Sequence from={204} durationInFrames={30} name="05-card-2">
        <PhotoSwap kind="cafe" caption="cozy cafés" dur={30} id="cafe" />
      </Sequence>
      <Sequence from={234} durationInFrames={30} name="06-card-3">
        <PhotoSwap kind="desk" caption="work sessions" dur={30} id="desk" />
      </Sequence>
      <Sequence from={256} durationInFrames={48} name="07-wasnt">
        <SceneWasnt />
      </Sequence>
      <Sequence from={304} durationInFrames={57} name="08-feeling">
        <SceneFeeling />
      </Sequence>

      <Grain />
    </AbsoluteFill>
  );
};
