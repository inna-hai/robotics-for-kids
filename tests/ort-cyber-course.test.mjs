import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { Script } from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

function read(file) {
  return readFileSync(join(root, file), "utf8");
}

function assertIncludes(source, needle, message = `Missing ${needle}`) {
  assert.ok(source.includes(needle), message);
}

function assertInlineScriptsParse(file) {
  const html = read(file);
  const scripts = [
    ...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi),
  ]
    .map((match) => match[1].trim())
    .filter(Boolean);
  assert.ok(
    scripts.length > 0,
    `${file} should include inline runtime scripts`,
  );
  scripts.forEach((script, index) => {
    assert.doesNotThrow(
      () => new Script(script),
      `${file} inline script ${index + 1} should parse`,
    );
  });
}

const courseHome = read("ort-courses.html");
assert.ok(
  existsSync(join(root, "ort-cyber-lesson-1.html")),
  "ort-cyber lesson 1 should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-slides-1.html")),
  "ort-cyber slides 1 should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-lesson-2.html")),
  "ort-cyber lesson 2 should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-slides-2.html")),
  "ort-cyber slides 2 should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-lesson-3.html")),
  "ort-cyber lesson 3 should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-slides-3.html")),
  "ort-cyber slides 3 should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-phishing-sim.html")),
  "ORT phishing simulation should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-lesson-4.html")),
  "ort-cyber lesson 4 should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-slides-4.html")),
  "ort-cyber slides 4 should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-encryption-lab.html")),
  "ORT encryption lab should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-lesson-5.html")),
  "ort-cyber lesson 5 should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-slides-5.html")),
  "ort-cyber slides 5 should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-lesson-6.html")),
  "ort-cyber lesson 6 should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-slides-6.html")),
  "ort-cyber slides 6 should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-lesson-7.html")),
  "ort-cyber lesson 7 should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-slides-7.html")),
  "ort-cyber slides 7 should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-lesson-8.html")),
  "ort-cyber lesson 8 should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-slides-8.html")),
  "ort-cyber slides 8 should exist",
);
assert.ok(
  existsSync(join(root, "ort-cyber-ddos-dashboard.html")),
  "ORT DDoS dashboard should exist",
);
assertIncludes(
  courseHome,
  'href="ort-cyber-lesson-1.html"',
  "ORT hub should link to Cyber lesson 1",
);
assertIncludes(
  courseHome,
  'href="ort-cyber-lesson-2.html"',
  "ORT hub should link to Cyber lesson 2",
);
assertIncludes(
  courseHome,
  'href="ort-cyber-lesson-3.html"',
  "ORT hub should link to Cyber lesson 3",
);
assertIncludes(
  courseHome,
  'href="ort-cyber-lesson-4.html"',
  "ORT hub should link to Cyber lesson 4",
);
assertIncludes(
  courseHome,
  'href="ort-cyber-lesson-5.html"',
  "ORT hub should link to Cyber lesson 5",
);
assertIncludes(
  courseHome,
  'href="ort-cyber-lesson-6.html"',
  "ORT hub should link to Cyber lesson 6",
);
assertIncludes(
  courseHome,
  'href="ort-cyber-lesson-7.html"',
  "ORT hub should link to Cyber lesson 7",
);
assertIncludes(
  courseHome,
  'href="ort-cyber-lesson-8.html"',
  "ORT hub should link to Cyber lesson 8",
);

