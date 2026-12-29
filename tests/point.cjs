const {menu}=require('./menu.js');
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const p=await browser.newPage({locale:'da-DK',viewport:{width:390,height:844},serviceWorkers:'block'});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('http://localhost:3000/**',route=>route.fulfill({path:path.join(__dirname,'..','index.html'),contentType:'text/html'}));
  await p.goto('http://localhost:3000/');
  // Test all point/box combinations and all 36 possible first rolls of the next round.
  const count=await p.evaluate(()=>{
   let cases=0;
   for(const point of numbers)for(const x of numbers)for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){
    const g={...initial(),point,cash:930,bet:{pass:10,odds:10,['p'+x]:30,['c'+x]:10,['d'+x]:10}};
    const rec=resolve(Math.floor(point/2),Math.ceil(point/2),g);
    const lineWin=10+({4:20,5:15,6:12,8:12,9:15,10:20})[point];
    const placeWin=({4:54,5:42,6:35,8:35,9:42,10:54})[x];
    if(!rec.end||g.point||g.rounds!==1||rec.net!==lineWin+(point===x?placeWin:0))throw Error('Incorrect settlement');
    if(sum(g.bet)!==(point===x?30:50)||g.cash+sum(g.bet)!==1000+rec.net)throw Error('Missing stake');
    if(point===x&&!rec.items.find(i=>i.k==='p'+x)?.kept)throw Error('Winning Place taken down');
    const before=g.cash;
    const second=resolve(a,b,g);
    const decides=point!==x&&[x,7].includes(a+b);
    if(second.net!==0||g.cash!==before+(decides?20:0)||sum(g.bet)!==(point===x||decides?30:50))throw Error('Incorrect carry-over');
    if(g.bet['p'+x]!==30)throw Error('Place worked on come-out');
    if(decides&&second.items.find(i=>i.k==='c'+x)?.delta!==(a+b===7?-10:10))throw Error('Come settled incorrectly');
    cases++;
   }
   return cases
  });
  assert.equal(count,1296);
  const repeated=await p.evaluate(()=>{
   const g={...initial(),cash:978,point:5,bet:{pass:10,p6:12}};
   return [[3,3],[2,4],[4,3]].map(([a,b])=>{
    const rec=resolve(a,b,g);return [g.cash,g.bet.p6||0,rec.net]
   })
  });
  assert.deepEqual(repeated,[[992,12,14],[1006,12,14],[1006,0,-22]]);
  await menu(p,'#skip');await p.click('#pass');
  await p.evaluate(()=>{let dice=[3,3,3,3];randDie=()=>dice.shift()});
  await p.click('#roll');await p.click('#p8');
  assert.equal(await p.evaluate(()=>s.bet.p8),undefined);
  await p.click('[data-amount-choice="12"]');await p.click('#roll');
  assert.match(await p.locator('#lesson').textContent(),/Point 6 ramt/);
  assert.match(await p.locator('.outcomes').textContent(),/Pause under come-out/);
  assert.doesNotMatch(await p.locator('.outcomes').textContent(),/Pass Line/);
  assert.equal(await p.locator('#p8 .chip.off').count(),1);
  assert.equal(await p.evaluate(()=>s.cash),998);
  if(process.env.SHOTS)await p.screenshot({path:path.join(process.env.SHOTS,'paused.png'),fullPage:true});
  await p.reload();
  await p.evaluate(()=>{let dice=[3,4,4,4,4,4];randDie=()=>dice.shift()});
  // Neither an existing Place nor a Field alone lets the shooter roll.
  await p.click('#roll');assert.equal(await p.evaluate(()=>s.rolls),2);
  assert.match(await p.locator('#snack').textContent(),/Pass Line.*Don’t Pass/);
  await p.click('#field');await p.click('#roll');assert.equal(await p.evaluate(()=>s.rolls),2);
  await p.click('#undo');await p.click('#pass');
  await p.click('#roll');assert.equal(await p.evaluate(()=>s.bet.p8),12);
  await p.click('#roll');assert.equal(await p.evaluate(()=>s.rolls),3);
  await p.click('#dont');
  await p.click('#roll');assert.equal(await p.locator('#p8 .chip.off').count(),0);
  await p.click('#roll');assert.equal(await p.evaluate(()=>s.cash),1012);
  assert.equal(await p.locator('#p8 .chip.off').count(),1);
  assert.match(await p.locator('#feedback').textContent(),/14 udbetalt · 12 bliver stående/);
  await p.reload();assert.equal(await p.evaluate(()=>s.bet.p8),12);
  await p.click('#manage');await p.click('[data-remove="p8"]');
  assert.equal(await p.evaluate(()=>s.cash),1024);
  assert.equal(await p.evaluate(()=>sum(s.bet)),0);
  await p.click('#pass');await p.evaluate(()=>{randDie=()=>3});await p.click('#roll');
  await p.click('[data-v="6"]');await p.click('#p8');await p.click('#come');await p.click('#roll');
  assert.equal(await p.evaluate(()=>s.bet.c6),6);
  assert.match(await p.locator('#feedback > .resting').textContent(),/Place 8/);
  assert.match(await p.locator('#feedback > .remain:not(.resting)').textContent(),/Come 6/);
  await menu(p,'#settings');await p.click('[data-act=restart]');await p.click('[data-act=reset]');
  await p.reload();
  assert.deepEqual(await p.evaluate(()=>[s.cash,s.point,s.rolls,s.bet]),[1000,0,0,{}]);
  assert.deepEqual(errors,[]);
  console.log(count,'point and come-out combinations, paused and working bets, reload and reset passed');
 }finally{await browser.close()}
})()
