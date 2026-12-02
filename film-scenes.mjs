import {sprite} from './picture-sprites.mjs?v=f55cfffa242e';
import {FILM_FRAMES} from './film-data.mjs?v=f55cfffa242e';
import {clamp,smooth,lerp,part} from './film-motion.mjs?v=f55cfffa242e';
import {extendedStoryState,STORY_PROPS} from './story-scenes.mjs?v=f55cfffa242e';
export function filmState(kind,time){
 const t=clamp(time),a=clamp(t*3),b=clamp(t*3-1),c=clamp(t*3-2);
 if(kind==='dog'){
  const walkX=lerp(52,130,smooth(b)),fade=smooth((t-.64)/.06),pickup=smooth((t-.27)/.08);
  const hatX=t<2/3?lerp(105,walkX+73,pickup):lerp(203,181,smooth(c*3));
  const hatY=t<2/3?lerp(118,95,pickup):lerp(95,123,smooth(c*3));
  return [part('tree','baum',83,135,155,6),part('sniff','film_hund_sucht',99,75,lerp(14,52,smooth(a)),75,1-smooth((t-.29)/.05)),part('walk','film_hund_laeuft',99,75,walkX,70+Math.sin(b*24)*1.3,smooth((t-.29)/.05)*(1-fade)),part('sleep','film_hund_schlaeft',83,59,131,93,fade),part('hat','hut',38,30,hatX,hatY,1,t<2/3?-13*pickup:0)];
 }
 if(kind==='frog')return frogState(t);
 if(kind==='cat')return catState(t);
 const extended=extendedStoryState(kind,t);
 if(extended)return extended;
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
function catState(t){
 const jump=clamp(t/.32);
 const settled=smooth((jump-.78)/.22);
 const tip=smooth((t-.36)/.3);
 const peek=smooth((t-2/3)/.23);
 const angle=-90*tip;
 // The pivot lies on the visible front-left corner of the crate. The cat
 // shares the crate's transform, and the foreground rim hides her lower body.
 const box=part('box','film_kiste',100,100,132,65,1,angle);
 box.pivot={x:2.5,y:77};
 const jumping=part('cat-jump','film_katze_springt',77,77,
  lerp(-113,6,smooth(jump)),lerp(19,12,jump)-Math.sin(jump*Math.PI)*63,1-settled);
 const watching=part('cat-peek','film_katze_schaut',65,65,
  lerp(14,8,Math.sin(tip*Math.PI/2)*(1-peek)),lerp(7,-14,peek)-3*Math.sin(tip*Math.PI),
  settled,32*peek);
 watching.pivot={x:33,y:48};
 // Repeat only the front boards of the same sprite to occlude the cat.
 const rim=part('box-rim','film_kiste',100,100,0,0);
 rim.clip='polygon(0 39%,12% 39%,12% 49%,68% 49%,68% 41%,77% 41%,91% 22%,100% 22%,100% 100%,0 100%)';
 box.children=[jumping,watching,rim];
 const swingLines=smooth((t-.38)/.08)*(1-smooth((t-.59)/.07));
 const marks=part('tip-lines',null,33,26,lerp(211,153,tip),lerp(75,53,tip),swingLines);
 return [marks,box];
}
function partArt(p){
 if(p.shape)return STORY_PROPS[p.shape];
 if(p.id==='roll-lines')return '<path d="M7 3h23M1 12h26M10 21h20" fill="none" stroke="#925135" stroke-width="3.2" stroke-linecap="round"/>';
 if(p.id==='tip-lines')return '<path d="M3 19Q15 16 22 5M12 25Q24 22 30 12" fill="none" stroke="#925135" stroke-width="3.2" stroke-linecap="round"/>';
 return sprite(p.art,0,0,p.w,p.h);
}
const transform=p=>`translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${p.angle.toFixed(2)} ${p.pivot?.x??p.w/2} ${p.pivot?.y??p.h})${p.scaleX===undefined?'':` scale(${p.scaleX.toFixed(3)} 1)`}`;
function filmPart(p){
 const art=partArt(p);
 const layer=p.clip
  ?`<svg width="${p.w}" height="${p.h}" viewBox="0 0 ${p.w} ${p.h}" style="clip-path:${p.clip} view-box">${art}</svg>`
  :art;
 const blend=p.blend?' style="mix-blend-mode:multiply"':'';
 return `<g data-film-part="${p.id}" transform="${transform(p)}" opacity="${p.opacity.toFixed(3)}"${blend}>${layer}${p.children?.map(filmPart).join('')??''}</g>`;
}
export function filmMarkup(kind,time=0){
 return `<svg class="story-film-scene" viewBox="0 0 240 160" aria-hidden="true" focusable="false" data-film="${kind}"><ellipse cx="121" cy="146" rx="110" ry="8" fill="#e5ebdd"/>${filmState(kind,time).map(filmPart).join('')}</svg>`;
}
function paintParts(svg,parts){
 for(const p of parts){
  const node=svg.querySelector(`[data-film-part="${p.id}"]`);
  node.setAttribute('transform',transform(p));
  node.setAttribute('opacity',p.opacity.toFixed(3));
  if(p.children)paintParts(svg,p.children);
 }
}
export function paintFilm(svg,kind,time){
 paintParts(svg,filmState(kind,time));
 svg.dataset.time=time.toFixed(3);
}
export function filmFrame(id){const frame=FILM_FRAMES[id];return filmMarkup(frame.film,frame.time).replace('viewBox="0 0 240 160"',`viewBox="${frame.viewBox}"`);}
