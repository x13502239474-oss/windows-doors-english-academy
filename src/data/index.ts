import type { CategoryKey, Vocabulary } from '../types';
import { vocab1 } from './vocab-1';
import { vocab2 } from './vocab-2';
import { vocab3 } from './vocab-3';
import { vocab4 } from './vocab-4';
import { usIpa } from './usIpa';

// 词库是静态内容，与用户学习数据完全分离。
// 更新词库文件不会触碰 localStorage 中的学习记录。
const seen = new Set<string>();
const rawVocabulary = [...vocab1, ...vocab2, ...vocab3, ...vocab4].filter((word) => {
  const key = word.en.trim().toLowerCase();
  if (!key || seen.has(key)) return false;
  seen.add(key);
  return true;
});

// The UI is American-English only: no British transcription exists in the data
// set any more. Every entry gets a General American IPA from the committed
// CMU-derived map. Sequential study must open on "A", so letter-initial terms
// come before numeric ones (e.g. "6063 Aluminum Alloy").
const firstCharRank = (text: string) => (/^[a-z]/i.test(text) ? 0 : 1);
export const compareHeadword = (a: string, b: string) =>
  firstCharRank(a) - firstCharRank(b)
  || a.localeCompare(b, 'en', { sensitivity: 'base' });

export const vocabulary: Vocabulary[] = rawVocabulary
  .map((word) => ({
    ...word,
    ipaUs: (usIpa[word.en] || word.ipaUs || '').trim(),
  }))
  .sort((a, b) => compareHeadword(a.en, b.en));

export const wordsByCategory = (category: CategoryKey) => vocabulary.filter((w) => w.category === category);

export const wordMap = new Map(vocabulary.map((w) => [w.en.toLowerCase(), w]));

export function findWord(name: string): Vocabulary | undefined {
  return wordMap.get(name.trim().toLowerCase());
}

export function resolveRelated(word: Vocabulary): Vocabulary[] {
  return word.related.map(findWord).filter((w): w is Vocabulary => !!w && w.en !== word.en);
}

/** American IPA when available; a sentence gets a reading hint instead of a fake transcription. */
export function displayIpa(word: Vocabulary): string {
  if (word.ipaUs) return word.ipaUs;
  return word.category === 'daily' ? '整句表达 · 美式朗读' : '美式音标待补充';
}

export function categoryCount(category: CategoryKey): number {
  return vocabulary.filter((w) => w.category === category).length;
}
