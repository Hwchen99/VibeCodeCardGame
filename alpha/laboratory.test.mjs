import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {LabSession,fixture,initialize,presets} from './dist/laboratory/session.js';
import {start,attack,endRound,save} from './dist/combat/combat-engine.js';
import {cardById,items,cards} from './dist/content.js';
import {art,cardIcon,itemIcon,zombie,reactionArt,reactionNames} from './presentation/art/art.js';
test('T76 actual catalogue art has stable distinct card motifs and six layered reactions',()=>{
 const unique=cards.filter((c,i,a)=>a.findIndex(x=>x.name===c.name)===i);
 assert.equal(new Set(unique.map(cardIcon)).size,unique.length);
 for(const c of unique)assert.match(art(cardIcon(c)),/data-art=/);
 for(const i of items)assert.match(art(itemIcon(i)),/<path d=/);
 assert.equal(new Set(['a','b','c','boss'].map(zombie)).size,4);
 assert.equal(new Set(reactionNames.map(reactionArt)).size,6);
 for(const n of reactionNames)assert.equal((reactionArt(n).match(/class="reaction-layer"/g)||[]).length,3);
 assert.match(art('pan',{size:'small'}),/stroke-width="3.5"/);
 assert.match(art('legendhammer',{premium:true}),/premium-art/);
});
test('T77 presets, independent actor statuses and fixture validation',()=>{
 for(const name of presets)assert.doesNotThrow(()=>initialize(fixture(name)));
 const f=fixture();f.actors[0].statuses.Fire=3;f.actors[1].statuses.Electric=4;f.actors[2].statuses.Water=2;
 const s=initialize(f);assert.equal(s.status.stacks.Fire,3);assert.equal(s.enemies[0].status.stacks.Electric,4);assert.equal(s.enemies[1].status.stacks.Water,2);
 const bad=structuredClone(f);bad.actors[0].statuses.Dodge=1;assert.throws(()=>initialize(bad),/Unsupported status/);
 bad.actors[0].statuses={Fire:2,Water:2};assert.throws(()=>initialize(bad),/incompatible/);
 bad.actors[0].statuses={};bad.actors[0].hp='0';assert.throws(()=>initialize(bad),/HP/);
});
test('T77 real attack, actual reaction, command history and deterministic replay',()=>{
 const f=fixture('overload');const id=cards.find(c=>c.elements.length===1&&c.elements[0]==='Fire').id;f.deck=[id];f.gear=[];
 const run=new LabSession(f),before=save(run.state),cmd={type:'attack',picks:[{card:id,target:'a'}]};
 const expected=attack(run.state,cmd.picks),next=run.execute(cmd);assert.equal(save(next),save(expected));
 assert(next.events.some(e=>e.reactionName==='Overload'));assert.notEqual(save(next),before);
 if(next.phase==='retain'){const expectedRound=endRound(next,[]);assert.equal(save(run.execute({type:'round',retain:[],fallback:false})),save(expectedRound))}
 const replay=run.replay();assert.equal(save(replay.state),save(run.state));assert.deepEqual(replay.trace,run.trace);
 const diagnostic=JSON.parse(run.export());assert.equal(diagnostic.schema,1);assert.deepEqual(diagnostic.commands,run.commands);assert.equal(diagnostic.trace.length,run.commands.length);
});
test('T77 offline laboratory page generated from same self-contained shell',()=>{
 const read=name=>readFileSync(new URL('./dist/'+name,import.meta.url),'utf8');
 assert.equal(read('laboratory.html'),read('index.html'));
 assert.match(read('laboratory.html'),/lab-fixture/);assert.match(read('laboratory.html'),/laboratory\.html/);
 assert.doesNotMatch(read('laboratory.html'),/<script[^>]+src=/);
});

import {tuningDefaults,validateTuning,gateRequired,frameMetrics} from './dist/laboratory/presentation.js';
import {withLaboratoryRandom,random} from './dist/shared/shared-systems.js';
test('T77 scoped RNG consumes actual draws, preserves natural state and restores scope on failure',()=>{const a={rng:2026},b={rng:2026};const natural=random(a);const r=withLaboratoryRandom([0],0,()=>random(b));assert.equal(r.value,0);assert.equal(r.cursor,1);assert.deepEqual(r.observations,[{natural,used:0,controlled:true}]);assert.equal(a.rng,b.rng);assert.equal(random(a),random(b));assert.throws(()=>withLaboratoryRandom([1],0,()=>{throw Error('fixture')}),/fixture/);assert.equal(random(a),random(b))});
test('T77 presentation step boundaries and tuning validation',()=>{const e={kind:'card'};assert.equal(gateRequired('action',e,0,'event'),true);assert.equal(gateRequired('action',e,1,'event'),false);assert.equal(gateRequired('card',e,1,'event'),true);assert.equal(gateRequired('event',e,1,'card-flight'),false);assert.equal(gateRequired('presentation',e,1,'card-flight'),true);assert.deepEqual(validateTuning({}),tuningDefaults);assert.throws(()=>validateTuning({duration:0}));assert.equal(frameMetrics([20,20]).fps,50)});
