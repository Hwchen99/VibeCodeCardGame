import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {start,defaultSetup,attack,endRound,save} from './dist/combat/combat-engine.js';
import {cardById} from './dist/content.js';
const source=readFileSync(new URL('./dist/combat-engine.bundle.js',import.meta.url),'utf8');
const offline=new Function(source+'\nreturn OfflineCombat;')();
test('offline bundle executes the same elemental reactions and commands as ES modules',()=>{
 for(const [a,b] of [['Fire','Water'],['Fire','Electric'],['Fire','Ice'],['Water','Electric'],['Water','Ice'],['Ice','Electric']]){
  const setup={...defaultSetup(),scenario:'solo',gear:['GEAR-003']};
  const initial=start(setup);initial.enemies[0].hp=1000n;initial.enemies[0].max=1000n;
  const card=setup.deck.find(id=>cardById(id).elements.includes(a)&&cardById(id).elements.length===1);
  assert.notEqual(card,undefined);initial.hand=[card];initial.draw=setup.deck.filter(id=>id!==card);initial.spent=[];
  initial.enemies[0].status.stacks[b]=3;initial.enemies[0].status.order=[b];
  const picks=[{card,target:initial.enemies[0].id}];
  const expected=attack(initial,picks),actual=offline.attack(offline.load(save(initial)),picks);
  assert(expected.events.some(e=>e.kind==='reaction'),a+' '+b);
  assert.equal(offline.save(actual),save(expected),a+' '+b);
  assert.equal(offline.save(offline.endRound(actual,[])),save(endRound(expected,[])));
 }
});
