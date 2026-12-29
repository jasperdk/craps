const {menu,setting}=require('./menu.js');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const http=require('node:http');
const {chromium}=require('playwright');
const errors=[];
const server=http.createServer((req,res)=>{
 const file=req.url.split('?')[0].replace(/^\/craps\//,'')||'index.html';
 const mime={'index.html':'text/html','manifest.webmanifest':'application/manifest+json','sw.js':'text/javascript','icon-192.png':'image/png','icon-512.png':'image/png'};
 if(!Object.hasOwn(mime,file)){res.writeHead(404);res.end();return}
 res.setHeader('content-type',mime[file]);res.end(fs.readFileSync(path.join(__dirname,'..',file)))
});
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const p=await browser.newPage({locale:'da-DK',viewport:{width:390,height:844}});
 const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:path.join(process.env.SHOTS,n+'.png'),fullPage:true})};
 p.setDefaultTimeout(9000);p.on('pageerror',e=>{errors.push(e.stack);console.error(e.stack)});
 const url='http://127.0.0.1:'+server.address().port+'/craps/';
 await p.goto(url);
 await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
 await p.context().setOffline(true);await p.goto(url+'?v=4.6');
 await p.waitForSelector('#offline');await p.waitForSelector('#pass');
 assert.equal(await p.evaluate(()=>rulesOf(s).set),'classic');
 // The strategy guide only advises. It never submits a bet.
 assert.equal(await p.evaluate(()=>pref.strategy),'strategyOff');
 assert.equal(await p.textContent('#strategyAdvice'),'');
 await setting(p,'#strategySetting','lowRisk');
 assert.match(await p.textContent('#strategyAdvice strong'),/1 på Pass Line/);
 await menu(p,'#skip');
 await setting(p,'#strategySetting','optimal');
 assert.match(await p.textContent('#strategyAdvice strong'),/1 på Don’t Pass/);
 assert.equal(await p.locator('#strategyAdvice dd').last().textContent(),'1,36 %');
 await setting(p,'#strategySetting','balanced');
 assert.match(await p.textContent('#strategyAdvice strong'),/10 på Pass Line/);
 assert.deepEqual(await p.evaluate(()=>[s.cash,s.bet,s.undo,s.rolls]),[1000,{},[],0]);
 await p.reload();
 assert.equal(await p.evaluate(()=>pref.strategy),'balanced');
 await p.click('#pass');
 await p.evaluate(()=>{randDie=()=>3});
 await p.click('#roll');
 assert.deepEqual(await p.locator('#strategyAdvice dd').allTextContents(),['10','+12','0 %']);
 assert.match(await p.textContent('#strategyAdvice p'),/6 kommer før 7/);
 await setting(p,'#strategySetting','lowRisk');
 assert.match(await p.textContent('#strategyAdvice strong'),/Undlad/);
 await menu(p,'#settings');await p.selectOption('#strategySetting','optimal');await p.click('#close');
 assert.equal(await p.evaluate(()=>pref.strategy),'optimal');
 await p.click('#odds');
 assert.equal(await p.locator('#strategyAdvice dd').count(),0);
 await p.click('#undo');
 await setting(p,'#dialogLang','en');
 assert.match(await p.textContent('#strategyAdvice p'),/6 comes before 7/);
 await setting(p,'[data-act=guide]');assert.equal(await p.isVisible('#strategyPanel'),false);
 await setting(p,'[data-act=guide]');
 for(const width of [320,390,701,820,951,1280]){
  await p.setViewportSize({width,height:844});
  assert.equal(await p.evaluate(()=>['#strategyPanel','#strategyAdvice'].every(k=>$(k).scrollWidth<=$(k).clientWidth)&&document.documentElement.scrollWidth<=innerWidth),true,'strategy width '+width)
 }
 await p.setViewportSize({width:390,height:844});
 const recommendations=await p.evaluate(()=>{
  const original=s;
  try{
   let count=0;
   for(const set of ['classic','extended'])for(const min of [1,5,10,25])for(const fee of [0,5])
   for(const point of [0,4,5,6,8,9,10])for(const cash of [0,1,6,10,25,30,100])
   for(const bet of [{},{pass:10},{dont:10},{pass:30},{pass:10,odds:10}])
   for(const mode of ['lowRisk','balanced','optimal']){
    s={...initial(),skip:true,rules:{...defaults,set,min,fee},point,bet,cash};
    const before=JSON.stringify(s),a=recommend(mode);
    if(before!==JSON.stringify(s))throw Error('Recommendation changed the game');
    if(!a?.k)continue;
    const g=structuredClone(s);
    if(applyMove({game:g},{kind:'add',k:a.k,v:a.v}))throw Error(JSON.stringify([s,a]));
    if(mode==='lowRisk'&&(point||a.v!==min)||mode==='balanced'&&a.v>Math.max(10,min))throw Error('Risk cap');
    count++
   }
   return count
  }finally{s=original}
 });
 assert.ok(recommendations>1000);
 const examples=await p.evaluate(()=>{
  const original=s;
  const pick=(bet,rules={},cash=1000,point=6)=>{
   s={...initial(),skip:true,rules:{...defaults,set:'extended',...rules},point,bet,cash};
   const a=recommend('optimal');
   return a?.k?[a.k,a.v,a.profit]:null
  };
  try{return [pick({dont:10}),pick({dont:10},{set:'classic'}),pick({},{fee:0}),pick({}),
   pick({pass:10},{set:'classic'},4),pick({pass:30},{set:'classic',min:25},30,5),
   pick({c6:10},{set:'classic'},0,0),pick({pass:10,odds:10})]}
  finally{s=original}
 });
 assert.deepEqual(examples,[['layOdds',10,8.33],null,['b6',1,1.2],['dc',1,1],null,['odds',26,39],null,null]);
 console.log(recommendations,'legal strategy suggestions checked');
 await setting(p,'#strategySetting','strategyOff');
 await setting(p,'#dialogLang','da');
 await p.evaluate(()=>{s=initial();localStorage.removeItem(statsKey('solo'));render()});
 const checks=await p.evaluate(()=>{
  let count=0;
  function eq(x,y,label){if(Math.abs(x-y)>1e-8||!Number.isFinite(x))throw Error(label+' '+x+' != '+y);count++}
  for(const fee of [0,5])for(const field12 of [2,3]){
   const rules={set:'extended',fee,field12,min:1,max:2};
   for(const k of [...advanced,'field',...numbers.map(n=>'p'+n)]){
    for(const point of [0,4,5,6,8,9,10]){
     if(!point&&k==='layOdds')continue;
     let trials=0,net=0;
     for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){
      const n=a+b,x=+k.slice(1),rates={4:2,5:1.5,6:1.2,8:1.2,9:1.5,10:2};
      const g={...initial(),cash:880,point,rules,bet:{[k]:120}};
      let delta=null;
      if(k==='field')delta=120*(n===2?2:n===12?field12:[3,4,9,10,11].includes(n)?1:-1);
      else if(k==='horn')delta=30*([2,12].includes(n)?30:[3,11].includes(n)?15:-1)-90;
      else if(k==='seven')delta=n===7?480:-120;
      else if(k==='craps')delta=[2,3,12].includes(n)?840:-120;
      else if(k==='layOdds')delta=n===7?120/rates[point]:n===point?-120:null;
      else if(point&&(n===7||n===x)){
       if(k[0]==='p')delta=n===7?-120:({4:216,5:168,6:140,8:140,9:168,10:216})[x];
       if(k[0]==='h')delta=n===x&&a===b?(x===6||x===8?1080:840):-120;
       if(k[0]==='b')delta=n===7?-120:120*rates[x]-1.2*fee;
       if(k[0]==='l')delta=n===7?(120-1.2*fee)/rates[x]:-120;
      }
      const rec=resolve(a,b,g);
      eq(rec.net,delta||0,k);eq(g.cash,delta===null?880:1000+delta,k);
      eq(sum(g.bet),delta===null?120:0,k);
      if(delta!==null){trials++;net+=delta}
     }
     if(trials)eq(edge(k,rules),-net/(120*trials),'edge '+k)
    }
   }
  }
  // Net Lay profit in cents, with half cents rounded up after commission.
  for(const k of ['l4','l10'])for(const [v,cents] of [[1,48],[3,143],[5,238],[9,428],[17,808]]){
   const g={...initial(),skip:true,point:6,rules:{...defaults,set:'extended',fee:5}};
   for(let i=0;i<v;i++)if(applyMove({game:g},{kind:'add',k,v:1}))throw Error('Lay rejected');
   const rec=resolve(3,4,g);
   eq(rec.net,cents/100,k+' stake '+v);eq(g.cash,1000+cents/100,k+' cash');
  }
  const classic={game:{...initial(),skip:true}};
  if(!applyMove(classic,{kind:'add',k:'horn',v:10}))throw Error('classic accepted Horn');
  const g={...initial(),cash:990,point:6,bet:{come:10}};
  const first=resolve(2,3,g);record(g,first,'solo','first');record(g,first,'solo','first');
  const second=resolve(3,4,g);record(g,second,'solo','second');
  const t=statsFor('solo');eq(t.weight,10,'weight');eq(t.net,-10,'net');eq(t.rolls,2,'duplicates');
  return count
 });
 console.log('Payout, edge and accounting checks',checks);
 // The first lesson wins 20 each time. Repeating it should add to the curve.
 await p.evaluate(()=>{lesson(0,'pass');lesson(0,'pass');closeModal()});
 assert.deepEqual(await p.evaluate(()=>statsFor('training').data),[1000,1020,1040]);
 await p.evaluate(()=>{
  const t=statsFor('training');
  delete t.cumulative;t.data=[1000,1020,1020];storeLocal(statsKey('training'),t)
 });
 await p.reload();
 assert.deepEqual(await p.evaluate(()=>statsFor('training').data),[1000,1020,1040]);
 await menu(p,'[data-tool=train]');await shot('training4');
 for(let i=0;i<await p.locator('[data-tool=lesson]').count();i++){
  await p.click('[data-index="'+i+'"]');await p.click('[data-tool=answer]');
  assert.doesNotMatch(await p.locator('#dialogMain').textContent(),/NaN|undefined/);
  await p.click('#dialogMain [data-tool=train]')
 }
 await p.click('#close');assert.equal(await p.evaluate(()=>s.cash),1000);
 assert.equal(await p.evaluate(()=>statsFor('training').done.length),17);
 await menu(p,'[data-tool=prob]');await p.click('[data-num="8"]');
 assert.equal(await p.locator('.hit').count(),5);await shot('prob4');await p.click('#close');
 await menu(p,'#tableRules');await p.selectOption('#rule-set','extended');await p.selectOption('#rule-field12','3');await p.click('[data-tool=saveRules]');
 await p.click('#horn');await shot('extra4');
 // Check the DOM in the same event, before any timer or animation can finish.
 assert.equal(await p.evaluate(()=>{
  randDie=()=>1;
  document.querySelector('#roll').click();
  return s.rolls===1 && s.cash===1270 && imgs.every((img,i)=>img.src===assets[i][1])
    && !document.querySelector('.flight,.cube') && !document.querySelector('.dice').getAnimations({subtree:true}).length;
 }),true);
 assert.equal(await p.evaluate(()=>s.cash),1270);
 await menu(p,'#settings');await p.selectOption('#theme','riviera');await p.click('[data-pref=voice]');await p.click('#close');
 await menu(p,'[data-tool=stats]');await shot('stats4');await p.click('#close');
 await p.reload();assert.equal(await p.evaluate(()=>s.cash),1270);
 assert.equal(await p.evaluate(()=>rulesOf(s).set),'extended');
 assert.equal(await p.evaluate(()=>pref.theme),'riviera');
 await p.click('[data-tool=advanced]');await shot('blue4');
 for(const width of [320,375,700,844,1024,1440]){
  await p.setViewportSize({width,height:width===844?390:850});
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
 }
 for(const code of ['da','en']){
  await setting(p,'#dialogLang',code);
  for(const cash of [0,4,5]){
   const [actual,expected]=await p.evaluate(cash=>{
    s={...initial(),rules:{...defaults,set:'extended',min:5},cash,point:6,bet:{pass:1000-cash}};
    render();return [$('.tip p').textContent,cash<5?tr('noOdds',5):tr('oddsTip')]
   },cash);
   assert.equal(actual,expected,code+' Odds with cash '+cash)
  }
 }
 assert.deepEqual(errors,[]);console.log('PWA offline, trainer, stats, themes and extended betting passed.')
 }finally{server.close();await browser.close()}
})()
