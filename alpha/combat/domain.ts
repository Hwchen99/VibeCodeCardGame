import type {Element} from '../content.js';
export type ElementalDebuff=Exclude<Element,'Physical'>;
export const elementalDebuffs:ElementalDebuff[]=['Fire','Electric','Ice','Water'];
// Status umbrella: elemental stacks plus derived reaction statuses; preserve v1 storage.
export const statusCategories={elemental:['Burn','Shock','Chill','Drench'],reaction:['Frozen','Steam','Electrocution'],special:[]} as const;
export type Status={stacks:Record<ElementalDebuff,number>;order:ElementalDebuff[];freeze:number;steam:number;electrocution:number};
export type Enemy={id:string;name:string;hp:bigint;max:bigint;attack:bigint;status:Status;boss:boolean;intent:'attack'|'debuff'|'steal';element:ElementalDebuff;stolen:string|null};
export type Gear={key:string;id:string;count:number;disabled:boolean;income:bigint;kills?:bigint};
export type Setup={seed:number;deck:number[];weapon:string;weaponCount?:number;weaponKills?:bigint;gear:string[];money:bigint;scenario:'standard'|'solo'|'boss';mode:'casual'|'classic'};
export type Contribution={key:string;id:string;label:string};
export type Event={reactionName?:string;reactionElements?:ElementalDebuff[];reactionStacks?:number;attackerId?:string;action?:'attack'|'debuff'|'steal';contributions?:Contribution[];text:string;kind:string;amount?:bigint;target?:string;critical?:boolean;cardId?:number;itemId?:string;enemyName?:string;hpAfter?:bigint;hpBefore?:bigint;hpMax?:bigint;loss?:bigint;wave?:number;source?:string;statusName?:string;statusDelta?:number;statusAfter?:Status;enemySnapshot?:Enemy[];eventKey?:string;elements?:Element[];blocked?:boolean;avoided?:boolean};
export type State={version:1;setup:Setup;rng:number;hp:bigint;max:bigint;status:Status;hand:number[];draw:number[];spent:number[];frozen:number[];gear:Gear[];weapon:Gear;enemies:Enemy[];wave:number;round:number;phase:'select'|'retain'|'victory'|'defeat'|'abandoned';money:bigint;reward:bigint;events:Event[]};
export type Pick={card:number;target:string};
export function combatText(n:bigint){return n.toString()}
export const max=(a:bigint,b:bigint)=>a>b?a:b;
export const min=(a:bigint,b:bigint)=>a<b?a:b;
export const ratio=(a:bigint,n:bigint,d:bigint)=>a*n/d;
