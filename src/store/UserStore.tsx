import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { UserData, WordRecord } from '../types';

const STORAGE_KEY = 'wdea.userdata.v1';
const CURRENT_VERSION = 2;

export const emptyRecord = (): WordRecord => ({
  seen: false,
  mastered: false,
  favorite: false,
  wrongCount: 0,
  correctCount: 0,
  due: '',
  interval: 0,
  lastReviewed: '',
  dictationRight: 0,
  dictationWrong: 0,
  lastDictation: '',
});

export const emptyUserData = (): UserData => ({
  version: CURRENT_VERSION,
  words: {},
  dailyStats: {},
  streak: 0,
  lastStudyDate: '',
  quizTotal: 0,
  quizCorrect: 0,
  dictationTotal: 0,
  dictationCorrect: 0,
  readingCompleted: [],
  businessCompleted: [],
  favoriteSentences: [],
  voiceURI: '',
  createdAt: new Date().toISOString(),
});

export function todayKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDays(dateKey: string, days: number): string {
  const base = dateKey ? new Date(`${dateKey}T12:00:00`) : new Date();
  base.setDate(base.getDate() + days);
  return todayKey(base);
}

export function daysBetween(a: string, b: string): number {
  if (!a || !b) return 999;
  const da = new Date(`${a}T12:00:00`).getTime();
  const db = new Date(`${b}T12:00:00`).getTime();
  return Math.round((db - da) / 86400000);
}

const INTERVALS = [1, 3, 7, 14, 30, 60, 120];

function nextInterval(current: number): number {
  const i = INTERVALS.findIndex((v) => v > current);
  return INTERVALS[i === -1 ? INTERVALS.length - 1 : i];
}

function normalizeRecord(input: unknown): WordRecord {
  const r = (input ?? {}) as Partial<WordRecord>;
  return {
    seen: !!r.seen,
    mastered: !!r.mastered,
    favorite: !!r.favorite,
    wrongCount: Math.max(0, Number(r.wrongCount) || 0),
    correctCount: Math.max(0, Number(r.correctCount) || 0),
    due: typeof r.due === 'string' ? r.due : '',
    interval: Math.max(0, Number(r.interval) || 0),
    lastReviewed: typeof r.lastReviewed === 'string' ? r.lastReviewed : '',
    dictationRight: Math.max(0, Number(r.dictationRight) || 0),
    dictationWrong: Math.max(0, Number(r.dictationWrong) || 0),
    lastDictation: typeof r.lastDictation === 'string' ? r.lastDictation : '',
  };
}

export function normalizeUserData(input: unknown): UserData {
  const raw = (input ?? {}) as Partial<UserData>;
  const base = emptyUserData();
  const words: Record<string, WordRecord> = {};
  if (raw.words && typeof raw.words === 'object') {
    for (const [key, value] of Object.entries(raw.words)) {
      if (typeof key === 'string' && key.length < 200) words[key] = normalizeRecord(value);
    }
  }
  const dailyStats: Record<string, number> = {};
  if (raw.dailyStats && typeof raw.dailyStats === 'object') {
    for (const [key, value] of Object.entries(raw.dailyStats)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(key)) dailyStats[key] = Math.max(0, Number(value) || 0);
    }
  }
  const strArray = (v: unknown) => Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  return {
    version: CURRENT_VERSION,
    words,
    dailyStats,
    streak: Math.max(0, Number(raw.streak) || 0),
    lastStudyDate: typeof raw.lastStudyDate === 'string' ? raw.lastStudyDate : '',
    quizTotal: Math.max(0, Number(raw.quizTotal) || 0),
    quizCorrect: Math.max(0, Number(raw.quizCorrect) || 0),
    dictationTotal: Math.max(0, Number(raw.dictationTotal) || 0),
    dictationCorrect: Math.max(0, Number(raw.dictationCorrect) || 0),
    readingCompleted: strArray(raw.readingCompleted),
    businessCompleted: strArray(raw.businessCompleted),
    favoriteSentences: strArray(raw.favoriteSentences),
    voiceURI: typeof raw.voiceURI === 'string' ? raw.voiceURI : '',
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : base.createdAt,
  };
}

