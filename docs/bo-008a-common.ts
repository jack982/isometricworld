/** BO-008A local-only, exclusive evidence and baseline preservation. */
import assert from 'node:assert/strict';
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname} from 'node:path';
export {inventory,pin,read,safeChild,sha,verify} from './bo-005i-common.ts';
import {pin,read,verify,safeChild} from './bo-005i-common.ts';
export const ROOT='data/bo-008a-post-launch',BASE='data/bo-006p1-materials/derived/piazza-maggiore',CANDIDATE=ROOT+'/derived/piazza-maggiore',R3='release/bo-early-20261121-p1-68dcf8b97751-r3';
export const ALLOWED=['pipeline/page/renderer.ts','pipeline/src/render.ts','web/src/components/MapPage.astro','web/src/scripts/map.ts'];
export const CHROME='/home/jacopo/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome',CHROME_ARGS=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--disable-background-networking','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1'];
export function write(path:string,data:Buffer|string){assert(!path.split('/').includes('..')&&(path.startsWith(ROOT+'/')||/^docs\/bo-008a-[\w.-]+$/.test(path)),'BO008A_OUTPUT_ONLY');mkdirSync(dirname(path),{recursive:true});writeFileSync(path,data,{flag:'wx'});}
export const bytes=(p:string)=>readFileSync(p);
export const abs=(p:string)=>safeChild(process.cwd(),p);
export const save=(p:string,x:unknown)=>write(p,JSON.stringify(x,null,2)+'\n');
export const QA_ID='bo-008a-local-qa-v1';
export const preserved=()=>verify(read(ROOT+'/preservation.json').files,ALLOWED);
export const preservation=preserved;
export function approvedPins(){const initial=read(ROOT+'/preservation.json'),pins=read('docs/bologna-materials-checksums.json').files;let unchanged=0,backups=0;for(const[p,v]of Object.entries(pins)){if(ALLOWED.includes(p)){assert.deepEqual(pin(ROOT+'/source-before/'+p),initial.files[p]);backups++;}else{assert.deepEqual(pin(p),v,'APPROVED_P1_CHANGED: '+p);unchanged++;}}return{total:Object.keys(pins).length,unchanged,intentionalSourceBackups:backups};}
