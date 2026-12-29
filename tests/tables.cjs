const {menu,setting}=require('./menu.js');
// Two independent clients exercise the shared table through real UI events.
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright');
const errors=[];
const site='http://localhost:3000/craps/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 const ctx=await browser.newContext({locale:'da-DK',viewport:{width:390,height:844},serviceWorkers:'block'});
 await ctx.route(site+'**',route=>route.fulfill({path:path.join(__dirname,'..','index.html'),contentType:'text/html'}));
 async function player(name,code,set='extended'){
  const p=await ctx.newPage();p.setDefaultTimeout(13000);
  p.on('pageerror',e=>{errors.push(e.stack);console.log(e.stack)});
  await p.addInitScript(()=>{Object.defineProperty(window,'Peer',{get:()=>undefined,set:()=>{},configurable:true})});
  await p.goto(site+(code?'?v=4.6#bord='+code:''));
  await p.evaluate(()=>{s.motion=false});
  if(!code){
   await menu(p,'#friends');await p.click('#setup summary');
   await p.selectOption('#rule-set',set);await p.selectOption('#limit','5')
  }
  await p.fill('#nickname',name);await p.click('[type=submit]');
  return p
 }
 try{
 // A guest is the shooter. The host's own line bet cannot satisfy the guest's obligation.
 const owner=await player('Pia',null,'classic');
 const shooter=await player('Kris',await owner.evaluate(()=>room.code));
 await shooter.waitForFunction(()=>room?.entered);
 await owner.click('[data-mp=back]');await owner.click('#passDice');
 await shooter.waitForFunction(()=>room.shooter===room.slot);
 await setting(owner,'#strategySetting','lowRisk');
 await setting(shooter,'#strategySetting','lowRisk');
 assert.match(await owner.textContent('#strategyAdvice'),/sidde over/);
 assert.match(await shooter.textContent('#strategyAdvice'),/Don’t Pass/);
 await owner.click('#pass');await owner.click('#roll');
 assert.equal(await owner.textContent('#strategyAdvice'),'');
 await shooter.click('#field');await shooter.waitForFunction(()=>s.bet.field===10&&readyToRoll(room));
 await shooter.click('#roll');assert.match(await shooter.locator('#snack').textContent(),/Pass Line/);
 await shooter.evaluate(()=>{document.querySelector('#snack').hidden=true;send(room.conn,{t:'shoot',match:room.match,turn:s.rolls})});
 await shooter.waitForSelector('#snack');assert.match(await shooter.locator('#snack').textContent(),/Pass Line/);
 assert.equal(await owner.evaluate(()=>s.rolls),0);
 await owner.evaluate(()=>{randDie=()=>3});
 await shooter.click('#undo');await shooter.click('#dont');
 await shooter.waitForFunction(()=>s.bet.dont===10);await shooter.click('#roll');
 await owner.waitForFunction(()=>s.point===6);await shooter.waitForFunction(()=>s.point===6);
 await owner.click('[data-v="12"]');await owner.click('#p6');
 await shooter.click('#p6');await owner.click('#roll');
 await shooter.waitForFunction(()=>readyToRoll(room));
 await shooter.click('[data-amount-choice="12"]');await shooter.waitForFunction(()=>s.bet.p6===12&&readyToRoll(room));
 await shooter.click('#roll');
 for(const p of [owner,shooter])await p.waitForFunction(()=>s.rolls===2&&!s.point&&s.bet.p6===12);
 assert.equal(await owner.evaluate(()=>s.cash),1012);
 assert.equal(await shooter.evaluate(()=>s.cash),992);
 await owner.click('#roll');await shooter.waitForFunction(()=>readyToRoll(room));
 await shooter.click('#roll');assert.equal(await shooter.evaluate(()=>s.rolls),2);
 await shooter.click('#pass');await shooter.waitForFunction(()=>s.bet.pass===10);
 await shooter.click('#roll');await owner.waitForFunction(()=>s.rolls===3);
 assert.equal(await owner.evaluate(()=>s.cash),1012);
 // Neither player can afford the next line, but both still have a locked Come bet.
 await owner.evaluate(()=>{
  for(const seat of room.seats)Object.assign(seat.game,{point:0,cash:0,bet:{c6:10},undo:[]});
  sync(room)
 });
 await shooter.waitForFunction(()=>shortPlayOut());
 await owner.click('#roll');await shooter.waitForFunction(()=>readyToRoll(room));
 await shooter.click('#roll');await shooter.waitForFunction(()=>s.rolls===4);
 assert.deepEqual(await shooter.evaluate(()=>[s.cash,s.point,s.rounds,s.log[0].playOut]),[20,0,1,true]);
 await owner.evaluate(()=>{let seq=[3,4];randDie=()=>seq.shift()});
 for(const p of [owner,shooter]){await p.click('[data-v="10"]');await p.click('#dont');await p.click('#dont')}
 await shooter.waitForFunction(()=>s.bet.dont===20);
 await owner.click('#roll');await shooter.waitForFunction(()=>readyToRoll(room));
 await shooter.click('#roll');await shooter.waitForSelector('#ranking');
 assert.equal(await owner.evaluate(()=>room.finished&&s.cash===0),true);
 await owner.evaluate(()=>depart());await shooter.waitForFunction(()=>!room);
 await owner.close();await shooter.close();
 console.log('Classic shooter requirement and shared Place payouts passed.');
 const h=await player('Ada'),code=await h.evaluate(()=>room.code);
 assert.equal(await h.locator('.qr svg').count(),1);
 await h.click('[data-mp=back]');
 const g=await player('Bo',code);await g.waitForFunction(()=>room?.entered);
 assert.equal(await g.evaluate(()=>s.rules.set),'extended');
 await menu(g,'#chat');await g.fill('#chatLine','<b>Hej!</b>');await g.click('#talk button[type=submit]');
 await h.waitForFunction(()=>room.chat.length===1);await menu(h,'#chat');
 assert.equal(await h.locator('#chatList b').count(),1);assert.match(await h.locator('#chatList').textContent(),/<b>Hej!/);
 await h.click('#close');await g.click('#close');
 await h.click('[data-tool=advanced]');await h.click('#horn');await h.click('#horn');await h.click('#undo');
 assert.equal(await h.evaluate(()=>s.bet.horn),40);
 async function roll(shooter,other,a,b){
  const n=await shooter.evaluate(()=>s.rolls+1);
  await h.evaluate(([a,b])=>{let seq=[a,b];randDie=()=>seq.shift()},[a,b]);
  await other.click('#roll');await shooter.waitForFunction(()=>readyToRoll(room));
  await shooter.click('#roll');
  for(const p of [h,g])await p.waitForFunction(n=>s.rolls===n,n)
 }
 await roll(h,g,1,1);assert.equal(await h.evaluate(()=>s.cash),1270);
 const extra=await player('Late',code);await extra.waitForFunction(()=>!room);await extra.close();
 await roll(h,g,3,4);assert.equal(await g.evaluate(()=>room.shooter),0);
 await roll(h,g,3,3);await g.click('[data-tool=advanced]');await g.click('#b4');
 await h.waitForFunction(()=>room.roster[1].bet.b4===10);
 await roll(h,g,3,4);assert.equal(await g.evaluate(()=>room.shooter),1);
 assert.equal(await g.evaluate(()=>s.cash),990);
 await roll(g,h,2,2);
 await h.click('[data-tool=advanced]');await h.click('#p8');
 await g.click('[data-tool=advanced]');await g.click('#p6');
 await h.waitForFunction(()=>room.roster[1].bet.p6===10);
 await roll(g,h,2,2);assert.equal(await h.evaluate(()=>room.shooter),1);
 assert.equal(await h.locator('#p8 .chip.off').count(),1);
 assert.equal(await g.locator('#p6 .chip.off').count(),1);
 await g.click('#passDice');await h.waitForFunction(()=>room.shooter===0);
 await roll(h,g,4,4);assert.equal(await h.evaluate(()=>s.bet.p8),10);
 await h.click('#come');
 await roll(h,g,4,4);assert.equal(await h.evaluate(()=>room.closing&&!room.finished),true);
 assert.equal(await g.evaluate(()=>s.cash===990&&s.log[0].items.some(i=>i.k==='p6'&&i.refund)),true);
 await roll(h,g,4,4);await g.waitForSelector('#ranking');
 assert.equal(await h.evaluate(()=>s.cash),1291.67);
 for(const p of [h,g])assert.deepEqual(await p.evaluate(()=>[s.rounds,s.point,s.log[0].r,s.log[0].playOut]),[5,0,5,true]);
 await g.click('#close');await h.click('[data-tool=rematch]');
 await g.waitForFunction(()=>!room.finished&&s.rolls===0);
 assert.equal(await h.evaluate(()=>s.cash),1000);
 await g.click('[data-tool=advanced]');await g.click('#horn');await h.waitForFunction(()=>room.roster[1].bet.horn===40&&room.seats[1].ack===room.seq);
 await menu(h,'#friends');await h.click('[data-tool=handover]');await h.click('[data-tool=commitTransfer]');
 await g.waitForFunction(()=>room?.host&&room.roster.every(x=>x.online));
 await h.waitForFunction(()=>room&&!room.host&&!room.paused);
 assert.equal(await g.evaluate(()=>s.bet.horn),40);
 assert.equal(await h.evaluate(()=>room.roster[0].name),'Bo');
 await g.close();
 await h.waitForFunction(()=>room?.host,{},{timeout:32000});
 assert.equal(await h.evaluate(()=>room.roster.find(p=>p.name==='Bo').bet.horn),40);
 assert.equal(await h.evaluate(()=>readyToRoll(room)),false);
 assert.equal(await h.isDisabled('#roll'),true);
 assert.deepEqual(errors,[]);
 console.log('Passed QR, chat, shared advanced bets, locked entry, shooter rotation, tournament play-out, rematch, handover and host loss.');
 }catch(e){for(const p of ctx.pages())console.log(await p.evaluate(()=>[room?.host,room?.status,room?.seq,room?.shooter,s.rolls,s.bet,room?.roster,document.querySelector('#modalHeading')?.textContent]));throw e}
 finally{await browser.close()}
})()
