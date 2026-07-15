import type { TopicNote } from "./types";
import type { StudyGuide } from "./study-guide";

export type DetailedQuestion = {
  question: string;
  answer: string[];
};

export type QuestionGroup = {
  id: string;
  title: string;
  description: string;
  questions: DetailedQuestion[];
};

type TopicIdentity = {
  title: string;
  description: string;
};

const numbered = (items: string[]) => items.map((item, index) => `${index + 1}. ${item}`).join(" ");
const labelled = (label: string, items: string[]) => `${label}: ${items.join("; ")}.`;

export function buildQuestionGroups(topic: TopicIdentity, note: TopicNote, guide: StudyGuide): QuestionGroup[] {
  const conceptSummary = note.concepts.map((concept) => `${concept.title}: ${concept.body}`);
  const workingSummary = numbered(note.working);

  return [
    {
      id: "faq",
      title: "Frequently Asked Questions",
      description: "Clarifications that resolve the most common conceptual doubts.",
      questions: [
        {
          question: `What is ${topic.title}?`,
          answer: [note.definition, note.overview[0]],
        },
        {
          question: `Why does ${topic.title} exist?`,
          answer: [guide.purpose, `A useful analogy is the following: ${guide.analogy}`],
        },
        {
          question: `How does ${topic.title} work in practice?`,
          answer: [`The mechanism follows this sequence: ${workingSummary}`, note.example.body],
        },
        {
          question: `What is commonly misunderstood about ${topic.title}?`,
          answer: guide.misconceptions,
        },
      ],
    },
    {
      id: "two-mark",
      title: "2-Mark Questions",
      description: "Short definitions, facts, and distinctions expected in direct answers.",
      questions: [
        {
          question: `Define ${topic.title}.`,
          answer: [note.definition],
        },
        {
          question: `State any two applications of ${topic.title}.`,
          answer: [numbered(guide.applications.slice(0, 2))],
        },
        {
          question: `Write any two important points about ${topic.title}.`,
          answer: [numbered(note.important.slice(0, 2))],
        },
        {
          question: `State one advantage and one limitation of ${topic.title}.`,
          answer: [`Advantage: ${guide.advantages[0]} Limitation: ${guide.limitations[0]}`],
        },
      ],
    },
    {
      id: "five-mark",
      title: "5-Mark Questions",
      description: "Focused explanations combining the definition, mechanism, and relevant examples.",
      questions: [
        {
          question: `Explain the working of ${topic.title} with a suitable example.`,
          answer: [note.definition, workingSummary, `${note.example.title}: ${note.example.body}`],
        },
        {
          question: `Discuss the advantages and limitations of ${topic.title}.`,
          answer: [labelled("Advantages", guide.advantages), labelled("Limitations", guide.limitations)],
        },
        {
          question: `Describe the main concepts associated with ${topic.title}.`,
          answer: conceptSummary,
        },
      ],
    },
    {
      id: "ten-mark",
      title: "10-Mark Questions",
      description: "Long-form answers organized in the sequence generally expected in university examinations.",
      questions: [
        {
          question: `Explain ${topic.title} in detail. Include its need, working, applications, advantages, and limitations.`,
          answer: [
            `Definition and scope: ${note.definition}`,
            `Need: ${guide.purpose}`,
            `Core concepts: ${conceptSummary.join(" ")}`,
            `Working mechanism: ${workingSummary}`,
            labelled("Applications", guide.applications),
            labelled("Advantages", guide.advantages),
            labelled("Limitations", guide.limitations),
            `Conclusion: ${note.summary}`,
          ],
        },
        {
          question: `Draw and explain the working sequence of ${topic.title}. Add important exam observations.`,
          answer: [
            `Diagram sequence: ${note.diagram.join(" → ")}.`,
            note.diagramCaption,
            `Explanation: ${workingSummary}`,
            labelled("Important observations", note.important),
          ],
        },
      ],
    },
    {
      id: "viva",
      title: "Viva Questions",
      description: "Compact oral questions that test terminology and immediate conceptual clarity.",
      questions: [
        {
          question: `What is the primary responsibility of ${topic.title}?`,
          answer: [topic.description],
        },
        {
          question: `Name the major parts or ideas within ${topic.title}.`,
          answer: [note.concepts.map((concept) => concept.title).join(", ") + "."],
        },
        {
          question: `Give one practical use of ${topic.title}.`,
          answer: [guide.applications[0]],
        },
        {
          question: `Mention one common mistake related to ${topic.title}.`,
          answer: [guide.misconceptions[0]],
        },
      ],
    },
    {
      id: "interview",
      title: "Interview Questions",
      description: "Mechanism-oriented questions connecting theory with implementation and troubleshooting.",
      questions: note.questions.map((item) => ({ question: item.question, answer: [item.answer] })),
    },
    {
      id: "previous-year",
      title: "Previous-Year Style Questions",
      description: "Questions written in the recurring structure used by university papers, without claiming a specific paper or year.",
      questions: [
        {
          question: `With a neat diagram, describe ${topic.title} and explain each stage of its operation.`,
          answer: [
            `Begin with the definition: ${note.definition}`,
            `Draw the sequence ${note.diagram.join(" → ")} and label every stage.`,
            `Explain the stages in order: ${workingSummary}`,
            `Finish with the example ${note.example.title.toLowerCase()}: ${note.example.body}`,
          ],
        },
        {
          question: `Write detailed notes on ${topic.title}, including uses, benefits, limitations, and common misconceptions.`,
          answer: [
            note.overview.join(" "),
            labelled("Uses", guide.applications),
            labelled("Benefits", guide.advantages),
            labelled("Limitations", guide.limitations),
            labelled("Common misconceptions", guide.misconceptions),
          ],
        },
      ],
    },
  ];
}