function mergeUserData(current: UserData, incoming: UserData): UserData {
  const words: Record<string, WordRecord> = { ...current.words };
  for (const [key, inc] of Object.entries(incoming.words)) {
    const cur = words[key] ?? emptyRecord();
    words[key] = {
      seen: cur.seen || inc.seen,
      mastered: cur.mastered || inc.mastered,
      favorite: cur.favorite || inc.favorite,
      wrongCount: Math.max(cur.wrongCount, inc.wrongCount),
      correctCount: Math.max(cur.correctCount, inc.correctCount),
      due: !cur.due ? inc.due : !inc.due ? cur.due : cur.due < inc.due ? cur.due : inc.due,
      interval: Math.max(cur.interval, inc.interval),
      lastReviewed: cur.lastReviewed > inc.lastReviewed ? cur.lastReviewed : inc.lastReviewed,
      dictationRight: Math.max(cur.dictationRight, inc.dictationRight),
      dictationWrong: Math.max(cur.dictationWrong, inc.dictationWrong),
      lastDictation: cur.lastDictation > inc.lastDictation ? cur.lastDictation : inc.lastDictation,
    };
  }
  const dailyStats = { ...current.dailyStats };
  for (const [key, value] of Object.entries(incoming.dailyStats)) dailyStats[key] = Math.max(dailyStats[key] ?? 0, value);
  const uniq = (a: string[], b: string[]) => Array.from(new Set([...a, ...b]));
  return {
    ...current,
    words,
    dailyStats,
    streak: Math.max(current.streak, incoming.streak),
    quizTotal: Math.max(current.quizTotal, incoming.quizTotal),
    quizCorrect: Math.max(current.quizCorrect, incoming.quizCorrect),
    dictationTotal: Math.max(current.dictationTotal, incoming.dictationTotal),
    dictationCorrect: Math.max(current.dictationCorrect, incoming.dictationCorrect),
    readingCompleted: uniq(current.readingCompleted, incoming.readingCompleted),
    businessCompleted: uniq(current.businessCompleted, incoming.businessCompleted),
    favoriteSentences: uniq(current.favoriteSentences, incoming.favoriteSentences),
    voiceURI: incoming.voiceURI || current.voiceURI,
  };
}

interface StoreValue {
  data: UserData;
  getRecord: (word: string) => WordRecord;
  recordStudy: (word: string) => void;
  toggleFavorite: (word: string) => void;
  setMastered: (word: string, value: boolean) => void;
  markReview: (word: string) => void;
  answer: (word: string, correct: boolean) => void;
  /** Dictation result: schedules review, keeps manual mastery untouched. */
  recordDictation: (word: string, correct: boolean) => void;
  toggleSentence: (id: string) => void;
  completeReading: (id: string) => void;
  completeBusiness: (id: string) => void;
  setVoiceURI: (uri: string) => void;
  exportJSON: () => string;
  importJSON: (json: string, mode: 'merge' | 'replace') => { ok: boolean; message: string };
  reset: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

function loadInitial(): UserData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyUserData();
    return normalizeUserData(JSON.parse(raw));
  } catch {
    return emptyUserData();
  }
}

