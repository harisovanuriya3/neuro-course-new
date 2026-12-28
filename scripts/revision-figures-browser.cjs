/* Run against a started candidate: FIGURE_BASE=http://127.0.0.1:3457 NODE_PATH=... node scripts/revision-figures-browser.cjs */
const assert = require("node:assert/strict");
const {chromium} = require("playwright");
const chromiumPack = require("@sparticuz/chromium").default;
const base = process.env.FIGURE_BASE || "http://127.0.0.1:3457";

async function go(page, path, fragment) {
  const res = await page.goto(base+path+"#"+fragment, {waitUntil:"load", timeout:90000});
  assert.equal(res.status(),200, path);
  const fig=page.locator("#"+fragment);
  assert.equal(await fig.count(),1,path+"#"+fragment);
  return fig;
}
async function withViewport(browser, width, language) {
  const page=await browser.newPage({viewport:{width,height:850},hasTouch:width===390,isMobile:width===390});
  await page.route("**/*", route => route.request().url().startsWith(base) ? route.continue() : route.abort());
  for (const [n,id] of [[7,"m07-reflex-arc"], [9,"m09-stretch-reflex"]]) {
    const path="/modules/"+n+"/theory?lang="+language;
    const fig=await go(page,path,id);
    await fig.getByRole("img").waitFor();
    assert.equal(await fig.locator("svg > desc").count(),1);
    const group=fig.getByRole("group").first();
    const buttons=group.getByRole("button");
    const zoom=group.getByRole("status");
    const frame=fig.getByRole("region");
    const visualWidth=async()=>frame.evaluate(el=>({scroll:el.scrollWidth,client:el.clientWidth}));
    const box=await fig.boundingBox();
    assert(box.x >= -1 && box.x+box.width <= width+1, JSON.stringify({n,width,language,box}));
    assert.equal(await zoom.innerText(),"100%");
    // Click the diagram via its accessible tap overlay, then increase with keyboard.
    await fig.locator("button").last().click();
    await page.waitForFunction(id=>document.querySelector("#"+id+" output")?.textContent==="125%",id);
    await frame.press("+");
    assert.equal(await zoom.innerText(),"150%");
    let widths=await visualWidth();
    assert(widths.scroll >= widths.client*1.45,JSON.stringify(widths));
    await frame.evaluate(el=>{el.scrollLeft=100});
    assert((await frame.evaluate(el=>el.scrollLeft))>0);
    await buttons.nth(0).click();
    assert.equal(await zoom.innerText(),"125%");
    await buttons.nth(2).click();
    assert.equal(await zoom.innerText(),"100%");
    assert.equal(await frame.evaluate(el=>el.scrollLeft),0);
    widths=await visualWidth();
    assert(widths.scroll <= widths.client+1, JSON.stringify(widths));
    const libraryId="media-"+id;
    const libraryHref="/resources?lang="+language+"#"+libraryId;
    const sourceHref=path+"#"+id;
    assert.equal(await fig.locator("a[href='"+libraryHref+"']").count(),1);
    const media=await go(page,"/resources?lang="+language,libraryId);
    assert.equal(await media.locator("a[href='"+sourceHref+"']").count(),1);
    if(width===390 && language==="RU" && n===9 && process.env.FIGURE_SCREENSHOT) {
      const diagram=await go(page,path,id);
      await diagram.getByRole("img").screenshot({path:process.env.FIGURE_SCREENSHOT,timeout:30000});
    }
  }
  const evoked=await go(page,"/modules/2/theory?lang="+language,"evoked-potential-infographic");
  assert.equal(await evoked.locator('a[href="/resources?lang='+language+'#media-m02-evoked-averaging"]').count(),1);
  assert.equal(await page.locator('img[src="/images/module2/evoked-averaging-'+language.toLowerCase()+'.png"]').count(),1);
  const eeg=page.locator("#m02-eeg-signal-path");
  assert.equal(await eeg.locator('a[href="/resources?lang='+language+'#m02-eeg-signal-media"]').count(),1);
  assert.equal(await eeg.getByTestId("eeg-signal-path").count(),1);
  const media2=await go(page,"/resources?lang="+language,"media-m02-evoked-averaging");
  assert.equal(await media2.locator('a[href="/modules/2/theory?lang='+language+'#evoked-potential-infographic"]').count(),1);
  assert.equal(await page.locator('#m02-eeg-signal-media a[href="/modules/2/theory?lang='+language+'#m02-eeg-signal-path"]').count(),1);
  const r=await page.goto(base+"/modules/9/interactive?lang="+language,{waitUntil:"load"});
  assert.equal(r.status(),200);
  const lab=page.getByTestId("stretch-reflex-diagram").first();
  assert.equal(await lab.locator('[data-inhibition="active"]').count(),1);
  await page.getByRole("checkbox").first().uncheck();
  assert.equal(await lab.locator('[data-inhibition="disabled"]').count(),1);
  await page.close();
}
(async()=>{
  const browser=await chromium.launch({args:chromiumPack.args,executablePath:await chromiumPack.executablePath(),headless:true});
  try {
    for (const language of ["RU","EN","KZ"]) {
      await withViewport(browser,390,language);
      await withViewport(browser,1280,language);
    }
    console.log("Passed: exact M2/M7/M9 theory and media anchors, zoom buttons, tap, keyboard, panning/reset, no figure overflow at 390/1280px across RU/EN/KZ.");
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
