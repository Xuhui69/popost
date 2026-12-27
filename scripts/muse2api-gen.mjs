#!/usr/bin/env node
/**
 * POPOST_GEN_CMD adapter for a local Muse2API video gateway (OpenAI-compatible).
 *
 * Contract (skills/popost/references/own-services.md):
 *   <cmd> video|image <request.json> <out-file>
 *   on success: write <out-file> and print one JSON line { "credits": 0 } on stdout
 *   on failure: non-zero exit, with { "error": { "code", "retryable"?, "reason"? } } on stdout
 *               and one short sentence on stderr
 *
 * Configuration (never hardcode a key here):
 *   MUSE2API_BASE  gateway root URL, default http://127.0.0.1:18610
 *   MUSE2API_KEY   bearer token, sent only when set
 *   MUSE2API_POLL_MS / MUSE2API_TIMEOUT_MS  optional polling interval and deadline
 *
 * request.json: { prompt, seconds?, aspect?, images?, videos?, videoMode?, firstFrame?, lastFrame? }
 * Local reference files are converted to data URIs before POST /v1/videos.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname } from 'node:path';

const DEFAULT_BASE = 'http://127.0.0.1:18610';
const DEFAULT_MODEL = 'muse-video-2.0';
const DEFAULT_POLL_MS = 5000;
const DEFAULT_TIMEOUT_MS = 30 * 60 * 1000;

const IMAGE_MIME = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.bmp': 'image/bmp',
};
const VIDEO_MIME = {
  '.mp4': 'video/mp4',
  '.mov': 'video/quicktime',
  '.webm': 'video/webm',
  '.m4v': 'video/x-m4v',
  '.avi': 'video/x-msvideo',
};
const AUDIO_MIME = {
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.m4a': 'audio/mp4',
  '.ogg': 'audio/ogg',
};

const base = (process.env.MUSE2API_BASE || DEFAULT_BASE).replace(/\/+$/, '');
const key = process.env.MUSE2API_KEY || '';
const authHeaders = key ? { Authorization: `Bearer ${key}` } : {};
const runningStates = new Set(['queued', 'in_progress', 'pending', 'processing', 'running', 'generating']);
const doneStates = new Set(['completed', 'succeeded', 'success']);
const failedStates = new Set(['failed', 'fail', 'error', 'cancelled', 'canceled', 'expired', 'deleted']);

/** Make sure a credential never reaches stdout, stderr or an error report. */
function redact(text) {
  const s = String(text ?? '');
  return key ? s.split(key).join('[redacted]') : s;
}

function fail(reason, code = 'GENERATION_FAILED', retryable = false) {
  const safe = redact(reason).replace(/[\r\n]+/g, ' ').slice(0, 500);
  process.stdout.write(JSON.stringify({ error: { code, retryable, reason: safe } }) + '\n');
  console.error(safe);
  process.exit(1);
}

