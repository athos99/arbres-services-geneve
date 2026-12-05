(()=> {
'use strict';

const dateParts = new Intl.DateTimeFormat('fr-CH', {
  timeZone: 'Europe/Zurich',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
}).formatToParts(new Date());
const month = Number(dateParts.find(part => part.type === 'month').value);
const day = Number(dateParts.find(part => part.type === 'day').value);
const inSeason = month === 1 || (month === 12 && day >= 26);
if (!inSeason) return;

// Janvier prolonge le passage d’année commencé en décembre.
const currentYear = Number(dateParts.find(part => part.type === 'year').value);
const outgoingYear = month === 1 ? currentYear - 1 : currentYear;
const incomingYear = outgoingYear + 1;
const incomingDigits = String(incomingYear);
const outgoingDigits = String(outgoingYear).padStart(incomingDigits.length);
const lastDigit = incomingDigits.length - 1;
const digitScale = Math.min(1, 3 / lastDigit);
const digitSpacing = 97 * digitScale;
const digitSize = 143 * digitScale;
const suspendedPositions = Array.from({length: lastDigit}, (_, index) => 515 - (lastDigit - index) * digitSpacing);

const W = 760, H = 480, duration = 8;
const stopCookie = 'asg_nouvel_an_paused';
const preferenceLifetime = 6 * 60 * 60;
const canvas = document.createElement('canvas');
canvas.width = W * 2;
canvas.height = H * 2;
canvas.setAttribute('role', 'img');
const context = canvas.getContext('2d');
if (!context) return;

const tree = document.createElement('canvas');
tree.width = canvas.width;
tree.height = canvas.height;
const paint = tree.getContext('2d');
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
const bark = paint.createLinearGradient(15,55,327,151);
bark.addColorStop(0,'#2c2920'); bark.addColorStop(.38,'#534130'); bark.addColorStop(1,'#72583c');
const trunk = new Path2D('M22 463Q55 440 56 406C63 351 49 310 56 249C59 194 68 144 75 118Q80 92 65 59L90 42Q100 65 128 66C204 59 270 62 329 72Q374 82 453 63L567 42Q590 37 630 22L652 24Q610 50 572 61L463 91Q423 111 369 112L260 107Q193 102 128 121C96 144 91 213 83 263Q69 373 106 432Q120 450 145 462Q112 464 91 451Q81 468 59 470L68 448Q46 461 22 463Z');
paint.fillStyle = bark;
paint.fill(trunk);
path(paint,'M93 99Q115 63 182 53L272 27 298 22Q256 49 192 70L134 110Z','#594631');
path(paint,'M326 76Q361 61 397 40L443 16 465 14Q435 43 397 61L360 89Z','#5b482f');
paint.save();
paint.clip(trunk);
stroke(paint,'M43 455Q72 425 64 317T83 129Q99 79 171 85T317 91Q390 107 469 77L574 52','#98784e77',3);
stroke(paint,'M78 459Q83 410 67 336T93 142Q108 113 132 105T246 94 M365 101Q415 102 464 82','#211e1a88',3);
stroke(paint,'M62 426Q66 400 61 380 M74 185Q62 251 69 307 M106 106Q145 88 178 95 M205 99Q231 91 261 96 M477 74L552 54','#bc965444',1.6);
paint.restore();
const leaves=['#1b362d','#264539','#325243','#395a46','#517052','#779069'];
const crowns=[[99,53,54,23],[175,36,64,17],[268,36,64,16],[386,35,79,15],[498,34,68,14],[602,34,64,14],[680,40,46,16]];
for (const [cx,cy,rx,ry] of crowns) {
  for(let i=0;i<32;i++){
    const a=random()*Math.PI*2,d=Math.sqrt(random()),x=cx+Math.cos(a)*rx*d,y=cy+Math.sin(a)*ry*d;
    paint.fillStyle=leaves[Math.floor(random()*leaves.length)];
    paint.beginPath(); paint.ellipse(x,y,9+random()*19,5+random()*10,-.6+random()*1.2,0,Math.PI*2); paint.fill();
  }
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
  stroke(context,'M'+x+' '+(y-9)+'v-25','#332a22',5);
  disk(context,x,y,9,'#2d332c');disk(context,x,y,7,'#d5b271');
  disk(context,x,y,4.7,'#69583c');disk(context,x,y,1.7,'#eddbac');
}
function numeral(value,x,y,angle=0){
  context.save();
  context.translate(x,y); context.rotate(angle);
  context.font=`900 ${digitSize}px Arial, sans-serif`;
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
  c.clearRect(0,0,W,H);
  c.drawImage(tree,0,0,W,H);
  const fin=smooth((t-6.25)/1.1);
  const rise=clamp((t-3.85)/2.55);
  const hoist=rise===1?1:rise-.028*Math.sin(rise*Math.PI*8)*Math.sin(rise*Math.PI);
  const landing=Math.max(0,t-6.4);
  const incomingX=515+Math.sin(rise*12)*9*(1-rise)+Math.sin(landing*11)*4*Math.exp(-landing*4);
  const incomingY=lerp(H+82,218,hoist);
  const cut=2.88;
  const falling=Math.max(0,t-cut);
  const rocking=Math.sin(t*2)*.015*(1-fin);
  const hit=.69;
  const afterHit=Math.max(0,falling-hit);
  const outgoingY=218+355*Math.min(falling,hit)**2+afterHit*133-Math.sin(Math.min(1,afterHit/.37)*Math.PI)*25;
  const outgoingX=515+31*falling+afterHit*105;
  const reach=smooth((t-.3)/1.35)*(1-smooth((t-3.1)/1.15));
  const cx=lerp(658,564,reach), cy=lerp(296,129,reach);
  const pulse=rise>0&&rise<1?(1+Math.cos(rise*Math.PI*8))*5:0;
  const wx=674, wy=397;
  suspendedPositions.forEach((x,i)=>{
    rope('M'+x+' '+(i===0?103:106)+'Q'+(x+3)+' 137 '+x+' 153');
  });
  rope('M'+incomingX+' '+(incomingY-53)+'L522 104Q528 95 537 100L'+(wx-30+pulse)+' '+(wy-20+pulse)+'q15 51 -22 61');
  pulley(529,103);
  if (t<cut) rope('M510 92Q511 115 '+outgoingX+' 156','#dabe89');
  else if(t<4.25) rope('M510 92q'+(-18*Math.sin(falling*8))+' 18 '+(-11*Math.sin(falling*8))+' 27','#dabe89');
  rope('M614 40Q'+(cx+13)+' '+(cy-51)+' '+(cx+5)+' '+(cy+4),'#c9b173');
  const suspendedDigits = rise === 1 ? incomingDigits : outgoingDigits;
  suspendedPositions.forEach((x,i)=>numeral(suspendedDigits[i],x,218,rocking*(i%2?1:-1)));
  if(outgoingY<570) numeral(outgoingDigits[lastDigit],outgoingX,outgoingY,rocking+falling*1.65);
  if(incomingY<550) numeral(incomingDigits[lastDigit],incomingX,incomingY,Math.sin(rise*12)*.12*(1-rise)+Math.sin(landing*11)*.07*Math.exp(-landing*4));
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
}

function hasStopCookie() {
  try {
    return document.cookie.split(';').some(cookie => cookie.trim() === stopCookie + '=1');
  } catch {
    return false;
  }
}

function hasRememberedStop() {
  if (hasStopCookie()) return true;

  try {
    return Number(window.localStorage.getItem(stopCookie)) > Date.now();
  } catch {
    return false;
  }
}

function rememberStop(stopped) {
  const maxAge = stopped ? preferenceLifetime : 0;
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  try {
    document.cookie = stopCookie + '=1; Path=/; Max-Age=' + maxAge + '; SameSite=Lax' + secure;
  } catch {
    // Les pages ouvertes en local peuvent encore utiliser le stockage local.
  }

  try {
    if (stopped && !hasStopCookie()) {
      window.localStorage.setItem(stopCookie, String(Date.now() + preferenceLifetime * 1000));
    } else {
      window.localStorage.removeItem(stopCookie);
    }
  } catch {
    // La commande reste utilisable si le navigateur bloque les deux stockages.
  }
}

function mount() {
  const translations = {
    fr: {
      lang: 'fr-CH',
      group: 'Animation du Nouvel An',
      title: 'On élague l’année ...',
      description: `Deux élagueurs font passer les chiffres suspendus à l’arbre de ${outgoingYear} à ${incomingYear}.`,
      remove: 'Supprimer',
      enable: 'Réactiver l’animation',
      enableLabel: 'Réactiver l’animation du Nouvel An',
      wishes: `Bonne année ${incomingYear} !`,
      showPrevious: `Voir ${outgoingYear}`,
      showNext: `Voir ${incomingYear}`,
    },
    en: {
      lang: 'en-CH',
      group: 'New Year animation',
      title: 'Pruning the year ...',
      description: `Two arborists change the year hanging from the tree from ${outgoingYear} to ${incomingYear}.`,
      remove: 'Remove',
      enable: 'Re-enable the animation',
      enableLabel: 'Re-enable the New Year animation',
      wishes: `Happy New Year ${incomingYear}!`,
      showPrevious: `Show ${outgoingYear}`,
      showNext: `Show ${incomingYear}`,
    },
    de: {
      lang: 'de-CH',
      group: 'Neujahrsanimation',
      title: 'Das Jahr stutzen ...',
      description: `Zwei Baumpfleger ändern die am Baum hängende Jahreszahl von ${outgoingYear} auf ${incomingYear}.`,
      remove: 'Entfernen',
      enable: 'Animation wieder einschalten',
      enableLabel: 'Neujahrsanimation wieder einschalten',
      wishes: `Frohes neues Jahr ${incomingYear}!`,
      showPrevious: `${outgoingYear} zeigen`,
      showNext: `${incomingYear} zeigen`,
    },
  };
  const language = document.documentElement.lang.split('-')[0].toLowerCase();
  const labels = translations[language] ?? translations.fr;

  const anchor = document.createElement('div');
  anchor.className = 'nouvel-an-anchor';
  anchor.lang = labels.lang;
  anchor.innerHTML = `
    <div class="nouvel-an" role="group" aria-label="${labels.group}">
      <div id="nouvel-an-scene" hidden>
        <p class="nouvel-an__title">${labels.title}</p>
        <p class="nouvel-an__wishes sr-only" role="status"></p>
      </div>
      <div class="nouvel-an__controls" hidden>
        <button type="button" class="seasonal-button nouvel-an__still" hidden></button>
        <button type="button" class="seasonal-button nouvel-an__toggle" aria-controls="nouvel-an-scene" aria-expanded="true">${labels.remove}</button>
      </div>
    </div>
  `;

  const overlay = anchor.querySelector('.nouvel-an');
  const scene = overlay.querySelector('#nouvel-an-scene');
  const title = overlay.querySelector('.nouvel-an__title');
  const wishes = overlay.querySelector('.nouvel-an__wishes');
  const controls = overlay.querySelector('.nouvel-an__controls');
  const stillButton = overlay.querySelector('.nouvel-an__still');
  const removeButton = overlay.querySelector('.nouvel-an__toggle');
  const enableButton = document.createElement('button');
  enableButton.type = 'button';
  enableButton.className = 'seasonal-button nouvel-an__enable';
  enableButton.lang = labels.lang;
  enableButton.textContent = labels.enable;
  enableButton.setAttribute('aria-label', labels.enableLabel);
  enableButton.setAttribute('aria-controls', scene.id);
  enableButton.setAttribute('aria-expanded', 'false');
  canvas.setAttribute('aria-label', labels.description);
  canvas.textContent = labels.description;
  title.after(canvas);

  const header = document.querySelector('body > .site-header, body > header');
  if (header) header.after(anchor);
  else document.body.prepend(anchor);
  getSeasonalControls().prepend(enableButton);

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let elapsed = 0;
  let started = 0;

  function show(time) {
    if ((time >= 6.55) !== (elapsed >= 6.55)) {
      wishes.textContent = time >= 6.55 ? labels.wishes : '';
    }
    elapsed = time;
    draw(elapsed);
  }

  function tick(now) {
    show(Math.min(duration, (now - started) / 1000));
    frame = elapsed < duration ? requestAnimationFrame(tick) : 0;
  }

  function showStill(time) {
    show(time);
    stillButton.textContent = time === 0 ? labels.showNext : labels.showPrevious;
  }

  function applyMotionPreference() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (scene.hidden) return;

    if (!motion.matches && document.activeElement === stillButton) removeButton.focus({ preventScroll: true });
    stillButton.hidden = !motion.matches;
    if (motion.matches) {
      showStill(duration);
    } else {
      show(0);
      started = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  function setAnimationEnabled(enabled) {
    if (enabled === !scene.hidden) return;

    const focused = document.activeElement;
    scene.hidden = !enabled;
    controls.hidden = !enabled;
    enableButton.hidden = enabled;
    anchor.toggleAttribute('data-active', enabled);
    applyMotionPreference();

    if (enabled && focused === enableButton) removeButton.focus();
    else if (!enabled && overlay.contains(focused)) enableButton.focus();
  }

  stillButton.addEventListener('click', () => {
    showStill(elapsed === 0 ? duration : 0);
  });

  function toggleAnimation() {
    const enabled = scene.hidden;
    setAnimationEnabled(enabled);
    rememberStop(!enabled);
  }

  removeButton.addEventListener('click', toggleAnimation);
  enableButton.addEventListener('click', toggleAnimation);

  window.addEventListener('pageshow', event => {
    if (event.persisted) setAnimationEnabled(!hasRememberedStop());
  });

  motion.addEventListener('change', applyMotionPreference);
  setAnimationEnabled(!hasRememberedStop());
}

const stylesheet = document.createElement('link');
stylesheet.rel = 'stylesheet';
stylesheet.href = new URL('../css/nouvel-an.css', document.currentScript.src).href;
stylesheet.addEventListener('load', () => {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
}, { once: true });
document.head.append(stylesheet);

})();
