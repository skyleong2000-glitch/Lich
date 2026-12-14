/* Mr. Kaching: een kleine runner onder de maandpagina.
   Een pixeljongen met zwart haar en een bril springt over facturen en vangt euro's.
   Na een game over komt een meisje met afrohaar hem troosten. */
(function(){
"use strict";
const cv=document.getElementById('game');
if(!cv)return;
const ctx=cv.getContext('2d');
let S=3;              // schermpixels per spelpixel (groeit mee met het scherm)
const H=64;           // hoogte in spelpixels
const GROUND=H-9;     // y van de grond
const BOY_X=16;
let W=200;

/* ---------- sprites ---------- */
const HEAD_BASE=[
  "...KKKKKK...",
  "..KKKKKKKKK.",
  "..KKKKKKKK..",
  "..KSSSSSSS..",
  "..SGGGSGGG..",
  "..SGWGSGWG..",
  "..SGGGSGGG..",
  "..SSSSSSSS..",
  "...SSMMSS...",
  "....SSSS....",
  "..TTTTTTTT..",
  ".STTTTTTTTS.",
  ".S.TTTTTT.S.",
  "...PPPPPP..."];
const HEAD_BLINK_BASE=HEAD_BASE.map((r,i)=>i===5?"..SGGGSGGG..":r);
const HEAD_SAD_BASE=HEAD_BASE.map((r,i)=>i===8?"...SMSSMS...":i===7?"..SSQSSSSS..":r);
let HEAD=HEAD_BASE,HEAD_BLINK=HEAD_BLINK_BASE,HEAD_SAD=HEAD_SAD_BASE;
const LEGS_A=["...PP..PP...","..BB....BB.."];
const LEGS_B=["....PPPP....","....BBBB...."];
const LEGS_J=["..PP...PP...",".BB.....BB.."];
const LEGS_SQ=["..PP....PP..",".BB......BB."];
const GIRL_BASE=[
  "...AAAAAAAA...",
  "..AAAAAAAAAA..",
  ".AAAAAAAAAAAA.",
  ".AAAAAAAAAAAA.",
  "AAAALLLLLLAAAA",
  "AAALLLLLLLLAAA",
  "AAALELLLLELAAA",
  "AAALLLLLLLLAAA",
  ".AALLLRRLLLAA.",
  "..AALLLLLLAA..",
  ".....LLLL.....",
  "....DDDDDD....",
  "...LDDDDDDL...",
  "...LDDDDDDL...",
  "...DDDDDDDD...",
  "..DDDDDDDDDD.."];
const GIRL_WAVE_BASE=GIRL_BASE.map((r,i)=>i===10?"..L..LLLL.....":i===11?"..L.DDDDDD....":i===12?"...LDDDDDDL...":r);
let GIRL=GIRL_BASE,GIRL_WAVE=GIRL_WAVE_BASE;
/* kapsels uit de instellingen (icons.js) */
function buildSprites(){
  if(!window.LICH||!window.LICH.styleBoy)return;
  HEAD=LICH.styleBoy(HEAD_BASE);HEAD_BLINK=LICH.styleBoy(HEAD_BLINK_BASE);HEAD_SAD=LICH.styleBoy(HEAD_SAD_BASE);
  GIRL=LICH.styleGirl(GIRL_BASE);GIRL_WAVE=LICH.styleGirl(GIRL_WAVE_BASE);
}
const GIRL_LEGS_A=["....LL..LL....","....BB..BB...."];
const GIRL_LEGS_B=[".....LLLL.....",".....BBBB....."];
const HEART=[".Z.Z.","ZZZZZ","ZZZZZ",".ZZZ.","..Z.."];
const COIN=[
  "..YYYY..",
  ".YyyyyY.",
  "YyyOOOyY",
  "YyOyyyyY",
  "YOOOOyyY",
  "YyOyyyyY",
  ".YyOOOY.",
  "..YYYY.."];
const COIN_HALF=[".YY.","YyyY","YOyY","YOyY","YOyY","YOyY","YyyY",".YY."];
const COIN_EDGE=["YY","YY","YY","YY","YY","YY","YY","YY"];
const COMFORT=[
  "Komt goed, de 28ste is er weer loon!",
  "Kop op, ik trakteer op frietjes.",
  "Die facturen waren gewoon gemeen.",
  "Volgende keer vang je ze allemaal!",
  "Geld is niet alles. Jij bent wel top.",
  "Diep ademen. Nog eens proberen?",
  "Ik zag je springen, dat was knap!"];

/* ---------- kleuren uit het thema ---------- */
let C={};
function css(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim()}
function readColors(){
  C={ink:css('--ink'),muted:css('--muted'),line:css('--line'),s2:css('--surface-2'),surface:css('--surface'),accent:css('--accent'),bad:css('--bad'),warn:css('--warn'),
     Z:'#e5486e',Y:'#c98d0c',y:'#f6c52c',O:'#a8700a',paper:'#f6f4ee'};
  // personagekleuren komen uit de instellingen (icons.js)
  buildSprites();
  if(window.LICH)Object.assign(C,window.LICH.figColors(C.accent));
  else Object.assign(C,{A:'#3b2417',L:'#c98f63',E:'#1c1410',R:'#9c3f3a',D:'#d24f7c',K:'#141619',S:'#f0c39c',G:'#26282c',W:'#d7ecff',M:'#b4544b',T:C.accent,P:'#2e4a7c',B:'#3b2a1f',Q:'#8fc8ff'});
}
document.addEventListener('lich-avatar',()=>{readColors();draw()});
new MutationObserver(()=>{readColors();draw()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
const CUR=()=>window.LICH_CUR||'€';
document.addEventListener('lich-currency',()=>{try{draw()}catch(e){}});
const LL=s=>window.LICH_L?window.LICH_L(s):s;
const NM=()=>window.LICH&&LICH.names?LICH.names():{boy:'Mr. Kaching',girl:'Penny'};
const CONFETTI=()=>[C.y,C.accent,C.D,'#3b6fd6',C.warn];

function px(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x)*S,Math.round(y)*S,w*S,h*S)}
function sprite(rows,x,y){
  x=Math.round(x);y=Math.round(y);
  for(let r=0;r<rows.length;r++){const row=rows[r];for(let c=0;c<row.length;c++){const ch=row[c];if(ch!=='.'){ctx.fillStyle=C[ch];ctx.fillRect((x+c)*S,(y+r)*S,S,S)}}}
}

/* ---------- toestand ---------- */
let mode='idle';   // idle | run | over
let boy,speed,obstacles,coins,pops,parts,euros,dist,nextObs,nextCoin,held=false,shake=0,pulse=0,banner=null,girl=null,comfort='';
let frame=0,scenery=0,last=0,raf=0,looping=false,visible=true,dustT=0,heartT=0;
let best=0;try{best=Number(localStorage.getItem('bb-eurojager-best'))||0}catch(e){}

function reset(){
  boy={y:GROUND-16,vy:0,ground:true,squash:0,sad:false};
  speed=1.7;obstacles=[];coins=[];pops=[];parts=[];euros=0;dist=0;nextObs=90;nextCoin=40;shake=0;pulse=0;banner=null;girl=null;
}
reset();

function resize(){
  const w=Math.max(240,cv.clientWidth||600);
  // zo groot als past: max. de helft van de schermhoogte, met genoeg speelbaan om op tijd te springen
  const minW=w<500?105:150;
  S=Math.max(2,Math.min(6,Math.floor(Math.min(innerHeight*.5,420)/H),Math.floor(w/minW)));
  cv.style.height=(H*S)+'px';
  W=Math.floor(w/S);
  cv.width=W*S;cv.height=H*S;
  ctx.imageSmoothingEnabled=false;
  readColors();draw();
}

/* ---------- deeltjes ---------- */
const rand=(a,b)=>a+Math.random()*(b-a);
function burst(x,y,n,colors,spd,grav){
  for(let i=0;i<n;i++)parts.push({x,y,vx:rand(-spd,spd),vy:rand(-spd*1.4,-spd*.2),life:rand(22,40),c:colors[i%colors.length],g:grav==null?.09:grav,s:1});
}
function dust(x,y,n){for(let i=0;i<n;i++)parts.push({x:x+rand(-1,1),y,vx:rand(-.6,.1)-speed*.2,vy:rand(-.5,-.1),life:rand(12,20),c:C.muted,g:0,s:1,fade:true})}

/* ---------- spawnen ---------- */
/* De sprong, frame per frame, zoals updateRun hem rekent (volle sprong, knop ingehouden). */
const JUMP=(()=>{const ys=[];let y=0,vy=-3.35;do{vy+=.17;y+=vy;ys.push(Math.min(0,y))}while(y<0);return ys})();
const AIR=JUMP.length, APEX=JUMP.indexOf(Math.min(...JUMP));
const ROW_GAP=10;                 // afstand tussen munten in een rij
function rowCoins(){return coins.filter(c=>!c.arc)}
function freeFrom(){              // eerste x waar niets meer staat (munten of facturen)
  let x=W+4;
  for(const c of coins)x=Math.max(x,c.x+8+6);
  for(const o of obstacles)x=Math.max(x,o.x+o.w+6);
  return x;
}
function spawnObstacle(){
  const r=Math.random();
  const type=speed<2.4?(r<.7?1:2):(r<.45?1:r<.85?2:3);
  // de sprong over de factuur begint een halve sprong ervoor: daar mag geen muntenrij liggen
  const before=speed*APEX+6;
  let x=W+4;for(const c of rowCoins())x=Math.max(x,c.x+8+before);
  const o={x,w:11,h:type*7,type};
  obstacles.push(o);
  if(Math.random()<.6){ // munten precies op de baan van een goede sprong over de factuur
    const mid=o.x+o.w/2, step=Math.max(4,Math.round(AIR/7));
    for(let k=-2;k<=2;k++){const f=APEX+k*step;if(f<0||f>=AIR)continue;
      coins.push({x:mid+speed*(f-APEX)-4,y:GROUND-16+JUMP[f]+4,t:Math.random()*6,arc:true})}
  }
  nextObs=rand(80,170)+speed*22+(x-(W+4));
}
function spawnCoins(){
  const n=2+Math.floor(Math.random()*4);
  const len=(n-1)*ROW_GAP+8;
  const x0=freeFrom();
  // genoeg plaats tot de volgende factuur (inclusief de aanloop van die sprong)? anders later proberen
  const room=nextObs-(x0-(W+4))-speed*APEX-6;
  if(room<len){nextCoin=20;return}
  // hoge rij alleen als je hem met een gewone sprong haalt
  const high=Math.random()<.45;
  const y=high?GROUND-30:GROUND-12;   // hoog: een gewone sprong neemt de hele rij mee
  for(let i=0;i<n;i++)coins.push({x:x0+i*ROW_GAP,y,t:i*.6});
  nextCoin=rand(70,160)+(x0-(W+4));
}

/* ---------- bediening ---------- */
function jump(){
  if(mode!=='run'){start();return}
  if(boy.ground){boy.vy=-3.35;boy.ground=false;dust(BOY_X+5,GROUND-1,4)}
}
function start(){reset();mode='run';readColors();ensureLoop()}
function release(){held=false;if(mode==='run'&&boy.vy<-1.3)boy.vy=-1.3}
cv.addEventListener('keydown',e=>{
  if(e.code==='Space'||e.code==='ArrowUp'||e.code==='KeyW'){e.preventDefault();if(!held){held=true;jump()}}
});
cv.addEventListener('keyup',e=>{if(e.code==='Space'||e.code==='ArrowUp'||e.code==='KeyW')release()});
cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.focus();held=true;jump()});
cv.addEventListener('pointerup',release);
cv.addEventListener('blur',()=>{held=false});

