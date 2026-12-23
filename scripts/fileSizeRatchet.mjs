/**
 * Shrink-only ceiling table for production logic/script files exceeding
 * `MAX_PRODUCTION_FILE_LINES` (600 LOC) in linear-courses.
 * Pure authored curriculum data under `courses/<slug>/src/lessonStudy/`,
 * `courses/<slug>/src/notebooks/`, and `courses/math/src/topics/`, plus
 * generated preview assets, are excluded from the logic ceiling.
 *
 * Re-seed with: `node scripts/check-arch.mjs --print-ratchet`
 */
export const MAX_PRODUCTION_FILE_LINES = 600;

export const FILE_SIZE_RATCHET = {};
