// Helpers for the video tools. Videos are played in the page and recorded again, so nothing leaves the device.
export interface RecordOptions {
  file: File;
  start?: number;
  end?: number;
  rate?: number;
  audio?: boolean;
  webm?: boolean;
  maxHeight?: number;
  onProgress?: (fraction: number) => void;
  isCancelled?: () => boolean;
}
export interface Recorded { blob: Blob; ext: 'mp4' | 'webm'; }

export const isVideo = (f: File) => f.type.startsWith('video/') || /\.(mp4|mov|m4v|webm|mkv|avi)$/i.test(f.name);

export function recorderSupported() {
  return typeof MediaRecorder !== 'undefined' && 'captureStream' in HTMLCanvasElement.prototype;
}

function pickMime(webm: boolean, audio: boolean) {
  const list = webm
    ? ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']
    : ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  void audio;
  return list.find((m) => MediaRecorder.isTypeSupported(m)) ?? '';
}

export async function loadVideo(file: File): Promise<HTMLVideoElement> {
  const video = document.createElement('video');
  video.src = URL.createObjectURL(file); video.playsInline = true; video.preload = 'auto'; video.muted = false;
  await new Promise<void>((resolve, reject) => {
    video.onloadedmetadata = () => resolve();
    video.onerror = () => reject(new Error('This browser cannot open that video. Try an MP4 or WebM file.'));
  });
  if (!isFinite(video.duration)) {
    // Some recorded WebM files do not state their length. Jumping to the end makes the browser find it.
    video.currentTime = 1e9;
    await new Promise<void>((r) => (video.onseeked = () => r()));
    video.currentTime = 0;
    await new Promise<void>((r) => (video.onseeked = () => r()));
  }
  return video;
}

export function seek(video: HTMLVideoElement, t: number) {
  return new Promise<void>((resolve) => {
    if (Math.abs(video.currentTime - t) < 0.001) return resolve();
    video.onseeked = () => resolve();
    video.currentTime = t;
  });
}

/** Plays the video (or part of it) and records it again with the given changes. Takes as long as the clip plays. */
export async function recordVideo(o: RecordOptions): Promise<Recorded> {
  const video = await loadVideo(o.file);
  const url = video.src;
  let ac: AudioContext | null = null;
  try {
    const start = Math.max(0, o.start ?? 0), end = Math.min(video.duration, o.end ?? video.duration), rate = o.rate ?? 1;
    if (end - start < 0.1) throw new Error('The end must be after the start.');
    const scale = o.maxHeight && video.videoHeight > o.maxHeight ? o.maxHeight / video.videoHeight : 1;
    const w = Math.max(2, Math.round((video.videoWidth * scale) / 2) * 2), h = Math.max(2, Math.round((video.videoHeight * scale) / 2) * 2);
    const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    await seek(video, start);
    ctx.drawImage(video, 0, 0, w, h);
    const stream = canvas.captureStream(30);
    if (o.audio !== false) {
      ac = new AudioContext();
      const src = ac.createMediaElementSource(video), dest = ac.createMediaStreamDestination();
      src.connect(dest);
      dest.stream.getAudioTracks().forEach((t) => stream.addTrack(t));
    } else video.muted = true;
    video.playbackRate = Math.min(4, Math.max(0.25, rate));
    const mime = pickMime(!!o.webm, o.audio !== false);
    const bps = Math.round(Math.max(400_000, Math.min(w * h * 30 * 0.09, 12_000_000)));
    const rec = new MediaRecorder(stream, { mimeType: mime || undefined, videoBitsPerSecond: bps, audioBitsPerSecond: 128000 });
    const chunks: Blob[] = [];
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    const stopped = new Promise<void>((resolve) => (rec.onstop = () => resolve()));
    let done = false;
    const finish = () => { if (!done) { done = true; video.pause(); if (rec.state !== 'inactive') rec.stop(); } };
    const draw = () => {
      if (done) return;
      ctx.drawImage(video, 0, 0, w, h);
      o.onProgress?.(Math.min(1, (video.currentTime - start) / (end - start)));
      if (video.currentTime >= end || video.ended || o.isCancelled?.()) return finish();
      requestAnimationFrame(draw);
    };
    video.onended = finish;
    rec.start(1000);
    await ac?.resume();
    await video.play();
    draw();
    // Backup timer: animation frames stop when the tab is hidden.
    const guard = setInterval(() => { if (done) clearInterval(guard); else if (video.currentTime >= end || o.isCancelled?.()) { clearInterval(guard); finish(); } }, 300);
    await stopped;
    clearInterval(guard);
    if (o.isCancelled?.()) throw new Error('Cancelled.');
    const type = rec.mimeType || mime || 'video/webm';
    return { blob: new Blob(chunks, { type }), ext: type.includes('mp4') ? 'mp4' : 'webm' };
  } finally {
    ac?.close();
    URL.revokeObjectURL(url);
  }
}
