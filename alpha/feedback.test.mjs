import {test} from 'node:test';
import assert from 'node:assert/strict';
import {FeedbackSystem,HapticSystem} from './presentation/feedback/feedback.js';

test('T66 speed ratios preserve base duration',()=>{
 assert.equal(FeedbackSystem.time(400,1),400);
 assert.equal(FeedbackSystem.time(400,.5),800);
 assert.equal(FeedbackSystem.time(400,2),200);
});
test('T66 exact stepped counter, critical counter and instant bypass',async()=>{
 for(const [heavy,instant,expected] of [[false,false,[40n,65n,85n,100n]],[true,false,[40n,60n,80n,94n,100n]],[true,true,[100n]]]){
  const values=[];let animations=0;
  const row={set textContent(v){values.push(BigInt(v))},animate(){animations++;return {finished:Promise.resolve()}}};
  await FeedbackSystem.count(row,100n,String,heavy,instant,1,()=>true);
  assert.deepEqual(values,expected);assert.equal(animations,instant?0:expected.length);
 }
});
test('T66 canceled counter does not write stale values',async()=>{
 let active=true,writes=0;const row={set textContent(v){writes++},animate(){active=false;return {finished:Promise.resolve()}}};
 await FeedbackSystem.count(row,100n,String,true,false,1,()=>active);assert.equal(writes,1);
});
test('T67 six distinct reaction color identities',()=>{
 assert.deepEqual(Object.keys(FeedbackSystem.palette).sort(),['Overload','Thermal Shock','Shatter','Steam','Electrocution','Deep Freeze'].sort());
 assert.equal(new Set(Object.values(FeedbackSystem.palette)).size,6);
});
test('T68 haptic toggle, cooldown, hidden document and stop',()=>{
 const oldDoc=Object.getOwnPropertyDescriptor(globalThis,'document'),oldNav=Object.getOwnPropertyDescriptor(globalThis,'navigator');const calls=[];
 Object.defineProperty(globalThis,'document',{configurable:true,value:{hidden:false}});
 Object.defineProperty(globalThis,'navigator',{configurable:true,value:{vibrate:p=>{calls.push(p);return true}}});
 try{
  const h=new HapticSystem();assert.equal(h.pulse(35,false),false);assert.equal(h.pulse(35,true),true);assert.equal(h.pulse(20,true),false);
  h.last=-Infinity;document.hidden=true;assert.equal(h.pulse(20,true),false);document.hidden=false;
  assert.equal(h.pulse([8,110,6],true),true);h.stop();assert.deepEqual(calls,[35,[8,110,6],0]);
 }finally{for(const [name,d] of [['document',oldDoc],['navigator',oldNav]])if(d)Object.defineProperty(globalThis,name,d);else delete globalThis[name]}
});

test('haptic diagnostics distinguish missing API, disabled, rejected and accepted',()=>{
 const old=Object.getOwnPropertyDescriptor(globalThis,'navigator'),doc=Object.getOwnPropertyDescriptor(globalThis,'document');
 try{Object.defineProperty(globalThis,'document',{configurable:true,value:{hidden:false}});Object.defineProperty(globalThis,'navigator',{configurable:true,value:{}});const h=new HapticSystem();assert.equal(h.diagnostic(false),'disabled');assert.equal(h.diagnostic(true),'unsupported');navigator.vibrate=()=>false;assert.equal(h.diagnostic(true),'rejected');navigator.vibrate=()=>true;assert.equal(h.diagnostic(true),'accepted')}finally{for(const [k,v] of [['navigator',old],['document',doc]])if(v)Object.defineProperty(globalThis,k,v);else delete globalThis[k]}
});

test('T71 counter timing accelerates, holds final impact and scales the entire plan',()=>{
 for(const heavy of [false,true]){const base=FeedbackSystem.counterPlan(126n,heavy,false,1);assert(base[0].ms>base[1].ms);assert(base.at(-1).ms>base[0].ms);assert.equal(base.at(-1).value,126n);for(const speed of [.5,2])assert.deepEqual(FeedbackSystem.counterPlan(126n,heavy,false,speed).map(x=>x.ms),base.map(x=>x.ms/speed));}
 assert.deepEqual(FeedbackSystem.counterPlan(126n,true,false,0),[{value:126n,ms:0,final:true}]);assert.equal(FeedbackSystem.counterPlan(6n,false,false,1).length,1);
});
test('T71 scatter preserves local compact positions without intersections in representative portrait and landscape clusters',()=>{
 const items=[{lane:'direct',w:64,h:48},{lane:'reaction-damage',w:35,h:28},{lane:'reaction',w:52,h:23},{lane:'gear',w:68,h:18},{lane:'burn',w:18,h:16}];
 for(const [w,h] of [[150,112],[220,88],[340,140]]){const p=FeedbackSystem.scatter(items,w,h);assert.equal(p.length,items.length);for(const a of p){assert(!a.overflow,JSON.stringify(p));assert(a.x>=0&&a.y>=0&&a.x+a.w<=w+.01&&a.y+a.h<=h+.01);for(const b of p)if(a!==b)assert(a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y,JSON.stringify(p))}}
});
test('T72 elemental intensity stages, shared cap, frozen override and expiration',()=>{
 const a=FeedbackSystem.statusLevels({stacks:{Fire:2,Electric:0,Ice:0,Water:0},freeze:0}),b=FeedbackSystem.statusLevels({stacks:{Fire:20,Electric:0,Ice:0,Water:0},freeze:0});
 assert.equal(a.Fire.level,1);assert.equal(b.Fire.level,3);assert(b.Fire.opacity>a.Fire.opacity);
 const c=FeedbackSystem.statusLevels({stacks:{Fire:20,Electric:20,Ice:20,Water:20},freeze:0});assert(c.Fire.opacity<b.Fire.opacity);assert.equal(c.Water.level,3);
 const d=FeedbackSystem.statusLevels({stacks:{Fire:0,Electric:0,Ice:20,Water:0},freeze:1});assert.equal(d.Ice.level,0);assert.equal(d.Frozen.level,3);assert.equal(d.Fire.level,0);
});

test('v036 final impact callback fires once with exact final counter',async()=>{
 const values=[],durations=[];let impacts=0;
 const row={set textContent(v){values.push(BigInt(v))},animate(frames,options){durations.push(options.duration);return {finished:Promise.resolve()}}};
 await FeedbackSystem.count(row,126n,String,true,false,1,()=>true,()=>impacts++,'critical');
 assert.equal(impacts,1);assert.equal(values.at(-1),126n);assert.equal(durations.at(-1),320);assert(durations[0]>durations[1]);
});
