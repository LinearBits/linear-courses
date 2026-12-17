import type { LinearPadPluginPack } from '@linearbits/sdk/plugin';
import { coursePracticeAnimations } from '@linearbits/sdk/course-practice';
import { practice } from './practice.js';
import { PACK_ID, PACK_VERSION } from './version.js';

const pack: LinearPadPluginPack = {
  id: PACK_ID,
  apiVersion: 1,
  problems: coursePracticeAnimations(practice),
  version: PACK_VERSION,
  displayName: 'Python',
  trackSection: 'Programming languages',
};

export default pack;
