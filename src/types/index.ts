export interface Sentence {
  en: string;
  zh: string;
  ipa: string;
  tags: string[];
}

export interface DialogueLine {
  speaker: 'A' | 'B';
  en: string;
  zh: string;
  ipa: string;
}

export interface Dialogue {
  title: { en: string; zh: string };
  lines: DialogueLine[];
}

export interface VocabItem {
  en: string;
  zh: string;
  ipa: string;
  partOfSpeech: string;
}

export interface Topic {
  id: string;
  title: { en: string; zh: string };
  category: string;
  level: 'beginner' | 'intermediate';
  icon: string;
  sentences: Sentence[];
  dialogues: Dialogue[];
  vocabulary: VocabItem[];
  tips: { en: string; zh: string };
}

export interface Category {
  id: string;
  title: { en: string; zh: string };
  icon: string;
  color: string;
  gradient: string;
  description: { en: string; zh: string };
}
