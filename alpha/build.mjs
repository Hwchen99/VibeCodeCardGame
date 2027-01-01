import {validateResources} from './resources/validate.mjs';
import fs from 'node:fs';import {execFileSync} from 'node:child_process';const cwd=new URL('./',import.meta.url);execFileSync('npx',['--yes','--package','typescript@5.8.3','tsc','combat/combat-engine.ts','content.ts','--target','ES2022','--module','ES2022','--moduleResolution','bundler','--strict','--skipLibCheck','--rootDir','.','--outDir','dist'],{cwd,stdio:'inherit'});execFileSync('npx',['--yes','--package','typescript@5.8.3','tsc','../spike/web/audio.ts','--target','ES2022','--module','ES2022','--strict','--skipLibCheck','--outDir','dist'],{cwd,stdio:'inherit'});for(const name of ['index.html','style.css','ui.js'])fs.copyFileSync(new URL(name,cwd),new URL('dist/'+name,cwd));
fs.mkdirSync(new URL('dist/presentation/feedback/',cwd),{recursive:true});fs.copyFileSync(new URL('presentation/feedback/feedback.js',cwd),new URL('dist/presentation/feedback/feedback.js',cwd));
// Self-contained offline HTML: bundle our known local modules in dependency order.
const dist=new URL('dist/',cwd);const read=n=>fs.readFileSync(new URL(n,dist),'utf8');
const strip=s=>s.replace(/^import[^;]*;\s*/gm,'').replace(/^export\s*\{[^}]*\}\s*from\s*[^;]+;\s*/gm,'').replace(/^export\s*\{\s*\};?\s*/gm,'').replace(/^export\s+(?=(?:class|function|const|let|var)\b)/gm,'');
const strings=validateResources(JSON.parse(fs.readFileSync(new URL('resources/en.json',cwd),'utf8')),read('ui.js'),read('index.html'));
fs.writeFileSync(new URL('strings.js',dist),'export const uiStrings='+JSON.stringify(strings)+';\n');
const script=['strings.js','content.js','combat/domain.js','combat/cards/card-system.js','shared/shared-systems.js','combat/events/event-system.js','combat/enemies/enemy-system.js','combat/equipment/equipment-system.js','combat/statuses/status-system.js','combat/combat-engine.js','audio.js','presentation/feedback/feedback.js','ui.js'].map(n=>strip(read(n))).join('\n;\n');
if(/^\s*(?:import|export)\s/m.test(script))throw Error('Unexpected module syntax in offline bundle');
const html=read('index.html').replace('<link rel="stylesheet" href="./style.css">','<style>'+read('style.css')+'</style>').replace('<script type="module" src="./ui.js"></script>',()=>'<script>(()=>{\n'+script.replace(/<\/script/gi,'<\\/script')+'\n})();</script>');
new Function(script); // compile-only syntax validation of combined local modules
fs.writeFileSync(new URL('combat-alpha-offline.html',dist),html);

// Publish the same verified self-contained document at the primary Pages entry.
// Atomic HTML prevents mixed cached CSS/JS versions while retaining the same save origin.
fs.writeFileSync(new URL('index.html',dist),html);
