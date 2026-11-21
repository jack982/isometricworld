/** Blocking scene/height/preservation gate, then per-tile color/seam measurements. */
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import sharp from "sharp";
import { abs, bytes, CANDIDATE, inventory, pin, preservation, read, ROOT, save, sha, SOURCE } from "./bologna-materials-common.ts";
const m=read(CANDIDATE+"/manifest.json"),base=read(SOURCE+"/manifest.json");assert.deepEqual(m.camera,base.camera);assert.deepEqual(m.bbox,base.bbox);assert.deepEqual(m.tiles,base.tiles);
for(const p of ["scene","ground"]){const files=inventory([SOURCE+"/"+p]);for(const[f,v]of Object.entries(files))assert.deepEqual(pin(f.replace(SOURCE,CANDIDATE)),v,"GEOMETRY_OR_GROUND_CHANGED");}
const tiles=[],images=new Map<string,Buffer>();
for(const t of m.tiles){const key=`${t.x}_${t.y}`,c=CANDIDATE+`/render/${key}.png`,h=CANDIDATE+`/height/${key}.png`;
 const height=await sharp(bytes(h)).ensureAlpha().raw().toBuffer(),prior=await sharp(bytes(SOURCE+`/height/${key}.png`)).ensureAlpha().raw().toBuffer();assert.deepEqual(height,prior,"BLOCKING_HEIGHT_PIXEL_DISCREPANCY: "+key);
 for(const[path,size]of [[c,1024],[h,256]]as const){const meta=await sharp(bytes(path)).metadata();assert(meta.format==="png"&&meta.width===size&&meta.height===size);const {data,info}=await sharp(bytes(path)).ensureAlpha().raw().toBuffer({resolveWithObject:true});for(let k=3;k<data.length;k+=4)assert.equal(data[k],255,"NON_OPAQUE_TILE");assert((await sharp(bytes(path)).stats()).channels.slice(0,3).some(c=>c.stdev>1));if(size===1024)images.set(key,data);}
 tiles.push({...t,color:pin(c),height:pin(h),decodedHeightSha256:sha(height),heightPixelsEqual:true,heightContainerEqual:pin(h).sha256===pin(SOURCE+`/height/${key}.png`).sha256});
}
assert.deepEqual(readdirSync(abs(CANDIDATE+"/render")).sort(),m.tiles.map((t:any)=>`${t.x}_${t.y}.png`).sort());assert.deepEqual(readdirSync(abs(CANDIDATE+"/height")).sort(),m.tiles.map((t:any)=>`${t.x}_${t.y}.png`).sort());
const seams=[];for(const t of m.tiles)for(const[dx,dy]of [[1,0],[0,1]]){const a=images.get(`${t.x}_${t.y}`)!,b=images.get(`${t.x+dx}_${t.y+dy}`);if(!b)continue;const delta=(a:Buffer,i:number,b:Buffer,j:number)=>[0,1,2].reduce((s,c)=>s+Math.abs(a[i+c]-b[j+c]),0)/3;let edge=0,inside=0;for(let k=0;k<1024;k++){const i=(dx?k*1024+1023:1023*1024+k)*4,j=(dx?k*1024:k)*4,s=dx?4:4096;edge+=delta(a,i,b,j);inside+=(delta(a,i,a,i-s)+delta(b,j,b,j+s))/2;}edge/=1024;inside/=1024;seams.push({from:[t.x,t.y],to:[t.x+dx,t.y+dy],edgeMae:edge,interiorMae:inside,threshold:Math.max(12,inside*3),passed:edge<=Math.max(12,inside*3)});}
assert.equal(seams.length,13);const qa={tiles,seams,seamPassed:seams.every(s=>s.passed),heightPixelsEqual:tiles.every(t=>t.heightPixelsEqual),preservedFiles:preservation(),intentionalBlankCells:[[-2,-2],[1,-2]],camera:m.camera};save(ROOT+"/tile-qa-final.json",qa);console.log({tiles:tiles.length,heightEqual:qa.heightPixelsEqual,seams:seams.length,seamPassed:qa.seamPassed,maxEdge:Math.max(...seams.map(s=>s.edgeMae)),protected:qa.preservedFiles});assert(qa.seamPassed,"SEAM_GATE_FAILED_NO_AUTO_OVERRIDE");
