import type {State,Status,Enemy} from '../domain.js';
export function emit(s:State,text:string,kind='info',amount?:bigint,target?:string){s.events.push({text,kind,amount,target,wave:s.wave})}
export function syncStatus(s:State,target:string,st:Status){s.events.push({text:'Status updated',kind:'status-sync',target,wave:s.wave,statusAfter:structuredClone(st)})}
export function enemyAction(s:State,e:Enemy,action:'attack'|'debuff'|'steal'){s.events.push({text:e.name+' '+action,kind:'enemy-action',attackerId:e.id,action,wave:s.wave})}

export class EventSystem {static emit=emit;static syncStatus=syncStatus;static enemyAction=enemyAction}
