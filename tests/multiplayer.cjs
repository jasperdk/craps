const {menu,setting}=require('./menu.js');
// Offline regression test. Six tabs share a BroadcastChannel. The signalling
// service is disabled so the test never needs an internet connection.
const path=require('node:path');
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const errors=[];
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
 const ctx=await b.newContext({locale:'da-DK',viewport:{width:390,height:844}});
 const site='http://localhost:3000/';
 await ctx.route(site+'**',route=>route.fulfill({path:path.join(__dirname,'..','index.html'),contentType:'text/html'}));
 async function open(name,code){
  const p=await ctx.newPage();p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(site);await p.evaluate(()=>{window.Peer=undefined});await menu(p,'#friends');
  if(code){await p.click('[data-mp=join]');await p.fill('#enterCode',code)}
  await p.fill('#nickname',name);await p.click('button[type=submit]');
  return p
 }
 const h=await open('Ida');
 await h.waitForFunction(()=>room?.host);const code=await h.evaluate(()=>niceCode(room.code));
 await h.click('[data-mp=back]');await h.click('#pass');
 const guests=[];
 for(const name of ['Jas','Emma','Caroline','Yu','Ruth']){
  const p=await open(name,code);await p.waitForFunction(()=>room.entered);guests.push(p);
  await p.click('#field');await p.waitForFunction(()=>s.bet.field===10);await p.click('#roll')
 }
 await h.waitForFunction(()=>room.roster.length===6&&readyToRoll(room));console.log('six players ready');
 assert.equal(await h.locator('#field .otherBets i').count(),5);
 const gf=await open('Uma',code);
 await gf.waitForFunction(()=>!room);assert.match(await gf.locator('#snack').innerText(),/seks spillere/);

 // The rejected guest is back in solo. Its bet must only update the
 // suspended solo game on each connected player's tab.
 await gf.click('#pass');
 await h.waitForFunction(()=>room.solo.bet.pass===10);
 assert.equal(await guests[0].evaluate(()=>s.bet.pass),undefined);
 await setting(guests[0],'#dialogLang','en');
 assert.match(await guests[0].locator('#roll').textContent(),/Edit bets/);
 assert.equal(await h.locator('html').getAttribute('lang'),'da');
 await h.evaluate(()=>{randDie=()=>1});
 await h.click('#roll');for(const p of guests){await p.waitForFunction(()=>s.cash===1020);assert.equal(await p.evaluate(()=>s.log[0].n),2)}
 for(const p of [h,...guests]){
  assert.equal(await p.evaluate(()=>imgs.every((img,i)=>img.src===assets[i][1])
    && !document.querySelector('.flight,.cube') && !document.querySelector('.dice').getAnimations({subtree:true}).length),true);
 }
 assert.equal(await h.evaluate(()=>s.cash),990);
 assert.match(await guests[0].locator('#feedback').textContent(),/You won 20/);
 assert.match(await guests[1].locator('#feedback').textContent(),/Du vandt 20/);
 assert.match(await h.locator('#feedback').textContent(),/Du tabte 10/);
 await setting(guests[0],'#dialogLang','da');
 console.log('full table blocked, all payouts and mixed languages OK');
 await guests[0].evaluate(()=>send(room.conn,{t:'move',match:room.match,kind:'add',turn:0,k:'field',v:10}));
 await guests[0].evaluate(()=>send(room.conn,{t:'move',match:room.match,kind:'add',turn:1,k:'pass',v:-500}));
 await guests[0].click('#field');await guests[0].waitForFunction(()=>s.bet.field===10);
 assert.equal(await guests[0].evaluate(()=>s.cash),1010);
 await guests[0].reload();await guests[0].click('[type=submit]');
 await guests[0].waitForFunction(()=>room.entered&&s.bet.field===10&&s.cash===1010);
 await menu(h,'#friends');
 await h.click('[data-mp=drop][data-slot="1"]');await h.click('[data-mp=confirmDrop]');
 await guests[0].waitForFunction(()=>!room);
 await menu(h,'#friends');await h.click('[data-mp=exit]');await h.click('[data-mp=leave]');
 for(const p of guests)await p.waitForFunction(()=>!room);
 for(const p of [h,...guests])assert.deepEqual(await p.evaluate(()=>[s.cash,s.bet,s.rolls]),[990,{pass:10},0]);
 assert.deepEqual(errors,[]);console.log('invalid bets ignored, remove player, close room OK')
 }finally{await b.close()}
})()
