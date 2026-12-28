const assert = require("node:assert/strict");
const { load } = require("./check-tests.cjs");

const { getLesson } = load("content/index.ts");
const languages = ["RU", "EN", "KZ"];
const theoryIds = ["neural-centres", "neural-centres-integration", "neural-centres-dynamics", "neural-centres-interpretation"];
const refs7 = "neural-centres-reading";
const captions = { RU: "Нервные центры:", EN: "Neural centres:", KZ: "Жүйке орталықтары:" };

function structure(lang) {
  const first = getLesson(1, "theory", lang);
  const cns = first.sections.findIndex(section => section.id === "cns-pns");
  assert(cns >= 0 && first.sections[cns + 1].id === "neural-centres-intro");
  assert(first.sections[cns + 1].blocks.some(block => block.type === "theory-links" && block.items.some(item => item.href === `/modules/7/theory?lang=${lang}#neural-centres`)));
  const theory = getLesson(7, "theory", lang);
  assert.equal(theory.kind, "theory");
  assert(theory.sections.some(section => section.id === "stretch-and-golgi"));
  assert(theory.sections.some(section => section.id === "conditioned-learning"));
  for (const id of theoryIds) {
    const all = theory.sections.filter(section => section.id === id);
    assert.equal(all.length, 1, lang + " " + id);
    assert(all[0].blocks.length >= 2 && all[0].title.length > 10);
  }
  assert(theory.sections.find(section => section.id === theoryIds[0]).title.startsWith(captions[lang]));
  const links = theory.sections.flatMap(sec => sec.blocks.filter(block => block.type === "theory-links").flatMap(block => block.items.map(item => item.href)));
  assert(links.includes(`/modules/7/theory?lang=${lang}#m07-reflex-arc`));
  assert(links.includes(`/modules/9/theory?lang=${lang}#m09-stretch-reflex`));
  assert(links.includes(`/modules/7/references?lang=${lang}#${refs7}`));
  const m7Sources = getLesson(7, "references", lang);
  assert(m7Sources.cards.some(card => card.id === refs7));
  for (const host of ["rsmu.ru", "komeco.edu.kz", "library.wku.edu.kz", "ncbi.nlm.nih.gov", "openstax.org"]) assert(m7Sources.sources.some(item => new URL(item.href).hostname.endsWith(host)), host);
  for (let moduleId = 1; moduleId <= 25; moduleId++) {
    const sources = getLesson(moduleId, "references", lang).sources;
    assert(sources.some(item => item.href.startsWith("https://webirbis.qmu.kz/")));
    assert(sources.some(item => item.href === "https://www.geotar.ru/lots/NF0023620.html"));
    if (moduleId === 8) assert(sources.some(item => item.title.includes("13th ed.") && item.href.includes("9781455770052")));
  }
}

async function browserCheck(base) {
  const { chromium } = require("playwright");
  const alternative = process.env.COURSE_SERVERLESS_CHROMIUM ? require("@sparticuz/chromium").default : null;
  const browser = await chromium.launch(alternative
    ? { args: alternative.args, executablePath: await alternative.executablePath() }
    : { headless: true, executablePath: process.env.COURSE_BROWSER_EXECUTABLE, args: ["--no-sandbox"] });
  try {
    for (const lang of languages) {
      const p = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
      await p.route("**/*", r => new URL(r.request().url()).origin === base ? r.continue() : r.abort());
      const entry = `/modules/7/theory?lang=${lang}`;
      const resp = await p.goto(base + `/modules/1/theory?lang=${lang}#neural-centres-intro`, { waitUntil: "domcontentloaded" });
      assert.equal(resp.status(), 200);
      assert.equal(await p.locator("#neural-centres-intro").count(), 1);
      await Promise.all([p.waitForURL(`**${entry}#neural-centres`), p.locator(`#neural-centres-intro a[href="${entry}#neural-centres"]`).click()]);
      for (const id of theoryIds) assert.equal(await p.locator(`section#${id}`).count(), 1);
      const arcFigure = p.locator(`#reflex-arc-physiology a[href="${entry}#m07-reflex-arc"]`);
      await arcFigure.click();
      await p.waitForURL(`**${entry}#m07-reflex-arc`);
      assert.equal(await p.locator("#m07-reflex-arc").count(), 1);
      const refs = `/modules/7/references?lang=${lang}#${refs7}`;
      await Promise.all([p.waitForURL(`**${refs}`), p.locator(`#neural-centres a[href="${refs}"]`).click()]);
      assert.equal(await p.locator(`#${refs7}`).count(), 1);
      await Promise.all([p.waitForURL(`**${entry}#neural-centres-integration`), p.locator(`#${refs7} a[href="${entry}#neural-centres-integration"]`).click()]);
      const m9 = `/modules/9/theory?lang=${lang}#m09-stretch-reflex`;
      await Promise.all([p.waitForURL(`**${m9}`), p.locator(`#reflex-arc-physiology a[href="${m9}"]`).click()]);
      assert.equal(await p.locator("#m09-stretch-reflex").count(), 1);
      await p.close();
      console.log("Browser pass " + lang + ": M1 primer → M7 theory, local figure, sources/return, M9 figure");
    }
  } finally {
    await browser.close();
  }
}

languages.forEach(structure);
console.log("Structure passed: M7 neural centres, exact figure links and 75 localized references");
if (process.argv.includes("--browser")) browserCheck(process.env.COURSE_TEST_URL || "http://127.0.0.1:3150").catch(e => { console.error(e); process.exitCode = 1; });
