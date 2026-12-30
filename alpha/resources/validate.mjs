export function validateResources(entries, ui, html){
 if(!Array.isArray(entries))throw Error('Expected resource entries array');
 const strings=Object.create(null);
 for(const {key,text,maxChars} of entries){
  if(typeof key!=='string'||!/^[A-Za-z][A-Za-z0-9]*(?:\.[A-Za-z0-9]+)+$/.test(key)||Object.hasOwn(strings,key)||typeof text!=='string'||!text.trim()||!Number.isSafeInteger(maxChars)||maxChars<1||[...text].length>maxChars)throw Error('Invalid resource '+key);
  const placeholders=[...text.matchAll(/\{(\d+)\}/g)].map(m=>Number(m[1]));
  if(text.replace(/\{\d+\}/g,'').match(/[{}]/)||placeholders.some(n=>!Number.isSafeInteger(n)||n>32)||Array.from({length:Math.max(-1,...placeholders)+1},(_,i)=>i).some(i=>!placeholders.includes(i)))throw Error('Invalid placeholders '+key);
  strings[key]=text;
 }
 const required=new Set([...ui.matchAll(/\btr\((['"])([A-Za-z0-9.]+)\1\s*(?=[,)])/g)].map(m=>m[2]));
 for(const m of html.matchAll(/data-text="([^"]+)"/g))required.add(m[1]);
 const families={'Element.':['Fire','Electric','Ice','Water','Physical'],'Status.':['Burn','Shock','Chill','Drench','Frozen','Steam','Electrocution'],'Enemy.':['Kitchen','Leaky','Faulty','Drawer'],'Raid.Area.':['Standard','Solo','Boss'],'Phase.':['Victory','Defeat','Abandoned']};
 for(const [prefix,suffixes] of Object.entries(families))for(const suffix of suffixes)required.add(prefix+suffix);
 for(const k of ['Nav.DeckCount','Nav.Encyclopaedia','Nav.Shop','Nav.Settings','Action.Depart'])required.add(k);
 for(const k of required)if(!Object.hasOwn(strings,k))throw Error('Missing resource '+k);
 return strings;
}
