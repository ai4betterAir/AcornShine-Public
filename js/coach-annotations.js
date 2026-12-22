// Logical lines follow Enter/Return, not device-dependent visual wrapping.
const labels = { spelling: 'Spelling', grammar: 'Grammar', punctuation: 'Punctuation', other: 'Other' };
const node = (tag, style, content) => {
  const el = document.createElement(tag);
  if (style) el.className = style;
  if (content !== undefined) el.textContent = content;
  return el;
};
function chip(kind) {
  const badge = node('span', 'wa-tag wa-' + kind, labels[kind]);
  return badge;
}
export function editsFor(text, items = []) {
  const seen = new Set();
  const edits = [];
  for (const item of items) {
    const start = Number.isInteger(item.start) ? item.start : text.indexOf(item.quote);
    const valid = start >= 0 && text.slice(start, start + item.quote.length) === item.quote;
    if (text && !valid) continue;
    const kind = Object.hasOwn(labels, item.category) ? item.category : 'other';
    const key = JSON.stringify([start, item.quote, kind, item.try_this]);
    if (seen.has(key)) continue;
    seen.add(key);
    edits.push({
      ...item,
      kind,
      start,
      end: start + item.quote.length,
      line: valid ? text.slice(0, start).split('\n').length : null,
    });
  }
  return edits.sort((a, b) => a.start - b.start);
}
export function annotated(text, items) {
  const root = node('div', 'wa');
  const edits = editsFor(text, items);
  const legend = node('div', 'wa-legend');
  for (const kind of Object.keys(labels)) legend.append(chip(kind));
  const heading = node('h3', '', 'Your writing');
  const body = node('div', 'wa-original');
  const targets = new Map();
  const list = node('div', 'wa-list');
  const count = new Map();
  for (const edit of edits) {
    const section = node('section', 'wa-fix');
    const pos = edit.line ? 'Line ' + edit.line : 'Edit ' + (targets.size + 1);
    const n = (count.get(pos) || 0) + 1;
    count.set(pos, n);
    section.tabIndex = -1;
    const row = node('div', 'wa-row');
    row.append(node('strong', '', pos + (n > 1 ? ' · edit ' + n : '')), chip(edit.kind));
    const before = node('p', 'wa-before');
    before.append(node('strong', '', 'You wrote '), document.createTextNode('“' + edit.quote + '”'));
    const after = node('p', 'wa-after');
    after.append(node('strong', '', 'You could write '), document.createTextNode('“' + edit.try_this + '”'));
    section.append(row, before, after, node('p', 'wa-why', edit.issue));
    list.append(section);
    targets.set(edit, section);
  }
  if (text) {
    // Combine compatible, exact edits locally. Leave conflicting alternatives separate.
    const lines = text.split('\n');
    let start = 0;
    for (const [index, line] of lines.entries()) {
      const group = edits.filter((e) => e.line === index + 1);
      if (
        group.length &&
        !group.some((e, i) => e.end > start + line.length || (i > 0 && e.start < group[i - 1].end))
      ) {
        let revised = line;
        for (const e of [...group].reverse())
          revised = revised.slice(0, e.start - start) + e.try_this + revised.slice(e.end - start);
        if (revised !== line) {
          const preview = node('details', 'wa-preview');
          preview.open = line.length < 260;
          preview.append(node('summary', '', 'One way to write line ' + (index + 1)), node('p', '', revised));
          targets.get(group.at(-1)).after(preview);
        }
      }
      start += line.length + 1;
    }
    let cursor = 0;
    // Break overlaps into separate spans so no part of the original is duplicated.
    const points = [...new Set([0, text.length, ...edits.flatMap((e) => [e.start, e.end])])].sort((a, b) => a - b);
    for (const end of points) {
      if (end <= cursor) continue;
      const slice = text.slice(cursor, end);
      const matches = edits.filter((e) => e.start <= cursor && e.end >= end);
      if (!matches.length) body.append(document.createTextNode(slice));
      else {
        const edit = matches[0];
        const mark = node('mark', 'wa-' + edit.kind, slice);
        mark.setAttribute('role', 'button');
        mark.tabIndex = 0;
        mark.setAttribute(
          'aria-label',
          labels[edit.kind] + ', line ' + edit.line + ': ' + slice + '. Show suggestion',
        );
        mark.onclick = () => {
          const target = targets.get(edit);
          target.focus({ preventScroll: true });
          target.scrollIntoView({ block: 'center' });
        };
        mark.onkeydown = (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            mark.click();
          }
        };
        body.append(mark);
      }
      cursor = end;
    }
    root.append(heading, legend, body);
  }
  const hint = edits.length
    ? text
      ? 'Select a highlight to see its suggestion. Line numbers follow your own line breaks.'
      : 'Only the saved excerpts are available.'
    : 'No specific edits were identified. Read your writing aloud for a final check.';
  root.append(node('p', 'wa-help', hint));
  return { root, list, edits };
}
export function addAnnotations(host, f, text, comment) {
  const { root, list, edits } = annotated(text || '', f.suggestions);
  host.append(root);
  if (f.omitted)
    host.append(node('p', 'wa-help', 'Some suggestions did not match the original words and were left out.'));
  host.append(node('h3', '', 'Coach’s comment'), node('p', 'wa-comment', comment));
  if (edits.length) host.append(node('h3', '', 'Line-by-line suggestions'), list);
}
export function annotationLines(text, items) {
  return editsFor(text || '', items).flatMap((e, i) => [
    (e.line ? 'Line ' + e.line : 'Edit ' + (i + 1)) + ' · ' + labels[e.kind],
    'You wrote “' + e.quote + '”',
    'You could write “' + e.try_this + '”',
    e.issue,
    '',
  ]);
}
