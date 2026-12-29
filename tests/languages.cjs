const {menu,setting}=require('./menu.js');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined});
  const errors = [];
  try {
    for (const [locale, expected] of [['da-DK','da'], ['en-GB','en'], ['fr-FR','en']]) {
      const page = await browser.newPage({locale, viewport:{width:390,height:844}});
      page.on('pageerror', e => errors.push(e.message));
      await page.route('http://localhost:3000/**', route => route.fulfill({
        path:path.join(__dirname,'..','index.html'), contentType:'text/html'
      }));
      await page.goto('http://localhost:3000/');
      const lang = () => page.locator('html').getAttribute('lang');
      const content = selector => page.locator(selector).textContent();
      assert.equal(await lang(),expected);
      assert.equal(await content('#cash'), expected==='da'?'1.000':'1,000');
      assert.equal(await content('#lesson h1'),expected==='da'?'Din første indsats':'Your first bet');
      assert.equal(await page.locator('#menu').getAttribute('aria-label'),'Menu');
      assert.deepEqual(await page.locator('header button:visible').evaluateAll(nodes=>nodes.map(b=>b.id)),['rules','menu']);
      assert.equal(await page.locator('select:visible,[role=switch]:visible,main [data-tool]:visible,#skip:visible,#friends:visible').count(),0);
      await page.click('#rules');
      assert.equal(await page.locator('#dialogMain button,#dialogMain select').count(),0);
      await page.click('#close');
      await page.click('#field');
      assert.equal(await page.locator('[data-act=unlock]').count(),0);
      await page.click('#close');
      await menu(page,'#settings');
      await page.click('[data-act=mute]');
      assert.equal(await page.evaluate(()=>pref.muted),true);
      await page.click('[data-act=mute]');
      await page.click('#menuBack');
      await page.click('#tableRules');
      assert.equal(await page.isVisible('#rule-set'),true);
      await page.click('#close');
      await page.evaluate(() => {
        for(const [key,translations] of Object.entries(messages)){
          const params = text => (text.match(/\{\d+\}/g)||[]).sort().join();
          for (const l of Object.keys(languages)) {
            if (!translations[l] || params(translations[l])!==params(translations.en)) throw Error(l+' '+key);
          }
        }
      });
      if(locale==='fr-FR'){await page.close();continue}
      await setting(page,'#dialogLang','da');
      await page.click('#pass');
      await page.evaluate(() => {s.motion=false;randDie=()=>3});
      await page.click('#roll');await page.waitForFunction(()=>s.point===6);
      await setting(page,'#dialogLang','en');
      assert.equal(await content('#lesson h1'),'Your point is 6');
      assert.equal(await content('#total'),'10');
      await page.click('#odds');
      await page.click('#roll');await page.waitForFunction(()=>s.rounds===1);
      assert.equal(await content('#cash'),'1,022');
      await page.reload();
      assert.equal(await lang(),'en');
      await menu(page,'#settings');await page.selectOption('#dialogLang','da');
      assert.equal(await content('#modalHeading'),'Indstillinger');
      await page.click('#close');await page.click('#history');
      assert.match(await content('#dialogMain'),/Runde 1/);
      await page.click('#close');
      // Older saves carried a description in Danish, even for a guest using English.
      await page.evaluate(()=>{
        s=initial();s.skip=true;s.point=6;s.bet.c5=10;s.cash=990;s.rolls=1;
        s.log=[{a:2,b:3,n:5,p:6,next:6,end:false,r:1,net:0,items:[{k:'come',txt:'Come flytter til 5'}]}];
        save();
      });
      await page.reload();await setting(page,'#dialogLang','en');
      assert.match(await content('#feedback'),/Come moves to 5/);
      assert.match(await content('#lesson'),/Come on 5/);
      await page.click('#rules');
      assert.match(await content('#dialogMain'),/house edge/);
      await page.click('#close');
      await page.goto('http://localhost:3000/?v=3#bord=ABCD1234ABCD');
      assert.match(await content('#joinError'),/incomplete/);
      await page.fill('#nickname','Anna');await page.fill('#enterCode','ABCD-2345-EFGH');
      await page.selectOption('#dialogLang','da');
      assert.equal(await page.inputValue('#nickname'),'Anna');
      assert.equal(await page.inputValue('#enterCode'),'ABCD-2345-EFGH');
      await page.click('#close');
      for (const code of ['da','en']){
        await setting(page,'#dialogLang',code);
        for(const width of [320,360,390,768,781,820,950,951,1024,1081,1280,1440]){
          await page.setViewportSize({width,height:860});
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
          await page.click('#menu');
          assert.equal(await page.evaluate(()=>$('#modal').scrollWidth<=$('#modal').clientWidth),true);
          await page.click('#close');
          const overflow = await page.evaluate(()=>[...document.querySelectorAll('header button,#roll,.nav,.guide-footer')].filter(e=>e.scrollWidth>e.clientWidth+2).map(e=>e.id||e.className));
          assert.deepEqual(overflow,[],code+' '+width+' '+overflow);
          if (process.env.SHOTS && [390,1280].includes(width))await page.screenshot({path:path.join(process.env.SHOTS,code+width+'.png'),fullPage:true});
        }
      }
      await page.close();
    }
    assert.deepEqual(errors,[]);
    console.log('Passed browser language, fallback, saved preference, history, invitation, payouts and layout checks.');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
