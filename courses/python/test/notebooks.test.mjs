import assert from 'node:assert/strict';
import test from 'node:test';
import { lessonNotebooks } from '../dist/notebooks.js';

// Mirrors the host notebook gate (web/src/lib/content/notebookSkin.test.ts) so a pack catches a
// layout break before Linear Pad does.
test('every notebook stays within the host notebook invariants', () => {
  for (const [id, notebook] of Object.entries(lessonNotebooks)) {
    const at = (part) => `${id} ${part}`;
    const examples = notebook.definition?.examples ?? [];
    assert.ok(notebook.definition?.keyword?.trim(), at('definition.keyword'));
    assert.ok(examples.length >= 1 && examples.length <= 4, at('definition.examples 1–4'));

    const lines = notebook.anatomy?.lines ?? [];
    assert.ok(notebook.anatomy?.title?.trim() && notebook.anatomy?.caption?.trim(), at('anatomy title/caption'));
    assert.ok(lines.length >= 1 && lines.length <= 8, at(`anatomy.lines ${lines.length} (max 8)`));
    assert.ok(lines.filter((line) => line.note).length >= 2, at('anatomy needs 2+ notes'));

    const questions = notebook.quiz?.questions ?? [];
    assert.equal(questions.length, 3, at('quiz.questions'));
    for (const question of questions) {
      assert.equal(question.choices.length, 4, at(`quiz "${question.prompt}" choices`));
      assert.ok(question.answerIndex >= 0 && question.answerIndex < 4, at(`quiz "${question.prompt}" answerIndex`));
      assert.ok(question.explanation?.trim(), at(`quiz "${question.prompt}" explanation`));
      // QuizChoiceLabel splits "headline — detail" before reveal; ensure every
      // choice stays distinguishable before selection.
      const preRevealHeadlines = question.choices.map((choice) => choice.split(/\s+[—–]\s+/)[0].trim());
      assert.equal(
        new Set(preRevealHeadlines).size,
        preRevealHeadlines.length,
        at(`quiz "${question.prompt}" has duplicate pre-reveal headlines: ${preRevealHeadlines.join(', ')}`),
      );
    }
    assert.ok(new Set(questions.map((question) => question.answerIndex)).size > 1, at('quiz answer positions vary'));

    const panels = notebook.comic?.panels ?? [];
    assert.ok(notebook.comic?.title?.trim(), at('comic.title'));
    assert.deepEqual(panels.map((panel) => panel.speaker), ['a', 'b'], at('comic panels a then b'));
    assert.notEqual(panels[0].bubble.trim(), panels[1].bubble.trim(), at('distinct comic bubbles'));
    for (const panel of panels) {
      assert.ok(panel.bubble.trim() && panel.code.trim() && panel.output.trim(), at('comic panel fields'));
    }

    if (notebook.nestedCircles) {
      assert.equal(notebook.nestedCircles.chain.length, 2, at('nestedCircles.chain'));
      assert.ok(notebook.nestedCircles.outer.trim() && notebook.nestedCircles.aside.trim(), at('nestedCircles'));
    }
    if (notebook.verbFlow) {
      assert.equal(notebook.verbFlow.verbs.length, 3, at('verbFlow.verbs'));
      assert.ok(notebook.verbFlow.output.trim(), at('verbFlow.output'));
    }
  }
});
