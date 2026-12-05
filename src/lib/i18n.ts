import { Language, LocalizedText } from '../types/store';

export interface LanguageOption {
  id: Language;
  label: string;
  shortLabel: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { id: 'fa', label: 'فارسی', shortLabel: 'فارسی' },
  { id: 'ps', label: 'پښتو', shortLabel: 'پښتو' },
  { id: 'en', label: 'English', shortLabel: 'EN' },
];

export function isRtlLanguage(lang: Language): boolean {
  return lang === 'fa' || lang === 'ps';
}

export function getLocalizedText(text: LocalizedText, lang: Language): string {
  if (lang === 'ps') {
    return text.ps || text.fa || text.en;
  }
  return text[lang];
}
