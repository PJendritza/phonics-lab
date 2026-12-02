import {clamp,smooth,lerp,part} from './film-motion.mjs?v=f55cfffa242e';

export const MEAL_ACTIONS={
 breakfast:['bread','water','book'],
 snack:['book','water','bread'],
};
const MEAL_ART={
 bread:['action_kind_isst_brot','brot',82,91],
 water:['action_kind_trinkt_wasser','wasser',74,82],
 book:['action_kind_liest','action_buch_offen',117,96],
};
const progress=(t,start,end)=>clamp((t-start)/(end-start));
const phase=(t,start,end)=>smooth(progress(t,start,end));
const prop=(id,shape,x,y,opacity=1,angle=0)=>({...part(id,null,0,0,x,y,opacity,angle),shape});

function mealState(kind,t){
 const position=t*3,actionIndex=Math.min(2,Math.floor(position));
 // All actions take place at the same spot. Their illustrated poses blend
 // only at the two cuts; the prop rises before the child uses it.
 return MEAL_ACTIONS[kind].flatMap((action,i)=>{
  const [pose,art,handX,handY]=MEAL_ART[action];
  const local=clamp(position-i);
  const enter=i===0?1:phase(position,i-.09,i+.09);
  const exit=i===2?1:1-phase(position,i+.91,i+1.09);
  const visible=enter*exit;
  const pickup=phase(local,0,.24);
  const use=phase(local,.16,.29);
  const tilt=action==='water'?-7:action==='bread'?3:1.6;
  const gesture=tilt*Math.sin(Math.PI*progress(local,.29,.78));
  const idle=part(action+'-ready','action_kind_wach',132,132,54,15,visible*(1-use));
  const moving=part(action+'-prop',art,44,44,lerp(171,handX,pickup),lerp(107,handY,pickup),
   visible*(1-use),lerp(0,action==='water'?23:-8,pickup));
  const child=part(action,pose,132,132,54,15,visible*use,gesture);
  child.pivot={x:66,y:119};
  // Keep the previous pose still as the next one becomes visible.
  if(i<actionIndex)child.angle=0;
  return [idle,moving,child];
 });
}

function birdState(t){
 const gathering=phase(t,0,.25),carry=phase(t,.26,.54),build=phase(t,.47,.66);
 const birdX=lerp(28,66,gathering)+carry*63;
 const birdY=lerp(47,61,gathering)-carry*25-Math.sin(carry*Math.PI)*29;
 const grip=phase(t,.15,.25);
 const twigsX=lerp(105,birdX+51,grip);
 const twigsY=lerp(96,birdY+22,grip)+build*20;
 const flyAway=phase(t,.64,.85);
 const egg=phase(t,.71,.85);
 return [
  part('bird','film_vogel',76,76,birdX+flyAway*115,birdY-flyAway*50),
  part('twigs','film_zweige',55,55,twigsX,twigsY,1-build,18*carry),
  part('nest','film_nest',102,102,124,61,build),
  prop('egg','egg',171,lerp(107,101,egg),egg),
 ];
}

function mouseState(t){
 const approach=phase(t,0,.24),toDoor=phase(t,.28,.45),unlock=phase(t,.39,.5);
 const opening=phase(t,.42,.66),cheese=phase(t,.67,.8);
 const door=prop('door','door',145,43);
 door.scaleX=lerp(1,.17,opening);
 return [
  prop('doorway','doorway',145,43),
  part('cheese','film_kaese',61,61,153,79,cheese),
  door,
  part('mouse','maus',77,77,lerp(16,54,approach)+toDoor*45,67),
  part('key','film_schluessel',47,47,lerp(92,175,toDoor),lerp(105,78,toDoor),
   1-phase(t,.53,.61),-54*unlock),
 ];
}

function hedgehogState(t){
 const crawl=phase(t,.32,.65),sniff=phase(t,.67,.86);
 const nose=phase(t,.77,.89);
 return [
  part('worm','film_wurm',55,55,lerp(89,167,crawl),106,1-phase(crawl,.66,1),Math.sin(crawl*14)*13),
  part('leaf','film_blatt',102,77,122,75,1,6*Math.sin(crawl*Math.PI)),
  {...part('hedgehog','igel',102,102,lerp(8,50,sniff),48,1,-7*Math.sin(Math.PI*nose)),blend:true},
  prop('sniff','sniff',144,114,phase(t,.76,.82)),
 ];
}

function girlState(t){
 const lowering=phase(t,0,.19),wind=phase(t,.34,.65),landing=phase(t,.67,.86);
 const gust=phase(t,.34,.45)*(1-phase(t,.6,.67));
 const splash=phase(t,.81,.86)*(1-phase(t,.89,.97));
 const hatX=lerp(48,155,wind)+landing*8;
 const hatY=lerp(-17,5,lowering)-Math.sin(wind*Math.PI)*6+landing*89;
 const hat=part('hat','film_muetze',63,63,hatX,hatY,1,lerp(-4,55,wind)-26*landing);
 hat.pivot={x:31.5,y:31.5};
 return [
  prop('puddle','puddle',187,135),
  part('girl','film_maedchen',129,129,12,39),
  prop('gust','gust',lerp(74,133,wind),42,gust),
  hat,
  prop('splash','splash',187,135,splash),
 ];
}

const stateByStory={bird:birdState,mouse:mouseState,hedgehog:hedgehogState,girl:girlState};
export function extendedStoryState(kind,t){
 return Object.hasOwn(MEAL_ACTIONS,kind)?mealState(kind,t):stateByStory[kind]?.(t);
}

// Small scene details and motion accents. Characters and vocabulary props
// use the picture-book sprites from the illustration atlases.
export const STORY_PROPS={
 egg:'<ellipse rx="11" ry="15" transform="rotate(22)" fill="#fff3d4" stroke="#ad8053" stroke-width="1.7"/><path d="M-5-7q3-5 7-5" fill="none" stroke="#fff9ee" stroke-width="2" stroke-linecap="round"/>',
 doorway:'<rect x="-4" y="-3" width="73" height="101" rx="4" fill="#604737"/><rect width="65" height="95" rx="2" fill="#75624b"/><path d="M0 72h65v23H0z" fill="#b5a27c"/>',
 door:'<rect width="65" height="95" rx="2" fill="#c7996a" stroke="#724e32" stroke-width="2"/><path d="M6 7h53v80H6z" fill="none" stroke="#a06c43" stroke-width="2"/><circle cx="55" cy="52" r="3" fill="#f3d171" stroke="#6b4d2f" stroke-width="1.2"/><path d="M53 59h4v5h-4z" fill="#704b31"/>',
 sniff:'<path d="M0 0q4-6 10-5M4 5q5-5 11-2" fill="none" stroke="#87523d" stroke-width="2.5" stroke-linecap="round"/>',
 gust:'<path d="M0 3h31q12 0 11-7M-10 14h37M9 24h38q10 0 9-7" fill="none" stroke="#567e87" stroke-width="3" stroke-linecap="round"/>',
 puddle:'<path d="M-48 1q-2-8 22-10 13-7 32-1 35-2 39 7 11 8-16 12-17 8-35 2-38 2-42-10Z" fill="#95c7d6" stroke="#59899c" stroke-width="2"/><path d="M-35-2q12-4 23-3M20 5l13-2" fill="none" stroke="#e0f0ef" stroke-width="2.7" stroke-linecap="round"/>',
 splash:'<path d="M-21-5q-7-8-12-9M23-6q5-10 11-12M-12 5q12 3 27 0" fill="none" stroke="#56899e" stroke-width="3" stroke-linecap="round"/>',
};