/* ---------- spellus ---------- */
function hit(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
function ensureLoop(){if(!looping){looping=true;last=performance.now();raf=requestAnimationFrame(tick)}}
function tick(now){
  const dt=Math.min(2.5,(now-last)/16.67);last=now;frame+=dt;
  if(mode==='run')updateRun(dt);
  else if(mode==='over')updateOver(dt);
  else scenery+=.4*dt;
  // gemeenschappelijk
  for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;p.life-=dt}
  parts=parts.filter(p=>p.life>0&&p.y<H+4);
  for(const p of pops){p.y-=.35*dt;p.life-=dt}
  pops=pops.filter(p=>p.life>0);
  pulse=Math.max(0,pulse-.08*dt);shake=Math.max(0,shake-.5*dt);
  if(banner){banner.life-=dt;if(banner.life<=0)banner=null}
  if(boy.squash>0)boy.squash-=dt;
  draw();
  if(mode==='run'||visible){raf=requestAnimationFrame(tick)}else looping=false;
}
function updateRun(dt){
  speed=Math.min(4.2,speed+.0009*dt);
  const dx=speed*dt;dist+=dx;scenery+=dx;
  const wasAir=!boy.ground;
  boy.vy+=.17*dt;boy.y+=boy.vy*dt;
  if(boy.y>=GROUND-16){boy.y=GROUND-16;boy.vy=0;boy.ground=true;if(wasAir){boy.squash=5;dust(BOY_X+3,GROUND-1,3);dust(BOY_X+9,GROUND-1,3)}}
  if(boy.ground){dustT-=dt;if(dustT<=0){dust(BOY_X+2,GROUND-1,1);dustT=7}}
  nextObs-=dx;if(nextObs<=0)spawnObstacle();
  nextCoin-=dx;if(nextCoin<=0)spawnCoins();
  for(const o of obstacles)o.x-=dx;
  for(const c of coins){c.x-=dx;c.t+=.12*dt}
  obstacles=obstacles.filter(o=>o.x>-20);
  coins=coins.filter(c=>c.x>-10&&!c.got);
  const bb={x:BOY_X+3,y:boy.y+1,w:6,h:15};
  for(const c of coins){if(!c.got&&hit(bb,{x:c.x,y:c.y,w:8,h:8})){
    c.got=true;euros++;pulse=1;pops.push({x:c.x,y:c.y,life:40});burst(c.x+4,c.y+4,8,[C.y,C.Y,'#fff2b0'],1.2);
    if(euros%10===0){burst(W/2,8,34,CONFETTI(),2.2,.06);banner={text:CUR()+' '+euros+LL('! Lekker rijk!'),life:80}}
  }}
  for(const o of obstacles){if(hit(bb,{x:o.x+1,y:GROUND-o.h+1,w:o.w-2,h:o.h-1})){gameOver(o);return}}
}
function gameOver(o){
  mode='over';shake=9;boy.sad=true;boy.vy=-2.4;boy.ground=false;
  burst(o.x+5,GROUND-o.h/2,22,[C.paper,C.paper,C.bad,C.muted],1.8,.07);
  if(euros>best){best=euros;try{localStorage.setItem('bb-eurojager-best',String(best))}catch(e){}}
  document.dispatchEvent(new CustomEvent('lich-score',{detail:{euros,meters:Math.floor(dist/10)}}));
  girl={x:W+6,step:0,arrived:false};comfort=LL(COMFORT[Math.floor(Math.random()*COMFORT.length)]);heartT=10;
}
function updateOver(dt){
  if(!boy.ground){boy.vy+=.17*dt;boy.y+=boy.vy*dt;if(boy.y>=GROUND-16){boy.y=GROUND-16;boy.vy=0;boy.ground=true;boy.squash=6;dust(BOY_X+6,GROUND-1,5)}}
  if(girl){
    const target=BOY_X+16;
    if(girl.x>target){girl.x=Math.max(target,girl.x-Math.max(3,(W-target)/50)*dt);girl.step+=dt;if(girl.x===target)girl.arrived=true}
    else{girl.arrived=true;heartT-=dt;if(heartT<=0){parts.push({x:girl.x+rand(2,10),y:GROUND-20,vx:rand(-.15,.15),vy:-.35,life:70,heart:true,g:0});heartT=rand(30,50)}}
  }
}

