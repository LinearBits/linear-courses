import { checkCoursePractice } from '@linearbits/plugin-sdk/course-practice-checks';
import pack from '../dist/index.js';
import curriculum from '../dist/curriculum.js';
import { practice } from '../dist/practice.js';
import { practiceReferences as references } from '../dist/practiceReferences.js';

import review from '../dist/course-review.json' with { type: 'json' };

checkCoursePractice({ pack, curriculum, practice, references, review });
