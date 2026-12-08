import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { Script } from "node:vm";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFileSync(join(root, file), "utf8");
const lesson = read("ort-python-lesson-8.html");
const guide = read("ort-python-guide-8.html");
const slides = read("ort-python-slides-8.html");
const hub = read("ort-courses.html");

function parseInlineScripts(html, file) {
  const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((match) => match[1].trim())
    .filter(Boolean);
  scripts.forEach((script, index) =>
    assert.doesNotThrow(() => new Script(script), `${file} script ${index + 1} should parse`),
  );
}

assert.ok(hub.includes("שיפור מנהל המשימות, בדיקות, דמו וסיכום"));
assert.ok(lesson.includes('href="ort-python-guide-8.html">מערך מדריך</a>'));
assert.ok(slides.includes('href="ort-python-guide-8.html">מערך מדריך</a>'));

for (const required of [
  "מסלול המפגש",
  "נקודת פתיחה · מנהל המשימות ממפגש 7",
  "מסלול א׳ · מספור",
  "מסלול ב׳ · סימון הושלם",
  "מסלול ג׳ · מחיקה",
  "שלוש בדיקות חובה",
  "בדיקת רגרסיה",
  "דמו של 60–90 שניות",
]) assert.ok(lesson.includes(required), `lesson missing: ${required}`);

for (const required of [
  "חלוקת זמן · 75 דקות",
  "פתרון מלא לדוגמה · מנהל משימות",
  "הסבר מפורט של הפתרון",
  "מקרי בדיקה לפתרון",
  "טעויות נפוצות",
  "תמיכה לתלמידים מתקשים",
  "העמקה למהירים",
]) assert.ok(guide.includes(required), `guide missing: ${required}`);

for (const time of ["0–5", "5–15", "15–25", "25–50", "50–60", "60–72", "72–75"]) {
  assert.ok(guide.includes(time), `guide missing time allocation: ${time}`);
}

const slideCount = (slides.match(/class="slide(?: |")/g) || []).length;
const noteCount = (slides.match(/class="notes"/g) || []).length;
assert.equal(slideCount, 12);
assert.equal(noteCount, slideCount);
assert.ok(slides.includes('id="counter">1 / 12'));
assert.ok(slides.includes("5 פתיחה · 10 הרצת בסיס · 10 הדגמה · 25 מימוש"));

const solutionMatch = guide.match(/id="solution"[\s\S]*?<pre class="code"><code>([\s\S]*?)<\/code><\/pre>/);
assert.ok(solutionMatch, "instructor solution code should exist");
const solution = solutionMatch[1]
  .replaceAll("&lt;", "<")
  .replaceAll("&gt;", ">")
  .replaceAll("&amp;", "&");

const run = spawnSync("python3", ["-c", solution], {
  input: ["2", "1", "להכין שיעורים", "1", "לתרגל", "2", "3", "1", "3", "1", "4", "2", "2", "abc", "5", ""].join("\n"),
  encoding: "utf8",
});
assert.equal(run.status, 0, run.stderr);
for (const output of [
  "אין משימות ברשימה",
  "1. להכין שיעורים",
  "2. לתרגל",
  "המשימה כבר מסומנת כהושלמה",
  "נמחקה המשימה: לתרגל",
  "יש לבחור מספר בין 1 ל־5",
  "להתראות",
]) assert.ok(run.stdout.includes(output), `solution output missing: ${output}`);

parseInlineScripts(lesson, "ort-python-lesson-8.html");
parseInlineScripts(slides, "ort-python-slides-8.html");
