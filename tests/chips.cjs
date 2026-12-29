const {menu,setting}=require('./menu.js');
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const ctx=await browser.newContext({locale:'da-DK',viewport:{width:390,height:844},serviceWorkers:'block'});
  const p=await ctx.newPage();
  const errors=[];
  p.setDefaultTimeout(6000);
  p.on('pageerror',e=>errors.push(e.message));
  await ctx.route('http://localhost:3000/**',route=>route.fulfill({path:path.join(__dirname,'..','index.html'),contentType:'text/html'}));
  await p.goto('http://localhost:3000/');
  // Test through the same command path used by the host. Expected ratios
  // are independent of the application's own payout table.
  const cases=await p.evaluate(()=>{
   let cases=0;
   for(const [point,pay,step,odds,unit] of [[4,9,5,2,1],[5,7,5,3,2],[6,7,6,6,5],[8,7,6,6,5],[9,7,5,3,2],[10,9,5,2,1]]){
    for(const min of [1,5,10,25])for(const k of ['p'+point,'odds']){
     for(const v of [-10,0,1.5,...Array.from({length:101},(_,i)=>i+1)]){
      const g={...initial(),skip:true,cash:975,point,bet:{pass:25},rules:{...defaults,min}};
      const expected=k==='odds'?v/unit*odds:v/step*pay;
      const valid=v>=min&&v<=(k==='odds'?50:100)&&v%(k==='odds'?unit:step)===0;
      const err=applyMove({game:g},{kind:'add',k,v});
      if(!err!==valid||g.cash!==975-(valid?v:0)||g.undo.length!==Number(valid))throw Error([k,point,min,v,err]);
      if(valid){
       const result=resolve(Math.floor(point/2),Math.ceil(point/2),g);
       if(result.net!==25+expected||!Number.isInteger(g.cash)||g.cash+sum(g.bet)!==1000+result.net)throw Error('Incorrect payout '+[k,v])
      }
      cases++;
     }
    }
   }
   return cases
  });
  assert.equal(cases,4992);
  await menu(p,'#skip');await p.click('#pass');
  await p.evaluate(()=>{let seq=[2,3];randDie=()=>seq.shift()});
  await p.click('#roll');await p.click('#p8');
  assert.deepEqual(await p.evaluate(()=>[s.cash,s.bet,s.undo]),[990,{pass:10},[]]);
  assert.deepEqual(await p.locator('[data-amount-choice]').allTextContents(),['Læg 6','Læg 12','Læg 18']);
  if(process.env.SHOTS)await p.screenshot({path:path.join(process.env.SHOTS,'amount390.png')});
  for(const width of [320,390,560,610,768,951,1024,1280]){
   await p.setViewportSize({width,height:844});
   assert.equal(await p.evaluate(()=>{
    const chips=$$('.rack button:not([hidden])').map(b=>b.getBoundingClientRect());
    return document.documentElement.scrollWidth<=innerWidth&&chips.length===7&&
     chips.every((r,i)=>r.width>=32&&r.left>=0&&r.right<=innerWidth&&(!i||r.left>=chips[i-1].right))
   }),true,'Chip layout at '+width)
  }
  await p.click('[data-amount-choice="12"]');await p.click('[data-v="6"]');await p.click('#p8');
  await p.click('#undo');assert.equal(await p.evaluate(()=>s.bet.p8),12);
  await p.click('[data-v="1"]');await p.click('#odds');await p.click('[data-amount-choice="2"]');
  await p.reload();assert.equal(await p.evaluate(()=>s.bet.odds),2);
  await p.click('#undo');assert.equal(await p.evaluate(()=>s.cash),978);
  await setting(p,'#dialogLang','en');
  await p.evaluate(()=>{s.rules={...defaults,min:25};s.bet={pass:25};s.cash=975;s.undo=[];render()});
  await p.click('#p6');await p.click('[data-amount-choice="30"]');
  await p.click('#odds');await p.click('[data-amount-choice="26"]');
  await p.click('#odds');await p.click('[data-amount-choice="2"]');
  assert.deepEqual(await p.evaluate(()=>s.bet),{pass:25,p6:30,odds:28});
  await p.evaluate(()=>{s.cash=1;render()});await p.click('#p6');
  assert.equal(await p.locator('[data-amount-choice]').count(),0);
  assert.match(await p.locator('#stakeHelp').textContent(),/No valid amount/);
  // Return incompatible wagers once, retaining fractional cash and other bets.
  async function restore(data){
   await p.evaluate(data=>localStorage.setItem('crapsDK1',JSON.stringify({...initial(),skip:true,...data})),data);
   await p.reload()
  }
  await restore({point:5,cash:958.67,bet:{pass:10,p6:10,p8:6,p4:10,odds:5},undo:[['p6',10],['p8',5],['p8',1],['p4',10],['odds',5]]});
  assert.match(await p.locator('#snack').textContent(),/returned 15/);
  await p.reload();
  assert.deepEqual(await p.evaluate(()=>[s.cash,s.bet,s.undo]),[973.67,{pass:10,p8:6,p4:10},[['p4',10]]]);
  await p.click('#undo');assert.equal(await p.evaluate(()=>s.cash),983.67);
  await restore({cash:990,bet:{pass:10},undo:[['field',10],['pass',10],['pass',10]]});
  assert.equal(await p.isDisabled('#undo'),true);
  assert.equal(await p.evaluate(()=>s.cash+sum(s.bet)),1000);
  await restore({point:6,cash:990,bet:{p6:10},rules:await p.evaluate(()=>({...defaults,set:'extended'}))});
  assert.equal(await p.locator('.rack button:visible').count(),5);
  await p.evaluate(()=>{randDie=()=>3});await p.click('#roll');
  assert.equal(await p.evaluate(()=>s.cash),1011.67);
  // Don't Pass loses on the point, while Come moves onto that number.
  for(const [last,expected] of [[[2,4],20],[[3,4],0]]){
   await restore({cash:20});
   await p.evaluate(last=>{let seq=[3,3,3,3,5,6,...last];randDie=()=>seq.shift()},last);
   await p.click('#dont');await p.click('#roll');await p.click('#come');await p.click('#roll');
   assert.match(await p.locator('#roll').textContent(),/Extra roll/);
   await p.click('#roll');await p.click('#roll');
   assert.deepEqual(await p.evaluate(()=>[s.cash,s.bet,s.point,s.rolls,s.rounds]),[expected,{},0,4,1]);
   await p.click('#history');assert.doesNotMatch(await p.locator('#dialogMain').textContent(),/Point 0/);
   await p.click('#close')
  }
  // Two tabs share solo progress. Changing the guide must not roll back a win.
  await restore({});
  const other=await ctx.newPage();
  other.on('pageerror',e=>errors.push(e.message));
  await other.goto(p.url());
  await p.evaluate(()=>{let seq=[3,4];randDie=()=>seq.shift()});
  await p.click('#pass');await p.click('#roll');
  await setting(other,'[data-act=guide]');await p.reload();
  const progress=()=>[s.cash,s.rolls,s.log[0]?.net,s.guide];
  assert.deepEqual(await p.evaluate(progress),[1010,1,10,false]);
  assert.deepEqual(await other.evaluate(progress),[1010,1,10,false]);
  await other.click('#pass');
  await p.waitForFunction(()=>s.bet.pass===10);
  await p.click('#undo');
  await other.waitForFunction(()=>s.cash===1010&&!s.bet.pass);
  // Simulate a delayed storage event just before a stale roll.
  assert.deepEqual(await p.evaluate(()=>{
   add('pass');const before=statsFor('solo').rolls;
   localStorage.setItem('crapsDK1',JSON.stringify({...s,cash:1010,bet:{},undo:[]}));
   roll();return [s.cash,s.rolls,statsFor('solo').rolls-before,JSON.parse(localStorage.crapsDK1).cash]
  }),[1010,1,0,1010]);
  await other.close();
  assert.deepEqual(errors,[]);
  console.log(cases,'stake checks, chip layout, suggestions, restored games and locked Come play-out passed')
 }finally{await browser.close()}
})()
