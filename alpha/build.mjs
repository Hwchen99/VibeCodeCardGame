import {validateResources} from './resources/validate.mjs';
import fs from 'node:fs';import {execFileSync} from 'node:child_process';const cwd=new URL('./',import.meta.url);execFileSync('npx',['--yes','--package','typescript@5.8.3','tsc','combat/combat-engine.ts','content.ts','--target','ES2022','--module','ES2022','--moduleResolution','bundler','--strict','--skipLibCheck','--rootDir','.','--outDir','dist'],{cwd,stdio:'inherit'});execFileSync('npx',['--yes','--package','typescript@5.8.3','tsc','../spike/web/audio.ts','--target','ES2022','--module','ES2022','--strict','--skipLibCheck','--outDir','dist'],{cwd,stdio:'inherit'});for(const name of ['index.html','style.css','ui.js'])fs.copyFileSync(new URL(name,cwd),new URL('dist/'+name,cwd));
fs.mkdirSync(new URL('dist/presentation/feedback/',cwd),{recursive:true});fs.copyFileSync(new URL('presentation/feedback/feedback.js',cwd),new URL('dist/presentation/feedback/feedback.js',cwd));
// Bundle real ES modules, preserving import aliases and private module scopes.
for(const dir of ['presentation/art','laboratory']){fs.mkdirSync(new URL('dist/'+dir+'/',cwd),{recursive:true});fs.cpSync(new URL(dir+'/',cwd),new URL('dist/'+dir+'/',cwd),{recursive:true})}
const dist=new URL('dist/',cwd);const read=n=>fs.readFileSync(new URL(n,dist),'utf8');
const strings=validateResources(JSON.parse(fs.readFileSync(new URL('resources/en.json',cwd),'utf8')),read('ui.js'),read('index.html'));
fs.writeFileSync(new URL('strings.js',dist),'export const uiStrings='+JSON.stringify(strings)+';\n');
const bundle=(entry,out,extra=[])=>execFileSync('npx',['--yes','--package','esbuild@0.25.12','esbuild',entry,'--bundle','--platform=browser','--format=iife','--target=es2022','--outfile='+out,...extra],{cwd,stdio:'inherit'});
bundle('dist/ui.js','dist/ui.bundle.js');
const script=read('ui.bundle.js');
// Execute the bundled combat facade independently in Node tests for exact module parity.
bundle('dist/combat/combat-engine.js','dist/combat-engine.bundle.js',['--global-name=OfflineCombat']);
const html=read('index.html').replace('<link rel="stylesheet" href="./style.css">','<style>'+read('style.css')+'</style>').replace('<script type="module" src="./ui.js"></script>',()=>'<script>(()=>{\n'+script.replace(/<\/script/gi,'<\\/script')+'\n})();</script>');
new Function(script); // additional syntax check; executable bundle parity is tested separately
fs.writeFileSync(new URL('combat-alpha-offline.html',dist),html);

// Publish the same verified self-contained document at the primary Pages entry.
// Atomic HTML prevents mixed cached CSS/JS versions while retaining the same save origin.
fs.writeFileSync(new URL('index.html',dist),html);

fs.writeFileSync(new URL('laboratory.html',dist),html);
