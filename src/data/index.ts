import type { CategoryKey, Vocabulary } from '../types';
import { vocab1 } from './vocab-1';
import { vocab2 } from './vocab-2';
import { vocab3 } from './vocab-3';
import { vocab4 } from './vocab-4';

// 词库是静态内容，与用户学习数据完全分离。
// 更新词库文件不会触碰 localStorage 中的学习记录。
const seen = new Set<string>();
export const vocabulary: Vocabulary[] = [...vocab1, ...vocab2, ...vocab3, ...vocab4].filter((word) => {
  const key = word.en.trim().toLowerCase();
  if (!key || seen.has(key)) return false;
  seen.add(key);
  return true;
});

export const wordsByCategory = (category: CategoryKey) => vocabulary.filter((w) => w.category === category);

export const wordMap = new Map(vocabulary.map((w) => [w.en.toLowerCase(), w]));

export function findWord(name: string): Vocabulary | undefined {
  return wordMap.get(name.trim().toLowerCase());
}

export function resolveRelated(word: Vocabulary): Vocabulary[] {
  return word.related.map(findWord).filter((w): w is Vocabulary => !!w && w.en !== word.en);
}

export function categoryCount(category: CategoryKey): number {
  return vocabulary.filter((w) => w.category === category).length;
}
