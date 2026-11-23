import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync,lstatSync,mkdirSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname,resolve,relative} from 'node:path';
export const ROOT='data/bo-005i-local',BASELINE='data/bo-006p1-materials';
export const ALLOWED=['.gitignore','web/astro.config.mjs','web/src/components/MapPage.astro','web/src/pages/index.astro','web/src/pages/[city].astro','web/src/scripts/map.ts'];
export const sha=(b:Buffer|string)=>createHash('sha256').update(b).digest('hex');
export const read=(p:string)=>JSON.parse(readFileSync(p,'utf8'));
export const pin=(p:string)=>{const b=readFileSync(p);return{sha256:sha(b),bytes:b.length};};
export function inventory(paths:string[]){const files:Record<string,ReturnType<typeof pin>>={};const visit=(p:string)=>{const s=lstatSync(p);assert(!s.isSymbolicLink(),'NO_SYMLINKS');if(s.isDirectory())for(const f of readdirSync(p).sort())visit(p+'/'+f);else{assert(s.isFile());files[p]=pin(p);}};for(const p of paths)if(existsSync(p))visit(p);return files;}
export function verify(files:Record<string,ReturnType<typeof pin>>,allow:string[]=[]){for(const[p,v]of Object.entries(files))if(!allow.includes(p))assert.deepEqual(pin(p),v,'PROTECTED_FILE_CHANGED: '+p);return Object.keys(files).filter(p=>!allow.includes(p)).length;}
export function save(p:string,value:unknown){mkdirSync(dirname(p),{recursive:true});writeFileSync(p,JSON.stringify(value,null,2)+'\n',{flag:'wx'});}
export function safeChild(root:string,path:string){const base=resolve(root),out=resolve(base,path);assert(out.startsWith(base+'/')&&!relative(base,out).split('/').includes('..'),'UNSAFE_PATH');let cursor=base;for(const item of relative(base,out).split('/')){cursor+='/'+item;if(existsSync(cursor))assert(!lstatSync(cursor).isSymbolicLink(),'NO_SYMLINKS');}return out;}
export const preserved=()=>verify(read(ROOT+(existsSync(ROOT+'/preservation-current.json')?'/preservation-current.json':'/preservation.json')).files,ALLOWED);
