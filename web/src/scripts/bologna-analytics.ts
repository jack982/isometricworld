import type {BolognaRelease} from '../../bologna-release.ts';
type EventName='map_loaded'|'map_zoom';
/** No implicit pageviews, coordinate URLs, referrers, trails, distinct IDs or automatic click tracking. */
export function analyticsPayload(website:string,event?:EventName){return{website,hostname:location.hostname,url:'/bologna/',title:'Isometric Bologna · Early Preview',...(event?{name:event}:{} )};}
export function bolognaAnalytics(config:BolognaRelease['analytics']){
  let loaded=false,timer:ReturnType<typeof setTimeout>|undefined;
  const disabled=!config||navigator.doNotTrack==='1';
  const ready=disabled?Promise.resolve(false):new Promise<boolean>(resolve=>{
    const script=document.createElement('script');script.id='bologna-umami';script.async=true;script.src=config.script;
    script.dataset.websiteId=config.website;script.dataset.autoTrack='false';script.dataset.doNotTrack='true';
    script.onload=()=>resolve(true);script.onerror=()=>resolve(false);document.head.appendChild(script);
  });
  const send=async(event?:EventName)=>{if(!config||!await ready)return;try{await (window as unknown as {umami?:{track:(p:unknown)=>unknown}}).umami?.track(analyticsPayload(config.website,event));}catch{/* Optional analytics never breaks the map. */}};
  return{loaded(){if(loaded)return;loaded=true;void send();void send('map_loaded');},zoom(){if(!loaded)return;clearTimeout(timer);timer=setTimeout(()=>void send('map_zoom'),800);}};
}
