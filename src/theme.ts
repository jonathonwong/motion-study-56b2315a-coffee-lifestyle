export const theme = {
  // 背景：暖白纸感，参考片是「奶白 + 一点点米黄」的渐变，不是纯白
  bg: {
    from: '#F0EEE8',
    mid: '#E7E3DA',
    to: '#DDD8CC',
    highlight: 'rgba(255,255,255,0.75)',
  },
  // 品牌墨绿（文字 / 飘带）
  ink: '#1E3932',
  inkSoft: '#2C4A40',
  green: '#006241',
  greenDeep: '#00432E',
  greenLight: '#00754A',
  // 背景巨标的水印色（低对比奶油灰）
  mark: '#D6D1C3',
  // 前景失焦暗块（进深感）
  shade: '#0F1A16',
  paper: '#FBF9F4',
  shadow: 'rgba(30, 57, 50, 0.22)',
  fps: 30,
  width: 720,
  height: 1280,
  durationInFrames: 361,
} as const;

export const font = {
  serif: "'Playfair Display', Georgia, 'Songti SC', serif",
  sans: "'Inter', -apple-system, 'PingFang SC', sans-serif",
} as const;
