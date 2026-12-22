// Shared by standalone banks, classroom homework and exam workspaces.
(() => {
  function shuffle(values) {
    const copy = [...values];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Prefer errors suggested by the actual operands. Keep both the display
  // position and the numerical rank variable, even for the same prompt.
  function numbers(value, {step = 1, min = 0, max = Infinity, count = 4,
                           mistakes = [], text = ''} = {}) {
    const answer = Number(value);
    const unit = Math.abs(step) || 1;
    const clean = x => Number(x.toFixed(6));
    const pool = new Set();
    function add(x) {
      if (!Number.isFinite(x)) return;
      x = clean(x);
      if (x !== clean(answer) && x >= min && x <= max) pool.add(x);
    }
    mistakes.forEach(add);
    const match = text.replace(/,/g, '').match(/(\d+) *([+×÷−-]) *(\d+)/);
    if (match) {
      const a = +match[1], b = +match[3], op = match[2];
      if (op === '×' && a * b === answer) {
        [a + b, answer - a, answer + b, answer - b, answer + a].forEach(add);
      } else if (op === '÷' && a / b === answer) {
        [b, a - b, answer + b, answer - b].forEach(add);
      } else if (op === '+' && a + b === answer) {
        [Math.abs(a - b), a + b - b % 10, a + b % 10].forEach(add);
      } else if (a - b === answer) {
        [a + b, a - b + b % 10, a - b % 10].forEach(add);
      }
    }
    const preferred = shuffle(pool);
    // Counting one group too many, regrouping and place-value errors.
    const place = 10 ** Math.max(0, Math.floor(Math.log10(Math.abs(answer) || 1)) - 1);
    for (const distance of [unit, 2*unit, 3*unit, 5*unit, place, 2*place, 10*place]) {
      if (distance > Math.max(5*unit, Math.abs(answer)*0.6)) continue;
      add(answer - distance);
      add(answer + distance);
    }
    const candidates = [...new Set([...preferred, ...shuffle(pool)])];
    const low = candidates.filter(x => x < answer);
    const high = candidates.filter(x => x > answer);
    const needed = count - 1;
    const least = Math.max(0, needed - high.length);
    const most = Math.min(needed, low.length);
    const below = least + Math.floor(Math.random() * (most - least + 1));
    return shuffle([String(value), ...low.slice(0, below).map(String),
                    ...high.slice(0, needed - below).map(String)]);
  }
  (typeof globalThis === "undefined" ? window : globalThis).AcornMaths = {shuffle, numbers};
})();
