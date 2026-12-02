(()=> {
'use strict';

const canvas = document.querySelector('#scene');
const context = canvas.getContext('2d');
const W = 760, H = 480, duration = 8;
const background = document.createElement('canvas');
background.width = W * 2;
background.height = H * 2;
const paint = background.getContext('2d');
paint.scale(2, 2);
const path = (c,d,color) => { c.fillStyle = color; c.fill(new Path2D(d)); };
const stroke = (c,d,color,width) => {
  c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round'; c.lineJoin = 'round';
  c.stroke(new Path2D(d));
};
const disk = (c,x,y,r,color) => {
  c.fillStyle = color; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill();
};
let seed = 57143;
function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
const sky = paint.createLinearGradient(0,0,0,H);
sky.addColorStop(0,'#172e2a');
sky.addColorStop(.58,'#567067');
sky.addColorStop(.82,'#93a698');
sky.addColorStop(1,'#465c4a');
paint.fillStyle = sky;
paint.fillRect(0,0,W,H);
const glow = paint.createRadialGradient(615,103,12,615,103,280);
glow.addColorStop(0,'#f9dfad66'); glow.addColorStop(1,'#f9dfad00');
paint.fillStyle = glow; paint.fillRect(0,0,W,H);
disk(paint,617,105,30,'#ebd5a5');
path(paint,'M0 344L103 276 140 295 254 199 290 232 322 211 430 292 520 238 575 263 641 212 760 278V480H0Z','#82978e');
path(paint,'M203 244l51-45 36 33 32-21 49 44-44-23-10 15-29-6-10 14-22-33-26 23-13-4z M605 240l36-28 55 30-43-9-12 8-9-11z','#c9d3bf');
path(paint,'M0 310L90 282 157 311 236 282 329 329 393 293 477 326 558 292 630 310 713 256 760 276V480H0Z','#577269');
path(paint,'M0 359L145 320 255 358 354 342 465 358 571 314 675 333 760 312V480H0Z','#446257');
for (let i=0;i<99;i++) {
  const x = random()*W, y = 365+random()*52, h=15+random()*54, a=h*.21;
  path(paint,'M'+x+' '+(y-h)+'l'+(-a)+' '+(h*.63)+'h'+(a*.42)+'l'+(-a*.74)+' '+(h*.22)+'h'+(a*.52)+'l'+(-a*.38)+' '+(h*.16)+'h'+(a*2.36)+'l'+(-a*.38)+' '+(-h*.16)+'h'+(a*.52)+'l'+(-a*.74)+' '+(-h*.22)+'h'+(a*.42)+'Z',i%3===0?'#344e43':'#3c574c');
}
path(paint,'M0 428C124 405 225 433 327 431S499 404 615 428Q712 444 760 418V480H0Z','#213e32');
path(paint,'M0 454C208 431 341 464 475 445S681 443 760 459V480H0Z','#192f26');
for(let i=0;i<1100;i++){
  const x=random()*W,y=random()*H,s=.4+random()*1.4;
  paint.fillStyle=i%2?'#d9e2ba15':'#122a2219'; paint.fillRect(x,y,s,s);
}
const bark = paint.createLinearGradient(15,55,327,151);
bark.addColorStop(0,'#2c2920'); bark.addColorStop(.38,'#534130'); bark.addColorStop(1,'#72583c');
path(paint,'M0 480V0H112Q105 48 142 54C207 71 264 61 329 72Q374 82 453 63L567 42Q590 37 630 17L652 18Q610 50 572 61L463 91Q423 111 369 112L260 107Q193 102 128 121C96 144 91 213 80 263Q67 391 126 480Z',bark);
path(paint,'M93 99Q115 63 182 53L272 15 298 9Q256 42 192 70L134 110Z','#594631');
path(paint,'M326 76Q361 61 397 40L443 0H465Q435 39 397 61L360 89Z','#5b482f');
stroke(paint,'M19 479Q32 415 22 316T63 126Q99 79 171 85T317 91Q390 107 469 77L574 52','#98784e77',3);
stroke(paint,'M57 477Q66 404 52 336T83 154Q95 118 132 105T246 94 M14 207Q33 125 66 104 M75 477Q69 446 58 421 M365 101Q415 102 464 82','#211e1a88',3);
stroke(paint,'M38 458Q44 404 35 380 M63 185Q49 251 60 307 M4 150Q37 110 82 90 M106 106Q145 88 178 95 M205 99Q231 91 261 96 M477 74L552 54','#bc965444',1.6);
const leaves=['#1b362d','#264539','#325243','#395a46','#517052','#779069'];
const crowns=[[13,14,130,99],[153,-19,135,59],[260,-14,113,57],[393,-33,130,64],[520,-26,119,61],[720,-17,135,79],[740,37,55,59]];
for (const [cx,cy,rx,ry] of crowns) {
  for(let i=0;i<32;i++){
    const a=random()*Math.PI*2,d=Math.sqrt(random()),x=cx+Math.cos(a)*rx*d,y=cy+Math.sin(a)*ry*d;
    paint.fillStyle=leaves[Math.floor(random()*leaves.length)];
    paint.beginPath(); paint.ellipse(x,y,9+random()*19,5+random()*10,-.6+random()*1.2,0,Math.PI*2); paint.fill();
  }
}
for(let i=0;i<92;i++){
  const x=random()*W,y=438+random()*43,l=3+random()*9;
  stroke(paint,'M'+x+' '+y+'l'+(random()*7-3)+' '+(-l),i%2?'#63815b55':'#9fa36b4a',.8);
}

const timber = document.createElement('canvas');
timber.width=180; timber.height=180;
const wood = timber.getContext('2d');
const stain = wood.createLinearGradient(0,0,0,180);
stain.addColorStop(0,'#f6d7a0'); stain.addColorStop(.46,'#e3ae67'); stain.addColorStop(1,'#d18b4d');
wood.fillStyle=stain; wood.fillRect(0,0,180,180);
for(let y=3;y<180;y+=3+random()*5){
  stroke(wood,'M-8 '+y+'Q48 '+(y-13+random()*20)+' 98 '+(y+3)+'T186 '+(y-5),random()>.4?'#a35c3c48':'#ffe9b66f',.4+random()*1.1);
}
wood.strokeStyle='#9a5d3b4a';
for(let i=0;i<5;i++){wood.beginPath();wood.ellipse(123,66,7+i*4,1.2+i*1.4,.1,0,Math.PI*2);wood.stroke();}
const timberPattern=context.createPattern(timber,'repeat');

const sparks=Array.from({length:60},()=>({dx:(random()-.5)*250,dy:-20-random()*105,spin:(random()-.5)*14,delay:random()*.53,size:1.4+random()*5,color:random()>.4?'#ffd294':'#bc7f47'}));
const clamp=(n)=>Math.max(0,Math.min(1,n));
const smooth=(n)=>{const t=clamp(n);return t*t*(3-2*t);};
const lerp=(a,b,t)=>a+(b-a)*t;
function rope(d,color='#ead39f'){
  stroke(context,d,'#202d2299',4.8);
  stroke(context,d,color,2.4);
  stroke(context,d,'#ffffd65c',.7);
}
function pulley(x,y){
  stroke(context,'M'+x+' '+(y-9)+'v-13','#332a22',5);
  disk(context,x,y,9,'#2d332c');disk(context,x,y,7,'#d5b271');
  disk(context,x,y,4.7,'#69583c');disk(context,x,y,1.7,'#eddbac');
}
function numeral(value,x,y,angle=0){
  context.save();
  context.translate(x,y); context.rotate(angle);
  context.font='900 143px Arial, sans-serif';
  context.textAlign='center'; context.textBaseline='middle'; context.lineJoin='round';
  context.shadowColor='#12271f91'; context.shadowOffsetY=9; context.shadowBlur=13;
  context.strokeStyle='#663b26'; context.lineWidth=8;
  context.strokeText(value,4,7);
  context.shadowColor='transparent';
  context.fillStyle='#8d5433'; context.fillText(value,4,7);
  context.strokeStyle='#c18956'; context.lineWidth=2.4;
  context.strokeText(value,0,0);
  context.fillStyle=timberPattern; context.fillText(value,0,0);
  context.restore();
}
function limbs(d,color,width){
  stroke(context,d,'#162821',width+3);
  stroke(context,d,color,width);
}
function helmet(){
  disk(context,3,-35,10,'#bc8058');
  path(context,'M-10 -38Q-11 -52 2 -52Q13 -53 16 -41L18 -37Z','#f2ac3b');
  stroke(context,'M-10 -39L17 -37','#ffcd68',2.4);
  stroke(context,'M0 -37l4 11 8-7','#4b392b',1.6);
  disk(context,0,-35,3.5,'#483e32');
}
function climber(x,y,angle,saw){
  context.save();context.translate(x,y); context.rotate(angle); context.scale(-1,1);
  limbs('M-1 5L16 19 28 14 M0 6L-3 29 10 36','#48624e',10);
  stroke(context,'M25 14l9 1 M8 36l9 4','#182a25',9);
  path(context,'M-9 -28Q0 -31 11 -25L14 -10 8 8 -13 5 -13 -19Z','#b64d2d');
  path(context,'M-8 -26l10 -3 6 6-11 10-10 0z','#e37843');
  stroke(context,'M-8 -26L8 2 M10 -23L-7 4 M-11 3L10 6','#3d332b',3);
  stroke(context,'M-6 5q-5 9 1 12q5 1 6-7','#e7bc68',2);
  helmet();
  limbs('M8 -22L19 -13 '+(23+saw)+' -22 M-8 -20L4 -8 '+(23+saw)+' -13','#c76237',6);
  disk(context,23+saw,-19,4,'#5f5141');
  context.save(); context.translate(27+saw,-20); context.rotate(-.11);
  stroke(context,'M4 -1h30','#302f27',9);
  stroke(context,'M5 -1h29','#c5c5a8',5);
  path(context,'M-7 -8h15l5 5-2 10H-8Z','#e79732');
  stroke(context,'M-6 -6v-6h10l3 5','#252c24',2.2);
  context.restore();
  context.restore();
}
function groundWorker(x,y,pull){
  context.save();context.translate(x,y);
  context.fillStyle='#152b23aa';context.beginPath();context.ellipse(1,42,25,5,0,0,7);context.fill();
  limbs('M-4 4L-11 22 -15 39 M1 6L12 23 15 38','#4e6250',9);
  stroke(context,'M-15 39h-8 M15 39h8','#182a25',8);
  path(context,'M-13 -26L9 -25 13 0 6 10 -11 6Z','#9c5e35');
  path(context,'M-12 -25L10 -24 11 -11 -11 -9Z','#d48543');
  stroke(context,'M-11 2L12 4','#3c3c2e',3);
  context.save();context.translate(-10,2);context.scale(-1,1);helmet();context.restore();
  limbs('M-8 -21L-20 -9 '+(-32+pull)+' '+(-23+pull)+' M5 -20L-13 -3 '+(-29+pull)+' '+(-15+pull),'#c0793e',6);
  disk(context,-30+pull,-20+pull,4,'#574b3a');
  context.restore();
}
function draw(t){
  const c=context;
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  c.drawImage(background,0,0,W,H);
  const fin=smooth((t-6.25)/1.1);
  const rise=clamp((t-3.85)/2.55);
  const hoist=rise===1?1:rise-.028*Math.sin(rise*Math.PI*8)*Math.sin(rise*Math.PI);
  const landing=Math.max(0,t-6.4);
  const x7=515+Math.sin(rise*12)*9*(1-rise)+Math.sin(landing*11)*4*Math.exp(-landing*4);
  const y7=lerp(534,218,hoist);
  const cut=2.88;
  const falling=Math.max(0,t-cut);
  const rocking=Math.sin(t*2)*.015*(1-fin);
  const hit=.69;
  const afterHit=Math.max(0,falling-hit);
  const y6=218+355*Math.min(falling,hit)**2+afterHit*133-Math.sin(Math.min(1,afterHit/.37)*Math.PI)*25;
  const x6=515+31*falling+afterHit*105;
  const reach=smooth((t-.3)/1.35)*(1-smooth((t-3.1)/1.15));
  const cx=lerp(658,564,reach), cy=lerp(296,129,reach);
  const pulse=rise>0&&rise<1?(1+Math.cos(rise*Math.PI*8))*5:0;
  const wx=674, wy=397;
  const points=[225,321,418];
  points.forEach((x,i)=>{
    rope('M'+x+' '+(i===0?103:106)+'Q'+(x+3)+' 137 '+x+' 153');
  });
  rope('M'+x7+' '+(y7-53)+'L522 104Q528 95 537 100L'+(wx-30+pulse)+' '+(wy-20+pulse)+'q15 51 -22 61');
  pulley(529,103);
  if (t<cut) rope('M510 92Q511 115 '+x6+' 156','#dabe89');
  else if(t<4.25) rope('M510 92q'+(-18*Math.sin(falling*8))+' 18 '+(-11*Math.sin(falling*8))+' 27','#dabe89');
  rope('M614 40Q'+(cx+13)+' '+(cy-51)+' '+(cx+5)+' '+(cy+4),'#c9b173');
  ['2','0','2'].forEach((v,i)=>numeral(v,points[i],218,rocking*(i%2?1:-1)));
  if(y6<570) numeral('6',x6,y6,rocking+falling*1.65);
  if(y7<540) numeral('7',x7,y7,Math.sin(rise*12)*.12*(1-rise)+Math.sin(landing*11)*.07*Math.exp(-landing*4));
  const cutting=t>1.65&&t<cut;
  climber(cx,cy,-.13+reach*.22,cutting?5+Math.sin(t*50)*3:0);
  groundWorker(wx,wy,pulse);
  if(t>1.9&&t<4.25){
    for(const s of sparks){
      const a=t-1.9-s.delay*1.4;
      if(a<0||a>1.23)continue;
      const x=519+s.dx*a,y=124+s.dy*a+126*a*a;
      c.save();c.translate(x,y);c.rotate(a*s.spin);c.globalAlpha=(1-a/1.23)*.92;
      c.fillStyle=s.color;c.fillRect(0,0,s.size,s.size*.51);c.restore();
    }
  }
  if(falling>.68&&falling<1.8){
    for(const s of sparks.slice(0,26)){
      const a=falling-.68-s.delay*.45;
      if(a<0||a>1)continue;
      c.save();c.translate(547+s.dx*a,429+s.dy*a*.8+95*a*a);c.rotate(a*s.spin);
      c.globalAlpha=(1-a)*.7;c.fillStyle=s.color;c.fillRect(0,0,s.size*1.15,s.size*.6);c.restore();
    }
  }
  if(fin>0){
    c.save();
    sparks.slice(0,20).forEach((s,i)=>{
      const x=140+(i*83)%464,y=108+(i*77)%228;
      c.globalAlpha=fin*(.31+.24*Math.sin(i+t*4));
      disk(c,x,y,1+s.size*.22,'#ffe1a4');
    });
    c.restore();
  }
}

const button=document.querySelector('#play');
const playControl=document.querySelector('#play-control');
const note=document.querySelector('#scene-status');
const progress=document.querySelector('#scene-progress');
const welcome=document.querySelector('#new-year');
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
let frame=0, elapsed=0, started=0, playing=false;
function show(value){
  elapsed=value; draw(elapsed);
  progress.style.setProperty('--played',(elapsed/duration*100)+'%');
  welcome.toggleAttribute('data-visible',elapsed>=6.55);
}
function tick(now){
  show(Math.min(duration,(now-started)/1000));
  if(elapsed<duration){frame=requestAnimationFrame(tick);return;}
  playing=false;
  playControl.removeAttribute('data-playing');
  button.textContent='Rejouer';
  note.textContent='Bonne année 2027 !';
}
function play(){
  if(motion.matches){show(duration);button.textContent='Voir 2026';note.textContent='Bonne année 2027 !';return;}
  if(elapsed>=duration)show(0);
  started=performance.now()-elapsed*1000;
  playing=true;
  playControl.setAttribute('data-playing','');
  button.textContent='Pause';
  note.textContent='Animation en cours.';
  frame=requestAnimationFrame(tick);
}
playControl.addEventListener('click',()=>{
  if(motion.matches&&elapsed===duration){show(0);button.textContent='Voir 2027';note.textContent='2026 est suspendu dans les branches.';return;}
  if(playing){cancelAnimationFrame(frame);playing=false;playControl.removeAttribute('data-playing');button.textContent='Reprendre';note.textContent='Animation en pause.';return;}
  play();
});
motion.addEventListener('change',()=>{
  if(playing){cancelAnimationFrame(frame);playing=false;}
  playControl.removeAttribute('data-playing');
  if(motion.matches){show(duration);button.textContent='Voir 2026';}
  else {show(0);button.textContent='Lancer l’animation';}
});
if(motion.matches)play();
else show(0);

})();
