/* Lich: eigen pixel-iconen en -figuren, in dezelfde stijl als de Eurojager.
   '#' = hoofdkleur, 'o' = uitsparing (achtergrondkleur), 'y' = goud, 'k' = gedempt. */
(function(){
"use strict";
const ICONS={
  house:["....##....","...####...","..######..",".########.","##########",".#oo##oo#.",".#oo##oo#.",".########.",".###oo###.",".###oo###."],
  car:["..........","..######..",".##oo#oo#.",".##oo#oo##","##########","##########","#y######y#",".##....##.",".##....##.",".........."],
  shield:["##########","#######oo#","#######oo#","######oo##","#####oo###",".###oo###.",".##oo####.","..######..","...####...","....##...."],
  cart:["##........",".#........",".#########",".#o#o#o#o#",".#########","..#######.","..#.......","..########","...##..##.","...##..##."],
  paw:["..##..##..","..##..##..","..........","##......##","##......##","...####...","..######..",".########.",".########.","..##..##.."],
  scissors:["##......##",".##....##.","..##..##..","...####...","....##....","...#..#...",".##....##.","#..#..#..#","#..#..#..#",".##....##."],
  ticket:["..........","..........","##########","##o#######",".#o######.",".#o######.","##########","##o#######","..........",".........."],
  card:["..........","##########","##########","oooooooooo","##########","##########","#oo##ooo##","##########","..........",".........."],
  columns:["....##....","..######..","##########","..........",".#..##..#.",".#..##..#.",".#..##..#.",".#..##..#.","..........","##########"],
  piggy:["....yy....","....yy....","..###.###.",".#########","#######o##","##########",".########.",".########.","..##..##..","..##..##.."],
  gift:["..##..##..","...#..#...","##########","####oo####","##########",".###oo###.",".###oo###.",".###oo###.",".###oo###.",".########."],
  scales:["....##....",".########.",".#..##..#.","#.#.##.#.#","###.##.###","....##....","....##....","....##....","..######..","..######.."],
  euro:["..######..",".########.","###oooo###","##oo######","#oooooo###","##oo######","#oooooo###","##oo######",".##oooo##.","..######.."],
  cutlery:["#.#.....##","#.#....###","###....###",".#.....###",".#......#.",".#......#.",".#......#.",".#......#.",".#......#.",".#......#."],
  plane:["....##....","....##....","...####...",".########.","##########","....##....","....##....","...####...","..######..","....##...."],
  bed:["..........","#.........","#.........","#oo.......","#oo#######","##########","##########","#........#","#........#",".........."],
  bowl:["..k..k....","...k..k...","..k..k....","..........","##########","##########",".########.","..######..","...####...","..######.."],
  bag:["...####...","..#....#..","..#....#..","##########","##########","###o######","##########","##########","##########","##########"],
  box:["..........","##########","##########","####oo####",".########.",".########.",".########.",".########.",".########.",".........."],
  suitcase:["...####...","...#..#...","##########","#o######o#","##########","##########","#o######o#","##########",".#......#.",".........."],
  sun:["....yy....",".y......y.","...yyyy...","..yyyyyy..","y.yyyyyy.y","y.yyyyyy.y","..yyyyyy..","...yyyy...",".y......y.","....yy...."],
  city:["......##..","......##..","..##..##..","..##..####","#.##o.##o#","####..####","#o##o.##o#","##########","#o##o###o#","##########"],
  check:["..........",".........#","........##",".......##.","#.....##..","##...##...",".##.##....","..###.....","...#......",".........."],
  up:["....##....","...####...","..######..",".##.##.##.","....##....","....##....","....##....","....##....","....##....",".........."],
  alert:["....##....","...####...","...#oo#...","..##oo##..","..##oo##..",".###oo###.",".########.","####oo####","##########",".........."]
};
const GROUP_ICONS=['house','car','shield','cart','paw','scissors','ticket','card','columns','piggy','gift','scales','euro','cutlery','plane','bed','bowl','bag','box','suitcase','sun','city'];
const TRIP_ICONS=['suitcase','sun','city','plane'];
const DEFAULT_GROUP={wonen:'house',vervoer:'car',verzekeringen:'shield',voeding:'cart',huisdieren:'paw',verzorging:'scissors',ontspanning:'ticket',leningen:'card',belastingen:'columns',sparen:'piggy',giften:'gift',juridisch:'scales'};
const TRIP_CAT={'Vervoer':'plane','Verblijf':'bed','Eten en drinken':'bowl','Activiteiten':'ticket','Verzekering':'shield','Souvenirs':'bag','Overige':'box'};

/* figuren (12 breed), dezelfde als in de game */
const BOY=["...KKKKKK...","..KKKKKKKKK.","..KKKKKKKK..","..KSSSSSSS..","..SGGGSGGG..","..SGWGSGWG..","..SGGGSGGG..","..SSSSSSSS..","...SSMMSS...","....SSSS....","..TTTTTTTT..",".STTTTTTTTS.",".S.TTTTTT.S.","...PPPPPP...","...PP..PP...","..BB....BB.."];
const BOY_CHEER=BOY.map((r,i)=>i===8?"...SMMMMS...":i===9?".S..SSSS..S.":i===10?".STTTTTTTTS.":i===11?"..TTTTTTTT..":i===12?"...TTTTTT...":r);
const BOY_SAD=BOY.map((r,i)=>i===8?"...SMSSMS...":i===7?"..SSQSSSSS..":r);
const GIRL=["...AAAAAAAA...","..AAAAAAAAAA..",".AAAAAAAAAAAA.",".AAAAAAAAAAAA.","AAAALLLLLLAAAA","AAALLLLLLLLAAA","AAALELLLLELAAA","AAALLLLLLLLAAA",".AALLLRRLLLAA.","..AALLLLLLAA..",".....LLLL.....","....DDDDDD....","...LDDDDDDL...","...LDDDDDDL...","...DDDDDDDD...","..DDDDDDDDDD..","....LL..LL....","....BB..BB...."];
/* aanpasbare personages: kleuren en bril, bewaard in de instellingen */
const AV_DEFAULT={boy:{hair:'#141619',skin:'#f0c39c',shirt:'accent',pants:'#2e4a7c',glasses:true,style:'kort',name:'Mr. Kaching'},girl:{hair:'#3b2417',skin:'#c98f63',dress:'#d24f7c',style:'afro',name:'Penny'}};
/* kapsels: 'top' vervangt de bovenste rijen volledig, 'over' legt haar ('K' of 'A') over de rijen eronder ('.' = niets veranderen) */
const BOY_HAIR={
  kort:{name:'Kort',top:["...KKKKKK...","..KKKKKKKKK.","..KKKKKKKK..","..KSSSSSSS.."]},
  stekels:{name:'Stekels',top:[".K.K.KK.K.K.","..KKKKKKKKK.","..KKKKKKKK..","..KSSSSSSS.."]},
  kuif:{name:'Kuif',top:["....KKKKKKK.","..KKKKKKKKKK","..KKKKKKKK..","..KSSSSSSS.."]},
  krullen:{name:'Krullen',top:[".KKKKKKKKKK.","KKKKKKKKKKKK","KKKKKKKKKKKK","KKKSSSSSSSKK"],over:{4:"KK........KK",5:"K..........K"}},
  lang:{name:'Lang',top:["...KKKKKK...","..KKKKKKKKK.",".KKKKKKKKKK.",".KKSSSSSSSK."],over:{4:".K........K.",5:".K........K.",6:".K........K.",7:".K........K.",8:".K........K."}},
  knot:{name:'Knot',top:["....KKK.....","...KKKKKK...","..KKKKKKKK..","..KSSSSSSS.."]},
  kaal:{name:'Kaal',top:["............","...SSSSSS...","..SSSSSSSS..","..SSSSSSSS.."]}};
const GIRL_FACE=["..............","..............","..............","..............","....LLLLLL....","...LLLLLLLL...","...LELLLLEL...","...LLLLLLLL...","...LLLRRLLL...","....LLLLLL...."];
const GIRL_HAIR={
  afro:{name:'Afro',top:["...AAAAAAAA...","..AAAAAAAAAA..",".AAAAAAAAAAAA.",".AAAAAAAAAAAA.","AAAALLLLLLAAAA","AAALLLLLLLLAAA","AAALELLLLELAAA","AAALLLLLLLLAAA",".AALLLRRLLLAA.","..AALLLLLLAA.."]},
  puffs:{name:'Twee puffs',top:["AAA........AAA","AAAA......AAAA",".AA.AAAAAA.AA.","...AAAAAAAA...","...ALLLLLLA...","...LLLLLLLL...","...LELLLLEL...","...LLLLLLLL...","...LLLRRLLL...","....LLLLLL...."]},
  lang:{name:'Lang',top:["..............","....AAAAAA....","...AAAAAAAA...","..AAAAAAAAAA..","..AALLLLLLAA..","..ALLLLLLLLA..","..ALELLLLELA..","..ALLLLLLLLA..","..ALLLRRLLLA..","..AALLLLLLAA.."],over:{10:"...A......A..."}},
  staart:{name:'Paardenstaart',top:["..........AA..","....AAAAAAAA..","...AAAAAAAAAA.","..AAAAAAAAAAA.","..AALLLLLLAAA.","...LLLLLLLLAA.","...LELLLLEL.AA","...LLLLLLLL.AA","...LLLRRLLL.A.","....LLLLLL...."]},
  knot:{name:'Knot',top:[".....AAAA.....","....AAAAAA....","....AAAAAA....","..AAAAAAAAAA..","..AALLLLLLAA..","...LLLLLLLL...","...LELLLLEL...","...LLLLLLLL...","...LLLRRLLL...","....LLLLLL...."]},
  bob:{name:'Bob',top:["..............","....AAAAAA....","..AAAAAAAAAA..","..AAAAAAAAAA..","..AALLLLLLAA..","..ALLLLLLLLA..","..ALELLLLELA..","..ALLLLLLLLA..","..ALLLRRLLLA..","...ALLLLLLA..."]}};
function applyHair(rows,st,face){
  const out=rows.slice();
  st.top.forEach((r,i)=>{if(i>=out.length)return;
    if(!face){out[i]=r;return}
    // meisje: gezicht (ogen, mond) uit de oorspronkelijke rij houden waar het kapsel huid toont
    let o='';for(let c=0;c<r.length;c++){const b=out[i][c];o+=(r[c]==='L'&&(b==='E'||b==='R'||b==='L'))?b:r[c]}out[i]=o});
  for(const [k,r] of Object.entries(st.over||{})){const i=+k;if(i>=out.length)continue;let o='';for(let c=0;c<out[i].length;c++)o+=r[c]&&r[c]!=='.'?r[c]:out[i][c];out[i]=o}
  return out;
}
function styleBoy(rows){return applyHair(rows,BOY_HAIR[av.boy.style]||BOY_HAIR.kort,false)}
function styleGirl(rows){return applyHair(rows,GIRL_HAIR[av.girl.style]||GIRL_HAIR.afro,true)}
const AV_SWATCHES={
  hair:['#141619','#4a2c1a','#3b2417','#d9b05a','#a8441f','#2f5fd0','#e07aa5','#e9e4dc'],
  skin:['#f6d2b3','#f0c39c','#d9a477','#c98f63','#8d5a3b','#5b3a26'],
  cloth:['accent','#3b6fd6','#d24f7c','#d0702f','#8a5cd6','#e8a91c','#2b2b2b','#f2f2ee'],
  pants:['#2e4a7c','#2b2b2b','#6b5a45','#4a6b3a','#8a8f98']};
let av=JSON.parse(JSON.stringify(AV_DEFAULT));
function setAvatar(a){
  av={boy:{...AV_DEFAULT.boy,...((a&&a.boy)||{})},girl:{...AV_DEFAULT.girl,...((a&&a.girl)||{})}};
  document.dispatchEvent(new Event('lich-avatar'));
}
function names(){return{boy:String(av.boy.name||'').trim()||AV_DEFAULT.boy.name,girl:String(av.girl.name||'').trim()||AV_DEFAULT.girl.name}}
function getAvatar(){return JSON.parse(JSON.stringify(av))}
function figColors(accent){
  const b=av.boy,g=av.girl,v=c=>c==='accent'?accent:c;
  return {K:b.hair,S:b.skin,G:b.glasses?'#26282c':b.skin,W:b.glasses?'#d7ecff':'#1c1410',M:'#b4544b',T:v(b.shirt),P:b.pants,B:'#3b2a1f',Q:'#8fc8ff',
          A:g.hair,L:g.skin,E:'#1c1410',R:'#9c3f3a',D:v(g.dress)};
}

const NS='http://www.w3.org/2000/svg';
function svgFromRows(rows,colorOf,size,label){
  const w=rows[0].length,h=rows.length;
  const svg=document.createElementNS(NS,'svg');
  svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.setAttribute('shape-rendering','crispEdges');
  svg.setAttribute('width',String(size*w/Math.max(w,h)));svg.setAttribute('height',String(size*h/Math.max(w,h)));
  svg.setAttribute('class','pix');
  if(label){svg.setAttribute('role','img');svg.setAttribute('aria-label',label)}else svg.setAttribute('aria-hidden','true');
  for(let y=0;y<h;y++){let x=0;const row=rows[y];
    while(x<w){const ch=row[x];if(ch==='.'){x++;continue}let x2=x;while(x2<w&&row[x2]===ch)x2++;
      const r=document.createElementNS(NS,'rect');r.setAttribute('x',x);r.setAttribute('y',y);r.setAttribute('width',x2-x);r.setAttribute('height',1);r.setAttribute('fill',colorOf(ch));svg.appendChild(r);x=x2}}
  return svg;
}
function icon(name,color,size){
  const rows=ICONS[name]||ICONS.box;
  return svgFromRows(rows,ch=>ch==='#'?(color||'currentColor'):ch==='o'?'var(--surface)':ch==='y'?'#e8a91c':'var(--muted)',size||18);
}
function figure(which,size){
  const rows=which==='girl'?styleGirl(GIRL):styleBoy(which==='cheer'?BOY_CHEER:which==='sad'?BOY_SAD:BOY);
  const nm=names(),LL=s=>window.LICH_L?window.LICH_L(s):s;const label=which==='girl'?nm.girl:which==='cheer'?nm.boy+LL(' juicht'):which==='sad'?nm.boy+LL(' kijkt verdrietig'):nm.boy;
  const col=figColors('var(--accent)');
  return svgFromRows(rows,ch=>col[ch],size||72,label);
}
function hairPreview(who,style,size){
  const col=figColors('var(--accent)');
  const rows=who==='girl'?applyHair(GIRL,GIRL_HAIR[style],true).slice(0,10):applyHair(BOY,BOY_HAIR[style],false).slice(0,10);
  return svgFromRows(rows,ch=>col[ch],size||28);
}
window.LICH={icon,figure,names,BOY_HAIR,GIRL_HAIR,styleBoy,styleGirl,hairPreview,ICONS,GROUP_ICONS,TRIP_ICONS,DEFAULT_GROUP,TRIP_CAT,AV_DEFAULT,AV_SWATCHES,setAvatar,getAvatar,figColors};
})();
