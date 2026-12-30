export type Card={id:number;rank:number;name:string;element:string};
export type State={version:number;rng:number;seed:number;hp:number;enemy:number;burn:number;shock:number;hits:number;round:number;hand:Card[];draw:Card[];spent:Card[];log:string[]};
export type Snapshot={state:State;awaiting_retention:boolean};
export interface Engine {snapshot():string;load(json:string):void;attack(ids:Uint32Array):void;end_round(ids:Uint32Array,fallback:boolean):void;free():void}
const names=["Chilli powder","Faulty battery","Brick"],elements=["Fire","Electric","Physical"];
export class TsRaid implements Engine {
 private s:State;private awaiting=false;
 constructor(seed:number){seed=seed>>>0;this.s={version:1,rng:Math.max(1,seed),seed,hp:100,enemy:220,burn:0,shock:0,hits:0,round:1,hand:[],draw:[],spent:[],log:["Raid started."]};for(let i=0;i<24;i++)this.s.draw.push({id:i,rank:1+i%9,name:names[i%3],element:elements[i%3]});for(let i=23;i>0;i--){let j=this.random()%(i+1);[this.s.draw[i],this.s.draw[j]]=[this.s.draw[j],this.s.draw[i]]}this.refill()}
 private random(){let x=this.s.rng;x^=x<<13;x^=x>>>17;x^=x<<5;return this.s.rng=x>>>0}
 private refill(){while(this.s.hand.length<8&&this.s.draw.length)this.s.hand.push(this.s.draw.shift()!)}
 private ended(){return !this.s.hp||!this.s.enemy}
 snapshot(){return JSON.stringify({state:this.s,awaiting_retention:this.awaiting})}
 free(){}
 load(json:string){const p=JSON.parse(json) as Snapshot,s=p.state;if(!s||typeof p.awaiting_retention!=="boolean"||![s.hand,s.draw,s.spent,s.log].every(Array.isArray))throw Error("Invalid save");
 const all=[...s.hand,...s.draw,...s.spent];const uint=(n:number,max:number)=>Number.isInteger(n)&&n>=0&&n<=max;
 if(s.version!==1||!uint(s.seed,4294967295)||!uint(s.rng,4294967295)||!s.rng||all.length!==24||new Set(all.map(c=>c.id)).size!==24||all.some(c=>!uint(c.id,23)||c.rank!==1+c.id%9||c.element!==elements[c.id%3]||typeof c.name!=="string")||!uint(s.hp,100)||!uint(s.enemy,220)||!uint(s.round,100000)||!s.round||!uint(s.burn,72)||!uint(s.shock,72)||!uint(s.hits,24)||s.hand.length>8||s.log.length>100||s.log.some(l=>typeof l!=="string"))throw Error("Invalid save state");this.s=s;this.awaiting=p.awaiting_retention}
 attack(input:Uint32Array){const ids=[...input],s=this.s;if(this.awaiting||this.ended()||!ids.length||ids.length>5||new Set(ids).size!==ids.length||ids.some(id=>!s.hand.some(c=>c.id===id)))throw Error("Invalid attack");
 const cards=ids.map(id=>s.hand.find(c=>c.id===id)!);const mult=cards.length>1&&cards.every(c=>c.rank===cards[0].rank)?[10,10,12,15,20,30][cards.length]:10;s.log=[];
 for(const c of cards){if(!s.enemy)break;s.hand=s.hand.filter(v=>v.id!==c.id);s.spent.push(c);if(c.element==="Fire")s.burn+=3;if(c.element==="Electric")s.shock+=3;const r=Math.min(s.burn,s.shock);s.burn-=r;s.shock-=r;if(r){const d=Math.floor(r*3*(100+5*s.shock)/100);s.enemy=Math.max(0,s.enemy-d);s.log.push("Overload: "+d)}if(!s.enemy)break;s.hits++;const crit=s.hits%3===0?2:1;const d=Math.floor((8+2*c.rank)*mult*crit*(100+5*s.shock)/1000);s.enemy=Math.max(0,s.enemy-d);s.log.push(c.name+": "+d+(crit===2?" CRIT":""))}this.awaiting=true}
 end_round(input:Uint32Array,fallback:boolean){const ids=[...input],s=this.s;if(this.ended()||ids.length>5||new Set(ids).size!==ids.length||ids.some(id=>!s.hand.some(c=>c.id===id))||fallback&&(this.awaiting||s.hand.length>0||s.draw.length>0))throw Error("Invalid round");
 if(!this.awaiting)s.log=[];if(fallback){s.enemy=Math.max(0,s.enemy-2);s.log.push("Fallback: 2")}if(s.enemy){const d=Math.floor(s.burn*(100+5*s.shock)/100);s.enemy=Math.max(0,s.enemy-d);if(d)s.log.push("Burn: "+d)}if(s.enemy){s.hp=Math.max(0,s.hp-8);s.log.push("Zombie attacks: 8")}if(!this.ended()){const old=s.hand;s.hand=[];for(const c of old){if(ids.includes(c.id))s.hand.push(c);else s.draw.push(c)}this.refill();s.round++}this.awaiting=false}
}
export function largeWork(n:number){let v=10n**24n;for(let i=0;i<n;i++)v=v*9n+1n;return v.toString()}
