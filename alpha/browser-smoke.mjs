import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(pathToFileURL(resolve('alpha/dist/combat-alpha-offline.html')).href);
 await page.locator('#depart').waitFor();
 assert.equal(await page.locator('#setup .card').count(),24);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'setup horizontal overflow');
 await page.locator('#settings').click();await page.locator('#speed').selectOption('0');await page.locator('#sfx').uncheck();await page.locator('#settings').click();
 await page.locator('#depart').click();await page.locator('#combat .card').first().waitFor();
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'combat horizontal overflow');
 await page.locator('#combat .card').first().click();await page.locator('#commit').click();await page.locator('#end').waitFor();
 await page.locator('#end').click();await page.locator('#commit').waitFor();
 assert((await page.locator('#combat h2').first().textContent()).includes('Round 2'));
 await page.reload();await page.locator('#commit').waitFor();assert((await page.locator('#combat h2').first().textContent()).includes('Round 2'));
 assert.deepEqual(errors,[]);console.log('T26 mobile-width Chromium offline HTML setup, combat, pass/retain, storage and reload smoke PASS');
}finally{await browser.close()}
