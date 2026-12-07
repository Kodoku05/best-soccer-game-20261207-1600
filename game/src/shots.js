export function stageShot(w,name){w.screen='playing';w.half=2;w.time=4032;w.score=[1,0];w.goals=[1,0];w.tick=12.5;w.bannerTime=0;
 const positions=[[140,397],[445,290],[425,517],[805,250],[795,535],[1038,402],[1137,374],[998,315],[969,476],[842,370],[737,454],[566,356]];
 w.players.forEach((p,i)=>{[p.x,p.y]=positions[i];p.vx=p.team===0?90:-70;p.vy=i%2?25:-25;p.cooldown=0;});w.control=5;w.players[5].stamina=.68;Object.assign(w.ball,{x:1006,y:418,z:18,vx:590,vy:-80,vz:10,owner:null,last:0});w.trail=Array.from({length:12},(_,i)=>({x:1006-i*8,y:418+i*1.4,z:18}));
 if(name==='goal'){w.ball.x=1201;w.ball.y=397;w.ball.z=5;w.goal(0);w.scorer='SOL';w.tick=12.8;for(let p of w.particles){p.x=640+(w.rng()-.5)*1000;p.y=180+w.rng()*380;}w.trail=Array.from({length:12},(_,i)=>({x:1201-i*6,y:397,z:5}));}
 if(name==='title'){w.kickoff(0);w.screen='title';w.score=[0,0];w.goals=[0,0];w.time=0;w.half=1;w.trail=[];}
 if(name==='fulltime'){w.screen='fulltime';w.time=5400;w.score=[3,1];w.goals=[3,1];w.stats={shots:[12,8],target:[7,4],possession:[174,126],passes:[31,24],attempts:[39,32]};}}
