const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const site = process.env.COURSE_TEST_URL || "http://127.0.0.1:3160";
const tags = {RU:"ru",EN:"en",KZ:"kk"};
(async () => {
  const engine = process.env.COURSE_SERVERLESS_CHROMIUM ? require("@sparticuz/chromium").default : null;
  const browser = await chromium.launch(engine
    ? {args:engine.args, executablePath:await engine.executablePath()}
    : {headless:true, executablePath:process.env.COURSE_BROWSER_EXECUTABLE, args:["--no-sandbox"]});
  try {
    for (const [lang, tag] of Object.entries(tags)) {
      const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
      const errors = [];
      page.on("pageerror", error => errors.push(String(error)));
      await page.route("**/*", route => new URL(route.request().url()).origin === site ? route.continue() : route.abort());
      const result = await page.goto(`${site}/?lang=${lang}#preface`,{waitUntil:"domcontentloaded"});
      assert.equal(result.status(),200);
      const preface = page.getByTestId("preface-narration");
      await preface.locator("select").first().selectOption("KZ");
      const audio = preface.locator("audio");
      await audio.locator('xpath=../audio[@data-preface-language="kk"]').waitFor();
      await preface.locator("select").first().selectOption("EN");
      await audio.locator('xpath=../audio[@data-preface-language="en"]').waitFor();
      assert.equal(await audio.getAttribute("controls"),"");
      assert.equal(await audio.getAttribute("src"),"/assets/narration/preface-en.mp3");
      const avatar = page.locator("[data-lecturer-video-panel]");
      const video = avatar.locator("video");
      assert.equal(await video.locator("source").getAttribute("src"),`/assets/narration/avatar-preface-${tag}.mp4`);
      const size = avatar.locator("[data-video-size]");
      const controls = size.getByRole("group");
      await controls.getByRole("button").first().click();
      assert.equal(await size.getAttribute("data-video-size"),"compact");
      const compact = await video.boundingBox();
      await controls.getByRole("button").nth(1).click();
      assert.equal(await size.getAttribute("data-video-size"),"normal");
      const normal = await video.boundingBox();
      assert(normal.width > compact.width, `width ${normal.width} vs compact ${compact.width}`);
      await avatar.locator("select").first().selectOption("KZ");
      await video.locator('source[src$="avatar-preface-kk.mp4"]').waitFor({state:"attached"});
      assert.equal(await video.locator("track").count(),3);
      for (const track of await video.locator("track").all()) {
        const src = await track.getAttribute("src");
        assert(src.includes("avatar-preface-kk-"));
        const asset = await page.request.get(site+src);
        assert.equal(asset.status(),200);
        assert((await asset.text()).startsWith("WEBVTT"));
      }
      const cc = controls.locator("select").last();
      await cc.selectOption("off");
      assert((await video.evaluate(v => Array.from(v.textTracks, t=>t.mode))).every(mode => mode === "disabled"));
      await cc.selectOption("2");
      assert.equal(await video.evaluate(v => v.textTracks[2].mode),"showing");
      await controls.locator("select").first().selectOption("1.25");
      assert.equal(await video.evaluate(v => v.playbackRate),1.25);
      for (const u of ["/assets/narration/avatar-preface-kk.mp4","/assets/narration/preface-kk.mp3","/assets/narration/preface-en.mp3"]) {
        const asset = await page.request.get(site+u,{headers:{range:"bytes=0-1023"}});
        assert.equal(asset.status(),206,u);
        assert.equal((await asset.body()).byteLength,1024,u);
      }
      await page.goto(`${site}/modules/7/theory?lang=${lang}#author-avatar`,{waitUntil:"domcontentloaded"});
      const theoryAvatar = page.locator('[data-lecturer-video-panel]');
      await theoryAvatar.locator("summary").first().click();
      assert.equal(await theoryAvatar.locator("nav a").count(),3);
      assert.equal(await theoryAvatar.locator("video, audio").count(),0);
      assert.deepEqual(errors,[]);
      console.log(`${lang}: preface switching, MP3, avatar video and 3 CC, sizing, speed, and theory language links passed.`);
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
