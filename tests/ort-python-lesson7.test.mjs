import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { Script } from "node:vm";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFileSync(join(root, file), "utf8");
const lesson = read("ort-python-lesson-7.html");
const guide = read("ort-python-guide-7.html");
const slides = read("ort-python-slides-7.html");
const guideMarkdown = read("ort-python-guide-7.md");
const nextLesson = read("ort-python-lesson-8.html");
const nextSlides = read("ort-python-slides-8.html");
const hub = read("ort-courses.html");

function parseInlineScripts(html, file) {
  const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((match) => match[1].trim())
    .filter(Boolean);
  scripts.forEach((script, index) =>
    assert.doesNotThrow(() => new Script(script), `${file} script ${index + 1} should parse`),
  );
}

assert.ok(hub.includes('<h3>חזרה משולבת</h3>'));
assert.ok(lesson.includes('href="ort-python-guide-7.html">מערך מדריך</a>'));
assert.ok(slides.includes('href="ort-python-guide-7.html">מערך מדריך</a>'));

for (const id of ["exercise-1", "exercise-2", "exercise-3", "exercise-4"]) {
  assert.ok(lesson.includes(`id="${id}"`), `missing student exercise: ${id}`);
  assert.ok(guide.includes(`id="${id}"`), `missing instructor exercise: ${id}`);
}

for (const concept of ["input", "int", "if / elif / else", "for", "while", "רשימה", "return"]) {
  assert.ok(lesson.includes(concept), `lesson should review ${concept}`);
}

for (const topic of [
  "קלט, פלט ומשתנים",
  "חישובים וסוגי נתונים",
  "תנאים",
  "לולאות",
  "רשימות",
  "פונקציות",
]) {
  assert.ok(lesson.includes(topic), `lesson missing review topic: ${topic}`);
  assert.ok(guide.includes(topic), `guide missing review topic: ${topic}`);
}

assert.ok(lesson.indexOf("חלק א׳ · חזרה על הנושאים") < lesson.indexOf('id="exercise-1"'));
assert.ok(guide.indexOf("חזרה על נושאי מפגשים 1–6") < guide.indexOf('id="exercise-1"'));
assert.ok(slides.indexOf("חלק א׳ · חזרה עם דוגמאות") < slides.indexOf("חלק ב׳ · תרגיל 1"));
assert.ok((lesson.match(/<pre class="code">/g) || []).length >= 10);
assert.ok((guide.match(/<pre class="code">/g) || []).length >= 10);

for (const required of [
  "חלוקת זמן · 75 דקות",
  "פתרון מלא והסבר",
  "רמזים וטעויות נפוצות",
  "תמיכה לתלמידים מתקשים",
  "העמקה לתלמידים מהירים",
  "חבילת מעבר למפגש 8",
]) assert.ok(guide.includes(required), `guide missing: ${required}`);

for (const time of ["0–5", "5–25", "25–33", "33–43", "43–55", "55–70", "70–75"]) {
  assert.ok(guide.includes(time), `guide missing time allocation: ${time}`);
}

const slideCount = (slides.match(/class="slide(?: |")/g) || []).length;
const noteCount = (slides.match(/class="notes"/g) || []).length;
assert.equal(slideCount, 14);
assert.equal(noteCount, slideCount);
assert.ok(slides.includes('id="counter">1 / 14'));
assert.ok(slides.includes("תרגיל 1 · 8 דקות"));
assert.ok(slides.includes("תרגיל 4 · 15 דקות"));

for (const required of [
  'print("סכום:", total)',
  '"10" * 2',
  '"1010"',
  "while count &lt;= 3",
  "הדגמה חיה על מסך המדריך",
  "להעתיק את שלד הקוד",
]) {
  assert.ok(
    guide.includes(required) || guideMarkdown.includes(required),
    `lesson 7 feedback fix missing: ${required}`,
  );
}
assert.ok(lesson.includes("סכום 330, 3 ציונים עוברים וממוצע 66.0"));

assert.ok(nextLesson.includes("פותחים את מנהל המשימות או תרגיל אחר ששמרנו"));
assert.ok(nextLesson.includes("השיפור שבחרתי"));
assert.ok(nextSlides.includes("ממשיכים מהקוד של מפגש 7"));
assert.ok(nextSlides.includes("שיפור אחד שעובד"));

parseInlineScripts(lesson, "ort-python-lesson-7.html");
parseInlineScripts(slides, "ort-python-slides-7.html");
parseInlineScripts(nextLesson, "ort-python-lesson-8.html");
parseInlineScripts(nextSlides, "ort-python-slides-8.html");
