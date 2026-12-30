import fs from "node:fs";
import assert from "node:assert/strict";
import init,{Raid,large_work} from "./pkg/zombie_spike.js";
import {TsRaid,largeWork} from "./engine-ts.js";
await init({module_or_path:fs.readFileSync(new URL("./pkg/zombie_spike_bg.wasm",import.meta.url))});
let actions=0;
for(let seed=1;seed<=100;seed++){
 const a=new TsRaid(seed),b=new Raid(seed);
 try{
  const equal=()=>assert.deepEqual(JSON.parse(a.snapshot()),JSON.parse(b.snapshot()),"seed "+seed);
  equal();
  for(let turn=0;turn<14;turn++){
   const p=JSON.parse(a.snapshot()).state;if(!p.hp||!p.enemy)break;
   if(p.hand.length&&turn%4!==0){const ids=new Uint32Array(p.hand.slice(0,Math.min(5,turn%5+1)).map(c=>c.id));a.attack(ids);b.attack(ids);equal();actions++}
   const q=JSON.parse(a.snapshot());if(!q.state.hp||!q.state.enemy)break;
   const ids=new Uint32Array(q.state.hand.slice(0,turn%6).map(c=>c.id)),fallback=!q.state.hand.length&&!q.state.draw.length&&!q.awaiting_retention;
   a.end_round(ids,fallback);b.end_round(ids,fallback);equal();actions++;
   const saved=a.snapshot();a.load(b.snapshot());b.load(saved);equal();
  }
 }finally{a.free();b.free()}
}
for(const n of [0,1,10,1000])assert.equal(largeWork(n),large_work(n));
assert.equal(largeWork(0),"1000000000000000000000000");
console.log("PASS: 100 seeds, "+actions+" commands; cross-engine save/load and exact integer fixtures");
