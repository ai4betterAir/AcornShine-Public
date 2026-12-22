import { tutorHints } from './shine-tutor.js?v=gk1';

const pretty = (value) => value.toLocaleString('en-AU', { maximumFractionDigits: 5 });
function numberWork(text, answer) {
  let m = text.match(/^(\d+) ÷ (\d+) rounded to the nearest whole number/);
  if (m) {
    const a = +m[1],
      b = +m[2],
      low = Math.floor(a / b),
      rest = a % b;
    return {
      think: 'Which two multiples of ' + b + ' sit either side of ' + pretty(a) + '?',
      hint: 'Multiply an estimate by ' + b + '. Compare the two gaps. If they match, round up.',
      steps: [
        b + ' × ' + low + ' = ' + pretty(low * b) + '.',
        b + ' × ' + (low + 1) + ' = ' + pretty((low + 1) * b) + '.',
        'The gaps are ' +
          pretty(rest) +
          ' and ' +
          pretty(b - rest) +
          '. ' +
          (rest === 0
            ? 'The first multiple is exact.'
            : rest * 2 === b
              ? 'Halfway rounds up.'
              : 'The smaller gap is ' + pretty(Math.min(rest, b - rest)) + '.') +
          ' Choose ' +
          answer +
          '.',
      ],
    };
  }
  m = text.match(/^(\d+\.\d\d) ([×÷]) (\d+\.\d) rounded to two decimal places/);
  if (m) {
    const a = +m[1].replace('.', ''),
      b = +m[3].replace('.', ''),
      times = m[2] === '×';
    const exact = times ? ((a * b) / 1000).toFixed(3) : (Math.floor((100 * a) / b) / 1000).toFixed(3);
    return {
      think: 'What is the place value of the third digit after the decimal point?',
      hint: 'Work out at least three decimal places. If the third digit is 5 or more, round up.',
      steps: [
        times ? a + ' × ' + b + ' = ' + pretty(a * b) + '.' : m[1] + ' ÷ ' + m[3] + ' = ' + pretty(a / 10) + ' ÷ ' + b + '.',
        times ? 'Restore three decimal places to get ' + exact + '.' : 'The first three decimal places give ' + exact + '…',
        'The thousandths digit is ' +
          exact.at(-1) +
          '. ' +
          (+exact.at(-1) >= 5 ? 'Round up' : 'Keep the hundredths digit') +
          ' to get ' +
          answer +
          '.',
      ],
    };
  }
  m = text.match(/^Round (\d+) to the nearest 100\./);
  if (m) {
    const n = +m[1],
      a = n - (n % 100);
    return {
      think: 'Which hundreds are on either side of ' + pretty(n) + '?',
      hint: 'Compare the last two digits with 50.',
      steps: [
        'Start at ' + pretty(a) + ' and end at ' + pretty(a + 100) + '.',
        'The halfway point is ' + pretty(a + 50) + '.',
        pretty(n) + (n >= a + 50 ? ' is at or above' : ' is below') + ' that point, so round to ' + pretty(+answer) + '.',
      ],
    };
  }
  m = text.match(/^(?:What is )?(\d+) ([+×÷−-]) (\d+)(?:\s*=)?\s*\??$/i);
  if (m) {
    const a = +m[1],
      op = m[2],
      b = +m[3];
    const working = globalThis.practiceWorking?.(text, answer);
    if (!working) return;
    if (op === '÷')
      return {
        think: 'How many groups of ' + b + ' make ' + pretty(a) + '?',
        hint: 'Use multiplication to undo division.',
        steps: ['Write ' + b + ' × □ = ' + pretty(a) + '.', 'The missing factor is ' + answer + '.', working],
      };
    const part = b > 10 && b % 10 ? b - (b % 10) : Math.floor(b / 2);
    const sign = op === '-' ? '−' : op;
    const action = op === '×' ? 'multiply by' : op === '+' ? 'add' : 'subtract';
    const fn = (x, y) => (op === '×' ? x * y : op === '+' ? x + y : x - y);
    return {
      think: 'How could you split ' + b + ' into two easier parts?',
      hint: 'Try ' + part + ' and ' + (b - part) + '. First ' + action + ' ' + part + '.',
      steps: [
        'Split ' + b + ' into ' + part + ' and ' + (b - part) + '.',
        pretty(a) + ' ' + sign + ' ' + part + ' = ' + pretty(fn(a, part)) + '.',
        (op === '×'
          ? pretty(fn(a, part)) + ' + ' + pretty(a * (b - part))
          : pretty(fn(a, part)) + ' ' + sign + ' ' + (b - part)) +
          ' = ' +
          answer +
          '.',
      ],
    };
  }
  m = text.match(/^Find (\d+)% of (\d+)/);
  if (m)
    return {
      think: 'A percentage is a fraction with which denominator?',
      hint: 'Divide by 100, then multiply by ' + m[1] + '.',
      steps: [
        m[1] + '% means ' + m[1] + ' out of 100.',
        '1% of ' + m[2] + ' is ' + +m[2] / 100 + '.',
        m[1] + ' × ' + +m[2] / 100 + ' = ' + answer + '.',
      ],
    };
  m = text.match(/^(\d+)\/(\d+) ([+×]) (\d+)\/(\d+) =/);
  if (m) {
    const [a, b, c, d] = [+m[1], +m[2], +m[4], +m[5]],
      plus = m[3] === '+';
    return {
      think: plus ? 'Can you make both denominators the same?' : 'Which two numbers are on top?',
      hint: plus ? 'Try a common denominator of ' + b * d + '.' : 'Multiply across the top and then across the bottom.',
      steps: plus
        ? [
            'Write equivalent fractions over ' + b * d + '.',
            a * d + '/' + b * d + ' + ' + c * b + '/' + b * d + ' = ' + (a * d + c * b) + '/' + b * d + '.',
            'In simplest form this is ' + answer + '.',
          ]
        : [
            'Multiply numerators to get ' + a * c + '.',
            'Multiply denominators to get ' + b * d + '.',
            'Simplify ' + a * c + '/' + b * d + ' to ' + answer + '.',
          ],
    };
  }
  m = text.match(/^(?:How many dots\?|Count the dots\.)/);
  if (m)
    return {
      think: 'Where will you begin counting?',
      hint: 'Touch each dot once, starting at the left.',
      steps: [
        'Point to the first dot and say one.',
        'Count along the row. ' + Array.from({ length: +answer }, (_, i) => i + 1).join(', ') + '.',
        'The last number tells the total.',
      ],
    };
}

