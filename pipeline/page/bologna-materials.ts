/** Shared fragment-only material profile. No mesh, external image, texture allocation or displacement. */
import * as THREE from "three";
import { PLASTER } from "../src/bologna-materials.ts";
export function bolognaBuildingMaterial(sun:THREE.Vector3,architectural=false){return new THREE.ShaderMaterial({
 vertexShader:`attribute vec3 color;attribute vec2 facade;attribute float kind;attribute float bolognaSeed;
 varying vec3 p,n,c;varying vec2 f;varying float k,s;
 void main(){p=position;n=normal;c=color;f=facade;k=kind;s=bolognaSeed;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.0);}`,
 fragmentShader:`uniform vec3 sun;uniform bool architectural;varying vec3 p,n,c;varying vec2 f;varying float k,s;
 float hash(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
 float noise(vec2 q){vec2 i=floor(q),v=fract(q);v=v*v*(3.0-2.0*v);return mix(mix(hash(i),hash(i+vec2(1,0)),v.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),v.x),v.y);}
 float joint(float q,float width){float a=max(fwidth(q),.001);return 1.0-smoothstep(width,width+a,min(fract(q),1.0-fract(q)));}
 vec3 plaster(){float i=floor(s*6.0);${PLASTER.map((p,i)=>`if(i<${i+.5})return vec3(${p.join(",")});`).join("")}return vec3(.88,.81,.67);}
 void main(){vec3 normal=normalize(n);bool wall=f.y>-100.0;bool brick=architectural&&k>20.5&&k<23.5;vec3 color=plaster();
 float light=min(1.08,.80+.32*max(dot(normal,sun),0.0));
 if(wall){
  if(brick)color=vec3(.64,.37,.27)*( .97+.06*s);
  if(architectural&&k>22.5&&k<23.5&&f.y<12.0)color=vec3(.82,.78,.70);
  color*=.985+.03*noise(p.xy*.5+vec2(s*29.0,p.z*.6));
  if(brick){float mortar=joint(p.z/.32,.018);color=mix(color,color*1.065,mortar*.18);}
  bool window=false;float fl=fract(f.y/3.2),x=f.x;int style=int(k+.5);
  if(architectural){if(k<21.5||k>23.5){float bay=mod(f.x,4.1)-2.05,fy=mod(f.y,4.2);window=abs(bay)<.52&&fy>1.15&&fy<3.0;}}
  else{if(style==0)window=fl>.45&&fl<.78&&fract(x/7.0)>.08;
   else if(style==1)window=fl>.30&&fl<.80&&fract(x/3.0)>.20&&fract(x/3.0)<.80;
   else if(style==2)window=fl>.25&&fl<.85&&fract(x/4.5)>.35&&fract(x/4.5)<.65;
   else if(style==3)window=!(fl<.10||fract(x/1.6)<.06);
   else if(style==5)window=fl>.18&&fl<.88&&fract(x/4.0)>.08&&fract(x/4.0)<.92;}
  if(window)color=mix(color,vec3(.25,.27,.25),.67);
  if(f.y<.35)color*=.93;
 }else if(normal.z>.1){
  bool pitched=normal.z<.99999;
  if(pitched){color=vec3(.64,.36,.24)*(.96+.08*s);vec2 e=normalize(vec2(normal.y,-normal.x));float along=dot(p.xy,e)/.42;
   float across=p.z/max(.02,sqrt(1.0-normal.z*normal.z))/.60;
   float row=joint(across,.025),vertical=joint(along+mod(floor(across),2.0)*.5,.02);
   float fade=1.0-smoothstep(.6,1.8,max(fwidth(along),fwidth(across)));color*=1.0-.07*row*fade-.035*vertical*fade;
  }else color=architectural&&k>20.5&&k<21.5?vec3(.64,.36,.24)*(.96+.08*s):vec3(.82,.80,.74)*(.98+.04*s);
  color*=.992+.016*noise(p.xy*.7+s*13.0);
 }else color=architectural?c:vec3(.70,.68,.61);
 gl_FragColor=vec4(color*light,1.0);}`,
 uniforms:{sun:{value:sun},architectural:{value:architectural}},
});}
