import { checkMonorepoArchitecture } from './lib/arch-checks.mjs';
import { MONOREPO_ROOT } from './lib/courses.mjs';

const { courses, totalSourceFiles, violations } = checkMonorepoArchitecture(MONOREPO_ROOT);

if (violations.length > 0) {
  console.error(`linear-courses architecture violations (${violations.length}):`);
  for (const v of violations) console.error(`  - ${v}`);
  process.exit(1);
}

console.log(
  `linear-courses architecture check passed (${courses.length} courses, ${totalSourceFiles} source files, 0 boundary violations, 0 cycles, 0 broken doc links).`,
);
