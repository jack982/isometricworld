/** Public, opt-in Bologna edition. Never reads credentials or chooses a fallback origin. */
export const BOLOGNA_SITE = 'https://bolognaisometrica.jacopopenazzi.it';
export const BOLOGNA_TILES = 'https://tiles.bolognaisometrica.jacopopenazzi.it';
export const DEFAULT_RELEASE_ID = 'bo-early-20261121-p1-68dcf8b97751-r3';
export interface BolognaRelease { id:string; origin:string; base:string; analytics:null|{script:string;website:string} }
function https(value:string) {
  const u=new URL(value);
  if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash)throw Error('Bologna public URLs require HTTPS without credentials/query/fragment');
  return u.href.replace(/\/$/,'');
}
export function releaseConfig(env:Record<string,string|undefined>):BolognaRelease|null {
  const id=env.PUBLIC_BOLOGNA_RELEASE_ID,origin=env.PUBLIC_BOLOGNA_TILES_ORIGIN;
  if(!id&&!origin)return null;
  if(!id||!origin||!/^[a-z0-9][a-z0-9-]{0,79}$/.test(id))throw Error('Bologna requires an explicit safe release ID and tiles origin');
  const url=https(origin);if(new URL(url).pathname!=='/')throw Error('Tiles origin must not contain a path');
  const script=env.PUBLIC_UMAMI_SCRIPT_URL,website=env.PUBLIC_UMAMI_WEBSITE_ID;
  if(Boolean(script)!==Boolean(website))throw Error('Set both public Umami fields or leave both empty');
  if(website&&!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(website))throw Error('Umami website ID must be a public UUID');
  return {id,origin:url,base:`${url}/releases/${id}/regions/bologna`,analytics:script&&website?{script:https(script),website}:null};
}
