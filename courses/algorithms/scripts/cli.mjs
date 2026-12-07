import { isMainModule, runJsonTrackCli } from '@linearbits/plugin-sdk/course-track-review';
import { withJsonOutputAliases } from '../../../scripts/lib/cli-helpers.mjs';
import { loadTrackReview } from './course-track-input.mjs';

if (isMainModule(import.meta.url)) {
  process.exitCode = runJsonTrackCli(loadTrackReview, withJsonOutputAliases(process.argv.slice(2)));
}
