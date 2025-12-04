import { AV_CODEC_ID_H264, HardwareContext } from 'node-av';

const hw = HardwareContext.auto();
const codec = hw.getEncoderCodec(AV_CODEC_ID_H264);

console.log(codec.name);