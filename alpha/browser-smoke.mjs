import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {start,defaultSetup,attack,save,load} from './dist/engine.js';
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const url=pathToFileURL(resolve('alpha/dist/index.html')).href;
 await page.goto(url);
 const within=async selector=>{const b=await page.locator(selector).boundingBox();assert(b&&b.x>=-1&&b.y>=-1&&b.x+b.width<=page.viewportSize().width+1&&b.y+b.height<=page.viewportSize().height+1,selector+' outside viewport '+JSON.stringify(b))};
 const noOverflow=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.documentElement.scrollHeight<=innerHeight+1),'page overflow');
 await page.locator('#depart').waitFor();await within('#depart');await noOverflow();
 await page.locator('#setup [data-home="g2"]').press('F2');assert((await page.locator('#overlay').innerText()).includes('A demo that never get to released'));await page.locator('[data-close]').click();
 await page.locator('#deck').click();assert.equal(await page.locator('#pageview .card').count(),24);await page.locator('#pageview .decksections section').first().locator('.card').first().click();assert.equal(await page.locator('#pageview .decksections section').last().locator('.card').count(),1);await page.locator('#pageview .decksections section').last().locator('.card').first().click();assert.equal(await page.locator('#pageview .decksections section').last().locator('.card').count(),0);await page.locator('#pageview [data-back]').click();await page.locator('#collection').click();assert(await page.locator('#pageview').innerText().then(x=>x.includes('Encyclopaedia')));await page.locator('#pageview [data-back]').click();
 await page.setViewportSize({width:780,height:360});await within('#depart');await noOverflow();
 await page.locator('#settings').click();await page.locator('#speed').selectOption('0');await page.locator('#sfx').uncheck();await page.locator('#layout').selectOption('landscape');await page.locator('[data-close]').click();
 await page.locator('#depart').click();await page.locator('#combat .card').first().waitFor();await within('#pass');assert.equal(await page.locator('#commit').count(),0);await noOverflow();assert((await page.locator('.raid-title').innerText()).includes('Chapter 1 · Round 1'));assert.equal(await page.locator('.wave-progress i').count(),2);assert((await page.locator('.raid-title').innerText()).includes('Raid zone'));assert.equal(await page.locator('#raidheader #settings, #combat #settings').count(),0,'raid has no standalone Settings');assert.equal(await page.locator('#settings').isVisible(),false,'safehouse Settings must be hidden during raid');await within('.playerhp');await within('.enemy-wrap:first-child .enemy strong');assert(await page.locator('.hand .card').first().evaluate(el=>el.offsetHeight>el.offsetWidth*1.35),'landscape card aspect ratio');assert(await page.locator('.controls').evaluate(el=>el.getBoundingClientRect().left>=document.querySelector('.hand').getBoundingClientRect().right-1),'landscape side controls');
 await page.locator('[data-gear="1"]').click();await page.locator('[data-gear="1"]').press('F2');assert(!(await page.locator('#overlay').innerText()).includes('Flavour'));await page.locator('[data-close]').click();await page.locator('[data-move="0,1"]').click();
 await page.locator('#drawer').click();await page.locator('[data-drawer="spent"]').click();assert((await page.locator('#overlay').innerText()).includes('Spent pile 0'));await page.locator('[data-close]').click();
 await page.locator('#combat .card').first().click();await page.locator('#commit').click();await page.locator('.queue').filter({hasText:'Select cards to discard'}).waitFor();assert.equal(await page.locator('#commit').count(),0);await page.locator('[data-gear="1"]').click();await page.locator('[data-move="0,1"]').click();const handCount=await page.locator('.hand .card').count();for(let i=0;i<Math.max(0,handCount-5);i++)await page.locator('.hand .card').nth(i).click();await page.locator('#end').waitFor();await within('#end');await page.locator('#end').click();await page.locator('#pass').waitFor();
 assert((await page.locator('.raid-title').textContent()).includes('Round 2'));
 await page.setViewportSize({width:360,height:780});await page.locator('#drawer').click();await page.locator('[data-drawer="settings"]').click();await page.locator('#layout').selectOption('auto');await page.locator('[data-close]').click();await within('#pass');await noOverflow();assert(await page.locator('.combatgear').evaluate(el=>el.getBoundingClientRect().top>=document.querySelector('.enemies').getBoundingClientRect().bottom-1),'portrait gear below enemies');
 await page.locator('.hand').evaluate(el=>el.scrollLeft=el.scrollWidth);const offset=await page.locator('.hand').evaluate(el=>el.scrollLeft);assert(offset>0);await page.locator('.hand .card:not(:disabled)').last().click();assert.equal(await page.locator('.hand').evaluate(el=>el.scrollLeft),offset);await page.locator('#cancel').click();assert.equal(await page.locator('.hand').evaluate(el=>el.scrollLeft),offset);
 await page.reload();await page.locator('#pass').waitFor();assert((await page.locator('.raid-title').textContent()).includes('Round 2'));
 // A deterministic victory fixture is created by the real engine, not by the UI.
 let s=start({...defaultSetup(),scenario:'solo'});s.enemies[0].hp=1n;s=attack(s,[{card:s.hand[0],target:'a'}]);assert.equal(s.phase,'victory');
 await page.evaluate(raw=>localStorage.setItem('zombie-heist-alpha-v1',raw),save(s));await page.reload();
 await page.locator('#earned').waitFor();assert.equal(await page.locator('#earned').innerText(),'$'+s.reward);
 const before=await page.evaluate(()=>localStorage.getItem('zombie-heist-alpha-v1'));await page.locator('[data-reward-skip]').click();assert.equal(await page.locator('#earned').innerText(),'$'+s.reward);assert.equal(await page.evaluate(()=>localStorage.getItem('zombie-heist-alpha-v1')),before);assert.equal(load(before).money,s.money);
 await page.locator('[data-reward-continue]').click();await page.locator('#depart').waitFor();assert.deepEqual(errors,[]);
 console.log('T26–29/T54–55/T63 portrait/landscape viewport, inspection, sorting, draw drawer, reload, victory reward and no duplicate payout smoke PASS');
}finally{await browser.close()}
