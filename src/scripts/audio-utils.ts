// Shared helpers for the audio tools: read, change and save sound without leaving the device.
import { Mp3Encoder } from '@breezystack/lamejs';
import { nextFrame } from './tool-utils';

export async function decodeFile(file: File): Promise<AudioBuffer> {
  const ac = new AudioContext();
  try {
    return await ac.decodeAudioData(await file.arrayBuffer());
  } catch {
    throw new Error(`This browser could not read the sound in "${file.name}". Try MP3, WAV, M4A, OGG or WebM.`);
  } finally {
    ac.close();
  }
}

export function makeBuffer(channels: number, length: number, sampleRate: number): AudioBuffer {
  return new AudioBuffer({ numberOfChannels: channels, length: Math.max(1, Math.round(length)), sampleRate });
}

export function encodeWav(buf: AudioBuffer): Blob {
  const ch = Math.min(buf.numberOfChannels, 2);
  const len = buf.length;
  const out = new DataView(new ArrayBuffer(44 + len * ch * 2));
  const str = (o: number, s: string) => [...s].forEach((c, i) => out.setUint8(o + i, c.charCodeAt(0)));
  str(0, 'RIFF'); out.setUint32(4, 36 + len * ch * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
  out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, ch, true);
  out.setUint32(24, buf.sampleRate, true); out.setUint32(28, buf.sampleRate * ch * 2, true);
  out.setUint16(32, ch * 2, true); out.setUint16(34, 16, true); str(36, 'data'); out.setUint32(40, len * ch * 2, true);
  const data = Array.from({ length: ch }, (_, c) => buf.getChannelData(c));
  let o = 44;
  for (let i = 0; i < len; i++) {
    for (let c = 0; c < ch; c++) {
      const s = Math.max(-1, Math.min(1, data[c][i]));
      out.setInt16(o, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      o += 2;
    }
  }
  return new Blob([out], { type: 'audio/wav' });
}

const toInt16 = (data: Float32Array) => {
  const out = new Int16Array(data.length);
  for (let i = 0; i < data.length; i++) {
    const s = Math.max(-1, Math.min(1, data[i]));
    out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  return out;
};

export async function encodeMp3(buf: AudioBuffer, kbps: number, onProgress?: (p: number) => void): Promise<Blob> {
  const ch = Math.min(buf.numberOfChannels, 2);
  const left = toInt16(buf.getChannelData(0));
  const right = ch === 2 ? toInt16(buf.getChannelData(1)) : undefined;
  const enc = new Mp3Encoder(ch, buf.sampleRate, kbps);
  const parts: Uint8Array[] = [];
  const block = 1152 * 40;
  for (let i = 0; i < left.length; i += block) {
    const chunk = enc.encodeBuffer(left.subarray(i, i + block), right?.subarray(i, i + block));
    if (chunk.length) parts.push(new Uint8Array(chunk));
    onProgress?.(i / left.length);
    await nextFrame();
  }
  const tail = enc.flush();
  if (tail.length) parts.push(new Uint8Array(tail));
  return new Blob(parts as BlobPart[], { type: 'audio/mpeg' });
}

export const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
