/** Isolated BO-006P1 IO, historical protection and intentional source-change accounting. */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
export const REPO=resolve(dirname(fileURLToPath(import.meta.url)),".."),ROOT="data/bo-006p1-materials",SOURCE="data/bo-003f-landmarks/derived/piazza-maggiore",CANDIDATE=ROOT+"/derived/piazza-maggiore";
export const ALLOWED=["pipeline/page/renderer.ts","pipeline/page/ground.ts","pipeline/src/render.ts"];
export const sha=(b:Buffer|string)=>createHash("sha256").update(b).digest("hex");
export function abs(p:string){const path=resolve(REPO,p);assert(path.startsWith(REPO+"/"));let at=REPO;for(const s of path.slice(REPO.length).split("/").filter(Boolean)){at+="/"+s;try{assert(!lstatSync(at).isSymbolicLink(),"NO_SYMLINKS");}catch(e){if((e as NodeJS.ErrnoException).code!=="ENOENT")throw e;}}return path;}
export const bytes=(p:string)=>readFileSync(abs(p));
export const pin=(p:string)=>{const b=bytes(p);return{sha256:sha(b),bytes:b.length};};
export const read=<T=any>(p:string):T=>JSON.parse(bytes(p).toString());
export function write(p:string,b:Buffer|string){assert(!p.split("/").includes("..")&&(p.startsWith(ROOT+"/")||/^docs\/bologna-materials-[\w.-]+$/.test(p)),"ISOLATED_OUTPUTS_ONLY");mkdirSync(dirname(abs(p)),{recursive:true});writeFileSync(abs(p),b,{flag:"wx"});}
export const save=(p:string,x:unknown)=>write(p,JSON.stringify(x,null,2)+"\n");
export function inventory(paths:string[]){const files:Record<string,ReturnType<typeof pin>>={};const visit=(p:string)=>{const s=lstatSync(abs(p));if(s.isDirectory())for(const f of readdirSync(abs(p)).sort())visit(p+"/"+f);else{assert(s.isFile());files[p]=pin(p);}};for(const p of paths)if(existsSync(abs(p)))visit(p);return files;}
export function verify(files:Record<string,{sha256:string;bytes:number}>,allow:string[]=[]){for(const[p,v]of Object.entries(files))if(!allow.includes(p))assert.deepEqual(pin(p),v,`PROTECTED_FILE_CHANGED: ${p}`);return Object.keys(files).filter(p=>!allow.includes(p)).length;}
export function preservation(){return verify(read(ROOT+"/preservation.json").files,ALLOWED);}
