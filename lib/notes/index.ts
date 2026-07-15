import { unitOneNotes } from "./unit-1";
import { unitTwoNotes } from "./unit-2";
import { unitThreeNotes } from "./unit-3";
import { unitFourNotes } from "./unit-4";
import type { TopicNoteMap } from "./types";
export { getStudyGuide } from "./study-guide";
export { buildQuestionGroups } from "./questions";
export type { QuestionGroup, DetailedQuestion } from "./questions";

export const topicNotes: TopicNoteMap = {
  ...unitOneNotes,
  ...unitTwoNotes,
  ...unitThreeNotes,
  ...unitFourNotes,
};

export function getTopicNote(slug: string) {
  return topicNotes[slug];
}
