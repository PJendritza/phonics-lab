import {sprite} from './picture-sprites.mjs?v=0bbea1d9826c';
import {FILM_FRAMES} from './film-data.mjs?v=0bbea1d9826c';
const clamp=v=>Math.max(0,Math.min(1,v));
const smooth=v=>{v=clamp(v);return v*v*(3-2*v);};
const lerp=(a,b,t)=>a+(b-a)*t;
const part=(id,art,w,h,x,y,opacity=1,angle=0)=>({id,art,w,h,x,y,opacity,angle});
export function filmState(kind,time){
 const t=clamp(time),a=clamp(t*3),b=clamp(t*3-1),c=clamp(t*3-2);
 if(kind==='dog'){
  const walkX=lerp(52,130,smooth(b)),fade=smooth((t-.64)/.06),pickup=smooth((t-.27)/.08);
  const hatX=t<2/3?lerp(105,walkX+73,pickup):lerp(203,181,smooth(c*3));
  const hatY=t<2/3?lerp(118,95,pickup):lerp(95,123,smooth(c*3));
  return [part('tree','baum',83,135,155,6),part('sniff','film_hund_sucht',99,75,lerp(14,52,smooth(a)),75,1-smooth((t-.29)/.05)),part('walk','film_hund_laeuft',99,75,walkX,70+Math.sin(b*24)*1.3,smooth((t-.29)/.05)*(1-fade)),part('sleep','film_hund_schlaeft',83,59,131,93,fade),part('hat','hut',38,30,hatX,hatY,1,t<2/3?-13*pickup:0)];
 }
 if(kind==='frog')return frogState(t);
 if(kind==='cat'){
  const angle=t<1/3?0:-55*smooth(b);
  const jumpX=lerp(13,149,smooth(a)),jumpY=lerp(103,78,a)-Math.sin(a*Math.PI)*63;
  const jumpOpacity=1-smooth((a-.82)/.18);
  const peek=part('cat-peek','film_katze_schaut',55,51,156,lerp(105,61,smooth(c)),smooth(c*2),angle);
  peek.pivot={x:139-peek.x,y:151-peek.y};
  const box=part('box','film_kiste',87,66,139,85,1,angle);box.pivot={x:0,y:66};
  return [box,part('cat-jump','film_katze_springt',91,64,jumpX,jumpY,jumpOpacity),peek];
 }
 throw Error('Unknown animated story.');
}
function frogState(t){
 const takeoff=clamp(t/.29);
 const roll=clamp((t-1/3)/(2/3));
 const landing=clamp((t-2/3)/.24);
 // The frog rides the ball until it rolls out from under him. Both keep
 // travelling right; only the ball continues after the frog touches down.
 const ballStart=88,rollDistance=188;
 const ballX=ballStart+rollDistance*roll*roll*(2-roll);
 const frogX=t<1/3?lerp(32,ballStart,smooth(takeoff))
  :t<2/3?ballX:lerp(ballStart+rollDistance*3/8,180,smooth(landing));
 const footY=t<1/3?lerp(142,90,takeoff)-Math.sin(takeoff*Math.PI)*39
  :lerp(90,142,landing*landing);
 const lean=12*Math.sin(Math.PI*clamp((t-1/3)/(1/3)));
 const jumping=smooth(takeoff/.12)*(1-smooth((takeoff-.82)/.18));
 const slipping=smooth(landing/.18)*(1-smooth((landing-.78)/.22));
 const airborne=Math.max(jumping,slipping);
 const rollLines=smooth(roll/.13)*(1-smooth((roll-.88)/.12));
 // These sprite anchors account for transparent atlas padding, so the frog's
 // feet meet the top of the ball and then the surface of the grass.
 const ball=part('ball','ball',67,65,ballX-33.5,83,1,(ballX-ballStart)*180/(Math.PI*27));
 ball.pivot={x:33.5,y:32.5};
 const seated=part('frog-sit','film_frosch_sitzt',72,72,frogX-35,footY-60,1-airborne,lean);
 seated.pivot={x:35,y:60};
 const jump=part('frog-jump','film_frosch_springt',77,65,frogX-35,footY-52,airborne);
 return [
  part('grass','film_wiese',105,67,127,99),
  part('roll-lines',null,31,24,ballX-62,101,rollLines),
  ball,seated,jump,
  part('grass-front','film_wiese',66,41,151,117),
 ];
}
const partArt=p=>p.id==='roll-lines'
 ?'<path d="M7 3h23M1 12h26M10 21h20" fill="none" stroke="#925135" stroke-width="3.2" stroke-linecap="round"/>'
 :sprite(p.art,0,0,p.w,p.h);
const transform=p=>`translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${p.angle.toFixed(2)} ${p.pivot?.x??p.w/2} ${p.pivot?.y??p.h})`;
export function filmMarkup(kind,time=0){
 return `<svg class="story-film-scene" viewBox="0 0 240 160" aria-hidden="true" focusable="false" data-film="${kind}"><ellipse cx="121" cy="146" rx="110" ry="8" fill="#e5ebdd"/>${filmState(kind,time).map(p=>`<g data-film-part="${p.id}" transform="${transform(p)}" opacity="${p.opacity.toFixed(3)}">${partArt(p)}</g>`).join('')}</svg>`;
}
export function paintFilm(svg,kind,time){
 for(const p of filmState(kind,time)){
  const node=svg.querySelector(`[data-film-part="${p.id}"]`);node.setAttribute('transform',transform(p));node.setAttribute('opacity',p.opacity.toFixed(3));
 }
 svg.dataset.time=time.toFixed(3);
}
export function filmFrame(id){const frame=FILM_FRAMES[id];return filmMarkup(frame.film,frame.time).replace('viewBox="0 0 240 160"',`viewBox="${frame.viewBox}"`);}
