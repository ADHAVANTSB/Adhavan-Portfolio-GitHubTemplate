import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const source = fs.readFileSync(
  "C:/Users/AdhavanTSB/AppData/Local/Temp/opencode/adhavan-independent-backup/src/data/quiz-questions.ts",
  "utf8"
);
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const tmp = path.resolve("scripts/.quiz-tmp.mjs");
fs.writeFileSync(tmp, outputText);
const mod = await import(`file://${tmp.replace(/\\/g, "/")}?t=${Date.now()}`);
fs.unlinkSync(tmp);

const groups = {
  csharp: ["csharpQuestions", "C#"],
  dotnet: ["dotnetQuestions", ".NET"],
  aspnet: ["aspnetQuestions", "ASP.NET Core"],
  angular: ["angularQuestions", "Angular"],
  typescript: ["typescriptQuestions", "TypeScript"],
  sql: ["sqlQuestions", "SQL"],
  azure: ["azureQuestions", "Azure"],
  microservices: ["microservicesQuestions", "Microservices"],
  data: ["dataQuestions", "Data Engineering"],
};

let out = `// Adhavan's original quiz bank: 54 questions across 9 topics.\n`;
out += `// Generated from src/data/quiz-questions.ts in the earlier build.\n\n`;

for (const topic of mod.quizTopics) {
  const [exportName, label] = groups[topic.id];
  const questions = mod.quizQuestions
    .filter((q) => q.topic === topic.id)
    .map((q, index) => ({
      id: index + 1,
      topic: label,
      question: q.question,
      code: false,
      language: false,
      options: q.options.map((text) => ({ text, code: false })),
      answer: q.options[q.answer],
      explanation: { text: q.explanation, code: false },
    }));
  out += `export const ${exportName} = ${JSON.stringify(questions, null, 2)};\n\n`;
}

out += `export const adhavanQuizTopics = [\n`;
for (const topic of mod.quizTopics) {
  const [exportName, label] = groups[topic.id];
  out += `  {\n    key: ${JSON.stringify(topic.id)},\n    name: ${JSON.stringify(label)},\n    description: ${JSON.stringify(topic.description)},\n    questions: ${exportName},\n  },\n`;
}
out += `];\n`;

fs.writeFileSync(path.resolve("src/utils/adhavanQuizQuestions.js"), out);
console.log(
  `wrote ${mod.quizQuestions.length} questions across ${mod.quizTopics.length} topics`
);
