import fs from 'node:fs';import {execFileSync} from 'node:child_process';const cwd=new URL('./',import.meta.url);execFileSync('npx',['--yes','--package','typescript@5.8.3','tsc','engine.ts','content.ts','--target','ES2022','--module','ES2022','--moduleResolution','bundler','--strict','--skipLibCheck','--outDir','dist'],{cwd,stdio:'inherit'});execFileSync('npx',['--yes','--package','typescript@5.8.3','tsc','../spike/web/audio.ts','--target','ES2022','--module','ES2022','--strict','--skipLibCheck','--outDir','dist'],{cwd,stdio:'inherit'});for(const name of ['index.html','style.css','ui.js'])fs.copyFileSync(new URL(name,cwd),new URL('dist/'+name,cwd));
// Self-contained offline HTML: bundle our known local modules in dependency order.
const dist=new URL('dist/',cwd);const read=n=>fs.readFileSync(new URL(n,dist),'utf8');
const strip=s=>s.replace(/^import[^;]*;\s*/gm,'').replace(/^export\s+(?=(?:class|function|const|let|var)\b)/gm,'');
const resourceXML=fs.readFileSync(new URL('resources/Strings.resx',cwd),'utf8');
const strings=Object.create(null);for(const m of resourceXML.matchAll(/<data name="([A-Za-z0-9.]+)" xml:space="preserve"><value>([^<]*)<\/value><comment>maxChars=(\d+);[^<]*<\/comment><\/data>/g)){const [,k,v,limit]=m;if(Object.hasOwn(strings,k)||[...v].length>Number(limit))throw Error('Invalid resource '+k);strings[k]=v.replace(/&(?:amp|lt|gt|quot|apos);/g,x=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'\"','&apos;':\"'\"}[x]))}if(Object.keys(strings).length!==[...resourceXML.matchAll(/<data\s/g)].length)throw Error('Unsupported RESX entry');
const ui=read('ui.js');for(const m of ui.matchAll(/\btr\(['\"]([A-Za-z0-9.]+)['\"]/g)){if(!Object.hasOwn(strings,m[1]))throw Error('Missing resource '+m[1])}
fs.writeFileSync(new URL('strings.js',dist),'export const uiStrings='+JSON.stringify(strings)+';\n');
const script=['strings.js','content.js','engine.js','audio.js','ui.js'].map(n=>strip(read(n))).join('\n;\n');
if(/^\s*(?:import|export)\s/m.test(script))throw Error('Unexpected module syntax in offline bundle');
const html=read('index.html').replace('<link rel="stylesheet" href="./style.css">','<style>'+read('style.css')+'</style>').replace('<script type="module" src="./ui.js"></script>',()=>'<script>(()=>{\n'+script.replace(/<\/script/gi,'<\\/script')+'\n})();</script>');
new Function(script); // compile-only syntax validation of combined local modules
fs.writeFileSync(new URL('combat-alpha-offline.html',dist),html);

// Publish the same verified self-contained document at the primary Pages entry.
// Atomic HTML prevents mixed cached CSS/JS versions while retaining the same save origin.
fs.writeFileSync(new URL('index.html',dist),html);
