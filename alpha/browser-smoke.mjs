import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {start,defaultSetup,attack,save,load} from './dist/combat/combat-engine.js';
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
 const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error('Browser page error:',e.message)});page.on('console',m=>{if(m.type()==='error')console.error('Browser console:',m.text())});
 const skipArena=async()=>{await page.locator('#combat[aria-busy="true"]').waitFor({timeout:5000});await page.locator('.arena').dispatchEvent('click');try{await page.locator('#combat[aria-busy="false"][data-phase="retain"] .queue').filter({hasText:'Select cards to discard'}).waitFor({timeout:5000})}catch(err){console.error('Skip diagnostic:',await page.evaluate(()=>({phase:document.querySelector('#combat')?.dataset.phase,busy:document.querySelector('#combat')?.getAttribute('aria-busy'),queue:document.querySelector('.queue')?.textContent,notice:document.querySelector('#notice')?.textContent,save:JSON.parse(localStorage.getItem('zombie-heist-alpha-v1')||'{}').phase})));throw err}};
 const url=pathToFileURL(resolve('alpha/dist/index.html')).href;
 await page.goto(url);
 const within=async selector=>{const b=await page.locator(selector).boundingBox();assert(b&&b.x>=-1&&b.y>=-1&&b.x+b.width<=page.viewportSize().width+1&&b.y+b.height<=page.viewportSize().height+1,selector+' outside viewport '+JSON.stringify(b))};
 const noOverflow=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.documentElement.scrollHeight<=innerHeight+1),'page overflow');
 await page.locator('#depart').waitFor();await within('#depart');await noOverflow();
 await page.locator('#setup [data-home="g2"]').press('F2');assert((await page.locator('#overlay').innerText()).includes('A demo that never get to released'));await page.locator('[data-close]').click();
 await page.locator('#deck').click();assert.equal(await page.locator('#pageview .card').count(),24);await page.locator('#pageview .decksections section').first().locator('.card').first().click();assert.equal(await page.locator('#pageview .decksections section').last().locator('.card').count(),1);await page.locator('#pageview .decksections section').last().locator('.card').first().click();assert.equal(await page.locator('#pageview .decksections section').last().locator('.card').count(),0);await page.locator('#pageview [data-back]').click();await page.locator('#collection').click();assert(await page.locator('#pageview').innerText().then(x=>x.includes('Encyclopaedia')));await page.locator('#pageview [data-back]').click();
 await page.setViewportSize({width:780,height:360});await within('#depart');await noOverflow();
 await page.locator('#settings').click();await page.locator('#speed').selectOption('0');await page.locator('#sfx').uncheck();await page.locator('#layout').selectOption('landscape');await page.locator('[data-close]').click();
 await page.locator('#depart').click();await page.locator('#combat .card').first().waitFor();await within('#pass');assert.equal(await page.locator('#commit').count(),0);await noOverflow();assert((await page.locator('.raid-title').innerText()).includes('Chapter 1 · Round 1'));assert.equal(await page.locator('.wave-progress i').count(),0);assert((await page.locator('.wave-breathe').innerText()).includes('1/2'));assert.equal(await page.locator('#raidheader .combatgear').count(),1);assert((await page.locator('.raid-title').innerText()).includes('Raid zone'));assert.equal(await page.locator('#raidheader #settings, #combat #settings').count(),0,'raid has no standalone Settings');assert.equal(await page.locator('#settings').isVisible(),false,'safehouse Settings must be hidden during raid');await within('.playerhp');await within('.enemy-wrap:first-child .enemy strong');assert(await page.locator('.hand .card').first().evaluate(el=>el.offsetHeight>el.offsetWidth*1.35),'landscape card aspect ratio');assert(await page.locator('.controls').evaluate(el=>el.getBoundingClientRect().left>=document.querySelector('.hand').getBoundingClientRect().right-1),'landscape side controls');
 await page.locator('[data-gear="1"]').click();await page.locator('[data-gear="1"]').press('F2');assert(!(await page.locator('#overlay').innerText()).includes('Flavour'));await page.locator('[data-close]').click();await page.locator('[data-move="0,1"]').click();
 await page.locator('#drawer').click();await page.locator('[data-drawer="draw"]').click();await page.locator('[data-drawer-card]').first().click();assert.equal(await page.locator('.collectible-stage').count(),1);await page.locator('#overlay button').filter({hasText:'Back'}).click();await page.locator('[data-drawer="spent"]').click();assert((await page.locator('#overlay').innerText()).includes('Spent pile 0'));await page.locator('[data-close]').click();
 await page.locator('#drawer').click();await page.locator('[data-drawer="settings"]').click();await page.locator('#speed').selectOption('1');await page.locator('#quality').selectOption('low');await page.locator('[data-close]').click();const beforeAttack=load(await page.evaluate(()=>localStorage.getItem('zombie-heist-alpha-v1')));const firstCard=Number(await page.locator('#combat .card').first().getAttribute('data-card'));const victim=beforeAttack.enemies.find(e=>e.hp>0n).id;const expectedSkip=attack(beforeAttack,[{card:firstCard,target:victim}]);assert.equal(expectedSkip.phase,'retain');await page.locator('#combat .card').first().click();await page.locator('#commit').click();await skipArena();assert.equal(await page.evaluate(()=>localStorage.getItem('zombie-heist-alpha-v1')),save(expectedSkip),'skip must preserve complete resolved state');assert.equal(await page.locator('#commit').count(),0);await page.locator('[data-gear="1"]').click();await page.locator('[data-move="0,1"]').click();const handCount=await page.locator('.hand .card').count();for(let i=0;i<Math.max(0,handCount-5);i++)await page.locator('.hand .card').nth(i).click();await page.locator('#end').waitFor();await within('#end');await page.locator('#end').click();await page.locator('#pass').waitFor();
 assert((await page.locator('.raid-title').textContent()).includes('Round 2'));
 await page.setViewportSize({width:360,height:780});await page.locator('#drawer').click();await page.locator('[data-drawer="settings"]').click();await page.locator('#layout').selectOption('auto');await page.locator('[data-close]').click();await within('#pass');await noOverflow();assert(await page.locator('.combatgear').evaluate(el=>el.getBoundingClientRect().top>=document.querySelector('.enemies').getBoundingClientRect().bottom-1),'portrait gear below enemies');
 await page.locator('.hand').evaluate(el=>el.scrollLeft=el.scrollWidth);const offset=await page.locator('.hand').evaluate(el=>el.scrollLeft);assert(offset>0);await page.locator('.hand .card:not(:disabled)').last().click();assert.equal(await page.locator('.hand').evaluate(el=>el.scrollLeft),offset);await page.locator('#cancel').click();assert.equal(await page.locator('.hand').evaluate(el=>el.scrollLeft),offset);
 await page.reload();await page.locator('#pass').waitFor();assert((await page.locator('.raid-title').textContent()).includes('Round 2'));
 // Pass preserves selected IDs and never mutates the save before End Round.
 const prePass=await page.evaluate(()=>localStorage.getItem('zombie-heist-alpha-v1'));
 await page.locator('.hand .card:not(:disabled)').nth(0).click();await page.locator('.hand .card:not(:disabled)').nth(1).click();
 const picks=await page.locator('.hand .selected').evaluateAll(nodes=>nodes.map(n=>n.dataset.card));
 await page.locator('#pass').click();assert.deepEqual(await page.locator('.discard-pick').evaluateAll(nodes=>nodes.map(n=>n.dataset.card)),picks);
 assert.deepEqual(await page.locator('.discard-pick .order').allTextContents(),['×','×']);
 assert.equal(await page.evaluate(()=>localStorage.getItem('zombie-heist-alpha-v1')),prePass);
 await page.reload();await page.locator('#pass').waitFor();
 // Corrective feedback regression: real engine reaction plus direct damage must coexist.
 let fx=start({...defaultSetup(),scenario:'solo',gear:['GEAR-003'],weapon:'WPN-002'});
 const {cardById}=await import('./dist/content.js');
 const fire=fx.setup.deck.find(id=>cardById(id).elements.length===1&&cardById(id).elements[0]==='Fire');
 fx.hand=[fire];fx.draw=fx.setup.deck.filter(id=>id!==fire);fx.spent=[];
 assert(fire!==undefined);fx.enemies[0].hp=1000n;fx.enemies[0].max=1000n;fx.enemies[0].status.stacks.Electric=3;fx.enemies[0].status.order=['Electric'];
 const expected=attack(fx,[{card:fire,target:'a'}]);assert(expected.events.some(e=>e.kind==='reaction'&&e.reactionName==='Overload'),'fixture must actually trigger Overload');
 await page.evaluate(raw=>{localStorage.setItem('zombie-heist-alpha-v1',raw);const p=JSON.parse(localStorage.getItem('alpha-prefs')||'{}');p.speed='1';p.quality='high';p.haptics=true;localStorage.setItem('alpha-prefs',JSON.stringify(p))},save(fx));
 await page.reload();assert.equal(await page.locator('#speed').inputValue(),'1');await page.evaluate(()=>{window.__reactionAnimations=[];window.__reactionLayers=[];const original=Element.prototype.animate;Element.prototype.animate=function(frames,options){const a=original.call(this,frames,options);if(this.classList.contains('reaction-fx'))window.__reactionAnimations.push({name:this.dataset.reaction,paths:this.querySelectorAll('svg path').length,duration:a.effect.getTiming().duration});if(this.classList.contains('reaction-layer'))window.__reactionLayers.push({layer:this.dataset.layer,duration:a.effect.getTiming().duration});return a}});await page.locator('.hand [data-card="'+fire+'"]').click();await page.locator('#commit').click();
 await page.locator('.reaction-result svg').waitFor({state:'attached'});assert.equal(await page.locator('.reaction-ingredients svg').count(),2);assert.equal(await page.locator('.reaction-result svg').count(),1);assert.deepEqual(await page.evaluate(()=>window.__reactionAnimations),[{name:'Overload',paths:3,duration:340}]);assert.deepEqual(await page.evaluate(()=>window.__reactionLayers),[{layer:'0',duration:300},{layer:'1',duration:335},{layer:'2',duration:370}]);
 await page.locator('.impact-cluster [data-lane="reaction-damage"]').waitFor();
 await page.locator('.impact-cluster [data-lane="direct"]').waitFor();assert.equal(await page.locator('.impact-cluster').evaluate(el=>getComputedStyle(el).display),'block');assert.equal(await page.locator('.impact-entry[data-collision="overflow"]').count(),0);
 assert.equal(await page.locator('.impact-cluster [data-lane="reaction-damage"]').count(),1);
 assert.equal(await page.locator('.impact-cluster [data-lane="gear"]').count(),1);
 await skipArena();
 const resolved=load(await page.evaluate(()=>localStorage.getItem('zombie-heist-alpha-v1')));
 assert.equal(resolved.enemies[0].hp,expected.enemies[0].hp);assert.equal(resolved.rng,expected.rng);
 // Katana passive: a real qualifying survivor must receive the execution event.
 let kat=start({...defaultSetup(),scenario:'solo',weapon:'WPN-003',gear:[]});
 const bladeCard=kat.setup.deck.find(id=>cardById(id).elements.length===1);
 kat.hand=[bladeCard];kat.draw=kat.setup.deck.filter(id=>id!==bladeCard);kat.spent=[];kat.enemies[0].hp=cardById(bladeCard).damage+1n;
 const cut=attack(kat,[{card:bladeCard,target:'a'}]);assert(cut.events.some(e=>e.source==='execute'));assert.equal(cut.phase,'victory');
 await page.evaluate(raw=>{localStorage.setItem('zombie-heist-alpha-v1',raw);const p=JSON.parse(localStorage.getItem('alpha-prefs')||'{}');p.speed='1';localStorage.setItem('alpha-prefs',JSON.stringify(p))},save(kat));await page.reload();
 await page.locator('.hand [data-card="'+bladeCard+'"]').click();
 assert.equal(await page.locator('.hand .selected').evaluate(el=>getComputedStyle(el).borderTopColor),await page.locator('.hand .selected').evaluate(el=>{const c=document.createElement('span');c.style.color=getComputedStyle(el).getPropertyValue('--element');el.append(c);const v=getComputedStyle(c).color;c.remove();return v}));
 assert.equal(await page.locator('#speed').inputValue(),'1','execution fixture must use normal animation speed');
 await page.evaluate(()=>{window.__executionAnimations=[];const animate=Element.prototype.animate;Element.prototype.animate=function(frames,options){const animation=animate.call(this,frames,options);if(this.classList.contains('execution-slash'))window.__executionAnimations.push({duration:animation.effect.getTiming().duration,target:this.closest('[data-victim]')?.dataset.victim,frames:animation.effect.getKeyframes().map(f=>({opacity:f.opacity,transform:f.transform}))});return animation}});
 await page.locator('#commit').click();await page.locator('#earned').waitFor();
 const slashes=await page.evaluate(()=>window.__executionAnimations);
 assert.equal(slashes.length,1,'exactly one real execution slash animation');assert.equal(slashes[0].duration,110);assert.equal(slashes[0].target,'a');assert(slashes[0].frames.some(f=>f.opacity==='1'||f.opacity===1),'slash reaches visible opacity');
 assert.equal(await page.evaluate(()=>localStorage.getItem('zombie-heist-alpha-v1')),save(cut),'execution playback must preserve resolved save');
 // Fatal actual incoming damage, casual retry and classic terminal reload.
 const {endRound}=await import('./dist/combat/combat-engine.js');
 for(const mode of ['casual','classic']){
  let dying=start({...defaultSetup(),scenario:'solo',mode,gear:[]});dying.hp=1n;
  const dead=endRound(dying,[]);assert.equal(dead.phase,'defeat');
  await page.evaluate(raw=>{localStorage.setItem('zombie-heist-alpha-v1',raw);const p=JSON.parse(localStorage.getItem('alpha-prefs')||'{}');p.speed='0';localStorage.setItem('alpha-prefs',JSON.stringify(p))},save(dying));await page.reload();
  await page.locator('#pass').click();const n=await page.locator('.hand .card').count();for(let k=0;k<n;k++)await page.locator('.hand .card').nth(k).click();await page.locator('#end').click();
  await page.locator('.defeat-dialog').waitFor();assert.equal(await page.locator('[data-defeat-retry]').count(),mode==='casual'?1:0);assert.equal(load(await page.evaluate(()=>localStorage.getItem('zombie-heist-alpha-v1'))).hp,0n);
  await page.reload();await page.locator('.defeat-dialog').waitFor();if(mode==='casual'){await page.locator('[data-defeat-retry]').click();await page.locator('#pass').waitFor();assert.equal(await page.locator('body').evaluate(el=>el.classList.contains('raid-defeated')),false)}
 }
 // A deterministic victory fixture is created by the real engine, not by the UI.
 let s=start({...defaultSetup(),scenario:'solo'});s.enemies[0].hp=1n;s=attack(s,[{card:s.hand[0],target:'a'}]);assert.equal(s.phase,'victory');
 await page.evaluate(raw=>localStorage.setItem('zombie-heist-alpha-v1',raw),save(s));await page.reload();
 await page.locator('#earned').waitFor();assert.equal(await page.locator('#earned').innerText(),'$'+s.reward);
 const before=await page.evaluate(()=>localStorage.getItem('zombie-heist-alpha-v1'));await page.locator('[data-reward-skip]').click();assert.equal(await page.locator('#earned').innerText(),'$'+s.reward);assert.equal(await page.evaluate(()=>localStorage.getItem('zombie-heist-alpha-v1')),before);assert.equal(load(before).money,s.money);
 await page.locator('[data-reward-continue]').click();await page.locator('#depart').waitFor();assert.deepEqual(errors,[]);
 // T76–77: direct offline lab and actual raid renderer; live save/discovery unchanged.
 const snapshot=await page.evaluate(()=>({save:localStorage.getItem('zombie-heist-alpha-v1'),discovery:localStorage.getItem('alpha-discovery-v03')}));
 await page.goto(pathToFileURL(resolve('alpha/dist/laboratory.html')).href);
 await page.locator('#lab-fixture').waitFor({state:'attached'});
 await page.locator('#lab-start').click();
 await page.locator('#combat .hand .card').first().waitFor();
 await page.locator('#lab-clean').click();
 assert.equal(await page.locator('.enemy-art .zombie-art').count(),2);
 assert.equal(await page.locator('.target-marker').count(),1);
 await page.locator('.hand .card').first().click();await page.locator('#commit').click();
 await page.locator('#combat[aria-busy="false"][data-phase="retain"]').waitFor({timeout:15000});
 assert.deepEqual(await page.evaluate(()=>({save:localStorage.getItem('zombie-heist-alpha-v1'),discovery:localStorage.getItem('alpha-discovery-v03')})),snapshot);
 assert.deepEqual(errors,[]);
 console.log('T26–29/T54–55/T63 portrait/landscape viewport, inspection, sorting, draw drawer, reload, victory reward and no duplicate payout smoke PASS');
}finally{await browser.close()}
