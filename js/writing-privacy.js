// Check the same patterns as writing-feedback before a student locks a response.
// This runs locally. The server independently enforces its own privacy checks.
const rules = [
  ['an email address', /[\w.+-]+@[\w.-]+/iu],
  ['a website link', /(?:https?:\/\/|www\.)\S+/iu],
  ['a phone number or long number', /(?:\+?\d[ .()-]*){8,}/iu],
  ['a street address', /\b\d{1,5} [\p{L} '-]+ (?:street|road|avenue|lane|drive|crescent|rd|st|ave)\b/iu],
  ['an introduction that may identify someone', /\b(?:my (?:full |real )?name is|my school is|i live at|i attend|my address is|call me on)\s+/iu],
];

export function privacyIssue(text) {
  for (const [reason, pattern] of rules) {
    const match = text.match(pattern);
    if (match) {
      const line = text.slice(0, match.index).split('\n').length;
      return { reason, line, start:match.index, end:match.index + match[0].length };
    }
  }
  return null;
}

export function describeIssue(issue) {
  return 'Check line ' + issue.line + ' for ' + issue.reason +
    '. Remove private details or use made-up descriptions, even in a story.';
}
