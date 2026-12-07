import type { LinearPadPluginPack } from '@linearbits/plugin-sdk';
import { coursePracticeAnimations } from '@linearbits/plugin-sdk/course-practice';
import { practice } from './practice.js';
import { PACK_ID, PACK_VERSION } from './version.js';

const pack: LinearPadPluginPack = {
  id: PACK_ID,
  apiVersion: 1,
  problems: coursePracticeAnimations(practice),
  version: PACK_VERSION,
  displayName: 'Python (Micro)',
  trackSection: 'Programming languages',
};

export default pack;
