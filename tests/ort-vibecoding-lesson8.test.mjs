import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { Script } from "node:vm";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFileSync(join(root, file), "utf8");
const lesson = read("ort-vibecoding-lesson-8.html");
const slides = read("ort-vibecoding-slides-8.html");
const hub = read("ort-courses.html");

function parseInlineScripts(html, file) {
  const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((match) => match[1].trim())
    .filter(Boolean);
  assert.ok(scripts.length, `${file} should contain an inline script`);
  scripts.forEach((script, index) =>
    assert.doesNotThrow(() => new Script(script), `${file} script ${index + 1} should parse`),
  );
}

assert.ok(hub.includes('href="ort-vibecoding-lesson-8.html"'));
assert.ok(hub.includes("שאלון מסכם + Showcase"));
assert.equal((lesson.match(/data-title=/g) || []).length, 6, "student page should have six focused stages");
assert.ok(lesson.includes("NotebookLM"), "NotebookLM question and feedback should remain");
assert.ok(lesson.includes("הוא נשען על המקורות והמסמכים שאנחנו מעלים"));
assert.equal((lesson.match(/\{id:'q\d+'/g) || []).length, 10, "quiz should have exactly 10 closed questions");
assert.ok(lesson.includes("state.quizSubmitted=true"), "feedback must be gated by submission");
assert.ok(lesson.includes("radio.disabled=!!state.quizSubmitted"), "submitted answers should lock");
assert.ok(lesson.includes("התשובה הנכונה:"), "incorrect responses should reveal the correct answer after submission");
assert.ok(lesson.includes("מפת שליטה לפי תחומים"), "student should receive domain-level feedback");
assert.ok(lesson.includes("חלק מהתלמידים יציגו במליאה"), "student page should set a realistic plenary showcase expectation");
assert.ok(!lesson.includes("75 דקות"), "student page should not expose instructor timing");

const slideCount = (slides.match(/class="slide(?: |")/g) || []).length;
const noteCount = (slides.match(/class="notes"/g) || []).length;
assert.equal(slideCount, 18, "instructor deck should have 18 slides");
assert.equal(noteCount, slideCount, "every slide should have instructor notes");
assert.ok(slides.includes("3–18"));
assert.ok(slides.includes("18–30"));
assert.ok(slides.includes("40–65"));
assert.ok(slides.includes("5 תוצרים מקבלים במה"));
assert.ok(slides.includes("NotebookLM וגרסה 2"));
assert.ok(slides.indexOf("השאלון נסגר") < slides.indexOf("משוב 1/5"), "general answers should follow quiz closure");
assert.ok(slides.indexOf("משוב 5/5") < slides.indexOf("Showcase Spotlight"), "general feedback should precede showcase");

parseInlineScripts(lesson, "ort-vibecoding-lesson-8.html");
parseInlineScripts(slides, "ort-vibecoding-slides-8.html");
