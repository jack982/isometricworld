/** Local BO-008B evidence. Existing artifacts are pinned; only three explicit source edits allowed. */
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {inventory,pin,read,save,safeChild,verify} from './bo-005i-common.ts';
export {inventory,pin,read,save,safeChild,verify};
export const ROOT='data/bo-008b-local',R3='release/bo-early-20261121-p1-68dcf8b97751-r3';
export const SOURCE='data/bo-008a-post-launch/web/regions/bologna';
export const CONFIG={PUBLIC_UMAMI_SCRIPT_URL:'https://analytics.cutero.app/script.js',PUBLIC_UMAMI_WEBSITE_ID:'86da8e95-c5e5-451b-98d0-3c5534f6e659',PUBLIC_BOLOGNA_TILES_ORIGIN:'https://tiles.bolognaisometrica.jacopopenazzi.it'};
export const ALLOWED=['web/src/scripts/bologna-analytics.ts','web/src/scripts/map.ts','docs/bo-005i-package.ts'];
export function preserved(){const p=read(ROOT+'/preservation.json');assert.deepEqual(p.allowed,ALLOWED);for(const f of ALLOWED)assert.deepEqual(pin(ROOT+'/source-before/'+f),p.files[f]);return verify(p.files,ALLOWED);}
export function r3Checks(){let n=0;for(const line of readFileSync(R3+'/manifest/sha256sums.txt','utf8').trim().split('\n')){const m=line.match(/^([a-f0-9]{64})  (.+)$/)!;assert.equal(pin(safeChild(R3,m[2])).sha256,m[1]);n++;}assert.equal(n,171);return n;}
export function release(){const job=read(ROOT+'/package-job.json');assert(existsSync('release/'+job.id+'/manifest/release.json'));return{id:job.id,root:'release/'+job.id,manifest:read('release/'+job.id+'/manifest/release.json')};}
