export class Input{
 constructor(canvas){this.keys=new Set();this.pressed=new Set();this.released=new Set();this.mouse={x:1100,y:390,active:false};this.click=null;
 addEventListener('keydown',e=>{if(['Tab',' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))e.preventDefault();let k=e.key.toLowerCase();if(!this.keys.has(k))this.pressed.add(k);this.keys.add(k);});
 addEventListener('keyup',e=>{let k=e.key.toLowerCase();this.keys.delete(k);this.released.add(k);});
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 canvas.addEventListener('mousemove',e=>{let r=canvas.getBoundingClientRect();this.mouse={x:(e.clientX-r.left)*1280/r.width,y:(e.clientY-r.top)*720/r.height,active:true};});
 canvas.addEventListener('mousedown',e=>{this.click={...this.mouse,button:e.button};let k=e.button===2?'c':'x';this.keys.add(k);this.pressed.add(k);});
 addEventListener('mouseup',e=>{let k=e.button===2?'c':'x';this.keys.delete(k);this.released.add(k);});
 addEventListener('blur',()=>this.keys.clear());}
 axis(){return{x:Number(this.keys.has('d')||this.keys.has('arrowright'))-Number(this.keys.has('a')||this.keys.has('arrowleft')),y:Number(this.keys.has('s')||this.keys.has('arrowdown'))-Number(this.keys.has('w')||this.keys.has('arrowup'))};}
 end(){this.pressed.clear();this.released.clear();this.click=null;}
}
