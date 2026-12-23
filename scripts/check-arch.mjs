import { checkMonorepoArchitecture } from './lib/arch-checks.mjs';
import { MONOREPO_ROOT } from './lib/courses.mjs';
import { MAX_PRODUCTION_FILE_LINES } from './fileSizeRatchet.mjs';

const PRINT_RATCHET = process.argv.includes('--print-ratchet');
const { courses, totalSourceFiles, oversized, violations } = checkMonorepoArchitecture(MONOREPO_ROOT);

if (PRINT_RATCHET) {
  console.log('export const FILE_SIZE_RATCHET = {');
  for (const [rel, lines] of [...oversized.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    console.log(`  '${rel}': ${lines},`);
  }
  console.log('};');
  process.exit(0);
}

if (violations.length > 0) {
  console.error(`linear-courses architecture violations (${violations.length}):`);
  for (const v of violations) console.error(`  - ${v}`);
  process.exit(1);
}

console.log(
  `linear-courses architecture check passed (${courses.length} courses, ${totalSourceFiles} source files, 0 boundary violations, 0 cycles, ${oversized.size} grandfathered >${MAX_PRODUCTION_FILE_LINES} LOC logic files, 0 wildcard exports, 0 broken doc links).`,
);
