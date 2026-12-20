import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { setTimeout as sleep } from 'node:timers/promises';

const exec = promisify(execFile);
// Ask Launch Services for the signed app discovered by platform.mjs. Check the
// PID and executable again in the same invocation as the normal Quit request.
// Never force termination, change files or script the host UI.
const script = `
ObjC.import('AppKit');
function run(argv) {
  const apps = $.NSRunningApplication.runningApplicationsWithBundleIdentifier('com.openai.codex').js;
  if (!apps.length) return '0';
  if (apps.length !== 1 || apps[0].executableURL.path.js !== argv[0]) return '-1';
  const app = apps[0];
  if (argv.length === 2 && (String(app.processIdentifier) !== argv[1] || !app.terminate)) return '-1';
  return String(app.processIdentifier);
}`;

export async function originalClient(executable, quitPid) {
  const args = ['-l','JavaScript','-e',script,'--',executable];
  if (quitPid !== undefined) args.push(String(quitPid));
  const {stdout} = await exec('/usr/bin/osascript', args, {timeout:5000}).catch(() => {
    throw new Error('无法确认 Codex 状态。Could not verify the running app.');
  });
  const pid = Number(stdout.trim());
  if (!Number.isInteger(pid) || pid < 0 || pid === 1 || !stdout.trim()) {
    throw new Error('请先保存工作并退出其他 Codex 窗口，然后重新应用。Quit other Codex instances and retry.');
  }
  return pid;
}

export async function prepareOriginalClient(executable, confirm, {
  inspect = originalClient, wait = sleep, signal, attempts = 60,
} = {}) {
  signal?.throwIfAborted();
  const pid = await inspect(executable);
  if (!await confirm(Boolean(pid))) return false;
  signal?.throwIfAborted();
  if (pid) {
    await inspect(executable, pid);
    for (let n = 0; n < attempts; n++) {
      await wait(500, undefined, {signal});
      const current = await inspect(executable);
      if (!current) return true;
      if (current !== pid) break;
    }
    throw new Error('Codex 尚未退出，已停止换肤。Codex is still running. No new instance was opened.');
  }
  if (await inspect(executable)) throw new Error('Codex 已打开，请重新应用。Codex was opened. Please retry.');
  return true;
}
