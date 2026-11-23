/** Assemble review evidence from real offline browser screenshots; no graphics regenerated. */
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import sharp from 'sharp';
import {ROOT,read,pin,save} from './bo-008b-common.ts';
const run=process.argv[2]||'retry3',out=ROOT+'/browser-'+run,qa=read(out+'/qa.json');assert.equal(qa.status,'PASS');
const target='docs/bo-008b-approved-vs-release.jpg';assert(!existsSync(target));
const labels=Buffer.from('<svg width="1600" height="80"><rect width="100%" height="100%" fill="#f5f1e8"/><text x="20" y="34" font-size="24">Approved BO-008A</text><text x="820" y="34" font-size="24">BO-008B: same approved assets + Umami</text><text x="20" y="65" font-size="18">Overview / tree medium / tree close. Map-interior RGB MAE: 0 at all three poses.</text></svg>');
const images:any[]=[{input:labels,left:0,top:0}];for(const[row,name]of['overview','tree-medium','tree-close'].entries())for(const[col,prefix]of['approved','new'].entries())images.push({input:await sharp(out+'/'+prefix+'-'+name+'.png').resize(800,556).toBuffer(),left:col*800,top:80+row*556});
await sharp({create:{width:1600,height:1748,channels:3,background:'#f5f1e8'}}).composite(images).jpeg({quality:88}).toFile(target);
const sheet='docs/bo-008b-footer-and-trees.jpg';assert(!existsSync(sheet));const detail=await sharp(out+'/new-tree-close.png').resize(1100,764).toBuffer(),footer=await sharp(out+'/new-footer.png').resize({width:1100}).toBuffer(),meta=await sharp(footer).metadata();
await sharp({create:{width:1100,height:764+meta.height!,channels:3,background:'#f5f1e8'}}).composite([{input:detail,left:0,top:0},{input:footer,left:0,top:764}]).jpeg({quality:90}).toFile(sheet);
save(ROOT+'/visuals.json',{status:'PASS',screenshots:qa.screenshots,comparisons:qa.comparisons,review:[{path:target,...pin(target)},{path:sheet,...pin(sheet)}],note:'Only screenshot arrangement; no map render, geometry or image generation.'});