export function UserStoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<UserData>(loadInitial);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Private browsing or quota limit: keep the session usable in memory.
    }
  }, [data]);

  const getRecord = useCallback((word: string) => data.words[word] ?? emptyRecord(), [data.words]);

  const recordStudy = useCallback((word: string) => {
    setData((prev) => {
      const today = todayKey();
      const rec = prev.words[word] ?? emptyRecord();
      const streak = prev.lastStudyDate === today
        ? prev.streak
        : daysBetween(prev.lastStudyDate, today) === 1 ? prev.streak + 1 : 1;
      return {
        ...prev,
        words: { ...prev.words, [word]: { ...rec, seen: true } },
        dailyStats: { ...prev.dailyStats, [today]: (prev.dailyStats[today] ?? 0) + 1 },
        streak,
        lastStudyDate: today,
      };
    });
  }, []);

  const toggleFavorite = useCallback((word: string) => {
    setData((prev) => {
      const rec = prev.words[word] ?? emptyRecord();
      return { ...prev, words: { ...prev.words, [word]: { ...rec, favorite: !rec.favorite, seen: true } } };
    });
  }, []);

  const setMastered = useCallback((word: string, value: boolean) => {
    setData((prev) => {
      const rec = prev.words[word] ?? emptyRecord();
      return {
        ...prev,
        words: {
          ...prev.words,
          [word]: {
            ...rec, seen: true, mastered: value,
            interval: value ? Math.max(rec.interval, 7) : 0,
            due: value ? addDays(todayKey(), Math.max(rec.interval, 7)) : todayKey(),
          },
        },
      };
    });
  }, []);

  const markReview = useCallback((word: string) => {
    setData((prev) => {
      const rec = prev.words[word] ?? emptyRecord();
      // A manual "review this later" flag must not erase a manual mastery mark
      // or count as a wrong answer.
      return {
        ...prev,
        words: {
          ...prev.words,
          [word]: { ...rec, seen: true, interval: 1, due: todayKey(), lastReviewed: todayKey() },
        },
      };
    });
  }, []);

  const answer = useCallback((word: string, correct: boolean) => {
    setData((prev) => {
      const today = todayKey();
      const rec = prev.words[word] ?? emptyRecord();
      let next: WordRecord;
      if (correct) {
        const currentIdx = INTERVALS.findIndex((v) => v > rec.interval);
        const idx = currentIdx === -1 ? INTERVALS.length - 1 : currentIdx;
        const correctCount = rec.correctCount + 1;        next = {
          ...rec,
          seen: true,
          correctCount,
          interval: INTERVALS[idx],
          due: addDays(today, INTERVALS[idx]),
          lastReviewed: today,
          mastered: rec.mastered || (correctCount >= 3 && rec.wrongCount === 0),
        };
      } else {
        next = {
          ...rec,
          seen: true,
          wrongCount: rec.wrongCount + 1,
          mastered: false,
          interval: 1,
          due: addDays(today, 1),
          lastReviewed: today,
        };
      }
      const streak = prev.lastStudyDate === today ? prev.streak : daysBetween(prev.lastStudyDate, today) === 1 ? prev.streak + 1 : 1;
      return {
        ...prev,
        words: { ...prev.words, [word]: next },
        quizTotal: prev.quizTotal + 1,
        quizCorrect: prev.quizCorrect + (correct ? 1 : 0),
        dailyStats: { ...prev.dailyStats, [today]: (prev.dailyStats[today] ?? 0) + 1 },
        streak,
        lastStudyDate: today,
      };
    });
  }, []);

  const recordDictation = useCallback((word: string, correct: boolean) => {
    setData((prev) => {
      const today = todayKey();
      const rec = prev.words[word] ?? emptyRecord();
      const interval = correct ? nextInterval(rec.interval) : 1;
      const next: WordRecord = correct
        ? {
          ...rec,
          seen: true,
          correctCount: rec.correctCount + 1,
          dictationRight: rec.dictationRight + 1,
          lastDictation: today,
          interval,
          due: addDays(today, interval),
          lastReviewed: today,
        }
        // mastered is intentionally left as-is: only the learner promotes a word.
        : {
          ...rec,
          seen: true,
          wrongCount: rec.wrongCount + 1,
          dictationWrong: rec.dictationWrong + 1,
          lastDictation: today,
          interval: 1,
          due: today,
          lastReviewed: today,
        };
      const streak = prev.lastStudyDate === today ? prev.streak : daysBetween(prev.lastStudyDate, today) === 1 ? prev.streak + 1 : 1;
      return {
        ...prev,
        words: { ...prev.words, [word]: next },
        dictationTotal: prev.dictationTotal + 1,
        dictationCorrect: prev.dictationCorrect + (correct ? 1 : 0),
        dailyStats: { ...prev.dailyStats, [today]: (prev.dailyStats[today] ?? 0) + 1 },
        streak,
        lastStudyDate: today,
      };
    });
  }, []);

  const toggleSentence = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      favoriteSentences: prev.favoriteSentences.includes(id)
        ? prev.favoriteSentences.filter((x) => x !== id)
        : [...prev.favoriteSentences, id],
    }));
  }, []);

  const completeReading = useCallback((id: string) => {
    setData((prev) => prev.readingCompleted.includes(id)
      ? prev
      : { ...prev, readingCompleted: [...prev.readingCompleted, id] });
  }, []);

  const completeBusiness = useCallback((id: string) => {
    setData((prev) => prev.businessCompleted.includes(id)
      ? prev
      : { ...prev, businessCompleted: [...prev.businessCompleted, id] });
  }, []);

  const setVoiceURI = useCallback((uri: string) => setData((prev) => ({ ...prev, voiceURI: uri })), []);

  const exportJSON = useCallback(() => JSON.stringify({
    app: 'windows-doors-english-academy',
    schema: 'user-data',
    exportedAt: new Date().toISOString(),
    data,
  }, null, 2), [data]);

  const importJSON = useCallback((json: string, mode: 'merge' | 'replace') => {
    try {
      const parsed = JSON.parse(json) as Record<string, unknown>;
      const rawData = parsed && typeof parsed === 'object' && 'data' in parsed ? parsed.data : parsed;
      if (!rawData || typeof rawData !== 'object') return { ok: false, message: '文件格式不正确：缺少数据对象。' };
      const obj = rawData as Record<string, unknown>;
      if (!obj.words || typeof obj.words !== 'object') return { ok: false, message: '文件格式不正确：缺少 words 学习记录字段。' };
      const incoming = normalizeUserData(rawData);
      setData((prev) => mode === 'replace' ? incoming : mergeUserData(prev, incoming));
      return { ok: true, message: mode === 'replace' ? '已用导入数据替换现有学习记录。' : '导入成功，已与现有学习记录合并。' };
    } catch {
      return { ok: false, message: '无法解析该 JSON 文件，请确认选择的是本平台导出的备份。' };
    }
  }, []);

  const reset = useCallback(() => setData(emptyUserData()), []);

  const value = useMemo<StoreValue>(() => ({
    data, getRecord, recordStudy, toggleFavorite, setMastered, markReview, answer, recordDictation,
    toggleSentence, completeReading, completeBusiness, setVoiceURI, exportJSON, importJSON, reset,
  }), [data, getRecord, recordStudy, toggleFavorite, setMastered, markReview, answer, recordDictation,
    toggleSentence, completeReading, completeBusiness, setVoiceURI, exportJSON, importJSON, reset]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useUserStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useUserStore must be used inside UserStoreProvider');
  return ctx;
}
