// Experimental content v1. All numerical values not in the approved register are provisional Q281 fixtures.
export type Element = 'Fire'|'Electric'|'Ice'|'Water'|'Physical';
export type Card = {id:number; name:string; rank:number; elements:Element[]; damage:bigint; stacks:number};
export const elements:Element[]=['Fire','Electric','Ice','Water','Physical'];
const templates:{name:string;elements:Element[]}[]=[
{name:'Chilli Powder',elements:['Fire']},{name:'Faulty Battery',elements:['Electric']},{name:'Ice Cubes',elements:['Ice']},{name:'Water Balloon',elements:['Water']},{name:'Brick',elements:['Physical']},{name:'Wet Socket',elements:['Water','Electric']},{name:'Frozen Spark',elements:['Ice','Electric']},{name:'Boiling Kettle',elements:['Fire','Water']}];
export const cards:Card[]=Array.from({length:24},(_,id)=>{const t=templates[id%templates.length],rank=1+id%9;return {id,...t,rank,damage:BigInt(8+2*rank)*(t.elements.includes('Physical')?3n:2n)/2n,stacks:3}});
export type Item={id:string;name:string;description:string;icon:string;kind:'weapon'|'gear';capacity?:number;pending?:boolean;flavour?:string};
export const items:Item[]=[
{id:'WPN-001',name:'Christmas Tree Trunk',description:'25% chance to stun on direct hit.',icon:'tree',kind:'weapon'},
{id:'WPN-002',name:'Frying Pan',description:'Every third direct hit is critical.',icon:'pan',kind:'weapon'},
{id:'WPN-003',name:'Katana',description:'Execute at 15% remaining HP; selected boss resists.',icon:'blade',kind:'weapon'},
{id:'WPN-004',name:'Rusty Pipe',description:'Adds 20 damage to direct hits initially. Loses 2 bonus damage after each completed round. Becomes Broken Pipe after 10 completed rounds.',icon:'blade',kind:'weapon'},
{id:'WPN-005',name:'Broken Pipe',description:'Adds 1 damage to direct hits.',icon:'blade',kind:'weapon'},
{id:'WPN-006',name:'Meatball Hammer',description:'Add 1 direct damage per 10 zombies killed while equipped.',icon:'hammer',kind:'weapon'},
{id:'WPN-007',name:'Slaughter Hammer',description:'Multiply direct damage by 0.8. Evolves after 100 equipped kills.',icon:'hammer',kind:'weapon'},
{id:'WPN-008',name:'Legendary Hammer',description:'Multiply direct damage by 2 at evolution, increasing multiplier by 0.1 per additional 100 equipped kills.',icon:'legendhammer',kind:'weapon'},
{id:'GEAR-001',name:'Lid',description:'Reduce incoming attack damage by 3.',icon:'lid',kind:'gear'},
{id:'GEAR-002',name:'Plastic Bag',description:'Adds one equipped slot.',icon:'bag',kind:'gear',capacity:1},
{id:'GEAR-003',name:'Wedding Rings',description:'×1.5 outgoing damage.',icon:'rings',kind:'gear'},
{id:'GEAR-004',name:'Bag of Fruit',description:'Heal 10 after enemy phase; five uses, then Plastic Bag.',icon:'fruit',kind:'gear'},
{id:'GEAR-005',name:'Ugly Necklace',description:'Add 10 outgoing direct damage and 3 incoming direct damage after multipliers, before mitigation. Shop listing lasts two visits.',icon:'necklace',kind:'gear'},
{id:'GEAR-006',name:'Empty Wallet',description:'×2 damage at $0.',icon:'wallet',kind:'gear'},
{id:'GEAR-007',name:'Piggy Bank',description:'Earn $1 each completed round, up to $5 per raid.',icon:'pig',kind:'gear'},
{id:'GEAR-008',name:'eShop Member Card',description:'5% discount (economy sandbox).',icon:'member',kind:'gear'},
{id:'GEAR-009',name:'eShop Premium Member Card',description:'15% discount (economy sandbox).',icon:'premium',kind:'gear'},
{id:'GEAR-010',name:'Arrh9',description:'×1.5 explicitly electrical damage.',icon:'album',kind:'gear',flavour:'A demo that never get to released, somehow survived the apocalypse. Excellent source of electrical power, apparently.'},
{id:'GEAR-011',name:'Walkie Talkie',description:'Every 11 played cards, deal 15 base Physical damage to all living zombies, then execute survivors below 2% HP. Resistant bosses cannot be executed.',icon:'radio',kind:'gear'},
{id:'DEMO-BACKPACK',name:'Backpack',description:'Adds two equipped slots (provisional).',icon:'backpack',kind:'gear',capacity:2},
{id:'DEMO-RECYCLE',name:'Recycling Bin',description:'When exhausted, recover up to three spent cards; consumed (provisional).',icon:'bin',kind:'gear'},
{id:'DEMO-SLIPPERS',name:'Squishy Rubber Slippers',description:'Effect not yet defined.',icon:'slippers',kind:'gear',pending:true},
{id:'DEMO-REDUCTION',name:'Percentage reduction item',description:'Reduce incoming attack damage by 20% (provisional).',icon:'shield',kind:'gear'}
];
export const itemById=(id:string)=>{const v=items.find(x=>x.id===id);if(!v)throw Error('Unknown item '+id);return v};
export const cardById=(id:number)=>{const c=cards.find(x=>x.id===id);if(!c)throw Error('Unknown card '+id);return c};
export const balance={hand:8,playerHP:100n,freezeThreshold:6,guard:3,panHits:3,katanaPercent:15n,lid:3n,pigCap:5n,fallback:2n,recovery:3,fruitUses:5,fruitHeal:10n,radioCards:11,radioDamage:15n};
