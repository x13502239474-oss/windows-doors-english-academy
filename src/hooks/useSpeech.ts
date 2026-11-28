import { useCallback, useEffect, useMemo, useState } from 'react';

const US_PREFERRED_NAMES = [
  'Google US English', 'Microsoft Aria', 'Microsoft Jenny', 'Microsoft Zira',
  'Samantha', 'Alex', 'Ava', 'Allison', 'Ava (Premium)', 'Ava (Enhanced)',
];

const isUsVoice = (voice: SpeechSynthesisVoice) => /^en[-_]us$/i.test(voice.lang.replace('_', '-'));

/**
 * American-English-only speech helper.
 *
 * We deliberately never fall back to en-GB (or another English accent). If the
 * device exposes no en-US voice, the caller gets a clear error instead of
 * silently pronouncing words with a British voice.
 */
export function useSpeech(voiceURI?: string) {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [error, setError] = useState('');
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (!supported) {
      setError('当前浏览器不支持语音合成，发音功能不可用。');
      return;
    }
    const load = () => {
      try {
        const list = window.speechSynthesis.getVoices();
        if (list.length) setVoices(list);
      } catch {
        // Some browsers throw while the voice list is still loading.
      }
    };
    load();
    window.speechSynthesis.addEventListener('voiceschanged', load);
    // iOS Safari can populate voices a little later than the first paint.
    const timers = [400, 1200, 2400].map((ms) => window.setTimeout(load, ms));
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', load);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [supported]);

  const usVoices = useMemo(
    () => voices.filter(isUsVoice).sort((a, b) => Number(b.localService) - Number(a.localService)),
    [voices],
  );

  const stop = useCallback(() => {
    if (!supported) return;
    try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
    setSpeaking(false);
  }, [supported]);

  const speak = useCallback((text: string, rate = 0.92) => {
    if (!supported || !text.trim()) {
      setError(supported ? '没有可朗读的内容。' : '当前浏览器不支持语音合成，发音功能不可用。');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const available = window.speechSynthesis.getVoices().filter(isUsVoice);
      if (!available.length) {
        setSpeaking(false);
        setError('未检测到美式英语语音。请在系统设置中安装 en-US 语音包，或换用已安装美式语音的浏览器。');
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      utterance.pitch = 1;
      const selected = available.find((v) => v.voiceURI === voiceURI)
        ?? US_PREFERRED_NAMES.map((name) => available.find((v) => v.name.includes(name))).find(Boolean)
        ?? available.find((v) => v.localService)
        ?? available[0];
      utterance.voice = selected;
      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = (event) => {
        setSpeaking(false);
        if (event.error !== 'interrupted' && event.error !== 'canceled') {
          setError('美式语音播放失败，请检查系统语音设置后重试。');
        }
      };
      setError('');
      window.speechSynthesis.speak(utterance);
    } catch {
      setError('美式语音播放失败，请检查浏览器语音支持。');
      setSpeaking(false);
    }
  }, [supported, voiceURI]);

  useEffect(() => () => {
    try { if (supported) window.speechSynthesis.cancel(); } catch { /* ignore */ }
  }, [supported]);

  return { speak, stop, voices: usVoices, supported, error, speaking, hasUsVoice: usVoices.length > 0 };
}
