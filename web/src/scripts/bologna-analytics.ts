import type {BolognaRelease} from '../../bologna-release.ts';
type EventName='map_loaded'|'map_zoom';
type Controller={loaded():void;zoom():void};
const visits=new WeakMap<Document,Controller>();
/** Explicit payloads omit referrer, query/hash, coordinates, session data and distinct IDs. */
export function analyticsPayload(website:string,event?:EventName){return{website,hostname:location.hostname,url:'/bologna/',title:'Isometric Bologna · Early Preview',...(event?{name:event}:{})};}
export function bolognaAnalytics(config:BolognaRelease['analytics']):Controller{
  const off:Controller={loaded(){},zoom(){}};
  if(!config||navigator.doNotTrack==='1')return off;
  const previous=visits.get(document);if(previous)return previous;
  let loaded=false,timer:ReturnType<typeof setTimeout>|undefined;
  const ready=new Promise<boolean>(resolve=>{
    const timeout=setTimeout(()=>resolve(false),10000);
    const finish=(ok:boolean)=>{clearTimeout(timeout);resolve(ok);};
    try{
      const script=document.createElement('script');script.id='bologna-umami';script.async=true;script.src=config.script;
      script.dataset.websiteId=config.website;
      // auto-track=false disables all initialization in v2+ (including clicks/paths).
      // auto-pageview=false is additional v3.2+ protection, not a replacement.
      script.dataset.autoTrack='false';script.dataset.autoPageview='false';script.dataset.doNotTrack='true';
      script.referrerPolicy='no-referrer';
      script.onload=()=>finish(true);script.onerror=()=>finish(false);document.head.appendChild(script);
    }catch{finish(false);}
  });
  const send=async(event?:EventName)=>{try{if(!await ready)return;await (window as unknown as {umami?:{track:(p:unknown)=>unknown}}).umami?.track(analyticsPayload(config.website,event));}catch{/* Optional analytics never breaks the map. */}};
  const controller:Controller={loaded(){if(loaded)return;loaded=true;void send();void send('map_loaded');},zoom(){if(!loaded)return;clearTimeout(timer);timer=setTimeout(()=>void send('map_zoom'),800);}};
  visits.set(document,controller);return controller;
}
