export const FIELD={left:100,right:1180,top:160,bottom:620,midX:640,midY:390,goalTop:328,goalBottom:452};
export const COLORS={amber:'#ffbb39',teal:'#40d7c5',ink:'#091721',chalk:'#d2e9d1'};
export const FORMATION=[[.045,.5],[.24,.28],[.24,.72],[.49,.22],[.49,.78],[.69,.5]];
export const NAMES=[['VALE','ASH','FINCH','ROOK','FERN','SOL'],['PIKE','REED','COVE','WREN','BAY','GREY']];
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
