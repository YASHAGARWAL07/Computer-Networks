export type ConceptBlock = {
  title: string;
  body: string;
};

export type NoteQuestion = {
  question: string;
  answer: string;
};

export type NoteTable = {
  headers: string[];
  rows: string[][];
};

export type TopicNote = {
  definition: string;
  overview: string[];
  concepts: ConceptBlock[];
  working: string[];
  diagram: string[];
  diagramCaption: string;
  example: {
    title: string;
    body: string;
    code?: string;
  };
  table?: NoteTable;
  important: string[];
  questions: NoteQuestion[];
  summary: string;
};

export type TopicNoteMap = Record<string, TopicNote>;
