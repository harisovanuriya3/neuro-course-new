#!/usr/bin/env node
const assert=require('node:assert/strict');
const fs=require('node:fs');
const React=require('react');
const {renderToStaticMarkup}=require('react-dom/server');
const {transformSync}=require('next/dist/build/swc');
const {chromium}=require('playwright');
const root=process.cwd();
const {load}=require('./check-tests.cjs');
const files=['m01-05','m06-10','m11-15','m16-20','m21-25'];
const rows=files.flatMap(file=>require(root+'/content/exercise-expansion/'+file+'.json'));
const fixture=process.argv.includes('--fixture');
const base=process.env.COURSE_TEST_URL||'http://127.0.0.1:3162';
const counted=(s,re)=>(s.match(re)||[]).length;
const index=(lang,type)=>base+'/modules/virtual-patient?lang='+lang+(type?'&type='+type:'');
const sample=fixture?[[rows[0],'RU'],[rows[0],'EN'],[rows[0],'KZ']]:rows.filter((row,i)=>i===0||row.moduleId!==rows[i-1].moduleId).map((row,i)=>[row,['RU','EN','KZ'][i%3]]);
const stateModule=require(root+'/content/exercise-expansion-state.ts');
const {emptyLabAttempt,restoreLabAttempt,selectLabChoice,submitLabChoice,gotoLabStage,labDisclosure}=stateModule;
function stateTests(){
 let configurations=0;
 assert.deepEqual(restoreLabAttempt('not-json'),emptyLabAttempt());
 assert.deepEqual(restoreLabAttempt('{"step":1,"choices":[null,1],"checked":[true,true]}'),emptyLabAttempt());
 for(const r of rows)for(let first=0;first<3;first++)for(let second=0;second<3;second++){
   let a=emptyLabAttempt(); const disclose=(feedback,summary)=>assert.deepEqual(labDisclosure(a),{feedback,summary},r.id);
   disclose(false,false); assert.equal(gotoLabStage(a,1),a); assert.equal(submitLabChoice(a),a);
   a=selectLabChoice(a,first);disclose(false,false); a=submitLabChoice(a); disclose(true,false);
   assert.equal(selectLabChoice(a,(first+1)%3),a);
   a=gotoLabStage(a,1);disclose(false,false); a=selectLabChoice(a,second);disclose(false,false);
   a=submitLabChoice(a); disclose(true,true); assert.deepEqual(restoreLabAttempt(JSON.stringify(a)),a);
   a=gotoLabStage(a,0);disclose(true,false); a=gotoLabStage(a,1);disclose(true,true);
   configurations++;
 }
 return configurations;
}
// Render the actual production component, not a duplicate template.
function transform(m,f,tsx){
 const source=fs.readFileSync(f,'utf8');
 m._compile(transformSync(source,{filename:f,jsc:{parser:{syntax:'typescript',tsx},target:'es2022',transform:{react:{runtime:'automatic'}}},module:{type:'commonjs'}}).code,f);
}
require.extensions['.tsx']=(m,f)=>transform(m,f,true);
require.extensions['.ts']=(m,f)=>transform(m,f,false);
require.extensions['.css']=(m)=>{m.exports=new Proxy({},{get:(_,key)=>key==='__esModule'?false:String(key)});};
const {LabExercisePanel}=require(root+'/components/LabExercise.tsx');
function renderingTests(){
 let renders=0;
 for(const exercise of rows) for(const language of ['RU','EN','KZ']){
  const render=(state,loaded=true)=>{
   renders++;
   return renderToStaticMarkup(React.createElement(LabExercisePanel,{exercise,language,state,loaded,setState:()=>{}}));
  };
  const contains=(h,token)=>h.includes('data-testid="'+token+'"');
  let v=emptyLabAttempt(); let h=render(v,false);
  assert(!contains(h,'r62-feedback')&&!contains(h,'r62-summary')&&!contains(h,'r62-next'),exercise.id);
  assert.equal(contains(h,'r62-model-data'),exercise.visual.stage===0,exercise.id);
  assert.equal((h.match(/type="radio"/g)||[]).length,3,exercise.id);
  v=submitLabChoice(selectLabChoice(v,(exercise.stages[0].correct+1)%3));
  h=render(v);assert(contains(h,'r62-feedback')&&contains(h,'r62-next')&&!contains(h,'r62-summary'),exercise.id);
  v=gotoLabStage(v,1);
  h=render(v);assert(!contains(h,'r62-feedback')&&!contains(h,'r62-next')&&!contains(h,'r62-summary'),exercise.id);
  assert.equal(contains(h,'r62-model-data'),exercise.visual.stage===1,exercise.id);
  v=restoreLabAttempt(JSON.stringify(submitLabChoice(selectLabChoice(v,exercise.stages[1].correct))));
  h=render(v);assert(contains(h,'r62-feedback')&&contains(h,'r62-summary')&&!contains(h,'r62-next')&&h.includes('1/2'),exercise.id);
 }
 return renders;
}
const componentRenders=renderingTests();
const {listVirtualPatientCases,getVirtualPatientScenario}=load('content/virtual-patients.ts');
const {patientMaterialKind}=load('content/virtual-patient-categories.ts');
function legacy(language){
 const old={clinical:[],simulation:[]};
 for(let module=1;module<=25;module++)for(const c of listVirtualPatientCases(module,language)){
   const kind=patientMaterialKind(c.id,c.origin,module);
   old[kind].push([module,c.id]);
 }
 assert.deepEqual([old.clinical.length,old.simulation.length],[250,127]);
 for(const [module,id] of [old.clinical.find(([m,x])=>m===1 && x==='original'),old.simulation[0]]){
   const item=getVirtualPatientScenario(module,language,id);assert.equal(item.stages.length,6);
 }
 return old;
}
const labsHtml=[];
const statePaths=stateTests();
(async()=>{
for(const language of ['RU','EN','KZ']){
 const [a,b,c]=await Promise.all(['','simulation','all'].map(async type=>{
  const r=await fetch(index(language,type));assert.equal(r.status,200);return r.text();
 }));
 const counts=[a,b,c].map(text=>counted(text,/data-testid="vp-index-case"/g));
 assert.deepEqual(counts,[250,127+rows.length,377+rows.length]);
 assert.equal(counted(a, /data-testid="exercise-video-shelf"/g),0);
 const old=legacy(language);
 const link=(m,id)=>'/modules/'+m+'/virtual-patient?lang='+language+'&amp;case='+encodeURIComponent(id)+'"';
 for(const [m,id] of old.clinical)assert(a.includes(link(m,id))&&c.includes(link(m,id)),'missing legacy clinical '+m+'/'+id);
 for(const [m,id] of old.simulation)assert(b.includes(link(m,id))&&c.includes(link(m,id)),'missing legacy exercise '+m+'/'+id);
 for(const item of rows){
   const marker='case='+item.id;
   assert(!a.includes(marker),marker+' leaked into patients');
   assert(b.includes(marker)&&c.includes(marker),marker+' not listed');
 }
 labsHtml.push({language,counts});
}
if(!fixture)assert.equal(rows.length,123);
if(process.argv.includes('--http-only')){console.log(JSON.stringify({http:labsHtml,statePaths,componentRenders,browser:[],browserChecked:false}));return;}
const browser=await chromium.launch({headless:true,executablePath:process.env.COURSE_BROWSER_EXECUTABLE||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
const checks=[];
const errors=[];
try{
 let next=0;
 await Promise.all(Array.from({length:3},async()=>{
   const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
   page.on('pageerror',error=>errors.push(String(error)));
   await page.route('**/*',route=>{const u=new URL(route.request().url());return u.origin===base||!u.protocol.startsWith('http')?route.continue():route.abort()});
   page.setDefaultTimeout(20000);
   while (next<sample.length){
     const [row,language]=sample[next++];
     const n=language==='RU'?0:language==='EN'?1:2;
     const url=base+'/modules/'+row.moduleId+'/virtual-patient?lang='+language+'&case='+row.id;
     const r=await page.goto(url,{waitUntil:'domcontentloaded'});assert.equal(r.status(),200);
     const lab=page.getByTestId('r62-lab'); await lab.waitFor(); await lab.getByRole('heading',{name:row.title[n],exact:true}).waitFor();
     const before=lab.getByTestId('r62-feedback'),summary=lab.getByTestId('r62-summary'),check=lab.getByTestId('r62-check');
     assert.equal(await before.count(),0);assert.equal(await summary.count(),0);
     assert(await check.isDisabled());assert.equal(await lab.getByTestId('r62-model-data').count(),row.visual.stage===0?1:0);
     await lab.getByRole('radio').nth((row.stages[0].correct+1)%3).check();
     assert.equal(await before.count(),0);
     await check.click(); await before.waitFor();
     assert((await before.innerText()).includes(row.stages[0].mechanism[n]));
     const go=lab.getByTestId('r62-next');await go.click();await lab.getByRole('heading',{name:row.stages[1].title[n],exact:true}).waitFor();
     assert.equal(await before.count(),0);assert.equal(await summary.count(),0);
     assert.equal(await lab.getByTestId('r62-model-data').count(),row.visual.stage===1?1:0);
     await lab.getByRole('radio').nth(row.stages[1].correct).check();await check.click();await summary.waitFor();
     assert((await summary.innerText()).includes(row.summary[n]));assert((await summary.innerText()).includes('1/2'));
     const wrap=await lab.evaluate(x=>({left:x.getBoundingClientRect().left,right:x.getBoundingClientRect().right,viewport:innerWidth}));assert(wrap.left>=0 && wrap.right<=wrap.viewport+1,JSON.stringify(wrap));
     await page.reload({waitUntil:'domcontentloaded'});await summary.waitFor();assert((await summary.innerText()).includes('1/2'));
     await summary.getByRole('button').click();await check.waitFor();assert(await check.isDisabled());assert.equal(await summary.count(),0);
     checks.push({module:row.moduleId,language,id:row.id,answer:'hidden until submission',data:'shown before answer',restored:true});
   }
   await page.close();
 }));
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({http:labsHtml,statePaths,componentRenders,browserChecked:true,browser:checks.sort((a,b)=>a.module-b.module)}));
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
