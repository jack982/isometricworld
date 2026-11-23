/** Additive recovery of THIS unsealed local package after sandbox spawnSync reporting failure.
 * Never reruns/weakens bo-005i-package's consumed-root guard. Never overwrites payload files.
 * Requires a separately successful real Astro build whose entire inventory is byte-identical.
 */
import assert from 'node:assert/strict';
import {cpSync,existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {BOLOGNA_SITE,releaseConfig} from '../web/bologna-release.ts';
import {CONFIG,ROOT,SOURCE,pin,preserved,r3Checks,read,save,inventory,verify} from './bo-008b-common.ts';
assert.equal(process.version,'v24.22.3');
const job=read(ROOT+'/package-job.json'),id=job.id,root='release/'+id;
assert.equal(id,'bo-early-20261123-bo008a-umami-4ca560d09b00-r1');
assert(!existsSync(root+'/manifest')&&!existsSync(root+'/operations'),'UNSEALED_OUTPUTS_MUST_BE_UNUSED');
if(existsSync(ROOT+'/unsealed-recovery.json'))verify(read(ROOT+'/unsealed-recovery.json').before);
const before=inventory([root]);assert.equal(Object.keys(before).length,160);
const dist=root+'/frontend/dist',verified=ROOT+'/verified-frontend';
const normal=(dir:string)=>Object.fromEntries(Object.entries(inventory([dir])).map(([p,v])=>[p.slice(dir.length+1),v]));
assert.deepEqual(normal(dist),normal(verified),'INDEPENDENT_ASTRO_BUILD_MUST_MATCH_EVERY_BYTE');assert.equal(Object.keys(normal(dist)).length,14);
assert(!existsSync(dist+'/tel-aviv-yafo'));verify(read(ROOT+'/assets.json').files);preserved();r3Checks();
if(!existsSync(ROOT+'/unsealed-recovery.json'))save(ROOT+'/unsealed-recovery.json',{status:'VERIFIED_ADDITIVE_SEAL_AUTHORIZED',reason:'Initial sandbox spawnSync returned status 0 with error after writing complete output; log empty. Original root guard retained. Separate direct Astro build outside sandbox exited 0; every one of 14 frontend files identical. No original payload overwritten.',before,verifiedFrontend:inventory([verified]),verifiedBuildCommand:'See docs/bo-008b-operator-handoff.md and commands.json; direct installed Astro CLI, output data/bo-008b-local/verified-frontend',verificationExitCode:0,node:process.version});
const config=releaseConfig({...CONFIG,PUBLIC_BOLOGNA_RELEASE_ID:id})!,input=read(ROOT+'/assets.json'),prefix=`releases/${id}/regions/bologna`;
const objects=Object.entries(input.files as Record<string,{bytes:number;sha256:string}>).map(([source,v])=>{const suffix=source.slice(SOURCE.length+1),key=prefix+'/'+suffix,packagePath='r2-public/'+key;assert(/^(data\/(world|tiles-map\.[a-f0-9]+|tiles-photo\.[a-f0-9]+|borders\.[a-f0-9]+)\.json|tiles\/(map|photo)\/\d+\/-?\d+\/-?\d+\.avif|preview\/bologna-(land|port)\.[a-f0-9]+\.avif)$/.test(suffix));assert.deepEqual(pin(root+'/'+packagePath),v);return{source,key,url:config.origin+'/'+key,...v,mime:suffix.endsWith('.avif')?'image/avif':'application/json',cacheControl:'public,max-age=31536000,immutable',packagePath};});
assert.equal(objects.length,146);assert.equal(Object.keys(inventory([root+'/r2-public'])).length,146);
cpSync(job.operations,root+'/operations',{recursive:true,errorOnExist:true,force:false});mkdirSync(root+'/manifest');
const frontend=normal(dist);writeFileSync(root+'/manifest/frontend-sha256sums.txt',Object.entries(frontend).map(([p,v])=>v.sha256+'  '+p).join('\n')+'\n',{flag:'wx'});
const manifest={schema:'BO-008B',releaseId:id,status:'LOCAL_PACKAGE_ONLY',humanVisualAcceptance:'BO-008A operator acceptance preserved; no new visual changes',site:BOLOGNA_SITE,tilesOrigin:config.origin,base:config.base,analytics:config.analytics,sourceInventory:pin(ROOT+'/assets.json'),sourceWorld:pin(SOURCE+'/data/world.json'),objects,frontend:Object.entries(frontend).map(([p,v])=>({path:'frontend/dist/'+p,...v})),build:{node:process.version,command:['node','node_modules/astro/bin/astro.mjs','build','--outDir',resolve(verified)],verificationExitCode:0,static:true,localMapRootUsed:false,remoteBuildFetches:0,additiveRecovery:pin(ROOT+'/unsealed-recovery.json'),allFrontendBytesMatchIndependentBuild:true},counts:{tileAvif:140,previewAvif:2,json:4,total:146},publicBytes:objects.reduce((n,o)=>n+o.bytes,0),frontendBytes:Object.values(frontend).reduce((n,v)=>n+v.bytes,0),protectedFiles:preserved(),hosting:'Existing Hetzner VPS / Swarm; provider-neutral r2-public directory',operatorChecksPending:['unused VPS directory','live stack YAML and exact bind targets','DNS/TLS/cache/CORS','physical mobile','real Umami version/delivery'],remoteCommandsExecuted:0};
save(root+'/manifest/release.json',manifest);
const template=readFileSync(root+'/operations/MANUAL-DEPLOY-BO-008B.md','utf8'),manual=template.replaceAll('__MANIFEST_SHA256__',pin(root+'/manifest/release.json').sha256);
// Only a newly copied, not-yet-sealed documentation template is filled; no existing evidence.
writeFileSync(root+'/operations/MANUAL-DEPLOY-BO-008B.md',manual);writeFileSync(root+'/MANUAL-DEPLOY-BO-008B.md',manual,{flag:'wx'});
verify(before);const files=inventory([root]);writeFileSync(root+'/manifest/sha256sums.txt',Object.entries(files).map(([p,v])=>v.sha256+'  '+p.slice(root.length+1)).join('\n')+'\n',{flag:'wx'});
save(ROOT+'/package-'+id+'.json',{root,id,manifest:pin(root+'/manifest/release.json'),files:Object.keys(files).length+1,publicFiles:146,frontendFiles:14,original160FilesUnchanged:verify(before),protectedFiles:preserved(),r3Checks:r3Checks()});console.log({id,manifest:pin(root+'/manifest/release.json'),packageFiles:Object.keys(files).length+1});
