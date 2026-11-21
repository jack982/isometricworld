/** Pure appearance selection; never a roof classifier or geometry adapter. */
import type { BuildingMetadata } from "./bologna-metadata.ts";
export const BOLOGNA_PROFILE="bologna-early";
export const PLASTER=[[.87,.79,.64],[.89,.83,.71],[.84,.73,.56],[.91,.85,.73],[.86,.77,.66],[.88,.81,.67]] as const;
export function profileEnabled(region:string,profile:string|null){if(profile!==BOLOGNA_PROFILE)return false;if(region!=="bologna")throw Error("Bologna materials require Bologna region");return true;}
export function identitySeed(metadata:BuildingMetadata|undefined,ring:number[][],holes:number[][][],height:number){
 const identity=metadata?.architecture?.landmark?"landmark/"+metadata.architecture.landmark:metadata?.ctcId!=null?"ctc/"+metadata.ctcId:metadata?.id??JSON.stringify([ring.map(p=>p.join(",")).sort(),holes.map(r=>r.map(p=>p.join(",")).sort()).sort(),height]);
 let h=2166136261;for(let i=0;i<identity.length;i++){h^=identity.charCodeAt(i);h=Math.imul(h,16777619);}return(h>>>0)/4294967296;
}
export function worldPattern(e:number,n:number){return[e/1.6,n/.8] as const;}
export function seedAttributes(start:number,end:number,seed:number,target:number[]){for(let i=start;i<end;i++)target[i]=seed;}
