// Shared media workspace: reads video and audio with Mediabunny (WebCodecs, on this device),
// shows a metadata strip, a large file warning, a timeline with a filmstrip or waveform and two trim handles,
// and helps pick an output format this browser can encode.
import '../styles/studio.css';
import { formatBytes } from './tool-utils';

export const mb = () => import('mediabunny');

export type MediaInfo = {
  duration: number;
  container: string;
  video?: { codec: string; width: number; height: number; fps: number; bitrate: number };
  audio?: { codec: string; sampleRate: number; channels: number; bitrate: number };
};

export const isMedia = (f: File) => /^(video|audio)\//.test(f.type) || /\.(mp4|mov|m4v|webm|mkv|avi|mp3|wav|m4a|aac|ogg|oga|opus|flac|weba)$/i.test(f.name);

export async function probe(file: File): Promise<MediaInfo> {
  const M = await mb();
  const input = new M.Input({ source: new M.BlobSource(file), formats: M.ALL_FORMATS });
  try {
    const fmt = await input.getFormat();
    const duration = await input.computeDuration();
    const info: MediaInfo = { duration, container: fmt.name };
    const v = await input.getPrimaryVideoTrack();
    if (v) {
      const st = await v.computePacketStats(120).catch(() => null);
      info.video = { codec: String(v.codec ?? 'unknown'), width: v.displayWidth, height: v.displayHeight, fps: st?.averagePacketRate ?? 0, bitrate: st?.averageBitrate ?? 0 };
    }
    const a = await input.getPrimaryAudioTrack();
    if (a) {
      const st = await a.computePacketStats(200).catch(() => null);
      info.audio = { codec: String(a.codec ?? 'unknown'), sampleRate: a.sampleRate, channels: a.numberOfChannels, bitrate: st?.averageBitrate ?? 0 };
    }
    return info;
  } catch {
    throw new Error(`This browser could not read "${file.name}". Try an MP4, MOV, WebM, MP3, WAV or M4A file.`);
  } finally {
    (input as any).dispose?.();
  }
}

