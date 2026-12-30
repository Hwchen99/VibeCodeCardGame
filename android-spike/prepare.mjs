// Package only the TypeScript path; no network or WASM dependency.
import fs from "node:fs";
const dir=new URL("./www/",import.meta.url);
const path=n=>new URL(n,dir);
let ts=fs.readFileSync(path("compare.ts"),"utf8");
ts=ts.replace('type Wasm=typeof import("./pkg/zombie_spike.js");','type Wasm={Raid:new(seed:number)=>Engine;large_work:(n:number)=>string};');
ts=ts.replace('const m=await import("./pkg/zombie_spike.js");await m.default();','const m:Wasm=await Promise.reject(new Error("WASM is not included in this APK"));');
if(ts.includes('import("./pkg/'))throw Error("Unexpected WASM import");
fs.writeFileSync(path("compare.ts"),ts);
let html=fs.readFileSync(path("compare.html"),"utf8");
html=html.replace('<p><a href="./index.html">Original raid</a></p>','<p>Offline Android feasibility build</p>').replace('<option value="wasm">Rust / WASM</option>','').replace('<button id="bench">Run comparison</button>','<button id="bench" hidden disabled>Run comparison</button>').replace('Not run.','Browser-only benchmark; not included in this APK.');
fs.writeFileSync(path("index.html"),html);
fs.unlinkSync(path("compare.html"));
