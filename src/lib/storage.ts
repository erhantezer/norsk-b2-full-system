export type AppProgress = {
  completedDays: Record<number, boolean>;
  knownExpressions: Record<string, boolean>;
  knownWords: Record<string, boolean>;
  writingTexts: Record<number, string>;
  speakingNotes: Record<number, string>;
  selfScores: Record<string, number>;
};

export const emptyProgress: AppProgress = {
  completedDays: {},
  knownExpressions: {},
  knownWords: {},
  writingTexts: {},
  speakingNotes: {},
  selfScores: {}
};

export const STORAGE_KEY = "norsk-b2-full-system-v3";
