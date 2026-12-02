export const clamp=v=>Math.max(0,Math.min(1,v));
export const smooth=v=>{v=clamp(v);return v*v*(3-2*v);};
export const lerp=(a,b,t)=>a+(b-a)*t;
export const part=(id,art,w,h,x,y,opacity=1,angle=0)=>({id,art,w,h,x,y,opacity,angle});
