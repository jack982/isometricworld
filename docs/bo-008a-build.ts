/** Static QA build only. No release/ folder, provider credentials, analytics or remote metadata lookup. */
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {ROOT,QA_ID,preserved,save,write} from './bo-008a-common.ts';
const version=process.argv[2]||'v2';assert(/^v[0-9]+$/.test(version));const out=ROOT+'/browser-build/'+version;assert(!existsSync(out),'QA_BUILD_ALREADY_EXISTS');
const args=[resolve('node_modules/astro/bin/astro.mjs'),'build','--outDir',resolve(out)],env={PATH:process.env.PATH,ASTRO_TELEMETRY_DISABLED:'1',PUBLIC_BOLOGNA_TILES_ORIGIN:'https://tiles.bolognaisometrica.jacopopenazzi.it',PUBLIC_BOLOGNA_RELEASE_ID:QA_ID,PUBLIC_UMAMI_SCRIPT_URL:'',PUBLIC_UMAMI_WEBSITE_ID:'',BOLOGNA_BUILD_WORLD:resolve(ROOT+'/web/regions/bologna/data/world.json')};
const t=performance.now(),r=spawnSync(process.execPath,args,{cwd:resolve('web'),env,encoding:'utf8',maxBuffer:16*1024*1024});write(ROOT+'/build-'+version+'.log',(r.stdout??'')+(r.stderr??''));assert.equal(r.status,0,'QA_BUILD_FAILED');assert(!r.error);save(ROOT+'/build-'+version+'.json',{out,qaId:QA_ID,notARelease:true,args,node:process.version,ms:performance.now()-t,analytics:null,metadata:'Pinned local candidate, no remote fetch',preserved:preserved()});console.log({out,qaId:QA_ID,releaseCreated:false});
