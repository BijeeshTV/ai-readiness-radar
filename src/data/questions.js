export const questions = [
  {
    id: 1,
    text: "What is Generative AI?",
    options: [
      { text: "AI that strictly analyzes numerical data and creates charts", isCorrect: false },
      { text: "AI capable of creating new content like text, images, or code based on patterns it learned", isCorrect: true },
      { text: "A traditional search engine that retrieves existing articles", isCorrect: false },
      { text: "Hardware used to sequence genetic material", isCorrect: false },
    ],
  },
  {
    id: 2,
    text: "What is a 'prompt' in the context of tools like ChatGPT?",
    options: [
      { text: "A notification that the software requires an update", isCorrect: false },
      { text: "The speed at which the AI generates a response", isCorrect: false },
      { text: "The input or instructions provided by the user to guide the AI's output", isCorrect: true },
      { text: "A warning message about potential errors", isCorrect: false },
    ],
  },
  {
    id: 3,
    text: "What does it mean when an AI 'hallucinates'?",
    options: [
      { text: "The AI becomes self-aware", isCorrect: false },
      { text: "The AI relies on a webcam to see the user", isCorrect: false },
      { text: "The AI generates plausible-sounding but factually incorrect or nonsensical information", isCorrect: true },
      { text: "The AI creates psychedelic images automatically", isCorrect: false },
    ],
  },
  {
    id: 4,
    text: "Which of the following is a recommended best practice when using public AI tools for work?",
    options: [
      { text: "Enter confidential client data to get the most specific answers", isCorrect: false },
      { text: "Blindly copy-paste the output into professional documents", isCorrect: false },
      { text: "Avoid sharing sensitive/proprietary information and always verify the output", isCorrect: true },
      { text: "Let the AI make final business decisions automatically", isCorrect: false },
    ],
  },
  {
    id: 5,
    text: "What is a Large Language Model (LLM)?",
    options: [
      { text: "A massive dictionary stored on a hard drive", isCorrect: false },
      { text: "A neural network trained on vast amounts of text data to understand and generate human language", isCorrect: true },
      { text: "A rule-based grammar checker like traditional spell-check", isCorrect: false },
      { text: "A model that only translates between English and Spanish", isCorrect: false },
    ],
  },
  {
    id: 6,
    text: "How should AI be viewed in a professional workflow?",
    options: [
      { text: "As an infallible expert that replaces the need for human judgment", isCorrect: false },
      { text: "As an intern or co-pilot that can draft, brainstorm, and assist, but requires human review", isCorrect: true },
      { text: "As a threat that should be entirely avoided", isCorrect: false },
      { text: "As a database for securely storing company secrets", isCorrect: false },
    ],
  },
  {
    id: 7,
    text: "What is a key difference between traditional software programming and modern Machine Learning?",
    options: [
      { text: "Traditional software learns from data; ML requires explicit step-by-step rules", isCorrect: false },
      { text: "Traditional software relies on explicit rules written by humans; ML learns patterns from data", isCorrect: true },
      { text: "There is no difference; they are just different marketing terms", isCorrect: false },
      { text: "Machine learning only works on hardware from before 2010", isCorrect: false },
    ],
  },
  {
    id: 8,
    text: "Why might an AI model exhibit bias in its responses?",
    options: [
      { text: "Because the AI intentionally decides to be unfair", isCorrect: false },
      { text: "Because the training data it learned from contained human biases", isCorrect: true },
      { text: "Because the computer hardware is malfunctioning", isCorrect: false },
      { text: "Because the prompt was typed too quickly", isCorrect: false },
    ],
  },
  {
    id: 9,
    text: "What is 'iterative prompting'?",
    options: [
      { text: "Asking the same question repeatedly until the AI crashes", isCorrect: false },
      { text: "Refining and adjusting your prompts based on the AI's previous responses to get a better result", isCorrect: true },
      { text: "Writing a prompt that is exactly 10 lines long", isCorrect: false },
      { text: "Prompting the AI using only images", isCorrect: false },
    ],
  },
  {
    id: 10,
    text: "When evaluating an AI's output for an important task, what is the most critical step?",
    options: [
      { text: "Checking if the response is formatted nicely", isCorrect: false },
      { text: "Applying critical thinking and fact-checking the claims against reliable sources", isCorrect: true },
      { text: "Ensuring the AI replied in less than 2 seconds", isCorrect: false },
      { text: "Assuming it is correct because AI has read the entire internet", isCorrect: false },
    ],
  },
];

export const getLiteracyLevel = (score) => {
  if (score >= 8) {
    return {
      level: "Leader",
      description: "Excellent work! You have an advanced comprehension of AI concepts and strategic thinking.",
      color: "var(--color-success)",
    };
  } else if (score >= 5) {
    return {
      level: "Practitioner",
      description: "Great job! You have a solid understanding of AI concepts and how to use them safely.",
      color: "var(--color-warning)",
    };
  } else {
    return {
      level: "Beginner",
      description: "Good start! You are just beginning your AI journey. Keep exploring and learning!",
      color: "var(--color-info)",
    };
  }
};
