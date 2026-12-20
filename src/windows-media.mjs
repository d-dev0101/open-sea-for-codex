import { execFile } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);
const helper = fileURLToPath(new URL('./convert-wallpaper.ps1',import.meta.url))
  .replace(`${path.sep}app.asar${path.sep}`,`${path.sep}app.asar.unpacked${path.sep}`);

// Use the installed Windows media codecs. Neither a path nor a command is
// accepted from the renderer. Failure leaves the original wallpaper selected.
export async function convertWindowsWallpaper(input,{signal}={}) {
  const directory=await mkdtemp(path.join(tmpdir(),'open-sea-movie-'));
  const cleanup=()=>rm(directory,{recursive:true,force:true,maxRetries:3});
  try {
    const executable=path.join(process.env.SystemRoot || 'C:\\Windows','System32','WindowsPowerShell','v1.0','powershell.exe');
    await run(executable,['-NoLogo','-NoProfile','-NonInteractive','-File',helper,'-Source',input,'-Folder',directory],
      {signal,windowsHide:true,timeout:600000});
    return {filePath:path.join(directory,'wallpaper.mp4'),cleanup};
  } catch(error) {
    await cleanup();
    if(signal?.aborted)throw error;
    throw new Error('Windows 无法转换此 MOV。请在 Mac 上导出 MP4。Export an MP4 on your Mac.');
  }
}
