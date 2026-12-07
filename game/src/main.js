import {Input} from './input.js';
import {StadiumAudio} from './audio.js';
import {Match} from './world.js';
import {StadiumRenderer} from './render.js';
import {drawHUD} from './hud.js';
import {stageShot} from './shots.js';
const canvas=document.querySelector('#game'),input=new Input(canvas),audio=new StadiumAudio(),renderer=new StadiumRenderer(canvas),query=new URLSearchParams(location.search);
let world=new Match(Number(query.get('seed')||1),audio),last=0,accumulator=0;
window.ember={get world(){return world;},input,audio,render:paint};
function paint(){renderer.draw(world);drawHUD(renderer.ctx,world,audio);}
function restart(){world=new Match(1,audio);world.start();}
function handleMenus(){if(input.pressed.size||input.click)audio.start();if(input.pressed.has('m'))audio.toggle();if(input.pressed.has('r')||(world.screen==='fulltime'&&input.click&&input.click.y>535))restart();if(input.pressed.has('p')||input.pressed.has('escape')){if(world.screen==='playing')world.screen='paused';else if(world.screen==='paused')world.screen='playing';}if((world.screen==='title'||world.screen==='halftime')&&(input.pressed.has('enter')||input.click)){if(world.screen==='halftime'){world.kickoff(1);world.screen='playing';audio.play('whistle');}else restart();}}
if(query.has('shot')){stageShot(world,query.get('shot'));paint();requestAnimationFrame(()=>{paint();window.__shotReady=true;});}
else if(query.has('selftest')){world.start();for(let i=0;i<30000&&world.screen!=='fulltime';i++){if(world.screen==='halftime'){world.screen='playing';world.kickoff(1);}world.update(1/60,null,true);}let full=world.screen==='fulltime';let pass=full&&world.stats.target.some(n=>n>0)&&world.score.every((n,i)=>n===world.goals[i]);let result={result:pass?'PASS':'FAIL',score:world.score,shots:world.stats.shots,onTarget:world.stats.target,possession:world.stats.possession,passes:world.stats.passes,fullTime:full,goals:world.goals};document.querySelector('#selftest').textContent=JSON.stringify(result);paint();window.__selftest=result;window.__shotReady=true;}
else requestAnimationFrame(function loop(now){let dt=Math.min(.1,(now-last)/1000||0);last=now;handleMenus();accumulator+=dt;while(accumulator>=1/60){if(world.screen==='title'){world.screen='playing';world.update(1/60,null,true);if(world.screen==='goal')world.kickoff(1-world.ball.last);world.screen='title';world.time=0;world.score=[0,0];world.goals=[0,0];}else world.update(1/60,input);accumulator-=1/60;input.end();}paint();requestAnimationFrame(loop);});
