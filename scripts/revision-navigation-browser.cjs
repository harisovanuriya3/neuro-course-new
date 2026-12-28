const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const {load}=require('./check-tests.cjs');
const {sectionOrder}=load('content/sections.ts');
const root=process.env.COURSE_TEST_URL||'http://127.0.0.1:3150';
const paths=process.argv.includes('--routes');
(async()=>{
 const alternative=process.env.COURSE_SERVERLESS_CHROMIUM?require('@sparticuz/chromium').default:null;
 const browser=await chromium.launch(alternative?{args:alternative.args,executablePath:await alternative.executablePath()}:{headless:true,executablePath:process.env.COURSE_BROWSER_EXECUTABLE,args:['--no-sandbox']});
 try{
 for(const lang of ['RU','EN','KZ']){
  const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  p.setDefaultTimeout(9500);
  await p.route('**/*',r=>new URL(r.request().url()).origin===root?r.continue():r.abort());
  async function go(url){
   const res=await p.goto(root+url,{waitUntil:'domcontentloaded'});assert.equal(res.status(),200,url);
  }
  await go('/?lang='+lang);
  await Promise.all([p.waitForURL('**/login?**'),p.getByTestId('student-entry').click()]);
  assert.equal(new URL(p.url()).searchParams.get('lang'),lang);
  await p.locator('input[autocomplete="username"]').waitFor();
  await go('/?lang='+lang);
  await Promise.all([p.waitForURL('**/modules/1/objectives?lang='+lang),p.getByTestId('guest-entry').click()]);
  await p.getByTestId('task-progress-panel').getByRole('link').first().waitFor();
  await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
  const mobile=p.getByTestId('course-sidebar-mobile');
  const rect=await mobile.boundingBox();assert(rect&&rect.y>=0&&rect.y+rect.height<=845);
  await mobile.locator('summary').click();
  await Promise.all([p.waitForURL('**/modules/1/theory?lang='+lang),mobile.locator('a[href="/modules/1/theory?lang='+lang+'"]').click()]);
  await go('/modules/1?lang='+lang+'#learning-map');
  assert.equal(await p.locator('#learning-map').count(),1);
  await go('/sections?lang='+lang+'&kind=cases');
  assert.equal(await p.locator('[data-section-module]').count(),25);
  await Promise.all([p.waitForURL('**/modules/9/cases?lang='+lang),p.locator('[data-section-module="9"]').click()]);
  await go('/exam?lang='+lang);
  await Promise.all([p.waitForURL('**/sections?lang='+lang+'&kind=tests#section-modules'),p.getByTestId('exam-practice-entry').click()]);
  await go('/exam?lang='+lang);
  await p.getByTestId('exam-configure-entry').click();
  await p.locator('#exam-setup button[aria-pressed="false"]').first().click();
  await p.getByTestId('exam-start').click();
  const papers=p.locator('article[id^="exam-"]');
  await papers.first().waitFor();
  assert.equal(await papers.count(),25);
  const finishButton=p.getByRole('button',{name:{RU:'Завершить попытку',KZ:'Талпынысты аяқтау',EN:'Finish attempt'}[lang],exact:true});
  await finishButton.click();
  await p.locator('#exam-setup [role="alert"]').waitFor();
  assert.equal(await p.getByTestId('exam-objective-result').count(),0);
  await p.waitForFunction(()=>document.activeElement?.id.startsWith('exam-'));
  const q=await p.evaluate(l=>JSON.parse(localStorage.getItem('neuro-course:exam:'+l+':v4')).version,lang);
  for(const item of q){
   const card=p.locator('[id="exam-'+item.id+'"]');
   if(item.responseType==='written')await card.locator('textarea').fill('A test response preserved after a reload.');
   else if(item.responseType==='sequence'){
    await card.getByRole('button',{name:item.sequenceItems[0].text,exact:true}).click();
    const undo={RU:'Отменить',KZ:'Болдырмау',EN:'Undo'}[lang];
    await card.getByRole('button',{name:undo,exact:true}).click();
    for(const id of item.correctOrder)await card.getByRole('button',{name:item.sequenceItems.find(x=>x.id===id).text,exact:true}).click();
   }else await card.getByRole('radio').first().check();
  }
  await p.reload({waitUntil:'domcontentloaded'});await papers.first().waitFor();assert.equal(await papers.count(),25);
  await finishButton.click();
  await p.getByTestId('exam-objective-result').waitFor();assert.equal(await p.locator('textarea').count(),0);
  console.log(`PASS ${lang}: guest, student login form, persistent mobile sidebar, type index, 25-item exam, answers restored and result shown`);
  await p.close();
 }
 const p=await browser.newPage({viewport:{width:1280,height:880},reducedMotion:'reduce'});
 await p.goto(root+'/modules/9/theory?lang=RU',{waitUntil:'domcontentloaded'});
 const desktop=p.getByTestId('course-sidebar-desktop');await desktop.waitFor();
 await p.evaluate(()=>window.scrollTo(0,Math.min(1700,document.body.scrollHeight-innerHeight)));
 const rect=await desktop.boundingBox();assert(rect&&rect.y>=0&&rect.y<180);
 await desktop.getByRole('link',{name:/Практика/}).click();await p.waitForURL('**/modules/9/practice?lang=RU');
 console.log('PASS desktop sidebar still clickable after scrolling');
 }finally{await browser.close()}
 if(paths){
  const work=['RU','EN','KZ'].flatMap(l=>Array.from({length:25},(_,i)=>i+1).flatMap(m=>sectionOrder.map(s=>`/modules/${m}/${s}?lang=${l}`)));
  let i=0;await Promise.all(Array.from({length:7},async()=>{while(i<work.length){const u=work[i++];const r=await fetch(root+u);assert(r.ok,u+' '+r.status);const b=await r.text();assert(!b.includes('NEXT_HTTP_ERROR_FALLBACK;404'),u);}}));console.log(`PASS ${work.length} localized module section routes`);
 }
})().catch(e=>{console.error(e);process.exitCode=1});
