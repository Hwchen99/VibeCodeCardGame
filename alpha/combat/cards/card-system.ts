import {balance,cardById,elements,type Card} from '../../content.js';
import type {State} from '../domain.js';
export function refill(s:State){while(s.hand.length<balance.hand&&s.draw.length)s.hand.push(s.draw.shift()!);s.hand.sort((a,b)=>elements.indexOf(cardById(a).elements[0])-elements.indexOf(cardById(b).elements[0])||cardById(a).rank-cardById(b).rank||a-b)}
export function combo(cs:Card[]){const n=cs.length,labels:string[]=[];let num=1n,den=1n;const scale=[10n,10n,12n,15n,20n,30n][n]||10n;const add=(name:string,extra=1n)=>{labels.push(name);num*=scale*extra;den*=10n};if(n>1){if(cs.every(c=>c.rank===cs[0].rank))add('Matching ranks');else if(cs.every((c,i)=>!i||c.rank>cs[i-1].rank)||cs.every((c,i)=>!i||c.rank<cs[i-1].rank)){const consecutive=cs.every((c,i)=>!i||Math.abs(c.rank-cs[i-1].rank)===1);add(consecutive?'Consecutive ranks':'Ordered ranks',consecutive?2n:1n)}const e=elements.find(e=>cs.every(c=>c.elements.includes(e)));if(e)add(e+' sequence')}return {labels,num,den}}

export class CardSystem {static refill=refill;static combo=combo}
