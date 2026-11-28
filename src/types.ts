// ---------------------------------------------------------------------------
// Shared domain types. Data files and UI both import from here.
// 词库数据与用户学习数据严格分离：Vocabulary 是只读内容，UserData 才写入本地存储。
// ---------------------------------------------------------------------------

export type CategoryKey =
  | 'products'
  | 'profiles'
  | 'sealing'
  | 'hardware'
  | 'glass'
  | 'performance'
  | 'manufacturing'
  | 'installation'
  | 'specs'
  | 'business'
  | 'daily';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export interface Vocabulary {
  /** Unique English headword / phrase; used as the stable id. */
  en: string;
  /** General American phonetic transcription, filled from src/data/usIpa.ts. */
  ipaUs?: string;
  /** Part of speech: n. / v. / adj. / phrase / abbr. */
  pos: string;
  /** Concise Chinese meaning, separated by ；if multiple. */
  cn: string;
  /** Plain, simple English explanation (one sentence). */
  enDef: string;
  /** Professional context explanation in Chinese, 1-2 sentences. */
  context: string;
  /** Realistic industry example sentence in English. */
  example: string;
  /** Chinese translation of the example sentence. */
  exampleCn: string;
  category: CategoryKey;
  difficulty: Difficulty;
  /** English headwords of related terms (must exist in the dictionary). */
  related: string[];
}

export interface CategoryMeta {
  key: CategoryKey;
  en: string;
  cn: string;
  description: string;
  code: string;
}

export interface KnowledgeTerm {
  en: string;
  cn: string;
  note: string;
}

export type DiagramKind =
  | 'window'
  | 'profile'
  | 'gasket'
  | 'glass'
  | 'hardware'
  | 'thermal'
  | 'acoustic'
  | 'process'
  | 'installation'
  | 'testing'
  | 'finish'
  | 'drainage'
  | 'energy';

export interface KnowledgeSection {
  heading: string;
  headingEn?: string;
  /** Paragraphs separated by \n\n. Plain text with 「」 for terms is fine. */
  body: string;
  terms?: KnowledgeTerm[];
  diagram?: DiagramKind;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  titleEn: string;
  category: string;
  summary: string;
  readMinutes: number;
  sections: KnowledgeSection[];
  relatedWords: string[];
  relatedArticles: string[];
}

export interface ReadingParagraph {
  en: string;
  cn: string;
  /** term -> short Chinese gloss; clickable in the English text */
  highlights: Record<string, string>;
}

export interface ReadingQuestion {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface ReadingMaterial {
  id: string;
  title: string;
  titleCn: string;
  type: string;
  level: Difficulty;
  paragraphs: ReadingParagraph[];
  keySentences: { en: string; cn: string; note: string }[];
  quiz: ReadingQuestion[];
  relatedWords: string[];
}

export interface BusinessLine {
  speaker: 'Seller' | 'Buyer';
  en: string;
  cn: string;
}

export interface BusinessScenario {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  dialogue: BusinessLine[];
  keyExpressions: { en: string; cn: string; note: string }[];
  relatedWords: string[];
  template: string;
  templateCn: string;
}

// ----------------------------- user data ----------------------------------

export interface WordRecord {
  seen: boolean;
  mastered: boolean;
  favorite: boolean;
  wrongCount: number;
  correctCount: number;
  /** ISO date string YYYY-MM-DD; empty if never scheduled. */
  due: string;
  /** Simplified spaced-repetition interval in days. */
  interval: number;
  lastReviewed: string;
  /** Dictation-specific counters (Chinese prompt → typed English). */
  dictationRight: number;
  dictationWrong: number;
  lastDictation: string;
}

export interface UserData {
  version: number;
  words: Record<string, WordRecord>;
  dailyStats: Record<string, number>;
  streak: number;
  lastStudyDate: string;
  quizTotal: number;
  quizCorrect: number;
  /** Cumulative dictation counters, kept separate from multiple-choice stats. */
  dictationTotal: number;
  dictationCorrect: number;
  readingCompleted: string[];
  businessCompleted: string[];
  favoriteSentences: string[];
  voiceURI: string;
  createdAt: string;
}

export type QuizMode = 'en-cn' | 'cn-en' | 'spelling' | 'listening';

export interface QuizResult {
  word: string;
  correct: boolean;
  answer: string;
  expected: string;
}
