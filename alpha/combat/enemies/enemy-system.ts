import type {State,Enemy,ElementalDebuff} from '../domain.js';
import {status} from '../../shared/shared-systems.js';
function enemy(id:string,name:string,hp:bigint,attack:bigint,element:ElementalDebuff,boss=false):Enemy{return {id,name,hp,max:hp,attack,status:status(),boss,intent:'attack',element,stolen:null}}
export function wave(s:State,n:number):Enemy[]{if(s.setup.scenario==='solo')return n===1?[enemy('a','Kitchen Zombie',180n,9n,'Fire')]:[];if(s.setup.scenario==='boss')return n===1?[enemy('boss','Drawer Zombie',310n,15n,'Ice',true)]:[];return n===1?[enemy('a','Kitchen Zombie',100n,7n,'Fire'),enemy('b','Leaky Zombie',90n,6n,'Water')]:n===2?[enemy('c','Faulty Zombie',150n,9n,'Electric'),enemy('boss','Drawer Zombie',220n,12n,'Ice',true)]:[]}

export class EnemySystem {static wave=wave}
