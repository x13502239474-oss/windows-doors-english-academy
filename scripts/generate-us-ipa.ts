/**
 * Generate American IPA for the vocabulary from the CMU Pronouncing Dictionary.
 * The generated file is committed so the app has no runtime dictionary dependency.
 */
import { dictionary as cmuDictionary } from 'cmu-pronouncing-dictionary';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { vocab1 } from '../src/data/vocab-1';
import { vocab2 } from '../src/data/vocab-2';
import { vocab3 } from '../src/data/vocab-3';
import { vocab4 } from '../src/data/vocab-4';

const dict: Record<string, string> = cmuDictionary;

const VOWELS = new Set(['AA', 'AE', 'AH', 'AO', 'AW', 'AY', 'EH', 'ER', 'EY', 'IH', 'IY', 'OW', 'OY', 'UH', 'UW']);
const MAP: Record<string, string> = {
  AA: 'ɑ', AE: 'æ', AH: 'ʌ', AO: 'ɔ', AW: 'aʊ', AY: 'aɪ', EH: 'ɛ', ER: 'ɝ', EY: 'eɪ',
  IH: 'ɪ', IY: 'i', OW: 'oʊ', OY: 'ɔɪ', UH: 'ʊ', UW: 'u',
  B: 'b', CH: 'tʃ', D: 'd', DH: 'ð', F: 'f', G: 'ɡ', HH: 'h', JH: 'dʒ', K: 'k', L: 'l',
  M: 'm', N: 'n', NG: 'ŋ', P: 'p', R: 'ɹ', S: 's', SH: 'ʃ', T: 't', TH: 'θ', V: 'v',
  W: 'w', Y: 'j', Z: 'z', ZH: 'ʒ',
};

function arpabetToIpa(arpabet: string): string {
  const tokens = arpabet.trim().split(/\s+/).filter(Boolean);
  if (!tokens.length) return '';
  const pieces: { ipa: string; vowel: boolean; stress: string }[] = [];
  for (const token of tokens) {
    const match = token.match(/^([A-Z]+)([0-2])?$/);
    if (!match) continue;
    const [, base, digit] = match;
    const vowel = VOWELS.has(base);
    let ipa = MAP[base] ?? '';
    if (base === 'AH' && digit === '0') ipa = 'ə';
    else if (base === 'ER' && digit === '0') ipa = 'ɚ';
    pieces.push({ ipa, vowel, stress: digit === '1' ? 'ˈ' : digit === '2' ? 'ˌ' : '' });
  }
  // Place the stress mark before the onset consonant immediately before the vowel.
  for (let i = 0; i < pieces.length; i++) {
    if (!pieces[i].stress) continue;
    let target = i;
    while (target > 0 && !pieces[target - 1].vowel && !pieces[target - 1].stress) target--;
    pieces[target].ipa = pieces[i].stress + pieces[target].ipa;
  }
  return pieces.map((p) => p.ipa).join('');
}

function lookupWord(raw: string): string | null {
  const word = raw.toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, '');
  if (!word) return null;
  const entry = dict[word];
  if (!entry) return null;
  return arpabetToIpa(entry.split(/\s{2,}/)[0]);
}

function transcribe(term: string): string {
  const parts = term.split(/[\s/-]+/).filter(Boolean);
  if (!parts.length) return '';
  const ipa: string[] = [];
  for (const part of parts) {
    const value = lookupWord(part);
    if (!value) return '';
    ipa.push(value);
  }
  return `/${ipa.join(' ')}/`;
}

/**
 * Normalise British-style transcriptions to General American so a single accent
 * system is shown everywhere (e.g. ɜː → ɝ, ɒ → ɑ, əʊ → oʊ, silent (r) → r).
 */
function toGeneralAmerican(value: string): string {
  return value
    .replace(/ɜːr|ɜː|ɜ/g, 'ɝ')
    .replace(/əʊ/g, 'oʊ')
    .replace(/ɒ/g, 'ɑ')
    .replace(/ɑː/g, 'ɑ')
    .replace(/ɔː/g, 'ɔ')
    .replace(/iː/g, 'i')
    .replace(/uː/g, 'u')
    .replace(/ɪə/g, 'ɪr')
    .replace(/eə/g, 'ɛr')
    .replace(/ʊə/g, 'ʊr')
    .replace(/\(r\)/g, 'r')
    .replace(/ː/g, '');
}

