import init,{Raid,extreme_probe,replay_probe} from "./pkg/zombie_spike.js";
type Card={id:number;rank:number;name:string;element:string};
type State={hp:number;enemy:number;round:number;burn:number;shock:number;hits:number;hand:Card[];draw:Card[];spent:Card[];log:string[]};
const root=document.querySelector<HTMLDivElement>("#app")!;
const key="zombie-spike-v1";
let raid:Raid;
let selected:number[]=[];let instant=true;let busy=false;let notice="";
const state=():{state:State;awaiting_retention:boolean}=>JSON.parse(raid.snapshot());
const esc=(v:string)=>v.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
function save(){try{localStorage.setItem(key,raid.snapshot());notice="Saved locally."}catch{notice="Save unavailable in this browser."}}
function render(){
 const snap=state(),s=snap.state,ended=s.hp===0||s.enemy===0,ret=snap.awaiting_retention||passing;if(sorted)s.hand.sort((a,b)=>a.rank-b.rank||a.id-b.id);
 const cards=selected.map(id=>s.hand.find(c=>c.id===id)).filter((v):v is Card=>!!v);
 const combo=cards.length>1&&cards.every(c=>c.rank===cards[0].rank)?"Matching ranks":"—";
 root.innerHTML=`<section class="panel"><div class="stats"><b>Round ${s.round}</b><span>HP ${s.hp}/100</span><span>Draw ${s.draw.length} · Spent ${s.spent.length}</span></div><progress value="${s.hp}" max="100"></progress><h2>Test zombie · ${s.enemy}/220</h2><progress value="${s.enemy}" max="220"></progress><p>Intent: Attack · Burn ${s.burn} · Shock ${s.shock}</p><p>Frying pan ${[0,1,2].map(i=>`<span class="counter ${i<s.hits%3?"filled":""}"></span>`).join("")} every third hit crits</p></section>
 <section class="panel"><h2>${ended?(s.enemy===0?"Victory!":"Defeat"):ret?"Retain up to 5 cards":"Choose up to 5 attacks"}</h2><div class="cards">${s.hand.map(c=>`<button class="card" data-id="${c.id}" aria-pressed="${selected.includes(c.id)}" ${ended||busy?"disabled":""}><strong>${c.rank}</strong><span class="${esc(c.element.toLowerCase())}">${esc(c.element)}</span><br>${esc(c.name)}<br>${8+2*c.rank} DMG ${selected.includes(c.id)?" · #"+(selected.indexOf(c.id)+1):""}</button>`).join("")}</div><p>${ret?"Retaining":"Sequence"}: ${cards.map(c=>c.rank).join(" → ")||"empty"} ${ret?"":" · "+combo}</p><div class="actions"><button data-action="clear" ${busy?"disabled":""}>Clear</button><button data-action="sort" ${busy?"disabled":""}>Sort hand</button><button class="primary" data-action="${ret?"end":"attack"}" ${ended||busy||(!ret&&!cards.length)?"disabled":""}>${ret?"End round":"Attack"}</button><button data-action="pass" ${ended||busy||ret?"disabled":""}>Pass / retain</button><button data-action="fallback" ${ended||busy||ret||s.hand.length||s.draw.length?"disabled":""}>Fallback 2</button></div></section>
 <section class="panel"><b>Combat log</b><div class="log">${s.log.map(l=>`<p>${esc(l)}</p>`).join("")}</div></section><div class="actions"><button data-action="speed">${instant?"Instant":"Fast"}</button><button data-action="save">Save</button><button data-action="load">Load</button><button data-action="restart">Restart raid</button></div><p role="status">${esc(notice)}</p><p class="note">Large-number probe: ${extreme_probe()}</p>`;
}
let passing=false;let sorted=false;
root.addEventListener("click",async e=>{
 const b=(e.target as HTMLElement).closest<HTMLButtonElement>("button");if(!b||busy)return;
 try{
 if(b.dataset.id!==undefined){const id=Number(b.dataset.id);if(selected.includes(id))selected=selected.filter(x=>x!==id);else if(selected.length<5)selected.push(id);}
 else switch(b.dataset.action){
 case "clear":selected=[];break;
 case "sort":sorted=!sorted;break;
 case "attack":if(passing){raid.end_round(new Uint32Array(selected),false);passing=false;}else raid.attack(new Uint32Array(selected));selected=[];break;
 case "end":raid.end_round(new Uint32Array(selected),false);selected=[];passing=false;break;
 case "pass":passing=true;selected=[];break;
 case "fallback":raid.end_round(new Uint32Array(),true);break;
 case "speed":instant=!instant;break;
 case "save":save();break;
 case "load":{const raw=localStorage.getItem(key);if(!raw)throw new Error("No local save");raid.load(raw);selected=[];passing=false;notice="Loaded.";break;}
 case "restart":raid.free();raid=new Raid(42);selected=[];passing=false;notice="Checkpoint restarted.";break;
 }
 if(!instant&&["attack","end","fallback"].includes(b.dataset.action||"")){busy=true;render();await new Promise(r=>setTimeout(r,100));busy=false;}
 }catch(err){notice=String(err);busy=false}render();
});
async function start(){try{await init();raid=new Raid(42);(window as unknown as {replayProbe:()=>string}).replayProbe=replay_probe;render();}catch(e){root.textContent="WASM failed to load: "+String(e)}}
start();