export function guidance(q, subject, year, topic) {
  if(q.markId&&q.answer==null){const [think,hint]=tutorHints(subject,year);return {think,hint}}
  const answer = q.choices[q.answer],
    text = q.text;
  const specific = subject === 'Maths' && numberWork(text, answer);
  if (specific) return specific;
  const [first, second] = tutorHints(subject, year);
  const reason = String(q.explanation || q.hint || '')
    .replace(/\s*Correct answer:.*$/i, '')
    .trim();
  const key = topic.split(' · ').at(-1);
  let think = first,
    hint = second;
  if (subject === 'Maths') {
    think = 'Think about ' + key.toLowerCase() + '. Which details matter here?';
    if (/angle|triangle/i.test(text)) think = 'What do you know about the sides or angles of this shape?';
    if (/\bcm ×/.test(text)) think = 'How many cubes would fit in one layer?';
    if (/\btime|o’clock|past/.test(text)) think = 'Which part shows the hour and which shows the minutes?';
    const tip = String(q.hint || '').trim();
    if (tip && tip.length < 180 && !tip.toLowerCase().includes(answer.toLowerCase()) && !/[=]/.test(tip)) hint = tip;
  } else if (subject === 'English') {
    if (q.passage && q.topic.startsWith('reading')) {
      think = 'Which line in “' + key + '” gives you evidence?';
      hint = 'Find a key word from the question. Read the sentence before and after it.';
    } else if (q.topic.startsWith('spelling')) {
      think = 'Look for a familiar sound or word part.';
      hint = text.includes('reverse')
        ? 'Read from right to left. Compare one letter at a time.'
        : 'Compare the gap with the same position in the word list.';
    } else {
      think = 'Read the whole sentence aloud. What does the question ask you to notice?';
      hint = q.hint || second;
    }
  } else if (subject === 'Science') {
    think = 'What could you observe or test about ' + key.toLowerCase() + '?';
    hint = 'Try a prediction for each answer. Which one fits all the details in the question?';
  } else {
    think = 'Which clue helps you most with ' + key.toLowerCase() + '?';
    hint = q.hint || second;
  }
  let evidence = reason || hint;
  if (subject === 'Science' && reason.startsWith(answer + ' — '))
    evidence = 'The key feature is “' + reason.slice(answer.length + 3).replace(/\.$/, '') + '”.';
  return {
    think,
    hint,
    steps: [
      think,
      evidence,
      subject === 'English' && q.passage
        ? 'Read the passage again. Check how “' + answer + '” fits the text.'
        : subject === 'Maths'
          ? 'Check your result against the question. Does ' + answer + ' make sense?'
          : 'Compare “' + answer + '” with the other choices. Which clue rules them out?',
    ],
  };
}
