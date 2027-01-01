import {max,ratio,type State,type Contribution} from '../domain.js';
import type {Element} from '../../content.js';
export const active=(s:State)=>s.gear.filter(g=>!g.disabled);
export const armed=(s:State,id:string)=>!s.weapon.disabled&&s.weapon.id===id;
export function outgoing(s:State,amount:bigint,tags:Element[],source:'direct'|'reaction'|'burn'|'fallback'|'equipment',contributions?:Contribution[]){if(source==='fallback')return amount;let n=1n,d=1n;if(source==='direct'){if(armed(s,'WPN-007')){n*=8n;d*=10n;contributions?.push({key:s.weapon.key,id:s.weapon.id,label:'×0.8'})}if(armed(s,'WPN-008')){const mult=20n+max(0n,(s.weapon.kills??100n)-100n)/100n;n*=mult;d*=10n;contributions?.push({key:s.weapon.key,id:s.weapon.id,label:'×'+mult/10n+'.'+mult%10n})}}for(const g of active(s)){if(g.id==='GEAR-003'||g.id==='GEAR-010'&&tags.includes('Electric')){n*=3n;d*=2n;contributions?.push({key:g.key,id:g.id,label:'×1.5'})}if(g.id==='GEAR-006'&&s.money===0n){n*=2n;contributions?.push({key:g.key,id:g.id,label:'×2'})}}return ratio(amount,n,d)}

export class EquipmentSystem {static active=active;static armed=armed;static outgoing=outgoing}
