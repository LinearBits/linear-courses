import { runJsonTrackCourseCli } from '../../../scripts/lib/cli-helpers.mjs';
import { loadTrackReview } from './course-track-input.mjs';

runJsonTrackCourseCli(import.meta.url, loadTrackReview);
