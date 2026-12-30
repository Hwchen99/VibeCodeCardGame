use serde::{Deserialize, Serialize};
use wasm_bindgen::prelude::*;
use num_bigint::BigUint;

#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
struct Card { id: u32, rank: u32, name: String, element: String }
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
struct State { version:u32, rng:u32, seed:u32, hp:u32, enemy:u32, burn:u32, shock:u32, hits:u32, round:u32, hand:Vec<Card>, draw:Vec<Card>, spent:Vec<Card>, log:Vec<String> }
impl State {
 fn random(&mut self)->u32 { let mut x=self.rng; x^=x<<13; x^=x>>17; x^=x<<5; self.rng=x; x }
 fn new(seed:u32)->Self {
  let mut s=Self{version:1,rng:seed.max(1),seed,hp:100,enemy:220,burn:0,shock:0,hits:0,round:1,hand:vec![],draw:vec![],spent:vec![],log:vec!["Raid started.".into()]};
  for i in 0..24 { let (name,element)=match i%3 {0=>("Chilli powder","Fire"),1=>("Faulty battery","Electric"),_=>("Brick","Physical")}; s.draw.push(Card{id:i,rank:1+(i%9),name:name.into(),element:element.into()}); }
  for i in (1..s.draw.len()).rev(){let j=s.random() as usize%(i+1);s.draw.swap(i,j);}
  s.refill();s
 }
 fn refill(&mut self){while self.hand.len()<8 && !self.draw.is_empty(){self.hand.push(self.draw.remove(0));}}
 fn ended(&self)->bool {self.hp==0||self.enemy==0}
 fn attack(&mut self, ids:&[u32])->Result<(),String>{
  if self.ended()||ids.is_empty()||ids.len()>5{return Err("Invalid attack".into())}
  let mut seen=std::collections::HashSet::new();
  let cards:Vec<Card>=ids.iter().map(|id|{if !seen.insert(*id){return Err("Duplicate card".into())}self.hand.iter().find(|c|c.id==*id).cloned().ok_or_else(||"Unknown card".to_string())}).collect::<Result<_,String>>()?;
  let mult=if cards.len()>1&&cards.iter().all(|c|c.rank==cards[0].rank){[10,10,12,15,20,30][cards.len()]}else{10};
  self.log.clear();
  for c in cards {if self.enemy==0{break} self.hand.retain(|v|v.id!=c.id);self.spent.push(c.clone());
   match c.element.as_str() {"Fire"=>self.burn+=3,"Electric"=>self.shock+=3,_=>{}}
   let reacted=self.burn.min(self.shock);self.burn-=reacted;self.shock-=reacted;
   if reacted>0 {let d=reacted*3*(100+5*self.shock)/100;self.enemy=self.enemy.saturating_sub(d);self.log.push(format!("Overload: {d}"));}
   if self.enemy==0 {break}
   self.hits+=1;let crit=if self.hits%3==0{2}else{1};
   let damage=(8+2*c.rank)*mult*crit*(100+5*self.shock)/1000;
   self.enemy=self.enemy.saturating_sub(damage);self.log.push(format!("{}: {damage}{}",c.name,if crit==2{" CRIT"}else{""}));
  } Ok(())
 }
 fn finish(&mut self, retain:&[u32], fallback:bool)->Result<(),String>{
  if self.ended(){return Err("Raid ended".into())}
  if retain.len()>5||retain.iter().any(|id|!self.hand.iter().any(|c|c.id==*id))||retain.iter().collect::<std::collections::HashSet<_>>().len()!=retain.len(){return Err("Invalid retention".into())}
  if fallback {if !self.hand.is_empty()||!self.draw.is_empty(){return Err("Cards remain".into())} self.enemy=self.enemy.saturating_sub(2);self.log.push("Fallback: 2".into());}
  if self.enemy>0 {let d=self.burn*(100+5*self.shock)/100;self.enemy=self.enemy.saturating_sub(d);if d>0{self.log.push(format!("Burn: {d}"));}}
  if self.enemy>0 {self.hp=self.hp.saturating_sub(8);self.log.push("Zombie attacks: 8".into());}
  if !self.ended(){let old=std::mem::take(&mut self.hand);for c in old{if retain.contains(&c.id){self.hand.push(c)}else{self.draw.push(c)}}self.refill();self.round+=1;}
  Ok(())
 }
}
#[derive(Serialize,Deserialize)]
struct Snapshot {state:State, awaiting_retention:bool}
#[wasm_bindgen]
pub struct Raid {state:State, awaiting_retention:bool}
#[wasm_bindgen]
impl Raid {
 #[wasm_bindgen(constructor)] pub fn new(seed:u32)->Raid{Raid{state:State::new(seed),awaiting_retention:false}}
 pub fn snapshot(&self)->String{serde_json::to_string(&Snapshot{state:self.state.clone(),awaiting_retention:self.awaiting_retention}).unwrap()}
 pub fn load(&mut self,json:&str)->Result<(),JsValue>{let s:Snapshot=serde_json::from_str(json).map_err(|_|JsValue::from_str("Invalid save"))?;let all:Vec<&Card>=s.state.hand.iter().chain(&s.state.draw).chain(&s.state.spent).collect();if s.state.version!=1||all.len()!=24||all.iter().map(|c|c.id).collect::<std::collections::HashSet<_>>().len()!=24||all.iter().any(|c|c.id>=24||c.rank!=1+c.id%9||c.element!=match c.id%3{0=>"Fire",1=>"Electric",_=>"Physical"})||s.state.hp>100||s.state.enemy>220||s.state.hand.len()>8||s.state.round==0||s.state.round>100000||s.state.burn>72||s.state.shock>72||s.state.hits>24||s.state.rng==0||s.state.log.len()>100{return Err(JsValue::from_str("Invalid save state"))}self.state=s.state;self.awaiting_retention=s.awaiting_retention;Ok(())}
 pub fn attack(&mut self, ids:Vec<u32>)->Result<(),JsValue>{if self.awaiting_retention{return Err(JsValue::from_str("Finish round first"))}self.state.attack(&ids).map_err(|e|JsValue::from_str(&e))?;self.awaiting_retention=true;Ok(())}
 pub fn end_round(&mut self,ids:Vec<u32>,fallback:bool)->Result<(),JsValue>{if fallback&&self.awaiting_retention{return Err(JsValue::from_str("Fallback unavailable"))}if !self.awaiting_retention{self.state.log.clear()}self.state.finish(&ids,fallback).map_err(|e|JsValue::from_str(&e))?;self.awaiting_retention=false;Ok(())}
}
#[wasm_bindgen]
pub fn extreme_probe()->String{let n=BigUint::from(9u32).pow(120);let s=n.to_str_radix(10);format!("{}.{}e{}", &s[0..1],&s[1..4],s.len()-1)}
#[wasm_bindgen]
pub fn replay_probe()->String{let mut s=State::new(42);let ids:Vec<_>=s.hand.iter().take(3).map(|c|c.id).collect();s.attack(&ids).unwrap();s.finish(&[],false).unwrap();serde_json::to_string(&s).unwrap()}
#[cfg(test)] mod tests{use super::*;#[test]fn deterministic(){assert_eq!(replay_probe(),replay_probe());}#[test]fn conservation(){let mut s=State::new(42);let ids=vec![s.hand[0].id];s.attack(&ids).unwrap();s.finish(&[],false).unwrap();assert_eq!(s.hand.len()+s.draw.len()+s.spent.len(),24);assert_eq!(s.spent.len(),1);}#[test]fn large(){assert!(extreme_probe().ends_with("e114"));}#[test]fn duplicate_rejected(){let mut s=State::new(1);let id=s.hand[0].id;assert!(s.attack(&[id,id]).is_err());assert_eq!(s.spent.len(),0);}}

#[wasm_bindgen]
pub fn large_work(n:u32)->String{let mut v=BigUint::from(10u32).pow(24);for _ in 0..n.min(10000){v=v*9u32+1u32;}v.to_str_radix(10)}
