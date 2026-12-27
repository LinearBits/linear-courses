import { existsSync } from 'node:fs';
import { join } from 'node:path';

export function javaTool(tool) {
  const home = process.env.JAVA_HOME;
  const candidates = [
    ...(home ? [join(home, 'bin', tool)] : []),
    `/opt/homebrew/opt/openjdk/bin/${tool}`,
    `/usr/local/opt/openjdk/bin/${tool}`,
  ];
  return candidates.find((candidate) => existsSync(candidate)) ?? tool;
}