function toDataUri(value, kind) {
  if (typeof value !== 'string' || !value.trim()) return null;
  const ref = value.trim();
  if (ref.startsWith('data:')) return ref;
  if (/^https?:\/\//i.test(ref)) return ref;
  const mimeMap = kind === 'image' ? IMAGE_MIME : (kind === 'audio' ? AUDIO_MIME : VIDEO_MIME);
  const mime = mimeMap[extname(ref).toLowerCase()];
  if (!mime) fail(`Unsupported ${kind} reference: ${basename(ref)}`, 'INVALID_REQUEST');
  let bytes;
  try {
    bytes = readFileSync(ref);
  } catch {
    fail(`Cannot read ${kind} reference: ${basename(ref)}`, 'INVALID_REQUEST');
  }
  if (bytes.length === 0) fail(`Empty ${kind} reference: ${basename(ref)}`, 'INVALID_REQUEST');
  return `data:${mime};base64,${bytes.toString('base64')}`;
}

function collectRefs(list, kind) {
  if (!Array.isArray(list)) return [];
  return list.map((item) => toDataUri(item, kind)).filter(Boolean);
}

async function callGateway(pathname, options = {}) {
  let response;
  try {
    response = await fetch(`${base}${pathname}`, {
      ...options,
      headers: { ...authHeaders, ...(options.headers || {}) },
    });
  } catch (err) {
    fail(`Cannot reach Muse2API at ${base}: ${err instanceof Error ? err.message : String(err)}`, 'SERVICE_UNAVAILABLE', true);
  }
  const text = await response.text();
  if (!response.ok) {
    fail(`Muse2API ${pathname}: HTTP ${response.status} ${redact(text.slice(0, 300))}`, 'GATEWAY_ERROR', response.status >= 500 || response.status === 429);
  }
  try {
    return JSON.parse(text);
  } catch {
    fail(`Muse2API ${pathname}: invalid JSON response`, 'GATEWAY_ERROR', true);
  }
}

async function main() {
  const [kind, requestFile, outFile] = process.argv.slice(2);
  if (kind !== 'video' || !requestFile || !outFile) {
    fail('Usage: node muse2api-gen.mjs video <request.json> <out-file>', 'INVALID_REQUEST');
  }

  let request;
  try {
    request = JSON.parse(readFileSync(requestFile, 'utf8'));
  } catch {
    fail(`Cannot read request JSON: ${basename(requestFile)}`, 'INVALID_REQUEST');
  }

  const prompt = typeof request.prompt === 'string' ? request.prompt.trim() : '';
  if (!prompt) fail('request.json needs a non-empty prompt', 'INVALID_REQUEST');

  const rawSeconds = request.seconds ?? request.duration ?? 4;
  const seconds = Number(rawSeconds);
  if (!Number.isInteger(seconds) || seconds < 4 || seconds > 30) {
    fail('seconds/duration must be an integer from 4 to 30', 'INVALID_REQUEST');
  }

  const body = {
    model: DEFAULT_MODEL,
    prompt,
    duration: seconds,
  };

  const aspect = typeof request.aspect === 'string' ? request.aspect.trim() : '';
  if (aspect && aspect !== 'adaptive') body.aspect_ratio = aspect;

  const videoMode = typeof request.videoMode === 'string' ? request.videoMode.trim() : '';
  if (videoMode) body.video_mode = videoMode;

  const images = collectRefs(request.images, 'image');
  const videos = collectRefs(request.videos, 'video');
  const audios = collectRefs(request.audios, 'audio');
  if (images.length) body.images = images;
  if (videos.length) body.videos = videos;
  if (audios.length) body.audios = audios;
  // Popost can send frames instead of references; pass them as images when no reference list was given.
  if (!images.length && !videos.length) {
    const frames = [request.firstFrame, request.lastFrame].map((f) => toDataUri(f, 'image')).filter(Boolean);
    if (frames.length) body.images = frames;
  }

  const task = await callGateway('/v1/videos', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  const taskId = task?.id || task?.task_id || task?.data?.id || task?.data?.task_id;
  if (!taskId || typeof taskId !== 'string') fail('Muse2API did not return a task id', 'GATEWAY_ERROR', true);
  const encodedId = encodeURIComponent(taskId);

  const pollMs = Math.max(500, Number(process.env.MUSE2API_POLL_MS) || DEFAULT_POLL_MS);
  const timeoutMs = Math.max(pollMs, Number(process.env.MUSE2API_TIMEOUT_MS) || DEFAULT_TIMEOUT_MS);
  const deadline = Date.now() + timeoutMs;
  let status = '';

  while (Date.now() < deadline) {
    const state = await callGateway(`/v1/videos/${encodedId}`);
    status = String(state?.status || '').toLowerCase();
    if (doneStates.has(status)) break;
    if (failedStates.has(status)) {
      const err = state?.error;
      const detail = typeof err === 'string' ? err : (err?.message || err?.code || 'unknown reason');
      fail(`Muse2API task ${taskId} ${status}: ${detail}`, 'GENERATION_FAILED', true);
    }
    if (!runningStates.has(status)) {
      fail(`Muse2API task ${taskId} has unexpected status: ${status}`, 'GENERATION_FAILED', true);
    }
    await new Promise((resolve) => setTimeout(resolve, pollMs));
  }
  if (!doneStates.has(status)) {
    fail(`Timed out waiting for Muse2API task ${taskId}; query the same task id to download later`, 'TIMEOUT', true);
  }

  let videoResponse;
  try {
    videoResponse = await fetch(`${base}/v1/videos/${encodedId}/content`, { headers: authHeaders });
  } catch (err) {
    fail(`Cannot download Muse2API video: ${err instanceof Error ? err.message : String(err)}`, 'DOWNLOAD_FAILED', true);
  }
  if (!videoResponse.ok) {
    const text = await videoResponse.text().catch(() => '');
    fail(`Muse2API content download: HTTP ${videoResponse.status} ${redact(text.slice(0, 300))}`, 'DOWNLOAD_FAILED', true);
  }
  const bytes = Buffer.from(await videoResponse.arrayBuffer());
  if (!bytes.length) fail('Muse2API returned an empty video', 'DOWNLOAD_FAILED', true);

  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, bytes);
  process.stdout.write('{"credits":0}\n');
}

main().catch((err) => fail(err instanceof Error ? err.message : String(err), 'GENERATION_FAILED', true));