export const fmtClock = (s: number, ms = true) => {
  if (!isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  const sec = s - m * 60;
  return `${String(m).padStart(2, '0')}:${ms ? sec.toFixed(2).padStart(5, '0') : String(Math.floor(sec)).padStart(2, '0')}`;
};
export function parseClock(v: string): number | null {
  const m = /^\s*(?:(\d+):)?(\d+(?:\.\d+)?)\s*$/.exec(v);
  if (!m) return null;
  return Number(m[1] || 0) * 60 + Number(m[2]);
}

/** Pills with length, size, resolution, frame rate and codecs. */
export function metaStrip(host: HTMLElement, file: File, info: MediaInfo) {
  host.replaceChildren();
  host.className = 'media-meta';
  const add = (t: string) => {
    const s = document.createElement('span');
    s.className = 'stat-pill';
    s.textContent = t;
    host.append(s);
  };
  add(fmtClock(info.duration));
  add(formatBytes(file.size));
  add(info.container.toUpperCase());
  if (info.video) {
    add(`${info.video.width}×${info.video.height}`);
    if (info.video.fps) add(`${Math.round(info.video.fps)} fps`);
    add(info.video.codec.toUpperCase());
    if (info.video.bitrate) add(`${(info.video.bitrate / 1e6).toFixed(1)} Mbps`);
  }
  if (info.audio) {
    add(`${info.audio.codec.toUpperCase()} ${Math.round(info.audio.sampleRate / 100) / 10} kHz ${info.audio.channels === 1 ? 'mono' : 'stereo'}`);
  }
}

/** Warns before very big files that may use up the browser's memory. */
export function memoryGuard(host: HTMLElement, file: File) {
  const mem = (navigator as any).deviceMemory as number | undefined;
  const limit = mem && mem <= 4 ? 150e6 : 250e6;
  host.className = 'guard';
  host.setAttribute('role', 'note');
  host.hidden = file.size < limit;
  host.textContent = `This is a big file (${formatBytes(file.size)}). It is worked on in your browser's memory, so close other tabs, keep this one in front, and expect it to take a while.`;
}

// ---------- Output formats ----------
export type VideoOut = { ext: 'mp4' | 'webm'; mime: string; video: string; audio: string; make: (M: any) => any };

export async function videoOut(prefer: 'mp4' | 'webm' = 'mp4'): Promise<VideoOut> {
  const M = await mb();
  const mp4 = { ext: 'mp4' as const, mime: 'video/mp4', make: (X: any) => new X.Mp4OutputFormat({ fastStart: 'in-memory' }) };
  const webm = { ext: 'webm' as const, mime: 'video/webm', make: (X: any) => new X.WebMOutputFormat() };
  const avc = await M.canEncodeVideo('avc').catch(() => false);
  const aac = await M.canEncodeAudio('aac').catch(() => false);
  if (prefer === 'mp4' && avc) return { ...mp4, video: 'avc', audio: aac ? 'aac' : 'opus' };
  const vp9 = await M.canEncodeVideo('vp9').catch(() => false);
  return { ...webm, video: vp9 ? 'vp9' : 'vp8', audio: 'opus' };
}

/** Encodes an AudioBuffer with Mediabunny to AAC (M4A), Opus (OGG) or FLAC. */
export async function encodeAudioBuffer(buf: AudioBuffer, kind: 'm4a' | 'ogg' | 'flac', kbps: number, onProgress?: (p: number) => void): Promise<Blob> {
  const M = await mb();
  const format = kind === 'm4a' ? new M.Mp4OutputFormat({ fastStart: 'in-memory' }) : kind === 'ogg' ? new M.OggOutputFormat() : new M.FlacOutputFormat();
  const codec = kind === 'm4a' ? 'aac' : kind === 'ogg' ? 'opus' : 'flac';
  const output = new M.Output({ format, target: new M.BufferTarget() });
  const src = new M.AudioBufferSource({ codec, bitrate: kind === 'flac' ? undefined : kbps * 1000 } as any);
  output.addAudioTrack(src);
  await output.start();
  // Feed in slices so progress can be shown.
  const step = buf.sampleRate * 10;
  for (let i = 0; i < buf.length; i += step) {
    const len = Math.min(step, buf.length - i);
    const part = new AudioBuffer({ numberOfChannels: buf.numberOfChannels, length: len, sampleRate: buf.sampleRate });
    for (let c = 0; c < buf.numberOfChannels; c++) part.copyToChannel(buf.getChannelData(c).subarray(i, i + len), c);
    await src.add(part);
    onProgress?.((i + len) / buf.length);
  }
  await output.finalize();
  const type = kind === 'm4a' ? 'audio/mp4' : kind === 'ogg' ? 'audio/ogg' : 'audio/flac';
  return new Blob([(output.target as any).buffer], { type });
}

export async function audioFormats(): Promise<Record<'m4a' | 'ogg' | 'flac', boolean>> {
  const M = await mb();
  const [aac, opus, flac] = await Promise.all(['aac', 'opus', 'flac'].map((c) => M.canEncodeAudio(c as any).catch(() => false)));
  return { m4a: aac, ogg: opus, flac };
}

/** Reads all the sound in a file into an AudioBuffer (works for video files too). */
export async function decodeAudio(file: File): Promise<AudioBuffer> {
  const ac = new AudioContext();
  try {
    return await ac.decodeAudioData(await file.arrayBuffer());
  } catch {
    // Fall back to Mediabunny for containers the browser's decoder does not read on its own.
    const M = await mb();
    const input = new M.Input({ source: new M.BlobSource(file), formats: M.ALL_FORMATS });
    const track = await input.getPrimaryAudioTrack();
    if (!track) throw new Error(`"${file.name}" has no sound.`);
    const sink = new M.AudioBufferSink(track);
    const parts: AudioBuffer[] = [];
    for await (const { buffer } of sink.buffers()) parts.push(buffer);
    if (!parts.length) throw new Error(`"${file.name}" has no sound.`);
    const ch = parts[0].numberOfChannels;
    const len = parts.reduce((s, b) => s + b.length, 0);
    const out = new AudioBuffer({ numberOfChannels: ch, length: len, sampleRate: parts[0].sampleRate });
    let o = 0;
    for (const b of parts) {
      for (let c = 0; c < ch; c++) out.copyToChannel(b.getChannelData(Math.min(c, b.numberOfChannels - 1)), c, o);
      o += b.length;
    }
    return out;
  } finally {
    ac.close();
  }
}

/** Cuts, fades and changes the volume of a buffer. remove=true cuts the selection out instead of keeping it. */
export function shapeAudio(buf: AudioBuffer, o: { start: number; end: number; remove?: boolean; gain?: number; fadeIn?: number; fadeOut?: number; sampleRate?: number }): AudioBuffer {
  const sr = buf.sampleRate;
  const a = Math.max(0, Math.floor(o.start * sr));
  const b = Math.min(buf.length, Math.floor(o.end * sr));
  const ranges: [number, number][] = o.remove ? [[0, a], [b, buf.length]] : [[a, b]];
  const len = ranges.reduce((s, [x, y]) => s + Math.max(0, y - x), 0);
  const out = new AudioBuffer({ numberOfChannels: buf.numberOfChannels, length: Math.max(1, len), sampleRate: sr });
  for (let c = 0; c < buf.numberOfChannels; c++) {
    const src = buf.getChannelData(c);
    const dst = out.getChannelData(c);
    let o2 = 0;
    for (const [x, y] of ranges) {
      if (y > x) dst.set(src.subarray(x, y), o2);
      o2 += Math.max(0, y - x);
    }
    const g = o.gain ?? 1;
    const fi = Math.floor((o.fadeIn ?? 0) * sr);
    const fo = Math.floor((o.fadeOut ?? 0) * sr);
    for (let i = 0; i < dst.length; i++) {
      let v = dst[i] * g;
      if (fi && i < fi) v *= i / fi;
      if (fo && i > dst.length - fo) v *= (dst.length - i) / fo;
      dst[i] = Math.max(-1, Math.min(1, v));
    }
  }
  return out;
}

/** Changes the sample rate of a buffer (44.1 or 48 kHz). */
export async function resample(buf: AudioBuffer, rate: number): Promise<AudioBuffer> {
  if (buf.sampleRate === rate) return buf;
  const ctx = new OfflineAudioContext(buf.numberOfChannels, Math.ceil(buf.duration * rate), rate);
  const s = ctx.createBufferSource();
  s.buffer = buf;
  s.connect(ctx.destination);
  s.start();
  return ctx.startRendering();
}

/** Finds where sound starts and ends, to trim silence. */
export function silenceBounds(buf: AudioBuffer, threshold = 0.02): [number, number] {
  const d = buf.getChannelData(0);
  const win = Math.floor(buf.sampleRate * 0.02);
  const loud = (i: number) => {
    let m = 0;
    for (let k = i; k < Math.min(d.length, i + win); k++) m = Math.max(m, Math.abs(d[k]));
    return m > threshold;
  };
  let s = 0;
  while (s < d.length && !loud(s)) s += win;
  let e = d.length - win;
  while (e > s && !loud(e)) e -= win;
  const pad = 0.1;
  return [Math.max(0, s / buf.sampleRate - pad), Math.min(buf.duration, (e + win) / buf.sampleRate + pad)];
}

export function peaks(buf: AudioBuffer, from: number, to: number, n: number): Float32Array {
  const d = buf.getChannelData(0);
  const d2 = buf.numberOfChannels > 1 ? buf.getChannelData(1) : d;
  const out = new Float32Array(n);
  const a = Math.floor(from * buf.sampleRate);
  const b = Math.floor(to * buf.sampleRate);
  const per = Math.max(1, (b - a) / n);
  for (let i = 0; i < n; i++) {
    let m = 0;
    const s = Math.floor(a + i * per);
    const e = Math.min(d.length, Math.floor(s + per));
    const stride = Math.max(1, Math.floor((e - s) / 400));
    for (let k = s; k < e; k += stride) m = Math.max(m, Math.abs(d[k]), Math.abs(d2[k]));
    out[i] = m;
  }
  return out;
}

// ---------- Timeline ----------
export type Timeline = ReturnType<typeof createTimeline>;

export function createTimeline(
  host: HTMLElement,
  o: { duration: number; label?: string; media?: HTMLMediaElement; onChange?: (start: number, end: number) => void; zoomable?: boolean; readonly?: boolean },
) {
  const wrap = document.createElement('div');
  wrap.style.display = 'grid';
  wrap.style.gap = '8px';
  const tl = document.createElement('div');
  tl.className = 'timeline';
  tl.dataset.mode = 'keep';
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const dimL = document.createElement('div');
  dimL.className = 'tl-dim';
  const dimR = document.createElement('div');
  dimR.className = 'tl-dim';
  const sel = document.createElement('div');
  sel.className = 'tl-sel';
  const head = document.createElement('div');
  head.className = 'tl-head';
  const mkHandle = (name: string) => {
    const h = document.createElement('div');
    h.className = 'tl-handle';
    h.tabIndex = 0;
    h.setAttribute('role', 'slider');
    h.setAttribute('aria-label', name);
    h.setAttribute('aria-valuemin', '0');
    h.setAttribute('aria-valuemax', String(Math.round(o.duration * 100) / 100));
    return h;
  };
  const hs = mkHandle('Start of the part');
  const he = mkHandle('End of the part');
  tl.append(canvas, dimL, dimR, sel, head, hs, he);

  const times = document.createElement('div');
  times.className = 'tl-times';
  const mkInput = (label: string) => {
    const l = document.createElement('label');
    l.className = 'field inline';
    l.textContent = label;
    const i = document.createElement('input');
    i.className = 'input';
    i.inputMode = 'decimal';
    i.spellcheck = false;
    l.append(i);
    return { l, i };
  };
  const si = mkInput('Start');
  const ei = mkInput('End');
  const len = document.createElement('span');
  len.className = 'stat-pill';
  times.append(si.l, ei.l, len);
  if (o.zoomable) {
    const zl = document.createElement('label');
    zl.className = 'field inline';
    zl.textContent = 'Zoom';
    const z = document.createElement('input');
    z.type = 'range';
    z.className = 'range';
    z.min = '1';
    z.max = '40';
    z.value = '1';
    z.style.width = '140px';
    z.addEventListener('input', () => {
      const f = Number(z.value);
      const span = o.duration / f;
      const mid = (start + end) / 2;
      v0 = Math.max(0, Math.min(o.duration - span, mid - span / 2));
      v1 = v0 + span;
      draw();
    });
    zl.append(z);
    times.append(zl);
  }
  wrap.append(tl, times);
  if (o.readonly) {
    [hs, he, dimL, dimR, sel].forEach((x) => x.remove());
    times.remove();
  }
  host.append(wrap);

  let start = 0;
  let end = o.duration;
  let v0 = 0;
  let v1 = o.duration;
  let bg: ((g: CanvasRenderingContext2D, w: number, h: number, v0: number, v1: number) => void) | null = null;

  const x = (t: number) => ((t - v0) / (v1 - v0)) * 100;
  function place() {
    const a = x(start);
    const b = x(end);
    dimL.style.left = '0';
    dimL.style.width = `${Math.max(0, Math.min(100, a))}%`;
    dimR.style.left = `${Math.max(0, Math.min(100, b))}%`;
    dimR.style.right = '0';
    sel.style.left = `${Math.max(0, a)}%`;
    sel.style.width = `${Math.max(0, Math.min(100, b) - Math.max(0, a))}%`;
    if (tl.dataset.mode === 'remove') {
      dimL.style.width = dimR.style.left = '0';
      dimR.style.width = '0';
    }
    hs.style.left = `${a}%`;
    he.style.left = `${b}%`;
    hs.hidden = a < -1 || a > 101;
    he.hidden = b < -1 || b > 101;
    hs.setAttribute('aria-valuenow', start.toFixed(2));
    he.setAttribute('aria-valuenow', end.toFixed(2));
    hs.setAttribute('aria-valuetext', fmtClock(start));
    he.setAttribute('aria-valuetext', fmtClock(end));
    if (document.activeElement !== si.i) si.i.value = fmtClock(start);
    if (document.activeElement !== ei.i) ei.i.value = fmtClock(end);
    len.textContent = `${tl.dataset.mode === 'remove' ? 'Removing' : 'Keeping'} ${fmtClock(end - start)}`;
  }
  function draw() {
    const dpr = devicePixelRatio || 1;
    const w = Math.max(1, tl.clientWidth * dpr);
    const h = Math.max(1, tl.clientHeight * dpr);
    canvas.width = w;
    canvas.height = h;
    const g = canvas.getContext('2d')!;
    g.fillStyle = '#1b1a25';
    g.fillRect(0, 0, w, h);
    bg?.(g, w, h, v0, v1);
    place();
  }
  const set = (s: number, e: number, fire = true) => {
    start = Math.max(0, Math.min(s, o.duration));
    end = Math.max(start + 0.05, Math.min(e, o.duration));
    place();
    if (fire) o.onChange?.(start, end);
  };

  const timeAt = (clientX: number) => {
    const r = tl.getBoundingClientRect();
    return v0 + ((clientX - r.left) / r.width) * (v1 - v0);
  };
  let drag: 's' | 'e' | 'head' | null = null;
  tl.addEventListener('pointerdown', (e) => {
    tl.setPointerCapture(e.pointerId);
    if (e.target === hs) drag = 's';
    else if (e.target === he) drag = 'e';
    else {
      drag = 'head';
      if (o.media) o.media.currentTime = Math.max(0, Math.min(o.duration, timeAt(e.clientX)));
    }
  });
  tl.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const t = timeAt(e.clientX);
    if (drag === 's') set(Math.min(t, end - 0.05), end);
    else if (drag === 'e') set(start, Math.max(t, start + 0.05));
    else if (o.media) o.media.currentTime = Math.max(0, Math.min(o.duration, t));
    if (drag !== 'head' && o.media) o.media.currentTime = drag === 's' ? start : end;
  });
  tl.addEventListener('pointerup', () => (drag = null));
  tl.addEventListener('pointercancel', () => (drag = null));
  const key = (which: 's' | 'e') => (e: KeyboardEvent) => {
    const step = e.shiftKey ? 1 : e.altKey ? 0.01 : 0.1;
    let d = 0;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') d = -step;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') d = step;
    if (e.key === 'Home') d = -1e9;
    if (e.key === 'End') d = 1e9;
    if (!d) return;
    e.preventDefault();
    if (which === 's') set(Math.min(start + d, end - 0.05), end);
    else set(start, Math.max(end + d, start + 0.05));
    if (o.media) o.media.currentTime = which === 's' ? start : end;
  };
  hs.addEventListener('keydown', key('s'));
  he.addEventListener('keydown', key('e'));
  const fromInput = (which: 's' | 'e', inp: HTMLInputElement) => () => {
    const t = parseClock(inp.value);
    if (t == null) return inp.setAttribute('aria-invalid', 'true');
    inp.removeAttribute('aria-invalid');
    if (which === 's') set(Math.min(t, end - 0.05), end);
    else set(start, Math.max(t, start + 0.05));
  };
  si.i.addEventListener('change', fromInput('s', si.i));
  ei.i.addEventListener('change', fromInput('e', ei.i));

  if (o.media) {
    const tick = () => {
      if (!tl.isConnected) return;
      const t = o.media!.currentTime;
      head.style.left = `${x(t)}%`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  const ro = new ResizeObserver(() => draw());
  ro.observe(tl);

  return {
    el: wrap,
    get start() { return start; },
    get end() { return end; },
    set,
    setMode(m: 'keep' | 'remove') {
      tl.dataset.mode = m;
      place();
    },
    /** Draws a waveform from an AudioBuffer. */
    waveform(buf: AudioBuffer) {
      bg = (g, w, h, a, b) => {
        const n = Math.floor(w / 3);
        const p = peaks(buf, a, b, n);
        g.fillStyle = '#c9b8ff';
        for (let i = 0; i < n; i++) {
          const v = Math.max(1, p[i] * h * 0.92);
          g.fillRect(i * 3, (h - v) / 2, 2, v);
        }
      };
      draw();
    },
    /** Draws a strip of video frames. */
    async filmstrip(file: File) {
      const M = await mb();
      const input = new M.Input({ source: new M.BlobSource(file), formats: M.ALL_FORMATS });
      const track = await input.getPrimaryVideoTrack();
      if (!track || !(await track.canDecode())) return;
      const n = Math.max(4, Math.min(16, Math.round(tl.clientWidth / 90)));
      const sink = new M.CanvasSink(track, { height: 72, fit: 'cover', width: Math.round((72 * track.displayWidth) / track.displayHeight) });
      const first = await track.getFirstTimestamp();
      const ts = Array.from({ length: n }, (_, i) => first + ((i + 0.5) / n) * o.duration);
      const frames: (CanvasImageSource | null)[] = [];
      for await (const f of sink.canvasesAtTimestamps(ts)) frames.push(f ? (f.canvas as CanvasImageSource) : null);
      bg = (g, w, h, a, b) => {
        const tw = w / n;
        frames.forEach((f, i) => {
          if (!f) return;
          const t = ((i + 0.5) / n) * o.duration;
          if (t < a || t > b) return;
          g.drawImage(f, i * tw, 0, tw + 1, h);
        });
      };
      draw();
    },
    destroy() {
      ro.disconnect();
      wrap.remove();
    },
  };
}

/** Moves a media element to a time and resolves when it is there. */
export const seekTo = (m: HTMLMediaElement, t: number) =>
  new Promise<void>((r) => {
    if (Math.abs(m.currentTime - t) < 0.01) return r();
    m.addEventListener('seeked', () => r(), { once: true });
    m.currentTime = t;
  });

/** Keeps playback inside the trimmed part, looping if asked. */
export function confine(m: HTMLMediaElement, tl: Timeline, loop: () => boolean) {
  m.addEventListener('timeupdate', () => {
    if (m.paused) return;
    if (m.currentTime >= tl.end) {
      if (loop()) m.currentTime = tl.start;
      else m.pause();
    }
  });
  m.addEventListener('play', () => {
    if (m.currentTime < tl.start - 0.05 || m.currentTime >= tl.end - 0.05) m.currentTime = tl.start;
  });
}
