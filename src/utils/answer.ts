import type { Vocabulary } from '../types';

/**
 * Answer checking for dictation.
 *
 * Rules (deliberately forgiving, never silently lenient):
 *  - trim, collapse inner whitespace, ignore case
 *  - treat hyphen / space / apostrophe variants as the same answer,
 *    so "thermal-break", "thermal break" and "thermalbreak" all pass
 *  - a genuine misspelling is reported with the correct spelling
 */

export type VerdictStatus = 'correct' | 'close' | 'wrong' | 'revealed';

export interface Verdict {
  status: VerdictStatus;
  /** 1-based position of the first differing letter, for "only one letter off". */
  firstDiff: number;
  expected: string;
}

export function normalizeAnswer(input: string): string {
  return input
    .normalize('NFKC')
    .replace(/[’‘´`]/g, "'")
    .replace(/[‐‑‒–—]/g, '-')
    .replace(/\s+/g, ' ')
    .replace(/^[\s.,;:!?"'()[\]{}]+/, '')
    .replace(/[\s.,;:!?"'()[\]{}]+$/, '')
    .trim()
    .toLowerCase();
}

/** Letters only: used to tolerate hyphen/space differences in trade terms. */
export function tight(input: string): string {
  return normalizeAnswer(input).replace(/[\s'-]/g, '');
}

export function acceptableAnswers(word: Vocabulary): string[] {
  const base = normalizeAnswer(word.en);
  const list = new Set<string>([base, base.replace(/-/g, ' '), base.replace(/-/g, '')]);
  if (base.includes(' / ')) list.add(base.replace(' / ', ' '));
  if (base.startsWith('the ')) list.add(base.slice(4));
  return [...list];
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length || !b.length) return Math.max(a.length, b.length);
  if (Math.abs(a.length - b.length) > 3) return 99;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(
        prev[j] + 1,
        cur[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    prev = cur;
  }
  return prev[b.length];
}

function firstDiffIndex(a: string, b: string): number {
  const max = Math.max(a.length, b.length);
  for (let i = 0; i < max; i++) {
    if (a[i] !== b[i]) {
      // Report a letter position, not a raw character offset (spaces/hyphens).
      return (a.slice(0, i).match(/[a-z0-9]/gi) || []).length + 1;
    }
  }
  return 0;
}

export function judgeAnswer(input: string, word: Vocabulary): Verdict {
  const typed = normalizeAnswer(input);
  const expected = normalizeAnswer(word.en);
  if (typed && (acceptableAnswers(word).includes(typed) || tight(typed) === tight(expected))) {
    return { status: 'correct', firstDiff: 0, expected: word.en };
  }
  const distance = typed ? levenshtein(typed, expected) : 99;
  // One or two slip-ups on a short word reads as "so close", not "random".
  const tolerance = expected.length <= 5 ? 1 : expected.length <= 12 ? 2 : 3;
  return {
    status: distance <= tolerance ? 'close' : 'wrong',
    firstDiff: typed ? firstDiffIndex(typed, expected) : 0,
    expected: word.en,
  };
}

/** Progressively reveal the answer: first letter → + last letter → first half. */
export function buildHint(word: Vocabulary, level: number): { mask: string; letters: number } {
  const chars = [...word.en];
  const positions = chars.map((c, i) => ({ c, i })).filter((x) => /[a-z0-9]/i.test(x.c)).map((x) => x.i);
  const reveal = new Set<number>();
  if (positions.length) reveal.add(positions[0]);
  if (level >= 2 && positions.length > 1) reveal.add(positions[positions.length - 1]);
  if (level >= 3) positions.slice(0, Math.ceil(positions.length / 2)).forEach((i) => reveal.add(i));
  const mask = chars
    .map((c, i) => (reveal.has(i) ? c : /[a-z0-9]/i.test(c) ? '_' : c))
    .join('');
  return { mask, letters: positions.length };
}
