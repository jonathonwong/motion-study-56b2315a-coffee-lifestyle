import {Config} from '@remotion/cli/config';

// 与参考片对齐：720x1280 竖幅、30fps、H.264
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setCodec('h264');
Config.setCrf(18);
