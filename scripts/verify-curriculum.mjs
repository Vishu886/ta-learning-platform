import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "lib", "curriculum");

function countIds(file) {
  const t = fs.readFileSync(path.join(dir, file), "utf8");
  return (t.match(/^\s*id:/gm) || []).length;
}
function countCategory(file, cat) {
  const t = fs.readFileSync(path.join(dir, file), "utf8");
  const re = new RegExp(`category: "${cat}"`, "g");
  return (t.match(re) || []).length;
}
function countQuizzes(file) {
  const t = fs.readFileSync(path.join(dir, file), "utf8");
  return (t.match(/^\s*q:/gm) || []).length;
}

console.log({
  lessons: countIds("lessons.ts"),
  weeks: countIds("year-roadmap.ts"),
  knowledge: countIds("knowledge-notes.ts"),
  projects: countIds("projects.ts"),
  flashcards: countIds("flashcards.ts"),
  interview: countIds("interview-bank.ts"),
  quizQuestions: countQuizzes("lessons.ts"),
  unity: countCategory("interview-bank.ts", "unity"),
  unreal: countCategory("interview-bank.ts", "unreal"),
  technical_artist: countCategory("interview-bank.ts", "technical_artist"),
  hr: countCategory("interview-bank.ts", "hr"),
  shader: countCategory("interview-bank.ts", "shader"),
  behavioral: countCategory("interview-bank.ts", "behavioral"),
  files: fs.readdirSync(dir),
});
