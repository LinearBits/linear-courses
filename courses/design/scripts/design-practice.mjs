import { checkpointContent, escapeHtml } from '@linearbits/plugin-sdk/course-review-content';

const text = (value) => `<p>${escapeHtml(value)}</p>`;
const list = (values) =>
  `<ul>${values.map((value) => `<li>${escapeHtml(value)}</li>`).join('')}</ul>`;
const section = (title, body) => `<section><h2>${escapeHtml(title)}</h2>${body}</section>`;
const details = (title, body) =>
  `<details><summary>${escapeHtml(title)}</summary><div>${body}</div></details>`;

function studioLink(appHref, param, itemId, label) {
  const url = new URL(appHref);
  url.searchParams.set(param, itemId);
  return `<p><a href="${escapeHtml(url)}">${escapeHtml(label)}</a></p>`;
}

function diagramPages(diagram) {
  return diagram.pages
    .map(({ tab, caption, nodes, edges, legend }) => {
      const labels = new Map(nodes.map(({ id, label }) => [id, label]));
      const cards = nodes
        .map(
          ({ label, lines }) =>
            `<article><strong>${escapeHtml(label)}</strong>${lines?.length ? list(lines) : ''}</article>`,
        )
        .join('');
      const connections = edges.map(({ from, to, label }) =>
        [`${labels.get(from)} → ${labels.get(to)}`, label].filter(Boolean).join(' · '),
      );
      return details(
        tab,
        text(caption) +
          `<div class="cards">${cards}</div>` +
          (connections.length ? list(connections) : '') +
          (legend?.length ? list(legend) : ''),
      );
    })
    .join('');
}

function jigsawContent({ prompt, pairs, traps = [], reveal }) {
  return (
    text(prompt) +
    pairs.map(({ clue, answer, why }) => details(clue, text(answer) + text(why))).join('') +
    traps.map(({ label, whyNot }) => details(label, text(whyNot))).join('') +
    details(
      'Solution insight',
      text(reveal.headline) +
        (reveal.code ? `<pre><code>${escapeHtml(reveal.code.join('\n'))}</code></pre>` : '') +
        (reveal.complexity ? text(reveal.complexity) : ''),
    )
  );
}

function mermaidContent({ pages }) {
  return pages
    .map(({ tab, caption, source }) =>
      details(tab, text(caption) + `<pre><code>${escapeHtml(source)}</code></pre>`),
    )
    .join('');
}

function memoryContent({
  recognitionCue,
  invariant,
  anchor,
  moves,
  pitfall,
  edgeChecks,
  complexity,
  story,
}) {
  return (
    text(recognitionCue) +
    `<p><strong>${escapeHtml(anchor)}</strong></p>` +
    text(invariant) +
    list(moves) +
    text(pitfall) +
    list(edgeChecks) +
    text(complexity) +
    (story ? text(story) : '')
  );
}

export function designPracticeRenderer({
  diagrams,
  mermaids,
  jigsaws,
  memoryCards,
  rooms,
  quizzes,
  animations,
  review,
}) {
  const references = new Map(
    review.problems.map(({ id, animationIds, similarIds }) => [
      id,
      { animationId: animationIds[0], similarIds },
    ]),
  );
  return ({ item, itemLink, appHref }) => {
    const reference = references.get(item.id);
    const animationId = reference?.animationId ?? item.id;
    const similarIds = reference?.similarIds ?? [];
    const diagram = diagrams[animationId];
    const blueprints = mermaids[animationId];
    const jigsaw = jigsaws[animationId];
    const memoryCard = memoryCards[item.id];
    const room = rooms[animationId];
    const questions = quizzes[animations[animationId]];
    if (!diagram || !blueprints || !jigsaw || !questions || !room) {
      throw new Error(`Design rehearsal assets are incomplete for ${item.id}`);
    }
    return [
      section(
        'Animation',
        studioLink(appHref, 'anim', item.id, 'Play the replay in Learn'),
      ),
      section('Design diagrams', diagramPages(diagram)),
      section('Mermaid blueprints', mermaidContent(blueprints)),
      section('Design jigsaw', jigsawContent(jigsaw)),
      memoryCard ? section('Memory card', memoryContent(memoryCard)) : '',
      section(
        'Memory Room',
        text(room.turn) + studioLink(appHref, 'memroom', item.id, 'Open the room in Learn'),
      ),
      section('Practice quiz', checkpointContent({ questions, passPct: 100 })),
      similarIds.length
        ? section(
            'Similar problems',
            `<ul>${similarIds.map((id) => `<li>${itemLink(id)}</li>`).join('')}</ul>`,
          )
        : '',
    ].join('');
  };
}