const all = [...vocab1, ...vocab2, ...vocab3, ...vocab4];
const unique = Array.from(new Map(all.map((w) => [w.en, w])).values());
const manual: Record<string, string> = {
  Weatherstripping: '/ˈwɛðərˌstrɪpɪŋ/',
  '6063 Aluminum Alloy': '/ˌsɪksti ˈsɪksti ˈθriː əˈluːmɪnəm ˈælɔɪ/',
  'Annealed Glass': '/əˈniːld ɡlæs/',
  'Anodized Aluminum': '/ˈænədaɪzd əˈluːmɪnəm/',
  'Casement Hinge': '/ˈkeɪsmənt hɪndʒ/',
  'Casement Window': '/ˈkeɪsmənt ˈwɪndoʊ/',
  'Cremone Bolt': '/krɪˈmoʊn boʊlt/',
  'EPDM Gasket': '/ˌiː piː diː ˈɛm ˈɡæskət/',
  'Lamination Film': '/ˌlæməˈneɪʃən fɪlm/',
  'Light Transmittance': '/laɪt trænsˈmɪtəns/',
  'Mortise Lock': '/ˈmɔːrtɪs lɑːk/',
  'Mullion Profile': '/ˈmʌliən ˈproʊfaɪl/',
  'Multipoint Lock': '/ˈmʌltipɔɪnt lɑːk/',
  'Multipoint Locking System': '/ˈmʌltipɔɪnt ˈlɑːkɪŋ ˈsɪstəm/',
  'Openable Sash': '/ˈoʊpənəbəl sæʃ/',
  'Oriel Window': '/ˈɔːriəl ˈwɪndoʊ/',
  'Polysulfide Sealant': '/ˌpɑːliˈsʌlfaɪd ˈsiːlənt/',
  'PVB Interlayer': '/ˌpiː viː ˈbiː ˈɪntərleɪər/',
  'PVDF Coating': '/ˌpiː viː diː ˈɛf ˈkoʊtɪŋ/',
  'Self-Adhesive Weatherstrip': '/ˌsɛlf ədˈhiːsɪv ˈwɛðərstrɪp/',
  'Surface Pretreatment': '/ˈsɜːrfɪs ˌpriːˈtriːtmənt/',
  'Thermal Transmittance': '/ˈθɜːrməl trænsˈmɪtəns/',
  'Thumbturn Cylinder': '/ˈθʌmtɜːrn ˈsɪlɪndər/',
  'UPVC Profile': '/ˌjuː piː viː ˈsiː ˈproʊfaɪl/',
  'Visible Transmittance': '/ˈvɪzəbəl trænsˈmɪtəns/',
};
const generated: Record<string, string> = {};
const sources = { cmu: 0, existing: 0, manual: 0 };
const missing: string[] = [];
for (const word of unique) {
  const existing = (word.ipaUs ?? '').trim();
  const ipa = transcribe(word.en);
  if (ipa) { generated[word.en] = ipa; sources.cmu++; }
  else if (existing) { generated[word.en] = toGeneralAmerican(existing); sources.existing++; }
  else if (manual[word.en]) { generated[word.en] = toGeneralAmerican(manual[word.en]); sources.manual++; }
  else if (word.pos !== 'sentence' && word.pos !== 'phrase') missing.push(word.en);
}
const header = '// AUTO-GENERATED by scripts/generate-us-ipa.ts from the CMU Pronouncing Dictionary.\n// American English IPA only. Do not edit by hand.\n';
writeFileSync(resolve('src/data/usIpa.ts'), `${header}export const usIpa: Record<string, string> = ${JSON.stringify(generated, null, 2)};\n`);
console.log(JSON.stringify({ total: unique.length, ...sources, missing: missing.length }, null, 2));
if (missing.length) console.log('Missing:', missing.slice(0, 30).join(' | '));
