import { createHash, randomUUID } from 'node:crypto';
import { mkdir, open, rm } from 'node:fs/promises';
import { join } from 'node:path';

// Only a user selection can trigger a download. Do not treat URLs in a
// user-writable manifest, or a renderer-supplied URL, as trusted.
export function appleMovie(url) {
  if (typeof url !== 'string' || url.length > 1024 ||
      !/^https:\/\/sylvan\.apple\.com\/itunes-assets\/[a-zA-Z0-9_./-]+\.mov$/u.test(url) ||
      url.includes('..') || new URL(url).href !== url) return null;
  return url;
}

export function cacheKey(id) {
  return createHash('sha256').update('apple-aerial-h264-v1:' + id).digest('hex');
}

export async function withAppleMovie({url, directory, fetchMovie, signal, maximum, progress}, consume) {
  if (!appleMovie(url)) throw new Error('无法验证 Apple 视频来源。Invalid Apple video source.');
  const folder = join(directory, '.download-' + randomUUID());
  await mkdir(folder,{mode:0o700});
  const file = join(folder,'wallpaper.mov');
  const timeout = AbortSignal.timeout(15 * 60 * 1000);
  const abort = signal ? AbortSignal.any([signal,timeout]) : timeout;
  try {
    let handle;
    try {
      const response = await fetchMovie(url,{signal:abort,credentials:'omit',redirect:'error',cache:'no-store'});
      const length = Number(response.headers.get('content-length') || 0);
      if (response.status !== 200 || !response.body || response.redirected ||
          !Number.isSafeInteger(length) || length < 0 || length > maximum) {
        await response.body?.cancel();
        throw new Error('Invalid response');
      }
      handle = await open(file,'wx',0o600);
      let bytes = 0, shown = -1;
      for await (const chunk of response.body) {
        abort.throwIfAborted();
        bytes += chunk.byteLength;
        if (bytes > maximum || (length && bytes > length)) throw new Error('Too large');
        await handle.writeFile(chunk);
        const mark = length ? Math.floor(bytes * 100 / length) : Math.floor(bytes / 1048576);
        if (shown !== mark) progress?.(mark + (length ? '%' : ' MB'));
        shown = mark;
      }
      if (!bytes || (length && bytes !== length)) throw new Error('Incomplete');
    } catch {
      signal?.throwIfAborted();
      throw new Error('下载未完成，请重试或在系统墙纸设置中下载。Download failed. Retry or use System Settings.');
    } finally { await handle?.close(); }
    signal?.throwIfAborted();
    return await consume(file);
  } finally { await rm(folder,{force:true,recursive:true}); }
}