const lesson1 = read("ort-cyber-lesson-1.html");
assertIncludes(lesson1, "סייבר לרשת אורט · מפגש 1");
assertIncludes(lesson1, "האקר מול מגן");
assertIncludes(lesson1, "מפת איומים");
assertIncludes(lesson1, "כרטיס סכנה");
assertIncludes(lesson1, "מגן הסייבר הצעיר");
assertIncludes(lesson1, "threatmap.checkpoint.com");
assertIncludes(lesson1, "בונים את “מגן הסייבר הצעיר”");
assertIncludes(lesson1, "בנינו ובדקנו אפליקציה קבוצתית פעילה");
assertIncludes(lesson1, "לא משתפים עם כלי AI");
assertIncludes(lesson1, "חידון מסכם אישי · 10 שאלות");
assertIncludes(lesson1, 'data-title="1. פתיחה"');
assertIncludes(lesson1, 'data-title="8. סימולציית AI וסיכום"');
assert.ok(
  !/data-title="[^"]*(?:דק|שלב [אבגדהו]|ב[123])/.test(lesson1),
  "lesson 1 sidebar should use plain numeric labels without timing or lettered stages",
);
assert.ok(
  lesson1.indexOf('data-title="7. חידון מסכם"') <
    lesson1.indexOf('data-title="8. סימולציית AI וסיכום"'),
  "lesson 1 quiz should appear before the AI simulation and summary",
);
assertIncludes(lesson1, "לא ניתן לדלג קדימה");
assertIncludes(
  lesson1,
  'id="quizNext" type="button" disabled',
  "quiz next button should stay locked until an answer is selected",
);
assertIncludes(
  lesson1,
  "feedback.innerHTML=",
  "quiz should render immediate explanatory feedback",
);
assertIncludes(
  lesson1,
  "התשובה הנכונה היא:",
  "incorrect answers should reveal the correct answer",
);
assert.equal(
  (lesson1.match(/\{question:'/g) || []).length,
  10,
  "lesson 1 quiz should include exactly 10 questions",
);
assert.ok(
  !lesson1.includes("https://kahoot.com/"),
  "lesson 1 should use the embedded personal quiz instead of a generic Kahoot link",
);
assert.ok(
  !lesson1.includes("תכנון ראשוני לאפליקציית"),
  "lesson 1 should require the app product defined by the lesson plan",
);
assertIncludes(
  lesson1,
  'href="https://threatmap.checkpoint.com/"',
  "lesson 1 should link directly to the required live threat map",
);
assert.ok(
  !lesson1.includes("https://padlet.com/"),
  "lesson 1 should not link to a generic Padlet homepage",
);
assert.ok(
  !lesson1.includes("https://forms.google.com/"),
  "lesson 1 should not link to a generic Forms homepage",
);
assertIncludes(
  lesson1,
  'href="ort-cyber-slides-1.html"',
  "lesson 1 should link to instructor slides",
);
assertIncludes(
  lesson1,
  'href="ort-courses.html"',
  "lesson 1 should link back to ORT hub",
);
assertIncludes(
  lesson1,
  "/js/feedback-widget.js",
  "lesson 1 should load shared feedback widget",
);
assert.ok(
  !lesson1.includes("cyber-city-"),
  "ORT Cyber lesson 1 should not use Cyber City files",
);

const slides1 = read("ort-cyber-slides-1.html");
assertIncludes(slides1, "ORT Cyber · מפגש 1");
assertIncludes(slides1, "האקר מול מגן");
assertIncludes(slides1, "כרטיסיות סכנה");
assertIncludes(slides1, "GPT עם סימולציה");
assertIncludes(slides1, "שלב ד · בניית אפליקציה · 27 דקות");
assertIncludes(slides1, "אפליקציה קבוצתית פעילה");
assert.ok(
  !slides1.includes("מספיק תכנון או פרומפט ראשוני"),
  "slides 1 should not downgrade the required app to planning only",
);
assertIncludes(
  slides1,
  'href="https://threatmap.checkpoint.com/"',
  "slides 1 should link directly to the required live threat map",
);
assertIncludes(
  slides1,
  'id="prevBtn"',
  "slides 1 should expose touch-friendly previous navigation",
);
assertIncludes(
  slides1,
  'id="nextBtn"',
  "slides 1 should expose touch-friendly next navigation",
);
assertIncludes(
  slides1,
  "addEventListener('touchend'",
  "slides 1 should support swipe navigation",
);
assertIncludes(
  slides1,
  'href="ort-cyber-lesson-1.html"',
  "slides 1 should link to student lesson",
);
assertIncludes(
  slides1,
  'href="ort-courses.html"',
  "slides 1 should link back to ORT hub",
);
assertIncludes(
  slides1,
  "/js/feedback-widget.js",
  "slides 1 should load shared feedback widget",
);
assert.ok(
  !slides1.includes("cyber-city-"),
  "ORT Cyber slides 1 should not use Cyber City files",
);

const lesson2 = read("ort-cyber-lesson-2.html");
assertIncludes(lesson2, "סייבר לרשת אורט · מפגש 2");
assertIncludes(lesson2, "סיסמאות ואבטחת חשבונות");
assertIncludes(lesson2, "Brute Force");
assertIncludes(lesson2, "מרחב חיפוש");
assertIncludes(lesson2, "מי פורץ ראשון");
assertIncludes(lesson2, "סקר אישי ופרטי");
assertIncludes(lesson2, 'data-save="surveyLength"');
assertIncludes(lesson2, 'data-save="surveyReuse"');
assertIncludes(lesson2, 'data-save="survey2fa"');
assertIncludes(lesson2, "renderOpeningSurvey");
assert.ok(
  !lesson2.includes("מסך ניהול רק למנהל מחובר"),
  "implementation-only admin specification should stay out of the lesson",
);
assert.ok(
  !lesson2.includes("crackGameOutput"),
  "who cracks first should run only on the separate full-page activity",
);
assert.ok(
  !lesson2.includes("https://www.mentimeter.com/"),
  "lesson 2 should not link to a generic Mentimeter homepage",
);
assert.ok(
  !lesson2.includes("https://forms.google.com/"),
  "lesson 2 should not link to a generic Forms homepage",
);
assert.ok(
  !lesson2.includes("https://kahoot.com/"),
  "lesson 2 should not link to a generic Kahoot homepage",
);
assert.ok(
  !lesson2.includes("howsecureismypassword.net"),
  "lesson 2 should use its local simulator instead of an unnecessary external demo",
);
assertIncludes(lesson2, "לא מקלידים סיסמה אמיתית");
assertIncludes(lesson2, "אימות דו-שלבי");
assertIncludes(lesson2, "מקרה קריפטו");
assertIncludes(lesson2, "לא מציל seed phrase שכבר נחשף");
assertIncludes(
  lesson2,
  'href="https://first-crack-quest.base44.app/"',
  "lesson 2 should link to the ready who cracks first activity",
);
assert.ok(
  !lesson2.includes('href="ort-cyber-who-cracks-first.html"'),
  "lesson 2 should not link to the superseded local activity",
);
assertIncludes(
  lesson2,
  'href="ort-cyber-slides-2.html"',
  "lesson 2 should link to instructor slides",
);
assertIncludes(
  lesson2,
  'href="ort-courses.html"',
  "lesson 2 should link back to ORT hub",
);
assertIncludes(
  lesson2,
  "/js/feedback-widget.js",
  "lesson 2 should load shared feedback widget",
);
assert.ok(
  !lesson2.includes("cyber-city-"),
  "ORT Cyber lesson 2 should not use Cyber City files",
);

const slides2 = read("ort-cyber-slides-2.html");
assertIncludes(slides2, "ORT Cyber · מפגש 2");
assertIncludes(slides2, "סיסמאות ואבטחת חשבונות");
assertIncludes(slides2, "הדגמה בטוחה בלומדה");
assertIncludes(slides2, "Brute Force");
assertIncludes(slides2, "מי פורץ ראשון");
assertIncludes(slides2, "זהו משחק מוכן: פותחים, מצטרפים ומשחקים בקבוצות");
assertIncludes(slides2, "כאן מתחילה משימת הבנייה");
assertIncludes(slides2, "לא בונים את משחק „מי פורץ ראשון?”");
assertIncludes(slides2, "מחולל סיסמאות חזקות, סימולטור זמן פריצה");
assert.ok(
  !slides2.includes("<h3>מהלך למדריך</h3>"),
  "presenter-only game directions should stay in notes, not on the audience slide",
);
assert.ok(
  !slides2.includes("אפיון הכלי"),
  "activity implementation specification should not appear in instructor deck",
);
assert.ok(
  !slides2.includes("בונים אבטיפוס למשחק"),
  "students should not be asked to build who cracks first",
);
assertIncludes(slides2, "אפליקציית Authenticator או מפתח אבטחה");
assertIncludes(slides2, "חיזוק 2FA · מתוך שלב ה");
assertIncludes(slides2, "Google Sheets");
assertIncludes(slides2, "Glide");
assertIncludes(slides2, "Lovable");
assertIncludes(slides2, "Private key");
assertIncludes(slides2, "דוגמת רשות · 3–4 דקות מתוך שלב ב או ה");
assertIncludes(slides2, "לא מציל seed phrase שכבר נחשף");
assertIncludes(slides2, "סיסמה טובה היא ארוכה וייחודית");
assertIncludes(slides2, "קבוצות מייצגות מסבירות מה הכלי שלהן מחשב או יוצר");
assertIncludes(
  slides2,
  'href="https://first-crack-quest.base44.app/"',
  "slides 2 should link to the ready who cracks first activity",
);
assert.ok(
  !slides2.includes('href="ort-cyber-who-cracks-first.html"'),
  "slides 2 should not link to the superseded local activity",
);
assert.ok(
  !slides2.includes("https://www.mentimeter.com/"),
  "slides 2 should not link to a generic Mentimeter homepage",
);
assert.ok(
  !slides2.includes("https://kahoot.com/"),
  "slides 2 should not link to a generic Kahoot homepage",
);
assertIncludes(
  slides2,
  'href="ort-cyber-lesson-2.html"',
  "slides 2 should link to student lesson",
);
assertIncludes(
  slides2,
  'href="ort-courses.html"',
  "slides 2 should link back to ORT hub",
);
assertIncludes(
  slides2,
  "/js/feedback-widget.js",
  "slides 2 should load shared feedback widget",
);
assert.ok(
  !slides2.includes("cyber-city-"),
  "ORT Cyber slides 2 should not use Cyber City files",
);
assertIncludes(lesson2, "שיחקתי ב„מי פורץ ראשון?”");
assert.ok(
  !lesson2.includes("מאפיינים ובונים: „מי פורץ ראשון?”"),
  "lesson should separate playing from the student build product",
);
assertIncludes(lesson2, "מחולל סיסמאות חזקות");
assertIncludes(lesson2, "סימולטור זמן פריצה");

const lesson3 = read("ort-cyber-lesson-3.html");
assertIncludes(lesson3, "סייבר לרשת אורט · מפגש 3");
assertIncludes(lesson3, "הנדסה חברתית והתחזות");
assertIncludes(lesson3, "75 דקות");
assertIncludes(lesson3, "תרחיש התחזות לימודי או תרשים");
assertIncludes(lesson3, "פישינג");
assertIncludes(lesson3, "שכנוע רגשי");
assertIncludes(lesson3, "פרס או סקר מזויף");
assertIncludes(lesson3, 'href="ort-cyber-phishing-sim.html"');
assertIncludes(lesson3, 'iframe class="sim-frame"');
assertIncludes(lesson3, "לא מזינים מידע אמיתי");
assertIncludes(lesson3, "בונה התרחיש הקבוצתי");
assertIncludes(lesson3, "שמות, חשבונות וקישורים בדיוניים");
assertIncludes(lesson3, "תגובה בטוחה");
assertIncludes(lesson3, 'data-title="1. פותחים את הדלת"');
assertIncludes(lesson3, 'data-title="7. חוקי הבית הבטוח"');
assert.ok(
  !/data-title="[^"]*(?:דק|שלב [אבגדהו])/.test(lesson3),
  "lesson 3 sidebar should use plain numeric labels without timing or lettered stages",
);
assert.ok(
  !lesson3.includes("https://padlet.com/"),
  "lesson 3 should not link to a generic Padlet homepage",
);
assert.ok(
  !lesson3.includes("https://www.canva.com/"),
  "lesson 3 should not link to a generic Canva homepage",
);
assert.ok(
  !lesson3.includes("https://kahoot.com/"),
  "lesson 3 should not link to a generic Kahoot homepage",
);
assertIncludes(
  lesson3,
  'href="ort-cyber-slides-3.html"',
  "shared lesson 3 page should link to instructor slides",
);
assertIncludes(
  lesson3,
  "const STORAGE_KEY='ortCyberLesson3.v2'",
  "lesson 3 should version completion state after validation changes",
);
assertIncludes(
  lesson3,
  "function completionRules()",
  "lesson 3 should derive completion from actual student work",
);
assertIncludes(
  lesson3,
  "disabled> סיימתי את כל חמשת תרחישי הסימולציה",
  "simulation completion should not be manually checkable",
);
assertIncludes(
  lesson3,
  "state.fields.conceptCheck==='social'",
  "concept stage should require a correct understanding check",
);
assertIncludes(
  lesson3,
  "window.addEventListener('message'",
  "lesson should receive embedded simulation completion",
);
assertIncludes(
  lesson3,
  "heading.focus({preventScroll:true})",
  "lesson navigation should move keyboard focus to the active heading",
);
assertIncludes(
  lesson3,
  'href="ort-courses.html"',
  "lesson 3 should link back to ORT hub",
);
assertIncludes(
  lesson3,
  "/js/feedback-widget.js",
  "lesson 3 should load shared feedback widget",
);
assert.ok(
  !lesson3.includes("cyber-city-"),
  "ORT Cyber lesson 3 should not use Cyber City files",
);

const simulation3 = read("ort-cyber-phishing-sim.html");
assertIncludes(simulation3, "מי נפל בפח?");
assertIncludes(simulation3, "חמישה תרחישים");
assertIncludes(
  simulation3,
  'id="nextBtn" type="button" disabled',
  "simulation next should be locked before an answer",
);
assertIncludes(
  simulation3,
  "buttons.forEach",
  "simulation should lock choices after answering",
);
assertIncludes(simulation3, "selected-bad");
assertIncludes(simulation3, "reveal");
assertIncludes(simulation3, "תגובה בטוחה");
assertIncludes(
  simulation3,
  'role="status" aria-live="polite"',
  "simulation feedback should be announced to assistive technology",
);
assertIncludes(
  simulation3,
  "window.parent.postMessage",
  "simulation should notify the lesson when all scenarios are complete",
);
assertIncludes(
  simulation3,
  "focusCurrentHeading()",
  "simulation should move focus when the scenario changes",
);
assert.equal(
  (simulation3.match(/title:'/g) || []).length,
  5,
  "phishing simulation should include exactly five scenarios",
);
assert.equal(
  (simulation3.match(/correct:\d/g) || []).length,
  5,
  "each phishing scenario should define one correct choice",
);
assert.ok(
  !simulation3.includes("setTimeout"),
  "simulation should wait for the learner instead of auto-advancing",
);
assertIncludes(
  simulation3,
  "/js/feedback-widget.js",
  "simulation should load shared feedback widget",
);

const slides3 = read("ort-cyber-slides-3.html");
assertIncludes(slides3, "ORT Cyber · מפגש 3 · הבית הבטוח");
assertIncludes(slides3, "הבית הבטוח");
assertIncludes(slides3, "שלב א · פתיחה · 10 דקות");
assertIncludes(slides3, "שלב ב · הסבר ודוגמאות · 10 דקות");
assertIncludes(slides3, "שלב ג · מי נפל בפח? · 25 דקות");
assertIncludes(slides3, "שלב ד · תוצר קבוצתי · 20 דקות");
assertIncludes(slides3, "שלב ה · סיכום · 10 דקות");
assertIncludes(
  slides3,
  'href="https://direct-visual-build.lovable.app/"',
  "slides 3 should retain the supplied original deck link",
);
assertIncludes(
  slides3,
  'href="ort-cyber-phishing-sim.html"',
  "slides 3 should launch the local phishing simulation",
);
assertIncludes(slides3, "דמויות, חשבונות וקישורים בדיוניים");
assertIncludes(
  slides3,
  'id="prevBtn"',
  "slides 3 should expose touch-friendly previous navigation",
);
assertIncludes(
  slides3,
  'id="nextBtn"',
  "slides 3 should expose touch-friendly next navigation",
);
assertIncludes(
  slides3,
  "addEventListener('touchend'",
  "slides 3 should support swipe navigation",
);
assertIncludes(
  slides3,
  'href="ort-cyber-lesson-3.html"',
  "slides 3 should link to student lesson",
);
assertIncludes(
  slides3,
  'href="ort-courses.html"',
  "slides 3 should link back to ORT hub",
);
assertIncludes(
  slides3,
  "/js/feedback-widget.js",
  "slides 3 should load shared feedback widget",
);
assert.equal(
  (slides3.match(/<section class="slide/g) || []).length,
  13,
  "slides 3 should mirror the 13-room source journey",
);
assert.equal(
  (slides3.match(/<div class="notes">/g) || []).length,
  13,
  "every slide 3 slide should include instructor notes",
);
assert.ok(
  !slides3.includes("play.kahoot.it"),
  "slides 3 should use the local activity instead of the source Kahoot link",
);
assert.ok(
  !slides3.includes("wise-byte-adventures"),
  "slides 3 should use the supplied local simulation instead of the source external simulation",
);
assert.ok(
  !slides3.includes("cyber-city-"),
  "ORT Cyber slides 3 should not use Cyber City files",
);

const lesson4 = read("ort-cyber-lesson-4.html");
assertIncludes(lesson4, "סייבר לרשת אורט · מפגש 4");
assertIncludes(lesson4, "רואים אותך או לא?");
assertIncludes(lesson4, "75 דקות");
assertIncludes(lesson4, 'href="ort-cyber-slides-4.html"');
assertIncludes(
  lesson4,
  'iframe class="lab-frame" src="ort-cyber-encryption-lab.html"',
);
assertIncludes(lesson4, "youtube-nocookie.com/embed/oZ7sWlGWFfg");
assertIncludes(lesson4, 'href="https://base-packet-flow.base44.app"');
assertIncludes(lesson4, "VPN מגן על הדרך, אבל לא על החלטות המשתמש");
assertIncludes(lesson4, "הצפנים כאן מיועדים להמחשה בלבד");
assertIncludes(lesson4, 'data-title="1. מי רואה בדרך"');
assertIncludes(lesson4, 'data-title="7. תוצר וסיכום"');
assert.ok(
  !/data-title="[^"]*(?:דק|שלב [אבגדהו])/.test(lesson4),
  "lesson 4 sidebar should use plain numeric labels without timing or lettered stages",
);
assert.ok(
  !lesson4.includes("cyber-city-"),
  "ORT Cyber lesson 4 should not use Cyber City files",
);

const encryptionLab4 = read("ort-cyber-encryption-lab.html");
assertIncludes(encryptionLab4, "הדמיית גלישה: הודעה גלויה מול הודעה מוצפנת");
assertIncludes(encryptionLab4, "צופן קיסר");
assertIncludes(encryptionLab4, "צופן הצבה");
assertIncludes(encryptionLab4, "אקרוסטיכון");
assertIncludes(encryptionLab4, "document.getElementById('sendPlain')");
assertIncludes(encryptionLab4, "document.getElementById('sendVpn')");

const slides4 = read("ort-cyber-slides-4.html");
assertIncludes(slides4, "ORT Cyber · מפגש 4 · Guardian Tunnel");
assertIncludes(slides4, 'href="https://guardian-tunnel-quest.lovable.app/"');
assertIncludes(slides4, 'href="ort-cyber-lesson-4.html"');
assertIncludes(slides4, 'id="prevBtn"');
assertIncludes(slides4, 'id="nextBtn"');
assertIncludes(slides4, "addEventListener('touchend'");
assert.equal(
  (slides4.match(/<section class="slide/g) || []).length,
  21,
  "slides 4 should mirror the 21-slide source journey",
);
assert.equal(
  (slides4.match(/<div class="notes">/g) || []).length,
  21,
  "every lesson 4 slide should include instructor notes",
);
assert.ok(
  !slides4.includes("cyber-city-"),
  "ORT Cyber slides 4 should not use Cyber City files",
);

const lesson5 = read("ort-cyber-lesson-5.html");
assertIncludes(lesson5, "סייבר לרשת אורט · מפגש 5");
assertIncludes(lesson5, "הצפנה אמיתית ומסרים סודיים");
assertIncludes(lesson5, "75 דקות");
assertIncludes(lesson5, "youtube-nocookie.com/embed/9chKCUQ8_VQ");
assertIncludes(lesson5, 'href="ort-cyber-slides-5.html"');
assertIncludes(
  lesson5,
  'id="quizNext" type="button" disabled',
  "lesson 5 quiz next should start locked",
);
assertIncludes(lesson5, "אפשר לבחור יותר מתשובה אחת");
assertIncludes(
  lesson5,
  "correct:[0,2]",
  "lesson 5 should preserve multi-answer questions",
);
assert.equal(
  (lesson5.match(/\{question:'/g) || []).length,
  19,
  "lesson 5 quiz should include exactly 19 questions",
);
assertIncludes(lesson5, "התשובה הנכונה:");
assertIncludes(lesson5, "צופן קיסר");
assertIncludes(lesson5, "צופן הצבה");
assertIncludes(lesson5, "היפוך טקסט");
assertIncludes(lesson5, "אקרוסטיכון");
assertIncludes(lesson5, "הצפנה סימטרית");
assertIncludes(lesson5, "הצפנה א־סימטרית");
assertIncludes(lesson5, "Base44 או Lovable");
assertIncludes(lesson5, "אין קישור גנרי");
assertIncludes(lesson5, 'data-title="1. חידון חזרה"');
assertIncludes(lesson5, 'data-title="7. כלל זהב וסיכום"');
assert.ok(
  !/data-title="[^"]*(?:דק|שלב [אבגדהו])/.test(lesson5),
  "lesson 5 sidebar should use plain numeric labels without timing or lettered stages",
);
assert.ok(
  !lesson5.includes("https://kahoot.com/"),
  "lesson 5 should use the embedded quiz instead of a generic Kahoot link",
);
assert.ok(
  !lesson5.includes("https://base44.com/"),
  "lesson 5 should not link to a generic Base44 homepage",
);
assert.ok(
  !lesson5.includes("cyber-city-"),
  "ORT Cyber lesson 5 should not use Cyber City files",
);

const slides5 = read("ort-cyber-slides-5.html");
assertIncludes(slides5, "ORT Cyber · מפגש 5 · Secret Message Masters");
assertIncludes(slides5, 'href="https://cipher-fun-forge.lovable.app/"');
assertIncludes(slides5, 'href="ort-cyber-lesson-5.html"');
assertIncludes(slides5, "שלב א · פתיחה וחידון · 10 דקות");
assertIncludes(slides5, "שלב ב · הסבר ודוגמאות · 15 דקות");
assertIncludes(slides5, "שלב ג · משחק המרגלים · 25 דקות");
assertIncludes(slides5, "שלב ד · בניית כלי פיענוח · 15 דקות");
assertIncludes(slides5, "שלב ה · סיכום ורפלקציה · 10 דקות");
assertIncludes(slides5, 'id="prevBtn"');
assertIncludes(slides5, 'id="nextBtn"');
assertIncludes(slides5, "addEventListener('touchend'");
assert.equal(
  (slides5.match(/<section class="slide/g) || []).length,
  22,
  "slides 5 should mirror the 22-slide source journey",
);
assert.equal(
  (slides5.match(/<div class="notes">/g) || []).length,
  22,
  "every lesson 5 slide should include instructor notes",
);
assert.ok(
  !slides5.includes("https://base44.com/"),
  "slides 5 should not link to a generic Base44 homepage",
);
assert.ok(
  !slides5.includes("cyber-city-"),
  "ORT Cyber slides 5 should not use Cyber City files",
);

const lesson6 = read("ort-cyber-lesson-6.html");
assertIncludes(lesson6, "סייבר לרשת אורט · מפגש 6");
assertIncludes(lesson6, "אבטחת מכשירים ניידים");
assert.ok(
  !/(?:\d+\s*דקות|חלוקת זמן)/.test(lesson6),
  "lesson 6 student page should not display lesson timing",
);
assertIncludes(lesson6, 'href="ort-cyber-slides-6.html"');
assertIncludes(
  lesson6,
  'dir="rtl"',
  "lesson 6 quiz and page should explicitly use RTL",
);
assertIncludes(lesson6, 'href="https://quiz.orma-ai.com/host"');
assertIncludes(lesson6, "בחרו מהרשימה את החידון „אבטחת מכשירים ניידים”");
assertIncludes(
  lesson6,
  'href="https://opal.hai.tech/apps/learning-architect/exports/permission-panic---privacy-quest-3d-ort-cyber-20261129.html"',
);
assertIncludes(lesson6, 'data-title="7. Permission Panic"');
assertIncludes(lesson6, "בחנו 7 אפליקציות");
assertIncludes(lesson6, "תיק חקירה");
assertIncludes(lesson6, "לא כל בקשת הרשאה היא סכנה");
assertIncludes(
  lesson6,
  "מה ההבדל בין הרשאה לגשת למידע לבין הוכחה שהאפליקציה השתמשה בו לרעה?",
);
assert.ok(
  !lesson6.includes('<div id="quiz"'),
  "lesson 6 should launch the external class quiz instead of rendering the old internal quiz",
);
assertIncludes(lesson6, "גישה להודעות SMS");
assertIncludes(lesson6, "נגישות");
assertIncludes(lesson6, "Galaxy Battle Online");
assertIncludes(lesson6, "MagicSnap Filters");
assertIncludes(lesson6, "LightPro Flashlight");
assertIncludes(lesson6, "TuneWave Player");
assertIncludes(lesson6, 'data-title="1. מי שולט בטלפון?"');
assertIncludes(lesson6, 'data-title="8. כלל אישי וסיכום"');
assert.ok(
  !/data-title="[^"]*(?:דק|שלב [אבגדהו])/.test(lesson6),
  "lesson 6 sidebar should use plain numeric labels without timing or lettered stages",
);
assertIncludes(
  lesson6,
  "האפליקציה רואה את המידע בתוך המכשיר לפני שהוא מוצפן או נשלח בדרך",
);
assertIncludes(lesson6, "הכלי חייב להסביר מדוע התקבלה רמת הסיכון");
assertIncludes(
  lesson6,
  "const STORAGE='ortCyberLesson6V2',LEGACY_STORAGE='ortCyberLesson6V1'",
  "lesson 6 should version saved state after adding the external stages",
);
assertIncludes(
  lesson6,
  "state.quizLaunched",
  "lesson 6 should derive quiz-stage completion from launching the supplied quiz",
);
assertIncludes(
  lesson6,
  "state.privacyQuestLaunched",
  "lesson 6 should derive activity completion from launching Permission Panic",
);
assertIncludes(
  lesson6,
  "['camera','location','microphone','contacts','files']",
  "lesson 6 risk model should include camera",
);
assertIncludes(
  lesson6,
  "saved.checked=exact&&installCorrect",
  "detective completion should require a safe install decision",
);
assertIncludes(
  lesson6,
  "replaceChildren(nameLine,levelLine,whyLine)",
  "risk result should render user input as text, not HTML",
);
assertIncludes(
  lesson6,
  "aria-pressed",
  "lesson 6 choices should expose selected state accessibly",
);
assert.ok(
  !lesson6.includes("https://kahoot.com/"),
  "lesson 6 should use the embedded quiz instead of a generic Kahoot link",
);
assert.ok(
  !lesson6.includes("https://base44.com/"),
  "lesson 6 should not link to a generic Base44 homepage",
);
assert.ok(
  !lesson6.includes("cyber-city-"),
  "ORT Cyber lesson 6 should not use Cyber City files",
);

const slides6 = read("ort-cyber-slides-6.html");
assertIncludes(slides6, "ORT Cyber · מפגש 6 · אבטחת מכשירים ניידים");
assertIncludes(
  slides6,
  'href="https://lesson-voyage-student-vote.lovable.app/"',
);
assertIncludes(slides6, 'href="ort-cyber-lesson-6.html"');
assertIncludes(slides6, "פתיחה · 10 דקות");
assertIncludes(slides6, "הסבר · 15 דקות");
assertIncludes(slides6, "בלשי ההרשאות · 20 דקות");
assertIncludes(slides6, "בונים · 20 דקות");
assertIncludes(slides6, "סיכום · 10 דקות");
assertIncludes(slides6, 'id="prevBtn"');
assertIncludes(slides6, 'id="nextBtn"');
assertIncludes(slides6, "addEventListener('touchend'");
assertIncludes(slides6, 'href="https://quiz.orma-ai.com/host"');
assertIncludes(
  slides6,
  "ברשימת החידונים יש לבחור את החידון בשם „אבטחת מכשירים ניידים”",
);
assertIncludes(
  slides6,
  'href="https://opal.hai.tech/apps/learning-architect/exports/permission-panic---privacy-quest-3d-ort-cyber-20261129.html"',
);
assertIncludes(slides6, "Permission Panic");
assertIncludes(slides6, "הרשאה לגשת למידע אינה הוכחה שנעשה בו שימוש לרעה");
assertIncludes(slides6, "ort-cyber-lesson-6.html#step-8");
assert.equal(
  (slides6.match(/<section class="slide/g) || []).length,
  15,
  "slides 6 should add the Permission Panic explanation between slides 13 and 14",
);
assert.equal(
  (slides6.match(/<div class="notes">/g) || []).length,
  15,
  "every lesson 6 slide should include instructor notes",
);
assert.ok(
  !slides6.includes("https://base44.com/"),
  "slides 6 should not link to a generic Base44 homepage",
);
assert.ok(
  !slides6.includes("cyber-city-"),
  "ORT Cyber slides 6 should not use Cyber City files",
);

const lesson7 = read("ort-cyber-lesson-7.html");
assertIncludes(lesson7, "סייבר לרשת אורט · מפגש 7");
assertIncludes(lesson7, "עומסים, זמינות והגנת שרתים");
assert.ok(
  !/(?:\d+\s*דקות|חלוקת זמן)/.test(lesson7),
  "lesson 7 student page should not display lesson timing",
);
assertIncludes(lesson7, 'href="ort-cyber-slides-7.html"');
assertIncludes(lesson7, 'src="ort-cyber-ddos-dashboard.html"');
assertIncludes(lesson7, "Rate Limiting");
assertIncludes(lesson7, "Load Balancing");
assertIncludes(lesson7, "Queue Processing");
assertIncludes(lesson7, "Scrubbing Center");
assertIncludes(lesson7, "לא שולחים תעבורה לאתרים אמיתיים");
assertIncludes(lesson7, 'data-title="1. למה האתר נפל?"');
assertIncludes(lesson7, 'data-title="7. חידון מסכם"');
assertIncludes(lesson7, 'data-title="8. פרויקט סיום וסיכום"');
assertIncludes(
  lesson7,
  'id="quizCheck" type="button" disabled',
  "lesson 7 quiz check should start locked until a choice is selected",
);
assertIncludes(
  lesson7,
  'id="quizNext" type="button" disabled',
  "lesson 7 quiz next should stay locked until the answer is checked",
);
assertIncludes(
  lesson7,
  "const KEY='ortCyberLesson7.v3'",
  "lesson 7 should version saved state after expanding the quiz",
);
assertIncludes(
  lesson7,
  "const OLD_KEY='ortCyberLesson7.v2'",
  "lesson 7 should migrate the previous three-question quiz state",
);
assertIncludes(
  lesson7,
  "const LEGACY_KEY='ortCyberLesson7.v1'",
  "lesson 7 should retain the original saved lesson migration",
);
assertIncludes(
  lesson7,
  "else if(previous) state={...initial,...previous,quiz:{...initial.quiz}}",
  "lesson 7 should preserve lesson work but reset an older partial quiz",
);
assertIncludes(lesson7, "מהו שרת?");
assertIncludes(lesson7, "מהי מתקפת DoS?");
assertIncludes(lesson7, "מה עושה מנגנון Rate Limiting?");
assertIncludes(lesson7, "מה עושה Scrubbing Center בזמן מתקפת DDoS?");
assertIncludes(lesson7, "מתקפת DDoS מבוזרת ממחשבים רבים");
const lesson7QuizBlock =
  lesson7.match(/const quizQuestions=\[([\s\S]*?)\n  \];/)?.[1] || "";
const lesson7QuizQuestions = new Script(
  `[${lesson7QuizBlock}]`,
).runInNewContext();
assert.equal(
  (lesson7QuizBlock.match(/\{question:'/g) || []).length,
  13,
  "lesson 7 quiz should include exactly thirteen transcribed questions",
);
assert.equal(
  (lesson7QuizBlock.match(/options:\[/g) || []).length,
  13,
  "every lesson 7 quiz question should include options",
);
assert.equal(
  (lesson7QuizBlock.match(/answer:\d/g) || []).length,
  13,
  "every lesson 7 quiz question should define one correct answer",
);
assert.equal(
  (lesson7QuizBlock.match(/explain:'/g) || []).length,
  13,
  "every lesson 7 quiz question should include an explanation",
);
assert.deepEqual(
  Array.from(lesson7QuizQuestions, (question) => question.options.length),
  Array(13).fill(4),
  "each lesson 7 quiz question should preserve all four options",
);
lesson7QuizQuestions.forEach((question, index) => {
  assert.ok(
    Number.isInteger(question.answer) &&
      question.answer >= 0 &&
      question.answer < question.options.length,
    `lesson 7 quiz question ${index + 1} should define a valid correct answer`,
  );
  assert.ok(
    question.explain.trim().length > 0,
    `lesson 7 quiz question ${index + 1} should include non-empty feedback`,
  );
});
assertIncludes(
  lesson7,
  "button.disabled=Boolean(saved.checked)",
  "lesson 7 quiz should lock all options after checking",
);
assertIncludes(
  lesson7,
  "if(optionIndex===item.answer)button.classList.add('correct')",
  "lesson 7 quiz should reveal the correct answer",
);
assert.ok(
  !/data-title="[^"]*(?:דק|שלב [אבגדהו])/.test(lesson7),
  "lesson 7 sidebar should use plain numeric labels without timing or lettered stages",
);
assertIncludes(
  lesson7,
  "e.origin!==location.origin",
  "lesson 7 should accept dashboard completion only from the same origin",
);
assertIncludes(
  lesson7,
  "aria-pressed",
  "lesson 7 choices should expose selected state",
);
assert.ok(
  !lesson7.includes("cyber-city-"),
  "ORT Cyber lesson 7 should not use Cyber City files",
);

const dashboard7 = read("ort-cyber-ddos-dashboard.html");
assertIncludes(dashboard7, "סימולציה לימודית בלבד");
assertIncludes(dashboard7, 'data-defense="rateLimit"');
assertIncludes(dashboard7, 'data-defense="loadBalance"');
assertIncludes(dashboard7, 'data-defense="queue"');
assertIncludes(dashboard7, 'data-defense="scrubbing"');
assertIncludes(dashboard7, "בקשות לשנייה");
assertIncludes(dashboard7, "סה״כ בקשות");
assertIncludes(dashboard7, "ממתינות בתור");
assertIncludes(
  dashboard7,
  "window.parent.postMessage({type:'ort-cyber-ddos-complete'}",
  "dashboard should notify the lesson after observable completion",
);
assertIncludes(
  dashboard7,
  "state.stableTicks>=5",
  "dashboard completion should require sustained stability",
);
assertIncludes(
  dashboard7,
  "textContent=",
  "dashboard should render dynamic logs and values as text",
);
assert.ok(
  !dashboard7.includes("fetch("),
  "dashboard must remain a local simulation without network attack traffic",
);
assert.ok(
  !dashboard7.includes("cyber-city-"),
  "ORT dashboard should not use Cyber City files",
);

const slides7 = read("ort-cyber-slides-7.html");
assertIncludes(slides7, "ORT Cyber · מפגש 7 · עומסים ו־DDoS");
assertIncludes(
  slides7,
  'href="https://engaging-presentation-builder.lovable.app/"',
  "slides 7 should retain the supplied source deck as a fallback",
);
assertIncludes(
  slides7,
  'href="ort-cyber-ddos-dashboard.html"',
  "slides 7 should launch the local dashboard",
);
assertIncludes(slides7, 'href="ort-cyber-lesson-7.html"');
assertIncludes(slides7, "פתיחה · 8 דקות");
assertIncludes(slides7, "הסבר · 13 דקות");
assertIncludes(slides7, "סימולציה כיתתית · 12 דקות");
assertIncludes(slides7, "בנייה · 27 דקות");
assertIncludes(slides7, "פרויקט הסיום · 10 דקות");
assertIncludes(slides7, "סיכום · 5 דקות");
assertIncludes(slides7, 'id="prevBtn"');
assertIncludes(slides7, 'id="nextBtn"');
assertIncludes(slides7, "addEventListener('touchend'");
assert.equal(
  (slides7.match(/<section class="slide/g) || []).length,
  15,
  "slides 7 should preserve the 14-slide source journey and add the lesson-plan threat map",
);
assert.equal(
  (slides7.match(/<div class="notes">/g) || []).length,
  15,
  "every lesson 7 slide should include instructor notes",
);
assert.ok(
  !slides7.includes("cyber-city-"),
  "ORT Cyber slides 7 should not use Cyber City files",
);

const lesson8 = read("ort-cyber-lesson-8.html");
assertIncludes(lesson8, "סייבר לרשת אורט · מפגש 8");
assertIncludes(lesson8, "סיכום הקורס והכנה למטלת הסיום");
assert.ok(
  !/(?:\d+\s*דקות|חלוקת זמן)/.test(lesson8),
  "lesson 8 student page should not display lesson timing",
);
assertIncludes(lesson8, 'data-title="1. מסע הסייבר"');
assertIncludes(lesson8, 'data-title="2. פאזל הסייבר"');
assertIncludes(lesson8, 'data-title="3. חידון מסכם"');
assertIncludes(lesson8, 'data-title="6. מכירים את הכלים"');
assertIncludes(lesson8, 'data-title="7. מתכננים תוצר"');
assertIncludes(lesson8, 'data-title="8. מוכנים להתחיל"');
assertIncludes(lesson8, 'href="https://quiz.orma-ai.com/host"');
assertIncludes(lesson8, "„סייבר שאלון מסכם”");
assertIncludes(lesson8, "אפליקציה או מצגת אינטראקטיבית");
assertIncludes(lesson8, "מסמך הסבר קצר");
assertIncludes(lesson8, "מערכת הגנה לבית חכם");
assertIncludes(lesson8, "סימולטור החלטות סייבר");
assertIncludes(lesson8, "סייבר-מאץ׳");
assertIncludes(lesson8, "Base44");
assertIncludes(lesson8, "Lovable");
assertIncludes(lesson8, "Canva");
assertIncludes(lesson8, "Gamma");
assertIncludes(lesson8, "מסך פתיחה ← פעולה של המשתמש ← תגובת המערכת");
assertIncludes(lesson8, 'data-save="demoTool"');
assertIncludes(lesson8, 'data-save="demoReason"');
assertIncludes(lesson8, "ortCyberLesson8.v2");
assertIncludes(
  lesson8,
  "state.quizLaunched",
  "lesson 8 should derive quiz-stage completion from launching the supplied quiz",
);
assertIncludes(
  lesson8,
  'Boolean(value("demoTool")) && long("demoReason", 30)',
  "tool demo completion should require a tool choice and written reasoning",
);
assertIncludes(
  lesson8,
  "state.finalTopics.length >= 2",
  "lesson 8 planning should require at least two cyber topics",
);
assertIncludes(
  lesson8,
  "planSummary.textContent =",
  "lesson 8 should render the generated planning card as text",
);
assertIncludes(
  lesson8,
  "aria-pressed",
  "lesson 8 project and topic choices should expose selection state",
);
assert.ok(
  !/data-title="[^"]*(?:דק|שלב [אבגדהו])/.test(lesson8),
  "lesson 8 sidebar should use plain numeric labels without timing or lettered stages",
);
assert.ok(
  !lesson8.includes("cyber-city-"),
  "ORT Cyber lesson 8 should not use Cyber City files",
);

const slides8 = read("ort-cyber-slides-8.html");
assertIncludes(slides8, "ORT Cyber · מפגש 8 · סיכום ומטלת סיום");
assertIncludes(slides8, "מסע הקורס · 8 דקות");
assertIncludes(slides8, "פאזל הסייבר · 10 דקות");
assertIncludes(slides8, "חידון · 8 דקות");
assertIncludes(slides8, "הסבר המטלה · 10 דקות");
assertIncludes(slides8, "הדגמת כלים ובחירה · 15 דקות");
assertIncludes(slides8, "הדגמה 1 · Base44 ו־Lovable · 5 דקות");
assertIncludes(slides8, "הדגמה 2 · Canva/Gamma ו־GPT · 6 דקות");
assertIncludes(slides8, "תכנון מעשי · 21 דקות");
assertIncludes(slides8, "סיכום · 3 דקות");
assertIncludes(slides8, "תוצר צפוי: כלי נבחר ונימוק כתוב");
assertIncludes(slides8, 'href="ort-cyber-lesson-8.html#step-6"');
assertIncludes(slides8, 'href="ort-cyber-lesson-8.html#step-7"');
assertIncludes(slides8, 'href="ort-cyber-lesson-8.html#step-8"');
assertIncludes(slides8, 'href="https://quiz.orma-ai.com/host"');
assertIncludes(slides8, "„סייבר שאלון מסכם”");
assertIncludes(slides8, 'href="ort-cyber-lesson-8.html"');
assertIncludes(slides8, 'id="prevBtn"');
assertIncludes(slides8, 'id="nextBtn"');
assertIncludes(slides8, '"touchend"');
assert.equal(
  (slides8.match(/<section class="slide/g) || []).length,
  17,
  "slides 8 should include the complete 75-minute instructor journey",
);
assert.equal(
  (slides8.match(/<div class="notes">/g) || []).length,
  17,
  "every lesson 8 slide should include instructor notes",
);
assert.ok(
  !slides8.includes("cyber-city-"),
  "ORT Cyber slides 8 should not use Cyber City files",
);

assertInlineScriptsParse("ort-cyber-lesson-1.html");
assertInlineScriptsParse("ort-cyber-slides-1.html");
assertInlineScriptsParse("ort-cyber-lesson-2.html");
assertInlineScriptsParse("ort-cyber-slides-2.html");
assertInlineScriptsParse("ort-cyber-lesson-3.html");
assertInlineScriptsParse("ort-cyber-slides-3.html");
assertInlineScriptsParse("ort-cyber-phishing-sim.html");
assertInlineScriptsParse("ort-cyber-lesson-4.html");
assertInlineScriptsParse("ort-cyber-slides-4.html");
assertInlineScriptsParse("ort-cyber-encryption-lab.html");
assertInlineScriptsParse("ort-cyber-lesson-5.html");
assertInlineScriptsParse("ort-cyber-slides-5.html");
assertInlineScriptsParse("ort-cyber-lesson-6.html");
assertInlineScriptsParse("ort-cyber-slides-6.html");
assertInlineScriptsParse("ort-cyber-lesson-7.html");
assertInlineScriptsParse("ort-cyber-slides-7.html");
assertInlineScriptsParse("ort-cyber-ddos-dashboard.html");
assertInlineScriptsParse("ort-cyber-lesson-8.html");
assertInlineScriptsParse("ort-cyber-slides-8.html");

console.log("ort-cyber-course tests passed");
