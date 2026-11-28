import { useCallback, useEffect, useMemo, useState } from 'react';

const PREFERRED_NAMES = ['Google UK English Female', 'Google US English', 'Daniel', 'Samantha', 'Microsoft Aria', 'Microsoft Zira', 'Karen', 'Moira', 'Alex'];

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
        // Some browsers throw while voices are still loading.
      }
    };
    load();
    window.speechSynthesis.addEventListener('voiceschanged', load);
    const timer = window.setTimeout(load, 800);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', load);
      window.clearTimeout(timer);
    };
  }, [supported]);

  const englishVoices = useMemo(
    () => voices.filter((v) => /^en([-_]|$)/i.test(v.lang)),
    [voices],
  );

  const stop = useCallback(() => {
    if (!supported) return;
    try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
    setSpeaking(false);
  }, [supported]);

  const speak = useCallback((text: string, lang: 'en-GB' | 'en-US' = 'en-GB', rate = 0.92) => {
    if (!supported || !text.trim()) {
      setError('当前浏览器不支持语音合成或内容为空。');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = rate;
      utterance.pitch = 1;
      const pool = englishVoices.length ? englishVoices : voices;
      const selected = pool.find((v) => v.voiceURI === voiceURI)
        ?? pool.find((v) => v.lang.replace('_', '-').toLowerCase() === lang.toLowerCase())
        ?? PREFERRED_NAMES.map((name) => pool.find((v) => v.name.includes(name))).find(Boolean)
        ?? pool.find((v) => /^en/i.test(v.lang));
      if (selected) utterance.voice = selected;
      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = (event) => {
        setSpeaking(false);
        if (event.error !== 'interrupted' && event.error !== 'canceled') {
          setError('语音播放失败，请检查系统语音设置或选择其他语音。');
        }
      };
      setError('');
      window.speechSynthesis.speak(utterance);
    } catch {
      setError('语音播放失败，请检查浏览器语音支持。');
      setSpeaking(false);
    }
  }, [supported, voices, englishVoices, voiceURI]);

  useEffect(() => () => { try { if (supported) window.speechSynthesis.cancel(); } catch { /* ignore */ } }, [supported]);

  return { speak, stop, voices: englishVoices.length ? englishVoices : voices, supported, error, speaking };
}