/* ---------- tekenen ---------- */
function drawEnvelope(x,y){
  px(x,y,11,7,C.ink);px(x+1,y+1,9,5,C.paper);
  for(let i=0;i<5;i++){px(x+1+i,y+1+Math.min(i,3),1,1,C.muted);px(x+9-i,y+1+Math.min(i,3),1,1,C.muted)}
  px(x+7,y+4,2,2,C.bad);
}
function drawCoin(c){
  const ph=Math.abs(Math.cos(c.t));const y=c.y+Math.sin(c.t*.8)*1.2;
  if(ph>.6)sprite(COIN,c.x,y);else if(ph>.25)sprite(COIN_HALF,c.x+2,y);else sprite(COIN_EDGE,c.x+3,y);
}
function drawCloud(x,y){px(x+3,y,10,3,C.surface);px(x,y+2,18,4,C.surface);px(x+12,y+1,5,2,C.surface)}
function text(str,x,y,size,color,align){
  ctx.font='700 '+size+'px "Bricolage Grotesque","Segoe UI",sans-serif';
  ctx.fillStyle=color;ctx.textAlign=align||'left';ctx.textBaseline='top';ctx.fillText(str,x,y);
}
function drawBubble(x,y,str){
  ctx.font='600 13px Inter,"Segoe UI",sans-serif';
  const w=ctx.measureText(str).width+20,hgt=28;
  x=Math.min(x,cv.width-w-6);
  ctx.fillStyle=C.line;roundRect(x-1,y-1,w+2,hgt+2,9);
  ctx.fillStyle=C.paper;roundRect(x,y,w,hgt,8);
  ctx.beginPath();ctx.moveTo(x+18,y+hgt);ctx.lineTo(x+26,y+hgt+8);ctx.lineTo(x+30,y+hgt);ctx.fill();
  ctx.fillStyle='#1c2420';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(str,x+10,y+hgt/2+1);
}
function roundRect(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.fill()}
function draw(){
  ctx.save();
  if(shake>0)ctx.translate(Math.round((Math.random()-.5)*shake*2),0);
  ctx.clearRect(-30,0,cv.width+60,cv.height);
  // wolken (traag) en skyline (parallax)
  const cw=W+40;
  [[10,6],[70,13],[150,4],[230,10]].forEach(([x,y],i)=>{const xx=((x-scenery*(.08+i*.02))%cw+cw)%cw-20;drawCloud(xx,y)});
  const off=(scenery*.25)%60;
  for(let i=-1;i<W/60+2;i++){const bx=i*60-off;const hs=[14,22,10,18];
    for(let j=0;j<4;j++){px(bx+j*14,GROUND-hs[j],12,hs[j],C.s2);if(hs[j]>12)for(let k=3;k<hs[j]-3;k+=5)px(bx+j*14+3,GROUND-hs[j]+k,2,2,C.surface)}}
  // grond
  px(0,GROUND,W,1,C.line);
  const go=scenery%16;for(let i=0;i<W/16+2;i++){px(i*16-go,GROUND+3,3,1,C.line);px(i*16+8-go,GROUND+6,2,1,C.line)}
  // munten, facturen
  for(const c of coins)drawCoin(c);
  for(const o of obstacles)for(let k=0;k<o.type;k++)drawEnvelope(o.x,GROUND-7-k*7);
  // jongen
  const blink=mode==='idle'&&frame%160<7;
  const bob=mode==='run'&&boy.ground?(Math.floor(frame/6)%2?-1:0):mode==='idle'?(Math.floor(frame/40)%2?-1:0):0;
  const sq=boy.squash>0?1:0;
  sprite(boy.sad?HEAD_SAD:blink?HEAD_BLINK:HEAD,BOY_X,boy.y+bob+sq);
  const legs=sq?LEGS_SQ:!boy.ground?LEGS_J:mode==='run'?(Math.floor(frame/6)%2?LEGS_A:LEGS_B):LEGS_A;
  sprite(legs,BOY_X,boy.y+14);
  // meisje
  if(girl){
    const wave=girl.arrived&&Math.floor(frame/14)%2;
    sprite(wave?GIRL_WAVE:GIRL,girl.x,GROUND-18+(girl.arrived?0:(Math.floor(girl.step/5)%2?-1:0)));
    sprite(girl.arrived||Math.floor(girl.step/5)%2?GIRL_LEGS_A:GIRL_LEGS_B,girl.x,GROUND-2);
  }
  // deeltjes
  for(const p of parts){
    if(p.heart){ctx.globalAlpha=Math.min(1,p.life/25);sprite(HEART,p.x+Math.sin(p.life/8)*1.5,p.y);ctx.globalAlpha=1;continue}
    if(p.fade)ctx.globalAlpha=Math.max(0,p.life/20)*.7;
    px(p.x,p.y,p.s,p.s,p.c);ctx.globalAlpha=1;
  }
  ctx.restore();
  for(const p of pops){ctx.globalAlpha=Math.min(1,p.life/20);text('+'+CUR()+'1',(p.x+4)*S,p.y*S,13,C.accent,'center');ctx.globalAlpha=1}
  // scorebord (niet bij game over: dan staat de score in de grote tekst)
  const narrow=cv.width<480,big=narrow?15:18,small=narrow?11.5:13;
  if(mode!=='over'){text(CUR()+' '+euros,12,10-pulse*3,20+pulse*8,pulse>.3?C.accent:C.ink);text(Math.floor(dist/10)+' m',12,36,12,C.muted)}
  if(banner){const a=Math.min(1,banner.life/20);ctx.globalAlpha=a;text(banner.text,cv.width/2,14+(1-a)*-10,20,C.accent,'center');ctx.globalAlpha=1}
  if(mode==='idle'){
    text(narrow?LL('Vang zoveel mogelijk munten!'):LL('Help ')+NM().boy+LL(' zoveel mogelijk munten te vangen'),cv.width/2,cv.height/2-26,big,C.ink,'center');
    text(narrow?LL('Tik om te springen'):LL('Klik of druk op spatie om te springen'),cv.width/2,cv.height/2-2,small,C.muted,'center');
  }else if(mode==='over'){
    text(narrow?LL('Failliet! ')+CUR()+' '+euros:LL('Failliet! ')+NM().boy+LL(' ving ')+CUR()+' '+euros,cv.width/2,10,big,C.bad,'center');
    text(narrow?LL('Tik om opnieuw te spelen'):LL('Klik of druk op spatie om opnieuw te spelen'),cv.width/2,34,small,C.muted,'center');
    if(girl&&girl.arrived)drawBubble((girl.x+4)*S,(GROUND-18)*S-40,NM().girl+': '+comfort);
  }
}

matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{readColors();draw()});
new ResizeObserver(resize).observe(cv);addEventListener('resize',resize);
// Alleen animeren als het spel in beeld is (spaart je processor).
let inView=true;
const upd=()=>{visible=inView&&!document.hidden;if(visible)ensureLoop()};
new IntersectionObserver(es=>{inView=es[0].isIntersecting;upd()}).observe(cv);
document.addEventListener('visibilitychange',upd);
if(document.fonts)document.fonts.ready.then(()=>draw());
resize();
})();
