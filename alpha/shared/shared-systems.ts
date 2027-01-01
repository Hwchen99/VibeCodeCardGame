import {itemById} from '../content.js';
import {max,ratio,type State,type Status} from '../combat/domain.js';
export function capacity(ids:string[]){return 3+ids.reduce((a,id)=>a+(itemById(id).capacity||0),0)}
export function discountedPrice(base:bigint,gearIds:string[]){if(base<1n)throw Error('Invalid price');let n=1n,d=1n;for(const id of gearIds){if(id==='GEAR-008'){n*=95n;d*=100n}if(id==='GEAR-009'){n*=85n;d*=100n}}return max(1n,ratio(base,n,d))}
export const necklaceVisible=(visit:number)=>visit===1||visit===2;
export function random(s:State){let x=s.rng;x^=x<<13;x^=x>>>17;x^=x<<5;return s.rng=x>>>0}
export const status=():Status=>({stacks:{Fire:0,Electric:0,Ice:0,Water:0},order:[],freeze:0,steam:0,electrocution:0});

export class EconomySystem {static discountedPrice=discountedPrice;static necklaceVisible=necklaceVisible}
export class RandomSystem {static next=random}
