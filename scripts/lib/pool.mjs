import { spawn } from 'node:child_process';

/**
 * Runs `worker` over `items` with at most `concurrency` active tasks and
 * returns results in input order.
 */
export async function runPool(items, concurrency, worker) {
  const limit = Math.max(1, Math.min(concurrency, items.length || 1));
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: limit }, async () => {
      while (next < items.length) {
        const index = next++;
        results[index] = await worker(items[index], index);
      }
    }),
  );
  return results;
}

/**
 * Spawns a command, capturing stdout and stderr so concurrent runs can emit
 * output atomically in deterministic order.
 */
export function runCommand(command, args, options = {}) {
  const { input, timeoutMs, ...spawnOptions } = options;
  const hasInput = input !== undefined;
  return new Promise((resolve) => {
    const child = spawn(command, args, {
      ...spawnOptions,
      stdio: [hasInput ? 'pipe' : 'ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      resolve(result);
    };
    const timer = timeoutMs
      ? setTimeout(() => {
          child.kill('SIGKILL');
        }, timeoutMs)
      : null;
    child.stdout.on('data', (chunk) => {
      stdout += chunk;
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk;
    });
    child.on('error', (error) => finish({ status: null, stdout, stderr, error }));
    child.on('close', (status) => finish({ status, stdout, stderr, error: null }));
    if (hasInput) {
      child.stdin.on('error', () => {});
      child.stdin.end(input);
    }
  });
}
