import {itemById} from '../content.js';
import {max,ratio,type State,type Status} from '../combat/domain.js';
export function capacity(ids:string[]){return 3+ids.reduce((a,id)=>a+(itemById(id).capacity||0),0)}
export function discountedPrice(base:bigint,gearIds:string[]){if(base<1n)throw Error('Invalid price');let n=1n,d=1n;for(const id of gearIds){if(id==='GEAR-008'){n*=95n;d*=100n}if(id==='GEAR-009'){n*=85n;d*=100n}}return max(1n,ratio(base,n,d))}
export const necklaceVisible=(visit:number)=>visit===1||visit===2;
// Synchronous laboratory scope only; never serialize overrides into v1 saves.
type RandomObservation={natural:number;used:number;controlled:boolean};
let laboratoryRandom:{inputs:readonly number[];cursor:number;observations:RandomObservation[]}|null=null;
export function withLaboratoryRandom<T>(inputs:readonly number[],cursor:number,fn:()=>T){if(laboratoryRandom)throw Error('Nested RNG scope');if(!Number.isSafeInteger(cursor)||cursor<0||cursor>inputs.length||inputs.some(x=>!Number.isInteger(x)||x<0||x>0xffffffff))throw Error('Invalid RNG inputs');const scope={inputs,cursor,observations:[] as RandomObservation[]};laboratoryRandom=scope;try{return {value:fn(),cursor:scope.cursor,observations:scope.observations}}finally{laboratoryRandom=null}}
export function random(s:State){let x=s.rng;x^=x<<13;x^=x>>>17;x^=x<<5;const natural=s.rng=x>>>0;const scope=laboratoryRandom;if(!scope)return natural;const controlled=scope.cursor<scope.inputs.length,used=controlled?scope.inputs[scope.cursor++]:natural;scope.observations.push({natural,used,controlled});return used}
export const status=():Status=>({stacks:{Fire:0,Electric:0,Ice:0,Water:0},order:[],freeze:0,steam:0,electrocution:0});

export class EconomySystem {static discountedPrice=discountedPrice;static necklaceVisible=necklaceVisible}
export class RandomSystem {static next=random}
