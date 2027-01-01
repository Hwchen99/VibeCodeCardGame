import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync,readdirSync} from 'node:fs';
import {dirname,join,resolve,relative} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url)),gallery=join(root,'docs/ui-concepts');
const walk=p=>readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(p,e.name)):[join(p,e.name)]);
const mdLinks=s=>[...s.matchAll(/\]\(([^)\s]+)\)/g)].map(m=>m[1]);
test('documentation: every gallery SVG is categorized and indexed, every gallery link resolves',()=>{
 const files=walk(gallery).filter(p=>p.endsWith('.svg'));
 assert(files.length>=30,'approved gallery inventory cannot silently disappear');
 const index=readFileSync(join(gallery,'README.md'),'utf8');
 for(const p of files){assert.notEqual(dirname(p),gallery,'flat gallery asset '+p);assert(mdLinks(index).includes(relative(gallery,p).replaceAll('\\','/')),'unindexed '+p)}
 const docs=[...walk(join(root,'docs')),...walk(join(root,'skills')),join(root,'README.md'),join(root,'AGENTS.md'),join(root,'CONTRIBUTING.md'),join(root,'CHANGELOG.md'),join(root,'alpha/README.md')].filter(p=>p.endsWith('.md'));
 for(const file of docs){for(const link of mdLinks(readFileSync(file,'utf8'))){if(/^(?:[a-z]+:|#)/i.test(link))continue;if(!link.includes('ui-concepts')&&!link.endsWith('.svg')&&!link.includes('33-source-ownership'))continue;assert(existsSync(resolve(dirname(file),link.split('#')[0])),'broken reference '+relative(root,file)+' -> '+link)}}
});
test('documentation: named combat source and ownership map resolve',()=>{
 const map=readFileSync(join(root,'docs/33-source-ownership.md'),'utf8');
 for(const line of map.split('\n')){if(!line.startsWith('| ')||!line.includes('.ts')&&!line.includes('.js'))continue;const cell=line.split('|')[1].trim();for(const path of cell.split(', ')){if(/\.(ts|js|html|css)$/.test(path))assert(existsSync(join(root,'alpha',path)),path)}}
 assert(existsSync(join(root,'alpha/combat/combat-engine.ts')));assert(!existsSync(join(root,'alpha/engine.ts')));
 const owners=readFileSync(join(root,'.github/CODEOWNERS'),'utf8');assert(owners.includes('* @Hwchen99'));assert(owners.includes('/alpha/combat/ @Hwchen99'));
});
