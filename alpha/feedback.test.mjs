import {test} from 'node:test';
import assert from 'node:assert/strict';
import {FeedbackSystem,HapticSystem} from './presentation/feedback/feedback.js';

test('T66 speed ratios preserve base duration',()=>{
 assert.equal(FeedbackSystem.time(400,1),400);
 assert.equal(FeedbackSystem.time(400,.5),800);
 assert.equal(FeedbackSystem.time(400,2),200);
});
test('T66 exact stepped counter, critical counter and instant bypass',async()=>{
 for(const [heavy,instant,expected] of [[false,false,[40n,60n,80n,100n]],[true,false,[40n,55n,75n,90n,100n]],[true,true,[100n]]]){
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
