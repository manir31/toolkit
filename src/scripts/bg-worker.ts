// Runs the background removal model in a worker so the page stays smooth.
// The model (ORMBG, Apache 2.0) downloads once from Hugging Face and the browser keeps it.
// The picture never leaves the device: only the model files are fetched.
import { pipeline, RawImage, env } from '@huggingface/transformers';

env.allowLocalModels = false;
env.useBrowserCache = true;

const MODEL = 'onnx-community/ormbg-ONNX';
let seg: any = null;
let device = 'wasm';

async function load() {
  if (seg) return seg;
  const progress = (p: any) => {
    if (p.status === 'progress_total') self.postMessage({ type: 'progress', loaded: p.loaded, total: p.total });
  };
  const gpu = !!(navigator as any).gpu && !!(await (navigator as any).gpu.requestAdapter().catch(() => null));
  if (gpu) {
    try {
      seg = await pipeline('background-removal', MODEL, { device: 'webgpu', dtype: 'fp16', progress_callback: progress });
      device = 'webgpu';
      return seg;
    } catch {
      seg = null;
    }
  }
  seg = await pipeline('background-removal', MODEL, { device: 'wasm', dtype: 'q8', progress_callback: progress });
  device = 'wasm';
  return seg;
}

self.onmessage = async (e: MessageEvent) => {
  const { id, blob } = e.data as { id: number; blob: Blob };
  try {
    self.postMessage({ type: 'stage', stage: 'model' });
    const s = await load();
    self.postMessage({ type: 'stage', stage: 'run', device });
    const image = await RawImage.fromBlob(blob);
    const out = await s(image);
    const res = Array.isArray(out) ? out[0] : out;
    const { width, height, channels, data } = res as { width: number; height: number; channels: number; data: Uint8Array };
    const alpha = new Uint8Array(width * height);
    for (let i = 0; i < alpha.length; i++) alpha[i] = data[i * channels + (channels - 1)];
    (self as any).postMessage({ type: 'done', id, width, height, alpha }, [alpha.buffer]);
  } catch (err) {
    self.postMessage({ type: 'error', id, message: (err as Error)?.message || String(err) });
  }
};
