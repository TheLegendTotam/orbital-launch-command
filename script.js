{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- data ---------- */
const KNOWN_SITES={
 vsfb:{n:'Vandenberg SFB',c:'California, USA',cc:'US',lat:34.7,lon:-120.6},
 sb:{n:'Starbase',c:'Texas, USA',cc:'US',lat:25.99,lon:-97.15},
 cape:{n:'Cape Canaveral / KSC',c:'Florida, USA',cc:'US',lat:28.5,lon:-80.6},
 wal:{n:'Wallops Flight Facility',c:'Virginia, USA',cc:'US',lat:37.9,lon:-75.5},
 kou:{n:'Guiana Space Centre',c:'Kourou, French Guiana',cc:'FR',lat:5.2,lon:-52.8},
 shar:{n:'Satish Dhawan Space Centre',c:'Sriharikota, India',cc:'IN',lat:13.7,lon:80.2},
 tai:{n:'Taiyuan',c:'Shanxi, China',cc:'CN',lat:38.85,lon:111.6},
 hai:{n:'Haiyang Oriental Spaceport',c:'Shandong, China',cc:'CN',lat:36.7,lon:121.2},
 wen:{n:'Wenchang',c:'Hainan, China',cc:'CN',lat:19.6,lon:110.95},
 jiu:{n:'Jiuquan',c:'Gansu / Inner Mongolia, China',cc:'CN',lat:40.96,lon:100.3},
 mah:{n:'Rocket Lab LC-1',c:'Mahia, New Zealand',cc:'NZ',lat:-39.26,lon:177.86},
 and:{n:'Andøya Spaceport',c:'Norway',cc:'NO',lat:69.3,lon:16},
 etl:{n:'Etlaq Spaceport',c:'Duqm, Oman',cc:'OM',lat:19.6,lon:57.7}
};
const W='#e9ecef',BK='#1d1f24',DK='#2c2f37',RD='#d23b3b';
const R={
 f9:{n:'Falcon 9',hd:'f9',hm:70,d:3.7,st:[[45,W],[4.5,BK],[9,W]],fa:{h:13,d:5.2,c:W},legs:1,fins:1,fact:'Two stages; the first stage lands itself and flies again.'},
 fh:{n:'Falcon Heavy',x:{en:{lay:[[1,0],[8,1.3]],rt:.15,re:.46,len:1.1},boEn:{re:1.3,len:1.5},boOff:Math.PI/2,soot:1,flag:'US',flagSeg:2,flagY:1.5},hm:70,d:3.7,st:[[42,W],[4,BK],[10,W]],fa:{h:13,d:5.2,c:W},bo:{n:2,d:3.7,h:42,c:W,nh:5,nc:W},legs:1,fins:1,fact:'Three Falcon 9 cores strapped together, 27 engines at liftoff.'},
 kin:{n:'Kinetica-1',x:{en:{lay:[[1,0]],rt:.35,re:.8,len:1.3},flag:'CN',flagSeg:2,flagY:1.2},hm:30,d:2.65,st:[[17,W],[1.2,'#2a5bd7'],[7,W]],fa:{h:5,d:2.65,c:W},fact:'Solid-fuel rocket from CAS Space, a Chinese Academy of Sciences spin-off.'},
 el:{n:'Electron',x:{en:{lay:[[1,0],[8,.4]],rt:.05,re:.13,len:.42},flag:'NZ',flagSeg:0,flagY:1.2},hm:18,d:1.2,st:[[12,DK],[.6,'#e2e2e2'],[2.4,DK]],fa:{h:2.5,d:1.2,c:DK},fact:'Carbon-composite rocket with 3D-printed, battery-pumped engines.'},
 a62:{n:'Ariane 62',x:{en:{lay:[[1,0]],rt:.45,re:1.05,len:2.6},boEn:{re:.75,len:1.6},boOff:Math.PI/2},hm:62,d:5.4,st:[[31,W],[3,'#3b3f48'],[10,W]],fa:{h:17,d:5.4,c:W},bo:{n:2,d:3.4,h:21,c:'#d9d9d9',nh:4,nc:'#2c2c30'},fact:'Europe’s big launcher in its two-booster setup.'},
 lm6a:{n:'Long March 6A',x:{en:{lay:[[2,.8]],off:Math.PI/2,rt:.2,re:.55,len:1.3},boEn:{re:.5,len:1},boOff:Math.PI/4,flag:'CN',flagSeg:2,flagY:1.2},hm:50,d:3.35,st:[[28,W],[1.5,RD],[10,W]],fa:{h:9,d:4.2,c:W},bo:{n:4,d:2,h:15,c:'#cfd3d8',nh:3,nc:'#cfd3d8'},fact:'Kerosene-fuelled core with four solid boosters, flown from Taiyuan in northern China.'},
 ss:{n:'Starship',hd:'ss',hm:123,d:9,st:[[69,'#c4c8ce'],[2,'#2e3138'],[36,'#d5d8dd']],fa:{h:14,d:9,c:'#d5d8dd'},fins:1,fact:'The biggest rocket ever flown: a Super Heavy booster plus the Starship upper stage, both built to be reused.'},
 lm8a:{n:'Long March 8A',x:{en:{lay:[[2,.8]],off:Math.PI/2,rt:.2,re:.55,len:1.3},boEn:{re:.5,len:1.2},boOff:Math.PI/2,flag:'CN',flagSeg:2,flagY:1.2},hm:50,d:3.35,st:[[27,W],[1.5,RD],[11,W]],fa:{h:9,d:4.2,c:W},bo:{n:2,d:2.25,h:20,c:W,nh:3,nc:W},fact:'Upgraded Long March 8 built to launch China’s big internet constellations at a fast pace.'},
 vegc:{n:'Vega-C',x:{en:{lay:[[1,0]],rt:.4,re:.95,len:1.8},flag:'IT',flagSeg:4,flagY:.8},hm:35,d:3.4,st:[[11.7,W],[1,BK],[8.4,W],[1,BK],[5,W]],fa:{h:7,d:3.4,c:W},fact:'Europe’s small launcher: three solid stages plus a liquid upper stage.'},
 vik:{n:'Vikram-I',x:{en:{lay:[[1,0]],rt:.2,re:.55,len:.9},flag:'IN',flagSeg:2,flagY:.8},hm:20,d:1.7,st:[[10,W],[.6,'#ff7a1a'],[4.5,W]],fa:{h:3.5,d:1.7,c:W},fact:'Skyroot Aerospace’s first orbital rocket, mostly solid-fuel.'},
 lm10a:{n:'Long March 10A',x:{en:{lay:[[1,0],[6,1.6]],rt:.2,re:.55,len:1.4},soot:1,flag:'CN',flagSeg:2,flagY:1.5},hm:67,d:5,st:[[38,W],[2,RD],[14,W]],fa:{h:12,d:5.2,c:W},legs:1,fact:'New Chinese heavy rocket designed for crewed Moon missions, here on a test flight.'},
 hyp3:{n:'Hyperbola-3',x:{en:{lay:[[1,0],[8,1.35]],rt:.15,re:.42,len:1.1},soot:1,flag:'CN',flagSeg:2,flagY:1.5},hm:69,d:4.2,st:[[44,W],[2,BK],[11,W]],fa:{h:11,d:4.2,c:W},legs:1,fins:1,fact:'i-Space’s reusable methane rocket, with a first stage designed to land.'}
};
/* ---------- country flags: drawn as sharp vector shapes at 720x480, once per country, reused as data: URLs (allowed by the CSP) ---------- */
/* Every flag is drawn in a 36x24 box (3:2). f = filled rectangle, star/disc/poly = shapes; x is the canvas context. */
const FW=36,FH=24,FS=20,WH='#ffffff';
const fRect=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
const fDisc=(x,cx,cy,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.fill()};
const fPoly=(x,p,c)=>{x.fillStyle=c;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill()};
const fLine=(x,p,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
const fStar=(x,cx,cy,r,c,n=5,q=.382,rot=0)=>fPoly(x,Array.from({length:n*2},(_,i)=>{const a=rot-Math.PI/2+i*Math.PI/n,k=i%2?r*q:r;return[cx+Math.cos(a)*k,cy+Math.sin(a)*k]}),c);
const hBands=(x,cs)=>cs.forEach((c,i)=>fRect(x,0,i*FH/cs.length,FW,FH/cs.length+.02,c));
const vBands=(x,cs)=>cs.forEach((c,i)=>fRect(x,i*FW/cs.length,0,FW/cs.length+.02,FH,c));
const nordic=(x,bg,c1,c2)=>{fRect(x,0,0,FW,FH,bg);fRect(x,9.8,0,6.4,FH,c1);fRect(x,0,8.8,FW,6.4,c1);if(c2){fRect(x,11.4,0,3.2,FH,c2);fRect(x,0,10.4,FW,3.2,c2)}};
/* Union Jack in a w x h box at the top left, with the red saltire offset as on the real flag */
const ujack=(x,w,h)=>{x.save();x.beginPath();x.rect(0,0,w,h);x.clip();fRect(x,0,0,w,h,'#012169');const k=h/30,C=[w/2,h/2];
 fLine(x,[[0,0],[w,h]],6*k,WH);fLine(x,[[w,0],[0,h]],6*k,WH);
 for(const[a,b,sx,sy]of[[0,0,-1,1],[w,0,-1,-1],[w,h,1,-1],[0,h,1,1]]){x.save();x.beginPath();x.moveTo(a,b);x.lineTo(...C);const d=Math.hypot(w,h),nx=sx*h/d*4*k,ny=sy*w/d*4*k;x.lineTo(C[0]+nx,C[1]+ny);x.lineTo(a+nx,b+ny);x.closePath();x.clip();fLine(x,[[a,b],C],4*k,'#c8102e');x.restore()}
 fRect(x,w/2-5*k,0,10*k,h,WH);fRect(x,0,h/2-5*k,w,10*k,WH);fRect(x,w/2-3*k,0,6*k,h,'#c8102e');fRect(x,0,h/2-3*k,w,6*k,'#c8102e');x.restore()};
const FLAGS={
 US:{n:'USA',d:x=>{for(let i=0;i<13;i++)fRect(x,0,i*FH/13,FW,FH/13+.02,i%2?WH:'#b22234');const w=14.4,h=FH*7/13;fRect(x,0,0,w,h,'#3c3b6e');
  for(let r=0;r<9;r++)for(let c=0;c<(r%2?5:6);c++)fStar(x,w*(c*2+(r%2?2:1))/12,h*(r+1)/10,.74,WH)}},
 CN:{n:'China',d:x=>{const y='#ffde00';fRect(x,0,0,FW,FH,'#de2910');fStar(x,6,6,3.6,y);for(const[a,b]of[[12,2.4],[14.4,4.8],[14.4,8.4],[12,10.8]])fStar(x,a,b,1.2,y,5,.382,Math.atan2(6-b,6-a)+Math.PI/2)}},
 IN:{n:'India',d:x=>{hBands(x,['#ff9933',WH,'#138808']);const b='#000080';x.strokeStyle=b;x.lineWidth=.45;x.beginPath();x.arc(18,12,3.3,0,Math.PI*2);x.stroke();fDisc(x,18,12,.62,b);
  for(let i=0;i<24;i++){const a=i*Math.PI/12,c=Math.cos(a),s=Math.sin(a);fPoly(x,[[18,12],[18+c*1.7-s*.16,12+s*1.7+c*.16],[18+c*3.2,12+s*3.2],[18+c*1.7+s*.16,12+s*1.7-c*.16]],b);fDisc(x,18+Math.cos(a+Math.PI/24)*3,12+Math.sin(a+Math.PI/24)*3,.16,b)}}},
 NZ:{n:'New Zealand',d:x=>{fRect(x,0,0,FW,FH,'#012169');ujack(x,18,12);for(const[a,b,r]of[[27,4.8,1.5],[23.2,10.6,1.5],[30.6,9.2,1.35],[27,19.2,1.75]]){fStar(x,a,b,r+.62,WH);fStar(x,a,b,r,'#c8102e')}}},
 AU:{n:'Australia',d:x=>{fRect(x,0,0,FW,FH,'#012169');ujack(x,18,12);fStar(x,9,18,3.4,WH,7,.45);for(const[a,b]of[[27,20],[22.5,10.5],[27,4],[31,8.9]])fStar(x,a,b,1.65,WH,7,.45);fStar(x,28.8,13,.95,WH)}},
 GB:{n:'UK',d:x=>ujack(x,FW,FH)},
 FR:{n:'France',d:x=>vBands(x,['#0055a4',WH,'#ef4135'])},
 IT:{n:'Italy',d:x=>vBands(x,['#008c45','#f4f9ff','#cd212a'])},
 DE:{n:'Germany',d:x=>hBands(x,['#000000','#dd0000','#ffce00'])},
 ES:{n:'Spain',d:x=>{fRect(x,0,0,FW,FH,'#aa151b');fRect(x,0,6,FW,12,'#f1bf00')}},
 NO:{n:'Norway',d:x=>nordic(x,'#ba0c2f',WH,'#00205b')},
 SE:{n:'Sweden',d:x=>{fRect(x,0,0,FW,FH,'#006aa7');fRect(x,11.25,0,4.5,FH,'#fecc02');fRect(x,0,9.6,FW,4.8,'#fecc02')}},
 RU:{n:'Russia',d:x=>hBands(x,[WH,'#0039a6','#d52b1e'])},
 KZ:{n:'Kazakhstan',d:x=>{const y='#fec50c',cx=19,cy=9.6;fRect(x,0,0,FW,FH,'#00afca');
  for(let i=0;i<32;i++){const a=i*Math.PI/16,c=Math.cos(a),s=Math.sin(a);fPoly(x,[[cx+c*3.9-s*.2,cy+s*3.9+c*.2],[cx+c*4.7-s*.26,cy+s*4.7+c*.26],[cx+c*5.7,cy+s*5.7],[cx+c*4.7+s*.26,cy+s*4.7-c*.26],[cx+c*3.9+s*.2,cy+s*3.9-c*.2]],y)}
  fDisc(x,cx,cy,3.5,y);
  x.fillStyle=y;for(const q of[-1,1]){x.beginPath();x.moveTo(cx,cy+7.3);x.bezierCurveTo(cx+q*3,cy+7.1,cx+q*6.6,cy+4.9,cx+q*8.6,cy+.6);x.bezierCurveTo(cx+q*8.9,cy+3,cx+q*8,cy+5.2,cx+q*6.6,cy+6.6);x.bezierCurveTo(cx+q*5,cy+8.1,cx+q*2.6,cy+8.6,cx+q*1.1,cy+8.7);x.lineTo(cx,cy+10.2);x.closePath();x.fill()}
  fDisc(x,cx,cy+6.9,.75,y);
  for(let i=0;i<8;i++){const t=i*3+1.5;x.strokeStyle=y;x.lineWidth=.34;x.beginPath();x.arc(1.35,t,.62,0,Math.PI*2);x.stroke();x.beginPath();x.arc(2.75,t,.62,0,Math.PI*2);x.stroke();fPoly(x,[[2.05,t-1.4],[2.6,t],[2.05,t+1.4],[1.5,t]],y)}}},
 JP:{n:'Japan',d:x=>{fRect(x,0,0,FW,FH,WH);fDisc(x,18,12,7.2,'#bc002d')}},
 KR:{n:'South Korea',d:x=>{const R='#cd2e3a',B='#0047a0',K='#1a1a1a',th=Math.atan2(2,3);fRect(x,0,0,FW,FH,WH);x.save();x.translate(18,12);x.save();x.rotate(th);
  x.fillStyle=R;x.beginPath();x.arc(0,0,6,Math.PI,0);x.fill();x.fillStyle=B;x.beginPath();x.arc(0,0,6,0,Math.PI);x.fill();fDisc(x,-3,0,3,R);fDisc(x,3,0,3,B);x.restore();
  for(const[a,bars]of[[Math.PI+th,[1,1,1]],[-th,[0,1,0]],[Math.PI-th,[1,0,1]],[th,[0,0,0]]]){x.save();x.rotate(a);bars.forEach((full,i)=>{const p=9+i*1.5;if(full)fRect(x,p,-3,1,6,K);else{fRect(x,p,-3,1,2.75,K);fRect(x,p,.25,1,2.75,K)}});x.restore()}x.restore()}},
 KP:{n:'North Korea',d:x=>{fRect(x,0,0,FW,FH,'#024fa2');fRect(x,0,4,FW,16,WH);fRect(x,0,4.7,FW,14.6,'#ed1c27');fDisc(x,12,12,5.2,WH);fStar(x,12,12,5,'#ed1c27')}},
 IR:{n:'Iran',d:x=>{const R='#da0000';hBands(x,['#239f40',WH,R]);for(let i=0;i<22;i++){const a=i*FW/22+.25;for(const y of[7.25,15.95]){fRect(x,a,y,1.1,.18,WH);fRect(x,a,y,.18,.75,WH);fRect(x,a+.46,y,.18,.75,WH);fRect(x,a+.92,y,.18,.75,WH)}}
  x.strokeStyle=R;x.lineWidth=.55;for(const q of[-1,1]){x.beginPath();x.arc(18-q*.55,12,2.6,q>0?-1.05:Math.PI-1.25,q>0?1.25:Math.PI+1.05);x.stroke();x.beginPath();x.ellipse(18+q*.95,12.1,.62,2,0,0,Math.PI*2);x.stroke()}fPoly(x,[[18,9.5],[18.4,10.4],[18.25,14.7],[18,15.2],[17.75,14.7],[17.6,10.4]],R)}},
 IL:{n:'Israel',d:x=>{const b='#0038b8';fRect(x,0,0,FW,FH,WH);fRect(x,0,2.4,FW,3.6,b);fRect(x,0,18,FW,3.6,b);x.strokeStyle=b;x.lineWidth=.75;x.lineJoin='miter';for(const r of[-1,1]){x.beginPath();for(let i=0;i<3;i++){const a=r*Math.PI/2+i*Math.PI*2/3;x[i?'lineTo':'moveTo'](18+Math.cos(a)*4,12+Math.sin(a)*4)}x.closePath();x.stroke()}}},
 BR:{n:'Brazil',d:x=>{fRect(x,0,0,FW,FH,'#009739');fPoly(x,[[18,2],[33,12],[18,22],[3,12]],'#fedd00');fDisc(x,18,12,5.7,'#012169');x.save();x.beginPath();x.arc(18,12,5.7,0,Math.PI*2);x.clip();x.strokeStyle=WH;x.lineWidth=1;x.beginPath();x.arc(15,22,11.6,0,Math.PI*2);x.stroke();x.restore();
  for(const[a,b,r]of[[19.6,8.5,.3],[14.3,13.2,.36],[15.6,14.3,.26],[17,13.4,.24],[18,14.2,.36],[19.1,13.7,.24],[18,16.2,.32],[17.2,15.2,.24],[18.9,15.3,.24],[20.6,14.8,.3],[21.4,13.9,.24],[21.6,15.1,.26],[16,15.8,.24],[20,16.3,.24]])fStar(x,a,b,r,WH)}},
 OM:{n:'Oman',d:x=>{hBands(x,[WH,'#db161b','#008000']);fRect(x,0,0,9,FH,'#db161b');x.save();x.translate(4.5,4.3);x.lineCap='round';for(const q of[-1,1]){x.save();x.rotate(q*.8);x.strokeStyle=WH;x.lineWidth=.42;x.beginPath();x.moveTo(0,-2.9);x.quadraticCurveTo(q*.5,0,0,2.9);x.stroke();fRect(x,-.6,1.7,1.2,.32,WH);x.restore()}
  x.fillStyle=WH;x.beginPath();x.moveTo(-.45,-2.3);x.lineTo(.45,-2.3);x.lineTo(.5,.4);x.quadraticCurveTo(.5,2.1,-1,2.2);x.quadraticCurveTo(-.4,1.2,-.5,.4);x.closePath();x.fill();fRect(x,-1.9,-.5,3.8,.55,WH);x.restore()}},
 UA:{n:'Ukraine',d:x=>hBands(x,['#0057b7','#ffd700'])}
};
const hasFlag=cc=>typeof cc=='string'&&Object.prototype.hasOwnProperty.call(FLAGS,cc);
/* API country codes are untrusted: only codes we have a flag for survive. French Guiana flies the French flag. */
const ccKey=v=>{v=typeof v=='string'?v.slice(0,4).trim().toUpperCase():'';if(v=='GF')v='FR';return hasFlag(v)?v:''};
const FLC={},FLG={};
function flagCanvas(cc){
 if(FLC[cc])return FLC[cc];
 const c=document.createElement('canvas');c.width=FW*FS;c.height=FH*FS;const x=c.getContext('2d');x.scale(FS,FS);FLAGS[cc].d(x);return FLC[cc]=c;
}
/* For the page: halved twice before use, so the small sizes stay crisp instead of shimmering. */
function flagURL(cc){
 if(FLG[cc])return FLG[cc];
 let s=flagCanvas(cc);for(const w of[360,180]){const c=document.createElement('canvas');c.width=w;c.height=w*2/3;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(s,0,0,w,w*2/3);s=c}
 return FLG[cc]=s.toDataURL();
}
const flag=(cc,cls='')=>hasFlag(cc)?`<img class="flag${cls?' '+cls:''}" src="${flagURL(cc)}" width="24" height="16" alt="${esc(FLAGS[cc].n)}" title="${esc(FLAGS[cc].n)}">`:'';

/* ---------- watch-live links (from pixel-launch-control) ---------- */
/* A fixed list of official stream pages, checked by hand. Anything else gets a YouTube
   search, where only the search words come from launch data, URL-encoded. */
const WATCH=[[/spacex/i,'SpaceX.com','https://www.spacex.com/launches/'],[/rocket lab/i,'Rocket Lab','https://rocketlabcorp.com/'],
 [/united launch alliance/i,'ULA on YouTube','https://www.youtube.com/unitedlaunchalliance'],[/arianespace/i,'Arianespace on YouTube','https://www.youtube.com/arianespace'],
 [/indian space research|\bisro\b/i,'ISRO on YouTube','https://www.youtube.com/@isroofficial5866'],[/\bnasa\b|national aeronautics/i,'NASA+','https://plus.nasa.gov/'],
 [/blue origin/i,'Blue Origin on YouTube','https://www.youtube.com/@blueorigin'],[/firefly/i,'Firefly on YouTube','https://www.youtube.com/@FireflySpace'],
 [/japan aerospace|\bjaxa\b|mitsubishi heavy/i,'JAXA on YouTube','https://www.youtube.com/user/jaxachannel']];
function watchLink(l){
 const w=WATCH.find(([re])=>re.test(l.p));
 if(w)return{href:w[2],txt:'▶ Watch live: '+w[1],note:'Official stream page. Opens in a new tab.'};
 return{href:'https://www.youtube.com/results?search_query='+encodeURIComponent(`${R[l.r].n} ${l.m} launch live`),txt:'▶ Find a stream on YouTube',
  note:'No official stream page on file for '+l.p+', so this searches YouTube. Streams may be unofficial.'};
}

/* ---------- schedule state ---------- */
let SITES={},L=[],byId={},order=[];
function setData(list,sites){
 SITES=sites;L=list;byId=Object.fromEntries(L.map(l=>[l.id,l]));
 order=[...L].sort((a,b)=>(a.t||9e15)-(b.t||9e15));
}
const activeSites=()=>[...new Set(L.map(l=>l.s))];

/* ---------- live data: Launch Library 2 (The Space Devs), free tier, no key (ported from pixel-launch-control) ----------
   Everything from the API, the cache and the snapshot is treated as untrusted: text is cleaned and length-capped,
   ids/keys are reduced to [a-z0-9-], numbers are range-checked, statuses come from a fixed list, and no API-provided
   URLs or images are ever used. All text still goes through esc() or textContent when rendered. */
const API='https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=25&mode=normal';
/* Same key and format as pixel-launch-control on purpose: both sites share an origin on GitHub Pages, so they also share
   one saved copy and one allowance of 15 requests an hour. Change compact() here and there together, or change this key. */
const CACHE_KEY='plc-ll2-v1',TTL=15*60e3,FAIL_WAIT=5*60e3;
const BAD_CH=c=>c<32||(c>=0x7f&&c<=0x9f)||(c>=0x200b&&c<=0x200f)||(c>=0x2028&&c<=0x202e)||(c>=0x2066&&c<=0x2069)||c==0xfeff; // control, zero-width and text-direction characters
const clean=(s,n=90)=>typeof s=='string'?[...s.slice(0,1000)].filter(ch=>!BAD_CH(ch.codePointAt(0))).join('').replace(/\s+/g,' ').trim().slice(0,n):'';
const norm=s=>clean(s).toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
const num=(v,lo,hi)=>{v=typeof v=='number'?v:parseFloat(v);return Number.isFinite(v)&&v>=lo&&v<=hi?v:null};
const store={
 get(){try{const v=JSON.parse(localStorage.getItem(CACHE_KEY));return v&&typeof v=='object'?v:null}catch(e){return null}},
 set(v){try{localStorage.setItem(CACHE_KEY,JSON.stringify(v))}catch(e){}}
};
/* Keep only the fields we use, so the cache stays small. */
const compact=x=>x&&typeof x=='object'?{id:x.id,slug:x.slug,name:x.name,net:x.net,np:x.net_precision&&x.net_precision.name,st:x.status&&x.status.abbrev,
 lsp:x.launch_service_provider&&x.launch_service_provider.name,rn:x.rocket&&x.rocket.configuration&&x.rocket.configuration.name,
 rf:x.rocket&&x.rocket.configuration&&x.rocket.configuration.full_name,mn:x.mission&&x.mission.name,
 loc:x.pad&&x.pad.location&&x.pad.location.name,cty:x.pad&&x.pad.country&&x.pad.country.name,cc:x.pad&&x.pad.country&&x.pad.country.alpha_2_code,
 lat:x.pad&&x.pad.latitude,lon:x.pad&&x.pad.longitude}:null;

const SITE_ALIAS={vsfb:['Vandenberg'],sb:['Starbase'],cape:['Cape Canaveral','Kennedy Space Center'],wal:['Wallops'],kou:['Guiana','Kourou'],shar:['Satish Dhawan','Sriharikota'],
 tai:['Taiyuan'],hai:['Haiyang'],wen:['Wenchang'],jiu:['Jiuquan'],mah:['Mahia','Onenui'],and:['Andøya','Andoya'],etl:['Etlaq','Duqm']};
const ROCKET_ALIAS={f9:['Falcon 9'],fh:['Falcon Heavy'],kin:['Kinetica 1'],el:['Electron','HASTE'],a62:['Ariane 62'],lm6a:['Long March 6A'],ss:['Starship','Starship V2','Starship V3'],
 lm8a:['Long March 8A'],vegc:['Vega C'],vik:['Vikram-1','Vikram-I'],lm10a:['Long March 10A'],hyp3:['Hyperbola-3']};
/* Rockets without their own spec get a model from buildGen() with roughly the right shape:
   [name test, height m, diameter m, colour, boosters [count, diameter, height], engines [count, ring radius share], legs] */
const SHAPES=[[/newglenn/,98,7,W,0,[7,.62],1],[/soyuz/,46,2.95,'#b9beb8',[4,2.7,19],[4,.4]],[/vulcan/,62,5.4,W,[2,1.6,20],[2,.42]],
 [/^h2a/,53,4,'#c87838',[2,2.5,15]],[/lvm3/,43,4,W,[2,3.2,26],[2,.42]],[/gslv/,49,2.8,W,[4,2.1,20]],[/pslv/,44,2.8,W,[4,1,12]],[/sslv/,34,2,W],
 [/longmarch5/,57,5,W,[4,3.35,27],[2,.42]],[/longmarch7/,53,3.35,W,[4,2.25,27],[2,.42]],[/longmarch12/,62,3.8,W,0,[4,.5]],[/longmarch[23]/,50,3.35,W,0,[4,.5]],[/longmarch11/,21,2,W],[/longmarch6/,29,3.35,W],[/longmarch/,50,3.35,W,0,[2,.42]],
 [/zhuque3/,66,4.5,'#c4c8ce',0,[9,.68],1],[/zhuque/,49,3.35,W,0,[4,.5]],[/tianlong3/,71,3.8,W,0,[9,.68],1],[/ceres/,20,1.4,W],[/kuaizhou/,25,2.2,W],[/jielong/,31,2.65,W],[/gravity/,29,2.65,W,[4,2.65,18]],
 [/ariane64/,62,5.4,W,[4,3.4,21]],[/neutron/,43,7,DK,0,[9,.68],1],[/antares/,42,3.9,W,0,[7,.62]],[/minotaur/,24,2.3,W],[/pegasus/,17,1.3,W],[/alpha/,29,2,DK,0,[4,.5]],[/rocket4/,19,1.8,W,0,[2,.42]],
 [/angara/,55,2.9,W,[4,2.9,26]],[/proton/,58,4.1,W,[6,1.6,20],[6,.6]],[/epsilon/,27,2.6,W],[/kairos/,18,1.35,W],[/nuri|kslv/,47,3.5,W,0,[4,.5]],[/eris/,25,2,W,0,[4,.5]],[/spectrum/,28,2,W,0,[9,.68]],[/zephyr/,19,1.5,'#2c3d6e',0,[7,.62]]];
const BANDS=['#2a5bd7','#d23b3b','#3b3f48','#ff7a1a','#6f82a3','#2c3d6e'];
const STATUS={Go:'GO',TBC:'TBC',TBD:'TBD',Hold:'HOLD','In Flight':'FLY',Success:'DONE',Deployed:'DONE',Failure:'FAIL','Partial Failure':'PART'};
const STATUS_TXT={GO:'Go for launch',TBC:'Time to be confirmed',TBD:'Date to be determined',HOLD:'On hold',FLY:'In flight',DONE:'Launched successfully',FAIL:'Launch failure',PART:'Partial failure',WAIT:'Scheduled time has passed, result not confirmed'};
/* A launch whose time has passed without a result isn't "go" any more. */
const stOf=(l,now=Date.now())=>l.t&&now-l.t>6e5&&(l.st=='GO'||l.st=='TBC'||l.st=='TBD')?'WAIT':l.st;
/* Only these lift off on their own at T-0; a held or unconfirmed launch stays on its pad. */
const flies=l=>l.st=='GO'||l.st=='FLY'||l.st=='DONE';
const gone=l=>!!l.t&&Date.now()>l.t&&l.st!='HOLD';
const findAlias=(table,test)=>Object.keys(table).find(k=>table[k].some(a=>test(norm(a))));

function rocketKey(c){
 const n=norm(c.rn),f=norm(c.rf);
 const k=findAlias(ROCKET_ALIAS,a=>a==n||a==f||f.startsWith(a+'block'));
 if(k)return k;
 const id='x'+(family(n)?n:f||n).slice(0,24);
 if(!Object.prototype.hasOwnProperty.call(R,id)){
  const fam=family(n)||family(f);if(fam){R[id]=Object.assign({n:clean(c.rn||c.rf,40),key:id},fam);return id}
  const hit=SHAPES.find(([re])=>re.test(n)||re.test(f)),[,hm,d,col,bo,en,legs]=hit||[0,40,3,W];
  const b=bo;
  const fh=hm*.18,body=hm-fh,low=body*.62,band=BANDS[[...id].reduce((a,ch)=>a+ch.charCodeAt(0),0)%BANDS.length],r=d/2,re=en?r*Math.min(.3,1.5/en[0]):r*.5;
  R[id]={n:clean(c.rn||c.rf,40)||'Unknown rocket',key:id,hm,d,st:[[low,col],[hm*.03,band],[body-low-hm*.03,col]],fa:{h:fh,d,c:col==DK?DK:W},
   x:{en:{lay:[en?[en[0],r*en[1]]:[1,0]],rt:re*.4,re,len:Math.max(.5,re*1.9)},boOff:b&&b[0]==2?Math.PI/2:Math.PI/4},
   fact:'Live listing from Launch Library 2. This rocket has no detailed model yet, so this is a generic one; '+(hit?'size and shape are approximate.':'its real size is unknown here.')};
  if(b)R[id].bo={n:b[0],d:b[1],h:b[2],c:W,nh:b[1]*1.4,nc:W};
  if(legs)R[id].legs=R[id].fins=1;
 }
 return id;
}
function siteKey(c,sites){
 const loc=norm(c.loc),k=loc&&findAlias(SITE_ALIAS,a=>loc.includes(a));
 if(k)return k;
 const id='p'+(loc.slice(0,24)||'unknown');
 if(!Object.prototype.hasOwnProperty.call(sites,id)){
  const parts=clean(c.loc,80).split(',').map(s=>s.trim()).filter(Boolean);
  sites[id]={n:parts[0]||'Unknown site',c:parts.slice(1).join(', ')||clean(c.cty,40)||'location unknown',cc:ccKey(c.cc),lat:num(c.lat,-90,90),lon:num(c.lon,-180,180)};
 }
 return id;
}
function netLabel(ms,prec){
 const d=new Date(ms),M=d.toLocaleString('en-US',{month:'short',timeZone:'UTC'}),Y=d.getUTCFullYear(),p=norm(prec),q=p.match(/\d/);
 if(p=='day')return `${M} ${d.getUTCDate()}, ${Y}`;
 if(p=='month')return `${M} ${Y}`;
 if(p.startsWith('quarter')&&q)return `Q${q[0]} ${Y}`;
 if(p.startsWith('half')&&q)return `H${q[0]} ${Y}`;
 return String(Y);
}
function mapLaunches(raw){
 const sites={...KNOWN_SITES},out=[],seen=new Set();
 if(!Array.isArray(raw))return null;
 raw.slice(0,40).forEach((c,i)=>{
  if(!c||typeof c!='object')return;
  const ms=typeof c.net=='string'?Date.parse(c.net):NaN;if(!Number.isFinite(ms))return;
  let id=clean(c.slug||c.id,200).toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,80)||'launch-'+i;
  while(seen.has(id))id+='-'+i;seen.add(id);
  const exact=['second','minute','hour',''].includes(norm(c.np));
  const name=clean(c.name,160),afterBar=name.includes('|')?name.split('|').slice(1).join('|').trim():'';
  const l={id,m:clean(c.mn)||afterBar||'Unknown payload',r:rocketKey(c),p:clean(c.lsp,60)||'Unknown provider',s:siteKey(c,sites),st:typeof c.st=='string'&&Object.prototype.hasOwnProperty.call(STATUS,c.st)?STATUS[c.st]:'TBD'};
  if(exact)l.t=ms;else l.net=netLabel(ms,c.np);
  out.push(l);
 });
 return out.length?{list:out,sites}:null;
}

/* ---------- data feed: cache, rate limits, fallback ---------- */
let feed={mode:'fallback',at:SNAP_AT,note:''},loading=false,refreshT=0,nextAt=0;
const fStamp=t=>{const d=new Date(t),same=d.toDateString()==new Date().toDateString();
 return same?d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}):d.toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})};
function showFeed(){
 const el=$('#feed'),txt={live:`Live data · updated ${fStamp(feed.at)}`,cache:`Saved live data · updated ${fStamp(feed.at)}`,
  fallback:`Offline schedule · saved ${new Date(feed.at).toLocaleDateString([],{month:'short',day:'numeric',year:'numeric'})}`}[feed.mode]+(feed.note?` · ${feed.note}`:'');
 el.className='feed '+feed.mode;const s=el.querySelector('span');if(s.textContent!=txt)s.textContent=txt;
}
function useData(raw,mode,at,note){
 const m=mapLaunches(raw);if(!m)return false;
 setData(m.list,m.sites);feed={mode,at,note:note||''};return true;
}
async function fetchLL2(){
 const ac=new AbortController(),to=setTimeout(()=>ac.abort(),12e3);
 try{
  const r=await fetch(API,{signal:ac.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',headers:{Accept:'application/json'}});
  if(r.status==429){
   let s=num(r.headers.get('Retry-After'),1,86400);
   if(!s){try{const j=await r.json(),mt=/(\d+)\s*second/i.exec(String(j&&j.detail));s=mt?num(mt[1],1,86400):null}catch(e){}}
   return{limited:Math.max((s||0)*1e3,TTL)};
  }
  if(!r.ok)return{error:'HTTP '+r.status};
  if(!/json/i.test(r.headers.get('Content-Type')||''))return{error:'unexpected response'};
  const j=await r.json();
  if(!j||!Array.isArray(j.results))return{error:'unexpected response'};
  return{data:j.results.slice(0,40).map(compact)};
 }catch(e){return{error:e&&e.name=='AbortError'?'timed out':'unreachable'}}
 finally{clearTimeout(to)}
}
/* Delay is clamped to 30 s..1 h: browsers fire timers over ~24.8 days immediately, so an unclamped value could spin. */
function schedule(at){nextAt=at;clearTimeout(refreshT);refreshT=setTimeout(load,Math.min(36e5,Math.max(30e3,at-Date.now())))}
/* Saved data from an earlier visit, or null. Re-validated by mapLaunches like live data. */
function readCache(){const c=store.get()||{},at=num(c.at,0,Date.now()+6e4);return{at,data:at&&Array.isArray(c.data)?c.data:null,until:Math.min(num(c.until,0,9e15)||0,Date.now()+864e5)}}
/* Show saved data if it is newer than the built-in snapshot, otherwise the snapshot. */
const useSaved=(c,note)=>{if(!(c.data&&c.at>SNAP_AT&&useData(c.data,'cache',c.at,note)))useData(SNAPSHOT,'fallback',SNAP_AT,note)};
async function load(){
 if(loading)return;loading=true;
 try{
  const c=readCache(),now=Date.now();
  if(c.data&&now-c.at<TTL){ // fresh enough: no request (another tab may have just fetched it)
   if(feed.at!==c.at||feed.note){useSaved(c);renderAll()}
   return schedule(c.at+TTL);
  }
  if(c.until>now){ // still backing off after a rate limit or failure
   useSaved(c,'live feed paused until '+fStamp(c.until));renderAll();
   return schedule(c.until);
  }
  const res=await fetchLL2(),t=Date.now();
  if(res.data&&useData(res.data,'live',t)){store.set({at:t,data:res.data});renderAll();return schedule(t+TTL)}
  const until=t+(res.limited||FAIL_WAIT);
  store.set({at:c.at,data:c.data,until});
  useSaved(c,(res.limited?'rate limited':'live feed unavailable'+(res.error?` (${res.error})`:''))+', retrying '+fStamp(until));
  renderAll();schedule(until);
 }catch(e){console.error(e);schedule(Date.now()+FAIL_WAIT)}
 finally{loading=false}
}
useSaved(readCache());   // first paint: saved data or the snapshot; load() goes live at the end of the script

/* ---------- time ---------- */
const p2=n=>String(n).padStart(2,'0');
function cd(l,now){
 if(!l.t)return{txt:'NET '+l.net.toUpperCase(),c:'tbd'};
 let d=l.t-now;const neg=d<0;d=Math.abs(d);const s=Math.floor(d/1000),D=Math.floor(s/86400);
 return{txt:(neg?'T+':'T-')+(D?p2(D)+'D ':'')+p2(Math.floor(s/3600)%24)+':'+p2(Math.floor(s/60)%60)+':'+p2(s%60),c:neg?(['WAIT','FAIL','PART','HOLD'].includes(stOf(l,now))?'tbd':'past'):d<36e5?'soon':''};
}
const fLoc=t=>new Date(t).toLocaleString([],{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'});
const fUtc=t=>new Date(t).toISOString().slice(0,16).replace('T',' ')+' UTC';
const nextL=()=>order.find(l=>l.t&&l.t>Date.now()-6e5);
const upNext=k=>order.find(l=>l.s==k&&!(l.t&&l.t<Date.now()-6e5))||order.find(l=>l.s==k);

/* ---------- schedule list ---------- */
let site=null,hov=null;
function renderList(){
 if(site&&!L.some(l=>l.s==site)){site=null;G&&G.clearT()}
 $('#nsites').textContent=activeSites().length;
 $('#clr').hidden=!site;$('#lt').textContent=site?`Launching from ${SITES[site].n}`:'All upcoming launches';
 const now=Date.now();
 $('#list').innerHTML=order.filter(l=>!site||l.s==site).map(l=>{const c=cd(l,now),S=SITES[l.s];
  return `<li><a class="lr" href="#launch-${l.id}" data-s="${l.s}"><span><b>${esc(l.m)}</b> · ${esc(R[l.r].n)}<small>${esc(l.p)} · ${flag(S.cc)}${esc(S.n)}${l.t?' · '+esc(fLoc(l.t)):''}</small></span><span class="pill ${stOf(l,now)}">${stOf(l,now)}</span><span class="cd ${c.c}" data-cd="${l.id}">${c.txt}</span></a></li>`}).join('');
 if(G)G.labels();
}
$('#list').addEventListener('mouseover',e=>{const a=e.target.closest('.lr');hov=a?a.dataset.s:null});
$('#list').addEventListener('mouseleave',()=>hov=null);
$('#clr').addEventListener('click',()=>select(null));

/* ---------- sound ---------- */
let snd=false,AC=null;
function audio(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){AC=null}}
function beep(f,d){if(!snd||!AC)return;try{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type='sawtooth';o.frequency.value=f;g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}}
function rumble(){if(!snd||!AC)return;try{const n=AC.sampleRate*4,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
 const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=300;g.gain.value=.4;s.connect(f).connect(g).connect(AC.destination);s.start()}catch(e){}}
$('#snd').addEventListener('click',e=>{snd=!snd;e.currentTarget.setAttribute('aria-pressed',snd);e.currentTarget.textContent='Sound: '+(snd?'on':'off');if(snd)audio()});

/* ---------- 3D shared ---------- */
const T=window.THREE;let G=null,LN=null,PD=null;
const hash=(x,y)=>{let h=(x*374761393+y*668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
const vn=(x,y,s,P)=>{x/=s;y/=s;const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),w=i=>((i%P)+P)%P,a=hash(w(xi),yi),b=hash(w(xi+1),yi),c=hash(w(xi),yi+1),d=hash(w(xi+1),yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const fbm=(x,y,s,P,o)=>{let t=0,a=.5,n=0;for(let i=0;i<o;i++){t+=vn(x+i*31,y+i*17,s,P)*a;n+=a;s/=2;P*=2;a/=2}return t/n};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const sst=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};

function fit(r,cam,el,ps){const w=el.clientWidth,h=el.clientHeight;if(w&&h&&(r._w!==w||r._h!==h)){r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();r._w=w;r._h=h}
 if(ps)for(const p of ps)p.m.uniforms.sc.value=h*r.getPixelRatio()/(2*Math.tan(cam.fov*Math.PI/360))}
function mkRenderer(cv){const r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setPixelRatio(Math.min(2,devicePixelRatio||1));return r}

const MAT={},mat=c=>MAT[c]||(MAT[c]=new T.MeshStandardMaterial({color:c,metalness:.3,roughness:.45}));
let DARK,FG,FO,FI;
function initShared(){
 DARK=new T.MeshStandardMaterial({color:'#34363e',metalness:.75,roughness:.3,side:T.DoubleSide});
 FG=new T.ConeGeometry(1,1,16,1,true);FG.rotateX(Math.PI);FG.translate(0,-.5,0);
 FO=new T.MeshBasicMaterial({color:'#ff7a1a',transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
 FI=new T.MeshBasicMaterial({color:'#fff1b8',transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
}
/* ---------- detailed rockets (Falcon 9, Starship) ---------- */
/* Built at real size in metres. Surface detail is painted on canvases in the page (colour + bump maps), so nothing is downloaded.
   Canvas top = top of the part; u=0 faces +z, u=.25 faces +x (three.js cylinder/lathe UVs). */
const TX={},GEO={},M2={};
function skin(key,circ,len,ppm,p){
 if(TX[key])return TX[key];
 ppm*=1.6;const W=Math.min(2048,Math.max(64,Math.round(circ*ppm))),H=Math.min(2048,Math.max(64,Math.round(len*ppm)));
 const mk=b=>{const c=document.createElement('canvas');c.width=W;c.height=H;p(c.getContext('2d'),W,H,b,H/len,W/circ);const t=new T.CanvasTexture(c);t.anisotropy=16;return t};
 return TX[key]={map:mk(0),bump:mk(1)};
}
const mat2=(key,o)=>M2[key]||(M2[key]=new T.MeshStandardMaterial(o));
const skinMat=(key,sk,o)=>mat2(key,Object.assign({map:sk.map,bumpMap:sk.bump,bumpScale:.012},o));
// horizontal seams every `ev` metres, plus vertical seams at the given u positions
function seams(x,W,H,my,len,ev,us,col,lw){x.fillStyle=col;for(let y=ev;y<len-.1;y+=ev)x.fillRect(0,H-y*my,W,lw);for(const u of us)x.fillRect(u*W,0,lw,H)}
function envFor(r,sc){
 const es=new T.Scene(),g=new T.SphereGeometry(50,32,16),p=g.attributes.position,c=[],top=new T.Color('#1d3550'),hor=new T.Color('#a9c3d8'),gnd=new T.Color('#2e2a26'),deep=new T.Color('#100e0d');
 for(let i=0;i<p.count;i++){const y=p.getY(i)/50,k=y>0?hor.clone().lerp(top,Math.pow(y,.5)):gnd.clone().lerp(deep,Math.min(1,-y*2.5));c.push(k.r,k.g,k.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));es.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide})));
 const key=new T.Mesh(new T.PlaneGeometry(34,18),new T.MeshBasicMaterial({color:new T.Color(2.4,2.15,1.9),side:T.DoubleSide}));key.position.set(-22,26,28);key.lookAt(0,0,0);es.add(key);
 const pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(es,.02).texture;pm.dispose();
}
function bellGeo(rt,re,len){const k=`${rt},${re},${len}`;if(GEO[k])return GEO[k];
 const pts=[];for(let i=0;i<=12;i++){const t=i/12;pts.push(new T.Vector2(rt+(re-rt)*Math.pow(t,.55),len*(1-t)))}return GEO[k]=new T.LatheGeometry(pts,24)}
// tangent ogive (or rounded, for Starship) on top of a lathe profile
function noseProfile(pts,y0,R,L,round,n){for(let i=1;i<=n;i++){const t=i/n,rad=round?R*Math.sqrt(Math.max(0,1-Math.pow(t,2.4))):(()=>{const rho=(R*R+L*L)/(2*R),z=t*L;return Math.max(0,Math.sqrt(rho*rho-z*z)+R-rho)})();pts.push(new T.Vector2(i==n?0:Math.max(rad,.04),y0+t*L))}}
function latticeTex(){if(TX.lat)return TX.lat;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
 x.strokeStyle='#fff';x.lineWidth=5;x.strokeRect(2,2,124,124);x.lineWidth=3;for(let i=-128;i<256;i+=18){x.beginPath();x.moveTo(i,0);x.lineTo(i+128,128);x.stroke();x.beginPath();x.moveTo(i+128,0);x.lineTo(i,128);x.stroke()}
 const t=new T.CanvasTexture(c);t.anisotropy=16;return TX.lat=t}
function gridFin(w,h,th){const g=new T.Group(),m=mat2('fin',{color:'#8d9096',metalness:.85,roughness:.4,map:latticeTex(),alphaTest:.5,side:T.DoubleSide});
 for(const z of[-th/2,th/2]){const p=new T.Mesh(new T.PlaneGeometry(w,h),m);p.position.z=z;g.add(p)}
 const fm=mat2('finf',{color:'#7d8087',metalness:.85,roughness:.4});
 for(const[x,y,bw,bh]of[[0,h/2,w,.12],[0,-h/2,w,.12],[w/2,0,.12,h],[-w/2,0,.12,h]]){const b=new T.Mesh(new T.BoxGeometry(bw,bh,th),fm);b.position.set(x,y,0);g.add(b)}
 return g}
// thin half-pipe running up the side (cable raceway)
function raceway(g,r,a,y0,len,rad,m){const o=new T.Mesh(new T.CylinderGeometry(rad,rad,len,8,1,false,-Math.PI/2,Math.PI),m);o.position.set(Math.sin(a)*r,y0+len/2,Math.cos(a)*r);o.rotation.y=a;g.add(o)}
function engines(g,eng,list,rt,re,len,y,m){const geo=bellGeo(rt,re,len);for(const[x,z]of list){const b=new T.Mesh(geo,m);b.position.set(x,y,z);g.add(b);eng.push([x,z,re])}}
const ringPos=(n,rad,off=0)=>Array.from({length:n},(_,i)=>{const a=off+i/n*Math.PI*2;return[Math.sin(a)*rad,Math.cos(a)*rad]});
function flames(g,eng){const fl=new T.Group();
 for(const[x,z,rr]of eng){const o=new T.Mesh(FG,FO);o.position.set(x,0,z);o.scale.set(rr*1.15,1,rr*1.15);const i=new T.Mesh(FG,FI);i.position.set(x,0,z);i.scale.set(rr*.65,1,rr*.65);i.userData.k=.55;fl.add(o,i)}
 fl.visible=false;g.add(fl);return fl}

const BELL=()=>mat2('bell',{color:'#4a3f38',metalness:.85,roughness:.32,side:T.DoubleSide});
function buildF9(){
 const g=new T.Group(),eng=[],r=1.83,C=Math.PI*3.66,add=(geo,m,y)=>{const o=new T.Mesh(geo,m);o.position.y=y;g.add(o);return o};
 // nine Merlins: one in the middle, eight around it (the "octaweb")
 engines(g,eng,[[0,0],...ringPos(8,1.25)],.16,.44,1.25,0,BELL());
 add(new T.CylinderGeometry(r*.97,r*.97,.3,48),mat2('octa',{color:'#26272c',metalness:.5,roughness:.6}),1.35);
 // first stage: white, sooty from re-entry, seams every 3.6 m
 const L1=38.5,s1=skin('f9s1',C,L1,26,(x,W,H,b,my,mx)=>{x.fillStyle=b?'#808080':'#dfe1e4';x.fillRect(0,0,W,H);
  if(!b){const gr=x.createLinearGradient(0,H,0,H*.05);gr.addColorStop(0,'rgba(52,47,43,.95)');gr.addColorStop(.25,'rgba(78,72,66,.65)');gr.addColorStop(.6,'rgba(105,100,95,.3)');gr.addColorStop(1,'rgba(120,116,112,0)');x.fillStyle=gr;x.fillRect(0,0,W,H);
   for(let i=0;i<160;i++){const sx=hash(i,7)*W,sw=1+hash(i,9)*5,sh=H*(.15+hash(i,3)*.7);x.fillStyle=`rgba(62,57,52,${.08+hash(i,5)*.22})`;x.fillRect(sx,H-sh,sw,sh)}
   x.fillStyle='rgba(40,40,44,.9)';x.fillRect(0,H-1.2*my,W,1.2*my)}
  seams(x,W,H,my,L1,3.6,[0,.5],b?'#3c3c3c':'rgba(110,115,122,.45)',Math.max(1,my*.06))});
 add(new T.CylinderGeometry(r,r,L1,48),skinMat('f9s1',s1,{metalness:.05,roughness:.62,envMapIntensity:.45}),1.5+L1/2);
 const white=mat2('f9w',{color:'#d6d8dc',metalness:.05,roughness:.55,envMapIntensity:.45});
 raceway(g,r,1.15,3,L1-1.5,.16,white);
 // landing legs, folded against the body
 const lm=mat2('leg',{color:'#1c1d21',metalness:.35,roughness:.5}),ls=new T.Shape();ls.moveTo(-.46,0);ls.lineTo(.46,0);ls.lineTo(.2,9.6);ls.lineTo(-.2,9.6);ls.closePath();
 const lg=GEO.leg||(GEO.leg=new T.ExtrudeGeometry(ls,{depth:.32,bevelEnabled:false}));
 for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2,p=new T.Group();p.position.set(Math.sin(a)*r,.9,Math.cos(a)*r);p.rotation.y=a;p.add(new T.Mesh(lg,lm));const ft=new T.Mesh(new T.BoxGeometry(1.1,.3,.55),lm);ft.position.set(0,.15,.28);p.add(ft);g.add(p)}
 // black carbon-fibre interstage with the four grid fins folded flat
 const yI=1.5+L1,LI=6.2,si=skin('f9is',C,LI,26,(x,W,H,b)=>{x.fillStyle=b?'#808080':'#1b1c20';x.fillRect(0,0,W,H);for(let i=0;i<W*H/14;i++){const v=hash(i,11);x.fillStyle=b?`rgba(${v>.5?160:90},${v>.5?160:90},${v>.5?160:90},.25)`:`rgba(255,255,255,${v*.035})`;x.fillRect(hash(i,13)*W,hash(i,17)*H,2,1)}
  x.fillStyle=b?'#555':'#3a3c42';x.fillRect(0,0,W,3);x.fillRect(0,H-3,W,3)});
 add(new T.CylinderGeometry(r,r,LI,48),skinMat('f9is',si,{metalness:.25,roughness:.55}),yI+LI/2);
 for(let i=0;i<4;i++){const a=i*Math.PI/2,f=gridFin(1.25,1.45,.18);f.position.set(Math.sin(a)*(r+.22),yI+LI-1.2,Math.cos(a)*(r+.22));f.rotation.y=a;g.add(f)}
 // second stage
 const y2=yI+LI,L2=8.8,s2=skin('f9s2',C,L2,26,(x,W,H,b,my)=>{x.fillStyle=b?'#808080':'#e2e4e7';x.fillRect(0,0,W,H);seams(x,W,H,my,L2,2.9,[0],b?'#3c3c3c':'rgba(110,115,122,.4)',Math.max(1,my*.06))});
 add(new T.CylinderGeometry(r,r,L2,48),skinMat('f9s2',s2,{metalness:.05,roughness:.55,envMapIntensity:.45}),y2+L2/2);
 raceway(g,r,1.15,y2+.4,L2-.8,.13,white);
 // fairing: boat-tail, cylinder, tangent ogive; the two halves meet at u=.25/.75
 const y3=y2+L2,fr=2.6,pts=[new T.Vector2(r,y3),new T.Vector2(fr,y3+1.6)];for(let i=1;i<=6;i++)pts.push(new T.Vector2(fr,y3+1.6+i*1.05));
 noseProfile(pts,y3+7.9,fr,70-(y3+7.9),0,14);
 const sf=skin('f9fa',Math.PI*5.2,70-y3,24,(x,W,H,b,my)=>{x.fillStyle=b?'#808080':'#e4e6e9';x.fillRect(0,0,W,H);seams(x,W,H,my,70-y3,3.2,[],b?'#555':'rgba(120,125,132,.3)',1);
  x.fillStyle=b?'#2a2a2a':'rgba(90,95,102,.7)';x.fillRect(W*.25-1,0,3,H);x.fillRect(W*.75-1,0,3,H)});
 add(new T.LatheGeometry(pts,48),skinMat('f9fa',sf,{metalness:.05,roughness:.5,envMapIntensity:.45}),0);
 g.userData={h:70,r:fr,eng,fl:flames(g,eng)};
 return g;
}

function buildSS(){
 const g=new T.Group(),eng=[],r=4.5,C=Math.PI*9,add=(geo,m,y)=>{const o=new T.Mesh(geo,m);o.position.y=y;g.add(o);return o};
 const TA=2.74,TU=TA/(Math.PI*2);   // heat-shield tiles face this way (u centre of the tiled half)
 // 33 Raptors: 3 in the middle, 10 around them, 20 on the outside
 engines(g,eng,[...ringPos(3,.95),...ringPos(10,2.45,.3),...ringPos(20,3.85,.1)],.3,.58,2.1,0,BELL());
 add(new T.CylinderGeometry(r*.98,r*.98,.4,64),mat2('ssheat',{color:'#2a2b2f',metalness:.6,roughness:.5}),2.3);
 // stainless steel: rings welded every 1.83 m, each ring a slightly different tone, heat-staining at the bottom
 const steel=(x,W,H,b,my,len,stain)=>{x.fillStyle=b?'#808080':'#d3d7dd';x.fillRect(0,0,W,H);
  for(let y=0,i=0;y<len;y+=1.83,i++){const v=hash(i,21);if(!b){x.fillStyle=`rgba(${v>.5?255:60},${v>.5?255:62},${v>.5?255:70},${.04+hash(i,23)*.07})`;x.fillRect(0,H-(y+1.83)*my,W,1.83*my)}
   x.fillStyle=b?'#5a5a5a':'rgba(120,124,130,.6)';x.fillRect(0,H-y*my,W,Math.max(1,my*.05));x.fillRect(hash(i,25)*W,H-(y+1.83)*my,Math.max(1,my*.04),1.83*my)}
  if(!b){for(let i=0;i<W*H/40;i++){x.fillStyle=`rgba(255,255,255,${hash(i,29)*.05})`;x.fillRect(hash(i,31)*W,hash(i,37)*H,1,3)}
   if(stain){const gr=x.createLinearGradient(0,H,0,H-stain*my);gr.addColorStop(0,'rgba(70,52,38,.8)');gr.addColorStop(.4,'rgba(120,86,60,.45)');gr.addColorStop(.75,'rgba(90,96,140,.18)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,H-stain*my,W,stain*my)}}};
 const ST={metalness:.9,roughness:.26};
 // booster, open at the bottom so the engines show
 const yB=1.4,LB=70-yB,sb=skin('ssb',C,LB,14,(x,W,H,b,my)=>steel(x,W,H,b,my,LB,9));
 add(new T.CylinderGeometry(r,r,LB,64,1,true),skinMat('ssb',sb,ST),yB+LB/2).material.side=T.DoubleSide;
 raceway(g,r,TA+Math.PI*.8,6,LB-8,.45,mat2('ssr',{color:'#b8bcc2',metalness:.85,roughness:.35}));
 for(let i=0;i<3;i++){const a=TA+Math.PI/3+i*Math.PI*2/3,f=gridFin(4.2,3.2,.5);f.rotation.x=-Math.PI/2;const p=new T.Group();p.add(f);f.position.z=0;p.position.set(Math.sin(a)*(r+1.6),66.5,Math.cos(a)*(r+1.6));p.rotation.y=a;g.add(p)}
 // vented hot-staging ring
 const LH=2.4,sh=skin('ssh',C,LH,14,(x,W,H,b)=>{x.fillStyle=b?'#808080':'#bfc3c9';x.fillRect(0,0,W,H);const n=48,vw=W/n;for(let i=0;i<n;i++){x.fillStyle=b?'#202020':'#16171a';x.fillRect(i*vw+vw*.18,H*.18,vw*.64,H*.64)}});
 add(new T.CylinderGeometry(r,r,LH,64),skinMat('ssh',sh,ST),70+LH/2);
 // ship: steel on one side, black hexagonal heat-shield tiles on the other, nose rounded
 const yS=70+LH,LS=108.5-yS,LN=123-108.5;
 const tiles=(x,W,H,b,mx)=>{const s=.9*mx,hh=s*.866;x.save();x.beginPath();const u0=(TU-.25)*W;x.rect(u0,0,W/2,H);x.rect(u0+W,0,W/2,H);x.rect(u0-W,0,W/2,H);x.clip();
  x.fillStyle=b?'#303030':'#26272b';x.fillRect(0,0,W,H);
  for(let row=0,y=0;y<H+hh;row++,y+=hh)for(let cx=(row%2)*s/2;cx<W+s;cx+=s){const v=hash(row,Math.round(cx));x.fillStyle=b?'#9a9a9a':`rgb(${24+v*14},${25+v*14},${29+v*14})`;x.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6;x.lineTo(cx+Math.cos(a)*s*.48,y+Math.sin(a)*s*.48)}x.fill()}
  x.restore()};
 const ss=skin('sss',C,LS,14,(x,W,H,b,my,mx)=>{steel(x,W,H,b,my,LS,0);tiles(x,W,H,b,mx)});
 add(new T.CylinderGeometry(r,r,LS,64),skinMat('sss',ss,{metalness:.75,roughness:.38}),yS+LS/2);
 const np=[new T.Vector2(r,108.5)];noseProfile(np,108.5,r,LN,1,16);
 const sn=skin('ssn',C,LN,14,(x,W,H,b,my,mx)=>{steel(x,W,H,b,my,LN,0);tiles(x,W,H,b,mx)});
 add(new T.LatheGeometry(np,64),skinMat('ssn',sn,{metalness:.75,roughness:.38}),0);
 // flaps sit where tiles meet steel: big ones at the back, small ones up on the nose
 const fm=mat2('flap',{color:'#232428',metalness:.4,roughness:.6});
 const flap=(pts,y,rad,a)=>{const sh2=new T.Shape();sh2.moveTo(0,0);for(const[px,py]of pts)sh2.lineTo(px,py);sh2.closePath();const geo=new T.ExtrudeGeometry(sh2,{depth:.4,bevelEnabled:false});geo.translate(0,0,-.2);
  const o=new T.Mesh(geo,fm);o.position.set(Math.sin(a)*rad,y,Math.cos(a)*rad);o.rotation.y=a-Math.PI/2;g.add(o)};
 for(const s of[-1,1]){const a=TA+s*Math.PI/2;flap([[3.3,.8],[3.3,8.2],[0,10]],yS+1,r-.3,a);flap([[2.3,1.4],[2.3,4.6],[0,6.4]],110.2,r-.6,a)}
 g.userData={h:123,r:r+3.3,eng,fl:flames(g,eng)};
 return g;
}
const HD={f9:buildF9,ss:buildSS,av:buildAtlas,h3:buildH3};

/* ---------- detailed rockets: everything else, built from the spec in R ---------- */
/* Uses the spec's stages (st), fairing (fa), boosters (bo), legs/fins, plus x: engine layout (en, boEn), national flag painted
   as a decal on a stage (flag, flagSeg, flagY metres below that stage's top) and soot. */
const lum=c=>{const n=parseInt(c.slice(1),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255};
function paintSkin(key,circ,len,col,o={}){
 return skin(key,circ,len,Math.min(18,1024/len),(x,W,H,b,my,mx)=>{const dark=lum(col)<.35;
  x.fillStyle=b?'#808080':col;x.fillRect(0,0,W,H);
  if(dark)for(let i=0;i<W*H/16;i++){const v=hash(i,41);x.fillStyle=b?`rgba(${v>.5?150:100},${v>.5?150:100},${v>.5?150:100},.3)`:`rgba(255,255,255,${v*.04})`;x.fillRect(hash(i,43)*W,hash(i,47)*H,2,1)}
  if(!b){for(let i=0;i<50;i++){const sh=H*(.1+hash(i,53)*.5);x.fillStyle=`rgba(60,58,56,${hash(i,59)*.05})`;x.fillRect(hash(i,61)*W,H-sh,1+hash(i,67)*3,sh)}
   if(o.soot){const gr=x.createLinearGradient(0,H,0,0);gr.addColorStop(0,'rgba(52,47,43,.9)');gr.addColorStop(.3,'rgba(80,74,68,.5)');gr.addColorStop(.7,'rgba(110,105,100,.15)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,W,H);
    for(let i=0;i<120;i++){const sh=H*(.15+hash(i,71)*.7);x.fillStyle=`rgba(62,57,52,${.06+hash(i,73)*.2})`;x.fillRect(hash(i,79)*W,H-sh,1+hash(i,83)*4,sh)}}
 }
  if(len>1.2)seams(x,W,H,my,len,o.seam||Math.max(1.5,Math.min(4,circ/3.2)),[0,.5],b?'#3c3c3c':dark?'rgba(255,255,255,.07)':'rgba(110,115,122,.4)',Math.max(1,my*.05));
  if(o.halves){x.fillStyle=b?'#2a2a2a':'rgba(90,95,102,.6)';x.fillRect(W*.25-1,0,3,H);x.fillRect(W*.75-1,0,3,H)}
 });
}
const PAINT={metalness:.05,roughness:.58,envMapIntensity:.45},CARB={metalness:.3,roughness:.5,envMapIntensity:.6};
const finish=c=>lum(c)<.35?CARB:PAINT;
const layout=E=>E.lay.flatMap(([n,rad])=>n==1&&!rad?[[0,0]]:ringPos(n,rad,E.off||0));
/* flags are separate decals wrapped around the body, so they stay sharp up close */
const flagMat=cc=>{const k='flag'+cc;if(!M2[k]){const t=new T.CanvasTexture(flagCanvas(cc));t.anisotropy=16;mat2(k,{map:t,metalness:.05,roughness:.55,envMapIntensity:.45})}return M2[k]};
function buildGen(s){
 const k=s.key||s.n.replace(/\W/g,''),g=new T.Group(),eng=[],r=s.d/2,C=Math.PI*s.d,X=s.x||{},add=(geo,m,y,px=0,pz=0)=>{const o=new T.Mesh(geo,m);o.position.set(px,y,pz);g.add(o);return o};
 const E=X.en||{lay:[[1,0]],rt:r*.22,re:r*.55,len:Math.max(.6,r*.75)};
 engines(g,eng,layout(E),E.rt,E.re,E.len,0,BELL());
 let y=E.len*.92;const y0=y;
 add(new T.CylinderGeometry(r*.97,r*.97,.2,40),mat2('heat',{color:'#26272c',metalness:.5,roughness:.6}),y);
 // stages and bands
 s.st.forEach(([h,c],i)=>{const key=`${k}s${i}`,sk=paintSkin(key,C,h,c,{soot:i==0&&X.soot});add(new T.CylinderGeometry(r,r,h,64),skinMat(key,sk,finish(c)),y+h/2);y+=h;
  if(i==X.flagSeg&&hasFlag(X.flag)){const fw=Math.min(2.6,r),fh=fw*2/3;add(new T.CylinderGeometry(r*1.004,r*1.004,fh,16,1,true,Math.PI*.08,fw/r),flagMat(X.flag),y-(X.flagY||1)-fh/2)}});
 const c0=s.st[0][1];raceway(g,r,1.15,y0+.4,s.st[0][0]-.8,Math.max(.05,r*.08),mat2(`rw${k}`,Object.assign({color:c0},finish(c0))));
 // fairing: boat-tail if wider, cylinder, tangent ogive; halves meet at u=.25/.75
 const fr=s.fa.d/2,pts=[new T.Vector2(r,y)];let yf=y;if(fr>r+.01){yf+=(fr-r)*1.3;pts.push(new T.Vector2(fr,yf))}
 const cyl=s.fa.h*.4,og=s.fa.h*.6;for(let i=1;i<=4;i++)pts.push(new T.Vector2(fr,yf+cyl*i/4));noseProfile(pts,yf+cyl,fr,og,0,12);
 add(new T.LatheGeometry(pts,64),skinMat(`${k}fa`,paintSkin(`${k}fa`,Math.PI*s.fa.d,yf+s.fa.h-y,s.fa.c,{halves:1}),finish(s.fa.c)),0);
 const top=yf+s.fa.h;let mr=Math.max(r,fr);
 // strap-on boosters: own nozzle, body and nose cone
 if(s.bo){const b=s.bo,br=b.d/2,BE=X.boEn||{re:br*.55,len:Math.max(.6,br*.7)},bsk=paintSkin(`${k}bo`,Math.PI*b.d,b.h,b.c,{seam:3}),nsk=paintSkin(`${k}bn`,Math.PI*b.d,b.nh,b.nc,{});
  const bgeo=new T.CylinderGeometry(br,br,b.h,32),np=[new T.Vector2(br,0)];noseProfile(np,0,br,b.nh,0,10);const ngeo=new T.LatheGeometry(np,32);
  for(let i=0;i<b.n;i++){const a=i/b.n*Math.PI*2+(X.boOff||0),bx=Math.sin(a)*(r+br),bz=Math.cos(a)*(r+br),yb=BE.len*.92;
   engines(g,eng,[[bx,bz]],BE.re*.4,BE.re,BE.len,0,BELL());
   add(bgeo,skinMat(`${k}bo`,bsk,finish(b.c)),yb+b.h/2,bx,bz);add(ngeo,skinMat(`${k}bn`,nsk,finish(b.nc)),yb+b.h,bx,bz)}
  mr=Math.max(mr,r+b.d)}
 // reusable boosters: folded landing legs and grid fins near the top of the first stage
 if(s.legs){const len=s.st[0][0]*.24,w=r*.5,ls=new T.Shape();ls.moveTo(-w/2,0);ls.lineTo(w/2,0);ls.lineTo(w*.22,len);ls.lineTo(-w*.22,len);ls.closePath();
  const lg=new T.ExtrudeGeometry(ls,{depth:r*.17,bevelEnabled:false}),lm=mat2('leg',{color:'#1c1d21',metalness:.35,roughness:.5});
  for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2,o=new T.Mesh(lg,lm);o.position.set(Math.sin(a)*r,y0*.6,Math.cos(a)*r);o.rotation.y=a;g.add(o)}mr=Math.max(mr,r*1.2)}
 if(s.legs||s.fins)for(let i=0;i<4;i++){const a=i*Math.PI/2,f=gridFin(r*.7,r*.8,r*.1);f.position.set(Math.sin(a)*(r*1.12),y0+s.st[0][0]-r*.6,Math.cos(a)*(r*1.12));f.rotation.y=a;g.add(f)}
 g.userData={h:top,r:mr,eng,fl:flames(g,eng)};
 return g;
}

/* ---------- shared parts for the Atlas V and H3 models ---------- */
/* kit: small helper bound to one rocket group. cyl/lathe place painted parts, decal wraps a picture round the body. */
function kit(){
 const g=new T.Group(),eng=[];
 const add=(geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
 const cyl=(key,r0,r1,y0,y1,p,o,ppm=22)=>{const h=y1-y0;return add(new T.CylinderGeometry(r1,r0,h,72),skinMat(key,skin(key,Math.PI*2*Math.max(r0,r1),h,ppm,(x,W,H,b,my,mx)=>p(x,W,H,b,my,mx,h)),o),0,y0+h/2)};
 const decal=(m,r0,r1,y,h,w,a)=>add(new T.CylinderGeometry(r1+.012,r0+.012,h,20,1,true,a-w/r0/2,w/r0),m,0,y);
 return{g,eng,add,cyl,decal};
}
/* lettering that runs down the body, first letter at the top */
function textMat(s,col){const k='txt'+s+col;if(M2[k])return M2[k];const c=document.createElement('canvas');c.width=192;c.height=192*s.length;const x=c.getContext('2d');x.fillStyle=col;x.font='bold 190px Arial,Helvetica,sans-serif';x.textAlign='center';x.textBaseline='middle';
 [...s].forEach((ch,i)=>{x.save();x.translate(96,96+i*192);x.rotate(Math.PI/2);x.fillText(ch,0,8);x.restore()});
 const t=new T.CanvasTexture(c);t.anisotropy=16;return mat2(k,{map:t,transparent:true,depthWrite:false,metalness:.05,roughness:.6,envMapIntensity:.4})}
const grey=v=>`rgb(${v},${v},${v})`;
/* sprayed foam or bare metal: mottled patches, fine grain, faint rings */
const mottled=(col,amt,ring)=>(x,W,H,b,my,mx,len)=>{x.fillStyle=b?'#808080':col;x.fillRect(0,0,W,H);
 for(let i=0;i<150;i++){const v=hash(i,201),q=(.8+hash(i,202)*2.2)*mx,px=hash(i,204)*W,py=hash(i,205)*H;for(const ox of[-W,0,W]){if(px+ox<-q||px+ox>W+q)continue;const gr=x.createRadialGradient(0,0,0,0,0,q),co=v>.5?`255,240,215,${amt*(v-.35)*.8}`:`50,20,0,${amt*(.65-v)*.8}`;gr.addColorStop(0,`rgba(${co})`);gr.addColorStop(1,`rgba(${co.replace(/,[^,]*$/,',0')})`);x.save();x.translate(px+ox,py);x.scale(1,.55*my/mx);x.fillStyle=gr;x.fillRect(-q,-q,2*q,2*q);x.restore()}}
 for(let i=0;i<W*H/60;i++){const v=hash(i,206);x.fillStyle=v>.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.08)';x.fillRect(hash(i,207)*W,hash(i,208)*H,2,2)}
 if(ring)seams(x,W,H,my,len,ring,[],b?'#5c5c5c':'rgba(60,30,10,.28)',Math.max(1,my*.05))};
/* vertical stiffening ribs, with frames every so often */
const ribbed=(col,n,frame)=>(x,W,H,b,my,mx,len)=>{x.fillStyle=b?'#808080':col;x.fillRect(0,0,W,H);const w=W/n;
 for(let i=0;i<n;i++){x.fillStyle=b?'#c8c8c8':'rgba(255,255,255,.2)';x.fillRect(i*w,0,w*.4,H);x.fillStyle=b?'#4a4a4a':'rgba(40,40,30,.2)';x.fillRect((i+.62)*w,0,w*.3,H)}
 if(frame)seams(x,W,H,my,len,frame,[],b?'#d0d0d0':'rgba(70,70,60,.35)',Math.max(1,my*.06));
 x.fillStyle=b?'#dcdcdc':'rgba(60,60,55,.45)';x.fillRect(0,0,W,Math.max(2,my*.07));x.fillRect(0,H-Math.max(2,my*.07),W,my)};
const plain=(col,ev)=>(x,W,H,b,my,mx,len)=>{x.fillStyle=b?'#808080':col;x.fillRect(0,0,W,H);
 if(!b)for(let i=0;i<40;i++){x.fillStyle=`rgba(70,68,64,${hash(i,211)*.05})`;x.fillRect(hash(i,212)*W,hash(i,213)*H,1+hash(i,214)*3,H*.3)}
 if(ev)seams(x,W,H,my,len,ev,[0,.5],b?'#404040':'rgba(105,110,118,.4)',Math.max(1,my*.045))};
const FOAM={metalness:0,roughness:.92,envMapIntensity:.3},GLOSS={metalness:.05,roughness:.42,envMapIntensity:.5};
/* strap-on solid booster: nozzle, painted casing with segment joints, nose cone leaning towards the core */
function solid(K,key,a,core,br,len,nose,lean){
 const{g,eng}=K,o=new T.Group(),d=core+br+.12,nz=[Math.sin(a)*d,Math.cos(a)*d],nl=br*1.05,add=(geo,m,y)=>{const q=new T.Mesh(geo,m);q.position.y=y;o.add(q);return q};
 engines(g,eng,[nz],br*.34,br*.72,nl,0,BELL());
 const bl=len-nose-nl*.9,y0=nl*.9;
 add(new T.CylinderGeometry(br*1.06,br*1.1,.8,40),mat2('srbskirt',{color:'#c9ccd1',metalness:.15,roughness:.55}),y0+.4);
 add(new T.CylinderGeometry(br,br,bl,40),skinMat(key,skin(key,Math.PI*2*br,bl,22,(x,W,H,b,my,mx)=>plain('#e3e5e8',bl/4)(x,W,H,b,my,mx,bl)),PAINT),y0+bl/2);
 const pts=[new T.Vector2(br,0)];noseProfile(pts,0,br,nose,0,14);const cone=new T.LatheGeometry(pts,40),p=cone.attributes.position;
 if(lean)for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)-br*.75*Math.pow(p.getY(i)/nose,1.6));   // -z faces the core once the booster is turned into place
 cone.computeVertexNormals();add(cone,mat2('srbnose',{color:'#e3e5e8',metalness:.05,roughness:.5,envMapIntensity:.45}),y0+bl);
 const st=mat2('strut',{color:'#50555c',metalness:.6,roughness:.45});for(const y of[y0+1.1,y0+bl*.93])for(const q of[-.35,.35]){const s=add(new T.CylinderGeometry(.07,.07,.5,10),st,y);s.rotation.x=Math.PI/2;s.position.x=q*br;s.position.z=-br}
 o.position.set(nz[0],0,nz[1]);o.rotation.y=a;g.add(o);
}
const pipe=(K,r,a,y0,y1,rad,m)=>{const o=K.add(new T.CylinderGeometry(rad,rad,y1-y0,18),m,Math.sin(a)*(r+rad*.75),(y0+y1)/2,Math.cos(a)*(r+rad*.75));
 for(const y of[y0,y1]){const e=K.add(new T.SphereGeometry(rad,18,12),m,o.position.x,y,o.position.z);e.scale.y=1.8}
 for(let y=y0+2;y<y1-1;y+=3.2){const c=K.add(new T.BoxGeometry(rad*2.7,.16,rad*2.4),mat2('strut',{color:'#50555c',metalness:.6,roughness:.45}),Math.sin(a)*(r+rad*.6),y,Math.cos(a)*(r+rad*.6));c.rotation.y=a}};

/* ---------- Atlas V: bronze first stage, one RD-180 with two nozzles, white Centaur; Starliner or a fairing on top ----------
   cfg: crew (Starliner, no fairing), fd fairing diameter, bo boosters, gem (GEM 63 instead of AJ-60A), h total height */
function buildAtlas(s){
 const K=kit(),{g,eng,add,cyl,decal}=K,c=s.cfg,k=s.key,r=1.905,rc=1.525,F=.62;
 engines(g,eng,[[-.98,0],[.98,0]],.3,.72,2.2,0,BELL());
 add(new T.CylinderGeometry(.6,.75,.7,32),mat2('rdhead',{color:'#5b5f66',metalness:.7,roughness:.4}),0,2.35);
 cyl('avaft',r*1.03,r,1.9,4.3,ribbed('#b9a184',60),PAINT);
 cyl('avrp',r,r,4.3,15.2,mottled('#9c6b45',.3,1.9),{metalness:.35,roughness:.55,envMapIntensity:.55});
 cyl('avmid',r+.015,r+.015,15.2,16.5,ribbed('#a98a68',72),PAINT);
 cyl('avlox',r,r,16.5,31.4,mottled('#a4724a',.3,1.9),{metalness:.35,roughness:.55,envMapIntensity:.55});
 cyl('avtop',r+.02,r+.02,31.4,32.6,ribbed('#dfe1e4',72),PAINT);
 pipe(K,r,2.5,3.2,17.6,.24,mat2('avpipe',{color:'#d5d7da',metalness:.2,roughness:.5}));
 raceway(g,r,-.55,3.4,28.4,.15,mat2('avrace',{color:'#b59372',metalness:.25,roughness:.55}));
 decal(textMat('ATLAS V','#f1ede6'),r,r,24.2,9.1,1.3,F);
 for(let i=0;i<c.bo;i++)solid(K,c.gem?'gem63':'aj60',Math.PI/2+i*Math.PI*2/c.bo,r,.79,c.gem?20.1:17,2.6,1);
 let h=52.4;
 if(!c.crew&&c.fd>5){
  // 5 m fairing: it swallows the whole Centaur, so it starts right above the first stage
  cyl('av5ad',r,c.fd/2,32.6,34.6,ribbed('#dfe1e4',80),PAINT);h=c.h;
  fairing(K,`av5f${h}`,c.fd/2,34.6,h,'#e6e8eb');decal(flagMat('US'),c.fd/2,c.fd/2,h-9.5,1.7,2.55,F);
 }else{
  cyl('avisa',r,rc,32.6,34.4,ribbed('#dfe1e4',64),PAINT);cyl('avis',rc,rc,34.4,36.4,ribbed('#e2e4e7',56),PAINT);
  decal(flagMat('US'),rc,rc,35.4,.95,1.42,F);
  // Centaur: thin steel balloon tank under white foam panels
  const y1=c.crew?45.1:46;cyl(`avcen${y1}`,rc,rc,36.4,y1,mottled('#dcdcd8',.1,1.25),FOAM);
  raceway(g,rc,-.55,36.6,y1-37,.11,mat2('cenrw',{color:'#d5d5d0',metalness:.05,roughness:.7}));
  if(c.crew)starliner(K,y1,h,F);
  else{h=c.h;cyl('av4ad',rc,c.fd/2,46,47.4,ribbed('#dfe1e4',64),PAINT);fairing(K,`av4f${h}`,c.fd/2,47.4,h,'#e6e8eb')}
 }
 g.userData={h,r:Math.max(r+(c.bo?1.75:0),c.fd/2||2.28),eng,fl:flames(g,eng)};return g;
}
/* Boeing Starliner on its adapter: aeroskirt, service module with four thruster pods, crew capsule */
function starliner(K,y0,top,F){
 const{g,add,cyl,decal}=K,R=2.28,ya=y0+.75,ys=ya+1.8,ym=top-3.05;
 cyl('sladp',1.525,R*.985,y0,ya,ribbed('#c9ccd0',48),PAINT);
 cyl('slskirt',R,R,ya,ys,(x,W,H,b,my,mx,l)=>{plain('#e4e6e9',.9)(x,W,H,b,my,mx,l);x.fillStyle=b?'#404040':'rgba(105,110,118,.4)';for(let i=0;i<8;i++)x.fillRect(i*W/8,0,2,H)},GLOSS,60);
 cyl('slgap',R*.96,R*.96,ys,ys+.12,plain('#17181b'),PAINT);
 cyl('slsm',R*.985,R*.985,ys+.12,ym,(x,W,H,b,my,mx,l)=>{plain('#e6e8ea')(x,W,H,b,my,mx,l);
  // perforated dark band and rows of rivets
  x.fillStyle=b?'#606060':'#26282c';x.fillRect(0,H*.1,W,H*.24);x.fillStyle=b?'#a0a0a0':'#b9bcc1';const q=H*.24/3;for(let j=0;j<3;j++)for(let i=0;i*q<W;i++){x.beginPath();x.arc((i+(j%2)/2)*q,H*.1+(j+.5)*q,q*.3,0,Math.PI*2);x.fill()}
  x.fillStyle=b?'#b8b8b8':'rgba(70,75,82,.5)';for(let j=0;j<5;j++)for(let i=0;i<90;i++)x.fillRect(i*W/90,H*(.45+j*.12),2,2)},GLOSS,75);
 const pod=mat2('slpod',{color:'#e4e6e9',metalness:.05,roughness:.45,envMapIntensity:.45}),noz=mat2('slnoz',{color:'#2a2b2f',metalness:.5,roughness:.5});
 for(let i=0;i<4;i++){const a=Math.PI/4+.5+i*Math.PI/2,p=new T.Group(),bl=ym-ys;p.position.set(Math.sin(a)*R,ys+bl*.55,Math.cos(a)*R);p.rotation.y=a;
  const sh=new T.CylinderGeometry(.34,.34,bl*.75,20);const b=new T.Mesh(sh,pod);b.scale.z=.9;p.add(b);const t=new T.Mesh(new T.SphereGeometry(.34,20,12),pod);t.position.y=bl*.375;t.scale.set(1,.7,.9);p.add(t);
  for(const q of[-1,1]){const n=new T.Mesh(new T.CylinderGeometry(.09,.06,.1,14),noz);n.rotation.z=Math.PI/2;n.position.set(q*.35,.1,.08);p.add(n)}g.add(p)}
 // capsule: dark base ring, blanketed cone, domed nose cover
 const rt=1.02,yn=top-.72,yr=ym+.24,rr=R*.985;
 add(new T.CylinderGeometry(rr*.985,rr,.24,72),mat2('slring',{color:'#1c1d20',metalness:.2,roughness:.6}),0,ym+.12);
 cyl('slcone',rr*.98,rt,yr,yn,(x,W,H,b)=>{x.fillStyle=b?'#808080':'#d3d8dd';x.fillRect(0,0,W,H);
  for(let j=0;j<7;j++)for(let i=0;i<40;i++){const v=hash(i,j+220);x.fillStyle=b?grey(118+v*20|0):`rgba(${v>.5?'255,255,255':'90,100,115'},${.05+v*.07})`;x.fillRect((i+(j%2)/2)*W/40,j*H/7,W/40-1,H/7-1)}
  x.fillStyle=b?'#4c4c4c':'rgba(80,88,98,.45)';for(let j=1;j<7;j++)x.fillRect(0,j*H/7,W,2);
  if(!b){x.fillStyle='#4a86cf';for(let i=0;i<44;i++)if(i%11<9)x.fillRect(i*W/44,H*.36,W/44*.62,H*.055);
   x.fillStyle='#17181b';for(let i=0;i<3;i++)x.fillRect(W*(.02+i*.335),H*.87,W*.17,H*.13)}},{metalness:.02,roughness:.75,envMapIntensity:.4},80);
 // windows sit flush on the sloping side
 const wm=mat2('slwin',{color:'#0b0d12',metalness:.3,roughness:.12}),wf=mat2('slwinf',{color:'#24262a',metalness:.2,roughness:.6}),sl=Math.atan2(rr*.98-rt,yn-yr);
 for(const da of[.62,-.62,2.4,-2.4]){const t=.42,rw=rr*.98+(rt-rr*.98)*t,a=F+da,p=new T.Group();p.position.set(Math.sin(a)*rw,yr+(yn-yr)*t,Math.cos(a)*rw);p.rotation.order='YXZ';p.rotation.y=a;p.rotation.x=-sl;
  const f=new T.Mesh(new T.BoxGeometry(.44,.5,.06),wf);p.add(f);const w=new T.Mesh(new T.BoxGeometry(.3,.36,.08),wm);p.add(w);g.add(p)}
 {const t=.25,q=.3/(yn-yr),R0=rr*.98,at=v=>R0+(rt-R0)*v;decal(flagMat('US'),at(t-q/2),at(t+q/2),yr+(yn-yr)*t,.42,.63,F)}
 const pts=[new T.Vector2(rt,0)];for(let i=1;i<=14;i++){const a=i/14*Math.PI/2;pts.push(new T.Vector2(i==14?0:rt*Math.cos(a),.72*Math.sin(a)))}
 add(new T.LatheGeometry(pts,56),mat2('slnose',{color:'#dfe3e7',metalness:.02,roughness:.6,envMapIntensity:.45}),0,yn);
}
/* payload fairing: cylinder and tangent ogive, halves meet at two seams */
function fairing(K,key,fr,y0,top,col){const L=top-y0,cy=Math.max(.6,L-fr*2.9),pts=[new T.Vector2(fr,0)];for(let i=1;i<=6;i++)pts.push(new T.Vector2(fr,cy*i/6));noseProfile(pts,cy,fr,L-cy,0,20);
 K.add(new T.LatheGeometry(pts,72),skinMat(key,skin(key,Math.PI*2*fr,L,22,(x,W,H,b,my,mx)=>{plain(col)(x,W,H,b,my,mx,L);seams(x,W,H,my,L,2.6,[],b?'#5a5a5a':'rgba(120,125,132,.28)',1);x.fillStyle=b?'#2a2a2a':'rgba(90,95,102,.65)';x.fillRect(W*.25,0,3,H);x.fillRect(W*.75,0,3,H)}),GLOSS),0,y0)}

/* ---------- H3: golden foam tanks between ribbed cream sections, 2 or 3 LE-9 engines, 0/2/4 SRB-3 boosters ----------
   cfg: en engines, bo boosters, long (63 m with the long fairing instead of 57 m) */
function buildH3(s){
 const K=kit(),{g,eng,add,cyl,decal}=K,c=s.cfg,r=2.6,F=.62,h=c.long?63:57,CR='#e0dcc0',GO='#d79a3c';
 engines(g,eng,c.en==3?ringPos(3,1.32,Math.PI/3):[[-1.25,0],[1.25,0]],.34,.88,2.5,0,BELL());
 add(new T.CylinderGeometry(r*.96,r*.96,.2,64),mat2('h3heat',{color:'#2a2b2f',metalness:.4,roughness:.65}),0,2.35);
 cyl('h3skirt',r,r,2.3,4.4,plain('#e4e6e8',1),PAINT);
 cyl('h3aft',r+.01,r+.01,4.4,6.6,ribbed(CR,90,1.1),PAINT);
 cyl('h3lh2',r,r,6.6,24.6,mottled(GO,.24,3),FOAM);
 cyl('h3int',r+.01,r+.01,24.6,27,ribbed(CR,90,1.2),PAINT);
 cyl('h3lox',r,r,27,33.6,mottled(GO,.24,3.3),FOAM);
 cyl('h3is',r+.01,r+.01,33.6,41,ribbed(CR,100,1.85),PAINT);
 cyl('h3s2',r,r,41,44.8,mottled('#ddb878',.16,1.9),FOAM);
 cyl('h3band',r-.03,r-.03,44.8,46,(x,W,H,b)=>{x.fillStyle=b?'#808080':'#24262a';x.fillRect(0,0,W,H);x.fillStyle=b?'#b0b0b0':'#b4b8bd';for(let i=0;i<16;i++)x.fillRect((i+.5)*W/16,H*.12,W/50,H*.76)},{metalness:.35,roughness:.5});
 // feed line and cable ducts outside the tanks
 pipe(K,r,2.45,5.4,28.4,.24,mat2('h3pipe',{color:'#cf9640',metalness:0,roughness:.85}));
 for(const[a,y0,y1]of[[-.35,5,27],[-.75,5,44.4]])raceway(g,r,a,y0,y1-y0,.13,mat2('h3race',{color:'#4a4c50',metalness:.3,roughness:.6}));
 decal(flagMat('JP'),r,r,30.6,1.7,2.55,F);decal(textMat('JAPAN','#1c1d20'),r,r,18.2,9.5,1.9,F);
 fairing(K,`h3f${h}`,r,46,h,'#e7e9ec');
 {const m=textMat('H3','#1c1d20');decal(m,r,r,48.2,2.6,1.3,F)}
 for(let i=0;i<c.bo;i++)solid(K,'srb3',(c.bo==4?[.25,.75,1.25,1.75]:[.5,1.5])[i]*Math.PI,r,1.25,14.6,2.9,1);
 g.userData={h,r:r+(c.bo?2.75:0),eng,fl:flames(g,eng)};return g;
}
/* The rocket's name says how it is built: "Atlas V N22" = no fairing, 2 boosters; "Atlas V 551" = 5 m fairing, 5 boosters;
   "H3-30" = 3 engines, no boosters, "H3-24L" = 2 engines, 4 boosters, long fairing. Returns null for anything else. */
function family(n){
 let m=/^atlasv(n|4|5)?([0-5])?([12])?/.exec(n);
 if(m){const t=m[1]||'4',bo=+(m[2]||0),crew=t=='n',h=crew?52.4:t=='5'?62.2:58.3;
  return{hd:'av',hm:h,d:3.81,cfg:{crew,bo,fd:crew?0:t=='5'?5.4:4.2,gem:!crew,h},fact:crew?'Atlas V set up for Boeing’s Starliner crew capsule: two solid boosters, a twin-engine Centaur upper stage and no nose cone.':`Kerosene-fuelled first stage with a hydrogen-fuelled Centaur upper stage${bo?` and ${bo} solid booster${bo>1?'s':''}`:''}.`}}
 m=/^h3(?:([23])([024]))?([slw])?/.exec(n);
 if(m){const en=+(m[1]||2),bo=+(m[2]||0),long=m[3]?m[3]!='s':bo==4;
  return{hd:'h3',hm:long?63:57,d:5.2,cfg:{en,bo,long},fact:`Japan’s main rocket, here with ${en} hydrogen-fuelled engines and ${bo||'no'} solid boosters.`}}
 return null;
}

/* Free GPU buffers of something taken off screen. Shared geometries just get uploaded again when next drawn. */
const trash=o=>o.traverse(n=>n.geometry&&n.geometry.dispose());
const makeRocket=s=>s.hd&&HD[s.hd]?HD[s.hd](s):buildGen(s);

/* particles */
const PV='attribute float sz;attribute float al;attribute vec3 cl;varying float va;varying vec3 vc;uniform float sc;void main(){va=al;vc=cl;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=sz*sc/-mv.z;gl_Position=projectionMatrix*mv;}';
const PF='varying float va;varying vec3 vc;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(vc,va*smoothstep(.5,.0,d));}';
class PS{
 constructor(sc,n,add){this.n=n;this.a=[];const g=new T.BufferGeometry();
  this.P=new Float32Array(n*3);this.C=new Float32Array(n*3);this.S=new Float32Array(n);this.A=new Float32Array(n);
  g.setAttribute('position',new T.BufferAttribute(this.P,3));g.setAttribute('cl',new T.BufferAttribute(this.C,3));g.setAttribute('sz',new T.BufferAttribute(this.S,1));g.setAttribute('al',new T.BufferAttribute(this.A,1));
  this.g=g;this.m=new T.ShaderMaterial({uniforms:{sc:{value:300}},vertexShader:PV,fragmentShader:PF,transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending});
  this.o=new T.Points(g,this.m);this.o.frustumCulled=false;sc.add(this.o)}
 emit(p){if(this.a.length<this.n)this.a.push(p)}
 clear(){this.a.length=0;this.step(0)}
 step(dt){const a=this.a;let j=0;
  for(const p of a){p.l-=dt;if(p.l<=0)continue;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.dr){const k=Math.pow(p.dr,dt*60);p.vx*=k;p.vy*=k;p.vz*=k}p.s+=(p.gr||0)*dt;
   if(p.k==0&&p.y<.4){p.y=.4;const an=Math.random()*6.283,sp=Math.abs(p.vy)*.7;p.vx=Math.cos(an)*sp;p.vz=Math.sin(an)*sp;p.vy=0}
   a[j++]=p}
  a.length=j;
  for(let i=0;i<j;i++){const p=a[i],f=p.l/p.L,i3=i*3;this.P[i3]=p.x;this.P[i3+1]=p.y;this.P[i3+2]=p.z;this.S[i]=p.s;
   let c;if(p.k==0){c=f>.7?[1,.93,.7]:f>.4?[1,.55,.15]:[.7,.18,.06];this.A[i]=f*.85}else{const v=.45+.35*f;c=[v,v,v*1.05];this.A[i]=Math.min(1,(1-f)*5)*f*.55}
   this.C[i3]=c[0];this.C[i3+1]=c[1];this.C[i3+2]=c[2]}
  this.g.setDrawRange(0,j);for(const k of['position','cl','sz','al'])this.g.attributes[k].needsUpdate=true}
}
function stepRocket(o,dt,now,F,S,q){
 const rk=o.rk,h=rk.userData.h,d=o.s.d;
 if(o.ph=='ign'&&now-o.t0>1500){o.ph='up';o.v=2}
 if(o.ph=='up'){o.v+=dt*(9+h*.05);o.y+=o.v*dt;if(o.y>h*9+250){o.ph='done';rk.visible=false}}
 const on=(o.ph=='ign'||o.ph=='up')&&rk.visible,fl=rk.userData.fl;fl.visible=on;
 if(on){const len=o.ph=='ign'?d*(.7+Math.random()*.5):d*(3+Math.random()*1.4)+Math.min(o.v*.04,d*3);
  for(const m of fl.children)m.scale.y=len*(m.userData.k||1)*(.9+Math.random()*.2);
  for(const[x,z,rr]of rk.userData.eng)for(let i=0;i<(o.ph=='ign'?2:3);i++)if(Math.random()<q){const L_=.35+Math.random()*.3;F.emit({x:o.x+x+(Math.random()-.5)*rr,y:o.y,z:z+(Math.random()-.5)*rr,vx:(Math.random()-.5)*d*2,vy:-(d*7+Math.random()*d*7),vz:(Math.random()-.5)*d*2,s:rr*2.4,gr:rr*3,l:L_,L:L_,k:0})}
  if(o.y<h*1.3)for(let i=0;i<3;i++)if(Math.random()<q){const a=Math.random()*6.283,sp=(4+Math.random()*12)*(.5+h/80),L_=3+Math.random()*2;S.emit({x:o.x+Math.cos(a)*d,y:1+Math.random()*2,z:Math.sin(a)*d,vx:Math.cos(a)*sp,vy:1+Math.random()*4,vz:Math.sin(a)*sp,s:d*1.6,gr:d*1.5,l:L_,L:L_,k:1,dr:.985})}}
 rk.position.y=o.y;
}
const launch=(o)=>{if(o.ph=='ign'||o.ph=='up')return;o.rk.visible=true;o.y=0;o.v=0;o.ph='ign';o.t0=performance.now()};
const resetR=o=>{o.ph='idle';o.y=0;o.v=0;o.rk.visible=true;o.rk.position.y=0;o.rk.userData.fl.visible=false};
function starfield(sc,n,r,sz){const g=new T.BufferGeometry(),p=new Float32Array(n*3);for(let i=0;i<n;i++){const u=Math.random()*2-1,a=Math.random()*6.283,s=Math.sqrt(1-u*u);p[i*3]=Math.cos(a)*s*r;p[i*3+1]=u*r;p[i*3+2]=Math.sin(a)*s*r}
 g.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.PointsMaterial({color:'#cfe8ff',size:sz,sizeAttenuation:false,transparent:true,opacity:.8,fog:false});const o=new T.Points(g,m);sc.add(o);return o}

/* drag helper */
function dragger(el,on){const pts=new Map();let moved=0;
 el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY,t:performance.now()});moved=0;on.down&&on.down()});
 el.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;
  if(pts.size==2&&on.pinch){const [a,b]=[...pts.values()],d0=Math.hypot(a.x-b.x,a.y-b.y);p.x=e.clientX;p.y=e.clientY;const d1=Math.hypot(a.x-b.x,a.y-b.y);on.pinch(d1/d0);moved+=99;return}
  const dx=e.clientX-p.x,dy=e.clientY-p.y,now=performance.now(),dt=Math.max(.008,(now-p.t)/1000);p.x=e.clientX;p.y=e.clientY;p.t=now;moved+=Math.abs(dx)+Math.abs(dy);on.move(dx,dy,dt)});
 const up=e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);if(!pts.size){on.up&&on.up(moved<6,e)}};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
}

/* ---------- earth texture ---------- */
/* Real coastlines: LAND_RLE (data/land.js) is a 0.25° land mask from Natural Earth, decoded once. */
const LM=(()=>{const W=1440,m=new Uint8Array(W*720);LAND_RLE.split("/").forEach((row,y)=>{let x=0,v=0;for(const r of row.split(",")){const n=parseInt(r,36);if(v)m.fill(1,y*W+x,y*W+x+n);x+=n;v^=1}});return m})();
const landAt=(lon,lat)=>LM[Math.min(719,Math.max(0,Math.floor((90-lat)*4)))*1440+((Math.floor((lon+180)*4)%1440)+1440)%1440];
function genEarth(){
 const TW=1024,TH=512,N=TW*TH,mk=()=>{const c=document.createElement('canvas');c.width=TW;c.height=TH;const x=c.getContext('2d');return[c,x,x.createImageData(TW,TH)]};
 const [dC,dX,dI]=mk(),[nC,nX,nI]=mk(),dd=dI.data,nd=nI.data;
 const CW=256,CH=128;let cm=new Float32Array(CW*CH);
 for(let y=0;y<CH;y++)for(let x=0;x<CW;x++){const lat=90-(y+.5)/CH*180,lon=(x+.5)/CW*360-180;cm[y*CW+x]=landAt(lon,lat)}
 for(let pass=0;pass<3;pass++){const o=new Float32Array(CW*CH);for(let y=0;y<CH;y++)for(let x=0;x<CW;x++){let s=0,n=0;for(let k=-2;k<=2;k++){s+=cm[y*CW+((x+k+CW)%CW)];n++}o[y*CW+x]=s/n}
  cm=new Float32Array(CW*CH);for(let y=0;y<CH;y++)for(let x=0;x<CW;x++){let s=0,n=0;for(let k=-2;k<=2;k++){const yy=y+k;if(yy<0||yy>=CH)continue;s+=o[yy*CW+x];n++}cm[y*CW+x]=s/n}}
 const land=new Uint8Array(N),hg=new Float32Array(N);
 for(let y=0;y<TH;y++){const lat=90-(y+.5)/TH*180;for(let x=0;x<TW;x++){const lon=(x+.5)/TW*360-180,i=y*TW+x;
  land[i]=landAt(lon,lat);hg[i]=fbm(x+500,y,64,16,5)}}
 const GR=[52,92,44],FO_=[30,64,36],DS=[184,152,102],ST=[122,122,76],TU=[104,104,92],MT=[126,112,98],ICE=[226,236,244];
 const DP=[5,18,42],MD=[10,42,84],SH=[26,98,138];
 for(let y=0;y<TH;y++){const lat=90-(y+.5)/TH*180,al=Math.abs(lat);for(let x=0;x<TW;x++){const lon=(x+.5)/TW*360-180,i=y*TW+x,i4=i*4;let c;
  if(land[i]){const h=hg[i],xr=y*TW+(x+1)%TW,yd=Math.min(TH-1,y+1)*TW+x,e=(hg[xr]-h)*22+(h-hg[yd])*22,sh=Math.max(.62,Math.min(1.35,1+e));
   const ice=al>72||lat<-62||(lat>59&&lon>-58&&lon<-18);
   if(ice)c=mix(ICE,[190,205,220],h*.6);
   else{const dry=Math.max(0,1-Math.abs(al-23)/12)*sst(.38,.6,fbm(x+90,y+40,32,32,2)),cold=sst(48,66,al),wet=sst(.4,.65,h);
    c=mix(mix(GR,FO_,wet),ST,sst(.45,.7,fbm(x+200,y,64,16,2))*.5);c=mix(c,DS,dry);c=mix(c,TU,cold);if(h>.6)c=mix(c,MT,Math.min(1,(h-.6)*3));
    const cn=fbm(x+7,y+3,16,64,2);if(al<62&&((cn>.6&&hash(x,y)>.8)||hash(x+3,y)>.996)){const v=.5+hash(y,x)*.5;nd[i4]=255*v;nd[i4+1]=190*v;nd[i4+2]=110*v}}
   c=c.map(v=>v*sh)}
  else{const s=cm[Math.min(CH-1,y*CH/TH|0)*CW+(x*CW/TW|0)],n=vn(x,y,8,128)*.12;c=s>.12?mix(MD,SH,sst(.12,.5,s)):mix(DP,MD,sst(0,.12,s)+n)}
  dd[i4]=c[0];dd[i4+1]=c[1];dd[i4+2]=c[2];dd[i4+3]=255;nd[i4+3]=255;
  }}
 dX.putImageData(dI,0,0);nX.putImageData(nI,0,0);
 return{day:dC,night:nC};
}

/* ---------- globe ---------- */
const pos=(lat,lon,r)=>{const ph=(lon+180)/360*Math.PI*2,th=(90-lat)/180*Math.PI;return new T.Vector3(-Math.cos(ph)*Math.sin(th)*r,Math.cos(th)*r,Math.sin(ph)*Math.sin(th)*r)};
function sunLocal(now){const d=new Date(now),y0=Date.UTC(d.getUTCFullYear(),0,0),doy=(now-y0)/864e5,dec=-23.44*Math.cos(2*Math.PI/365*(doy+10)),hrs=d.getUTCHours()+d.getUTCMinutes()/60;return pos(dec,-(hrs-12)*15,1).normalize()}
const EV='varying vec2 vUv;varying vec3 vN;varying vec3 vWN;varying vec3 vWP;void main(){vUv=uv;vN=normal;vWN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vWP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
const EF='uniform sampler2D day;uniform sampler2D night;uniform vec3 sun;uniform vec3 sunW;varying vec2 vUv;varying vec3 vN;varying vec3 vWN;varying vec3 vWP;void main(){vec3 col=texture2D(day,vUv).rgb;float d=dot(normalize(vN),sun);float L=smoothstep(-.12,.28,d);vec3 lit=col*(.3+1.05*max(d,0.));vec3 dk=col*.2+vec3(0.,.03,.05);vec3 c=mix(dk,lit,L);vec3 nl=texture2D(night,vUv).rgb;c+=nl*(1.-L)*(.45+1.8*smoothstep(.08,.45,nl.r-nl.b*.5));vec2 g=abs(fract(vec2(vUv.x*24.,vUv.y*12.))-.5);float ln=smoothstep(.475,.5,max(g.x,g.y));c+=vec3(.15,.8,.95)*ln*(.05+.2*(1.-L));vec3 V=normalize(cameraPosition-vWP);vec3 N=normalize(vWN);float f=pow(1.-max(dot(N,V),0.),3.);c+=vec3(.25,.65,1.)*f*.7;float ocean=step(col.r+col.g*.4,col.b*.95);c+=vec3(1.,.9,.75)*pow(max(dot(reflect(-sunW,N),V),0.),40.)*ocean*.6*L;gl_FragColor=vec4(c,1.);}';
const CF='uniform sampler2D map;uniform vec3 sun;varying vec2 vUv;varying vec3 vN;void main(){float a=texture2D(map,vUv).r;float d=dot(normalize(vN),sun),L=smoothstep(-.1,.3,d);vec3 c=mix(vec3(.72,.77,.84),vec3(1.),smoothstep(.15,.8,a))*(.45+.6*max(d,0.));gl_FragColor=vec4(mix(vec3(.05,.08,.12),c,L),a*.94*(.16+.84*L));}';
/* clouds: 3D noise sampled on the sphere (no seam, no pinched poles), pulled into swirls by a few storm centres.
   The graphics card paints it once into a texture, a strip per frame so loading never stalls. */
const CLV='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const CLF=`precision highp float;varying vec2 vUv;
float h(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
const mat3 R=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
float fb(vec3 p,int o){float a=.5,s=0.,t=0.;for(int i=0;i<8;i++){if(i>=o)break;s+=a*n(p);t+=a;a*=.52;p=R*p*2.03+7.1;}return s/t;}
vec3 ll(float la,float lo){la=radians(la);lo=radians(lo+180.);return vec3(-cos(lo)*cos(la),sin(la),sin(lo)*cos(la));}
vec3 sw(vec3 p,vec3 c,float r,float k){float d=distance(p,c),a=k*exp(-d*d/(r*r));return p*cos(a)+cross(c,p)*sin(a)+c*dot(c,p)*(1.-cos(a));}
void main(){float ph=vUv.x*6.2831853,th=(1.-vUv.y)*3.14159265;vec3 p=vec3(-cos(ph)*sin(th),cos(th),sin(ph)*sin(th));
 float la=degrees(asin(clamp(p.y,-1.,1.)));
 vec3 q=p;
 q=sw(q,ll(52.,-28.),.26,3.6);q=sw(q,ll(47.,-168.),.28,3.4);q=sw(q,ll(44.,158.),.2,3.);q=sw(q,ll(58.,40.),.2,2.6);q=sw(q,ll(40.,-88.),.17,2.2);
 q=sw(q,ll(-52.,20.),.27,-3.6);q=sw(q,ll(-50.,95.),.25,-3.4);q=sw(q,ll(-55.,-130.),.28,-3.5);q=sw(q,ll(-48.,-45.),.2,-3.);q=sw(q,ll(-54.,170.),.24,-3.2);q=sw(q,ll(-16.,72.),.11,-4.5);
 vec3 s=q*vec3(1.,1.7,1.);
 vec3 w=vec3(fb(s*2.1+3.,4),fb(s*2.1+17.,4),fb(s*2.1+41.,4))-.5;
 vec3 u=s+w*.75;
 float big=fb(u*2.6+5.,6),mid=fb(u*8.+w*2.,8),fine=fb(q*46.+w*6.,5);
 float band=.085*exp(-pow((la-5.)/9.,2.))+.075*exp(-pow((abs(la)-52.)/15.,2.))-.075*exp(-pow((abs(la)-24.)/10.,2.));
 float d=big+band+(mid-.5)*.52+(fine-.5)*.16;
 float thick=smoothstep(.53,.76,d);
 float thin=smoothstep(.46,.68,d+(fb(u*vec3(5.,16.,5.),6)-.5)*.3)*.3;
 float puffs=smoothstep(.6,.74,fine+(mid-.5)*.5)*smoothstep(.42,.52,big+band)*.5*(1.-smoothstep(50.,65.,abs(la)));
 gl_FragColor=vec4(vec3(clamp(max(max(thick,thin),puffs),0.,1.)),1.);}`;
function cloudBaker(r){
 const W=Math.min(innerWidth<700?2048:4096,r.capabilities.maxTextureSize),H=W/2,N=16;
 const rt=new T.WebGLRenderTarget(W,H,{minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:false,depthBuffer:false});
 rt.texture.wrapS=T.RepeatWrapping;rt.texture.anisotropy=r.capabilities.getMaxAnisotropy();rt.scissorTest=true;
 const sc=new T.Scene(),cam=new T.Camera(),q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({vertexShader:CLV,fragmentShader:CLF,depthTest:false,depthWrite:false}));q.frustumCulled=false;sc.add(q);
 let i=0;r.domElement.addEventListener('webglcontextrestored',()=>{i=0;rt.texture.generateMipmaps=false});
 // the texture only becomes usable with its mipmaps, made after the last strip, so half-painted clouds never show
 return{tex:rt.texture,step(){if(i>=N)return;rt.scissor.set(0,i*H/N,W,H/N);if(++i==N)rt.texture.generateMipmaps=true;r.setRenderTarget(rt);r.render(sc,cam);r.setRenderTarget(null)}};
}
const AV='varying vec3 vn;void main(){vn=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const AF='varying vec3 vn;void main(){float i=pow(.66-dot(vn,vec3(0.,0.,1.)),4.);gl_FragColor=vec4(vec3(.3,.75,1.)*i*1.4,1.);}';
/* small satellite: foil-wrapped body, dish and two solar wings with visible cells */
function satellite(){
 const g=new T.Group(),c=document.createElement('canvas');c.width=256;c.height=96;const x=c.getContext('2d');x.fillStyle='#14305e';x.fillRect(0,0,256,96);x.fillStyle='#a9b8c8';for(let i=0;i<=8;i++)x.fillRect(Math.min(254,i*32),0,2,96);for(let i=0;i<=3;i++)x.fillRect(0,Math.min(94,i*32),256,2);
 const t=new T.CanvasTexture(c);t.anisotropy=8;
 const add=(geo,m,a=0,b=0,d=0)=>{const o=new T.Mesh(geo,m);o.position.set(a,b,d);g.add(o);return o},foil=new T.MeshStandardMaterial({color:'#c9a24a',metalness:.8,roughness:.35}),gry=new T.MeshStandardMaterial({color:'#c8ced6',metalness:.5,roughness:.4,side:T.DoubleSide}),pv=new T.MeshStandardMaterial({map:t,metalness:.4,roughness:.35});
 add(new T.BoxGeometry(.016,.022,.016),foil);add(new T.BoxGeometry(.03,.0016,.0016),gry);
 for(const q of[-1,1])add(new T.BoxGeometry(.036,.015,.0008),pv,q*.031);
 add(new T.SphereGeometry(.008,20,8,0,Math.PI*2,0,1.1),gry,0,-.017);
 g.rotation.set(.5,.4,.3);return g}
const SPIN={0:0,1:.1,6:.7};
function initGlobe(){
 const el=$('#gbox'),cv=$('#globe'),r=mkRenderer(cv),sc=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.05,300);cam.position.set(0,0,4.4);
 const tx=genEarth(),tex=c=>{const t=new T.CanvasTexture(c);t.anisotropy=r.capabilities.getMaxAnisotropy();return t};
 const earth=new T.Group();sc.add(earth);
 const eU={day:{value:tex(tx.day)},night:{value:tex(tx.night)},sun:{value:new T.Vector3(1,0,0)},sunW:{value:new T.Vector3(1,0,0)}};
 /* real Earth: NASA Blue Marble (December) by day and Black Marble city lights by night, served from img/.
    The generated textures above stay as a fallback if an image cannot load. */
 {let pend=2;const done=()=>{if(--pend==0)$('#gload').hidden=true},ld=new T.TextureLoader();
  for(const[k,u]of[['day','img/earth-day.jpg'],['night','img/earth-night.jpg']])ld.load(u,t=>{t.anisotropy=r.capabilities.getMaxAnisotropy();eU[k].value.dispose();eU[k].value=t;done()},undefined,done);
  setTimeout(()=>{pend=-1;$('#gload').hidden=true},6000)}
 earth.add(new T.Mesh(new T.SphereGeometry(1,128,96),new T.ShaderMaterial({uniforms:eU,vertexShader:EV,fragmentShader:EF})));
 const cb=cloudBaker(r),cU={map:{value:cb.tex},sun:{value:new T.Vector3(1,0,0)}},cloud=new T.Mesh(new T.SphereGeometry(1.008,128,96),new T.ShaderMaterial({uniforms:cU,vertexShader:EV,fragmentShader:CF,transparent:true,depthWrite:false}));earth.add(cloud);
 sc.add(new T.Mesh(new T.SphereGeometry(1.16,64,48),new T.ShaderMaterial({vertexShader:AV,fragmentShader:AF,side:T.BackSide,blending:T.AdditiveBlending,transparent:true,depthWrite:false})));
 starfield(sc,2200,80,1.6);
 sc.add(new T.AmbientLight('#9cc4d8',.65));const dl=new T.DirectionalLight('#ffffff',1.1);dl.position.set(2,3,5);sc.add(dl);envFor(r,sc);
 const rings=[];for(const[rad,rx,rz,op]of[[1.55,1.15,.3,.22],[1.75,1.35,-.5,.12]]){const m=new T.Mesh(new T.RingGeometry(rad,rad+.004,160),new T.MeshBasicMaterial({color:'#3fe0ff',transparent:true,opacity:op,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}));m.rotation.set(rx,0,rz);sc.add(m);
  const sat=satellite();m.add(sat);rings.push({m,sat,rad,sp:.25+rings.length*.15})}
 /* liftoff: the rocket climbs off its pad, pitches over (east, or south from Vandenberg) and arcs
    up into space, leaving a glowing exhaust trail that fades once it is gone */
 function ascentDir(k,S,g){const n=pos(S.lat,S.lon,1),d=k=='vsfb'?pos(S.lat-.1,S.lon,1):pos(S.lat,S.lon+.1,1);return d.sub(n).applyQuaternion(g.quaternion.clone().invert()).setY(0).normalize()}
 const FLY=18,FADE=3.5,Y=new T.Vector3(0,1,0);
 const path=(f,s,o)=>{const a=.42*(1-Math.pow(1-s,2.2)),th=.55*Math.pow(s,2.4),R_=1+a;return o.set(f.x*Math.sin(th)*R_,Math.cos(th)*R_-1,f.z*Math.sin(th)*R_)};
 const TRV='varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const TRF='uniform float op;varying vec2 vUv;void main(){float a=pow(vUv.x,1.4)*op;vec3 c=mix(vec3(1.,.42,.1),vec3(1.,.95,.8),pow(vUv.x,8.));gl_FragColor=vec4(c*a,1.);}';
 class Arc extends T.Curve{constructor(f,s){super();this.f=f;this.s=s}getPoint(v,o=new T.Vector3()){return path(this.f,v*this.s,o)}}
 const P1=new T.Vector3(),P2=new T.Vector3();
 function flyStep(k,m,dt,t){const F=m.f;F.u+=dt;const s=Math.min(1,Math.pow(F.u/FLY,1.5)),rk=m.rk,ud=rk.userData;
  m.holder.position.set(0,0,0);m.holder.rotation.y=0;m.holder.scale.setScalar(1);
  if(s<1){path(m.dir,s,P1);path(m.dir,Math.min(1,s+.003),P2);rk.position.copy(P1);rk.quaternion.setFromUnitVectors(Y,P2.sub(P1).normalize());
   rk.scale.setScalar(F.sc*(1-.45*s)*(s>.9?(1-s)*10:1));ud.fl.visible=true;for(const f of ud.fl.children)f.scale.y=ud.h*(.35+.5*s)*(f.userData.k||1)*(.85+Math.random()*.3)}
  else{rk.visible=false;F.end=F.end||F.u}
  if(F.tr)F.tr.geometry.dispose();else{F.tr=new T.Mesh(undefined,new T.ShaderMaterial({uniforms:{op:{value:1}},vertexShader:TRV,fragmentShader:TRF,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));m.g.add(F.tr)}
  F.tr.geometry=new T.TubeGeometry(new Arc(m.dir,Math.max(.001,s)),72,.0038,6,false);
  const fo=F.end?1-(F.u-F.end)/FADE:1;F.tr.material.uniforms.op.value=Math.max(0,fo)*.9;
  if(fo<=0){m.g.remove(F.tr);F.tr.geometry.dispose();F.tr.material.dispose();m.f=null;m.pop=0;m.dl=t;m.rid=null;setRk(k)}}
 /* markers */
 const M={},hits=[],up=new T.Vector3(0,1,0),cL=new T.Color('#3fe0ff'),cA=new T.Color('#ffb43a'),cW=new T.Color('#ffffff'),cR=new T.Color('#ff4d3d');let lastLv=-9,ii=0,clock=0;
 const lab=$('#glabels');
 function addSite(k){const S=SITES[k],n=pos(S.lat,S.lon,1),g=new T.Group();g.position.copy(n);g.quaternion.setFromUnitVectors(up,n.clone().normalize());
  const add=m=>{g.add(m);return m},bm=o=>new T.MeshBasicMaterial({color:'#3fe0ff',transparent:true,opacity:o,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false});
  const ring=add(new T.Mesh(new T.RingGeometry(.018,.025,32),bm(.9)));ring.rotation.x=-Math.PI/2;ring.position.y=.002;
  const pulse=add(new T.Mesh(new T.RingGeometry(.022,.026,32),bm(.8)));pulse.rotation.x=-Math.PI/2;pulse.position.y=.002;
  const beam=add(new T.Mesh(new T.CylinderGeometry(.0035,.006,.22,8,1,true),bm(.35)));beam.position.y=.11;
  const holder=add(new T.Group());
  const hit=add(new T.Mesh(new T.SphereGeometry(.06,8,8),new T.MeshBasicMaterial({visible:false})));hit.position.y=.06;hit.userData.k=k;hits.push(hit);
  earth.add(g);
  const b=document.createElement('button');b.className='gl';b.dataset.s=k;b.innerHTML=`<i class="hx"></i><span class="gn">${flag(S.cc)}${esc(S.n)}</span>`;lab.appendChild(b);
  if(hasFlag(S.cc))b.firstChild.style.setProperty('--fl',`url("${flagURL(S.cc)}")`);
  M[k]={g,ring,pulse,beam,holder,b,rk:null,rid:null,pop:0,dl:clock+.4+(clock?0:ii*.12),f:null,last:-99,live:0,dir:ascentDir(k,S,g),ph:ii++*1.7,o:null}}
 lab.addEventListener('click',e=>{const b=e.target.closest('.gl');if(b)select(b.dataset.s)});
 function setRk(k){const m=M[k],nx=upNext(k),s=R[nx.r];if(m.rid==nx.r&&m.rk)return;if(m.rk){m.holder.remove(m.rk);trash(m.rk)}const rk=makeRocket(s),H=.05+.07*Math.sqrt(s.hm/123);rk.scale.setScalar(H/rk.userData.h);m.holder.add(rk);m.rk=rk;m.rid=nx.r;m.H=H}
 /* match the markers to the current schedule: drop sites with no launches left, add new ones, show each site's next rocket */
 function sync(){const on=activeSites().filter(k=>SITES[k].lat!=null&&SITES[k].lon!=null);
  for(const k of Object.keys(M))if(!on.includes(k)){const m=M[k];earth.remove(m.g);trash(m.g);m.b.remove();hits.splice(hits.findIndex(h=>h.userData.k==k),1);delete M[k]}
  for(const k of on){if(!Object.prototype.hasOwnProperty.call(M,k))addSite(k);if(!M[k].f)setRk(k)}
  labels()}
 function labels(){const nx=nextL();for(const k in M){const m=M[k],n=L.filter(l=>l.s==k).length;m.b.querySelector('.hx').textContent=n;m.b.setAttribute('aria-label',`${SITES[k].n}, ${n} launch${n==1?'':'es'}`);m.b.classList.toggle('nx',!!nx&&nx.s==k);m.b.classList.toggle('on',site==k);m.b.setAttribute('aria-pressed',site==k)}}
 sync();
 /* controls */
 let yaw=0,pitch=.38,vy=0,vp=0,spin=RM?0:1,z=4.4,zt=4.4,tgt=null,dragging=false;
 {const s0=sunLocal(Date.now());yaw=Math.atan2(-s0.x,s0.z)+.5}
 const setSpin=v=>{spin=v;for(const b of $$('[data-sp]'))b.setAttribute('aria-pressed',b.dataset.sp==v)};setSpin(spin);
 $$('[data-sp]').forEach(b=>b.addEventListener('click',()=>{setSpin(+b.dataset.sp);tgt=null}));
 $('#zi').addEventListener('click',()=>zt=Math.max(2.3,zt-.6));$('#zo').addEventListener('click',()=>zt=Math.min(6.5,zt+.6));
 const rc=new T.Raycaster();
 dragger(cv,{down:()=>{dragging=true},move:(dx,dy,dt)=>{const k=.0048*(z/4.4);yaw+=dx*k;pitch=Math.max(-1.25,Math.min(1.25,pitch+dy*k));vy=vy*.5+dx*k/dt*.5;vp=vp*.5+dy*k/dt*.5;tgt=null},
  pinch:f=>{zt=Math.max(2.3,Math.min(6.5,zt/f))},
  up:(tap,e)=>{dragging=false;if(!tap)return;const b=cv.getBoundingClientRect();rc.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:-(e.clientY-b.top)/b.height*2+1},cam);const h=rc.intersectObjects(hits)[0];if(h)select(h.object.userData.k)}});
 const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
 function focus(k){if(!M[k])return;const n=pos(SITES[k].lat,SITES[k].lon,1),ty=Math.atan2(-n.x,n.z),tp=Math.atan2(n.y,Math.hypot(n.x,n.z));tgt={y:yaw+wrap(ty-yaw),p:Math.max(-1.25,Math.min(1.25,tp-.12))}}
 function fly(k,t){const m=M[k];if(!m||m.f||!m.rk)return;m.f={u:0,sc:m.rk.scale.x,end:0,tr:null};m.last=t??clock}
 /* a station is live from T-10 min to T+10 min; while the rocket is in that window after T-0 the climb
    replays every 25 s, so a visitor who arrives a few minutes late still sees it leave */
 function liveState(k,now){let st=0;for(const l of L)if(l.s==k&&l.t&&flies(l)){const d=now-l.t;if(d>=0&&d<6e5)return 2;if(d<0&&d>-6e5)st=1}return st}
 const V=new T.Vector3(),Wn=new T.Vector3(),tmpQ=new T.Quaternion();
 function frame(dt,now,t){
  fit(r,cam,el);
  if(!dragging){
   if(tgt){yaw+=(tgt.y-yaw)*Math.min(1,dt*3);pitch+=(tgt.p-pitch)*Math.min(1,dt*3);vy=vp=0}
   else{const base=site?0:SPIN[spin];vy+=(base-vy)*Math.min(1,dt*.9);vp*=Math.pow(.05,dt);yaw+=vy*dt;pitch=Math.max(-1.25,Math.min(1.25,pitch+vp*dt))}}
  earth.rotation.set(pitch,yaw,0);
  z+=(zt-z)*Math.min(1,dt*5);cam.position.z=z;
  cb.step();cloud.rotation.y+=dt*.008;
  const s=sunLocal(Date.now());eU.sun.value.copy(s);earth.updateMatrixWorld();eU.sunW.value.copy(s).applyQuaternion(earth.quaternion);
  tmpQ.setFromAxisAngle(up,-cloud.rotation.y);cU.sun.value.copy(s).applyQuaternion(tmpQ);
  for(const g of rings){g.m.rotation.z+=dt*.03;const a=t*g.sp;g.sat.position.set(Math.cos(a)*g.rad,Math.sin(a)*g.rad,0)}
  const nx=nextL(),W_=r._w,H_=r._h;
  clock=t;const lv=t-lastLv>.5;if(lv)lastLv=t;
  for(const k in M){const m=M[k];if(lv){m.live=liveState(k,Date.now());m.b.classList.toggle('live',m.live>0)}
   const isN=nx&&nx.s==k,on=site==k||hov==k,col=on?cW:m.live?cR:isN?cA:cL;
   if(m.pop<1&&t>m.dl)m.pop=Math.min(1,m.pop+dt*1.4);
   const e=m.pop<1?1+2.7*(m.pop-1)**3+1.7*(m.pop-1)**2:1;
   let lift=.004+(on?.03:0)+Math.sin(t*2+m.ph)*.003;
   if(m.live==2&&!m.f&&!RM&&t-m.last>25&&m.pop>=1)fly(k,t);
   if(m.f)flyStep(k,m,dt,t);
   else{m.holder.position.y+=(lift-m.holder.position.y)*Math.min(1,dt*6);m.holder.scale.setScalar(Math.max(.001,e));m.holder.rotation.y+=dt*.6}
   m.ring.material.color.copy(col);m.beam.material.color.copy(col);m.pulse.material.color.copy(col);
   m.beam.material.opacity=(on?.7:isN?.55:.3)*m.pop;m.beam.scale.y=on?1.4:1;m.beam.position.y=.11*m.beam.scale.y;
   const pp=((t*.7+m.ph)%1);m.pulse.scale.setScalar(1+pp*(isN||on?3.2:1.6));m.pulse.material.opacity=(1-pp)*(isN||on?.9:.4)*m.pop;
   V.set(0,(m.H||.1)+m.holder.position.y+.02,0);m.g.localToWorld(V);Wn.copy(V).normalize();const face=Wn.dot(cam.position.clone().sub(V).normalize());
   const pr=V.clone().project(cam),x=(pr.x+1)/2*W_,y=(1-pr.y)/2*H_;
   m.b.style.transform=`translate(${x.toFixed(1)}px,${(y-6).toFixed(1)}px)`;m.b.style.opacity=face>.15?Math.min(1,(face-.15)*5)*m.pop:0;m.b.style.visibility=face>.15?'visible':'hidden';m.b.style.zIndex=Math.round(face*100);m.b.classList.toggle('hv',hov==k)}
  r.render(sc,cam);
 }
 return{frame,focus,fly,labels,sync,clearT:()=>tgt=null};
}
function select(k){site=k&&site==k?null:k;renderList();if(G){if(site)G.focus(site);else G.clearT()}}

/* ---------- lineup ---------- */
function initLineup(){
 const el=$('#lbox'),cv=$('#row'),r=mkRenderer(cv),sc=new T.Scene(),cam=new T.PerspectiveCamera(40,1,1,6000);
 sc.fog=new T.Fog('#081626',300,1400);
 sc.add(new T.HemisphereLight('#a9d4ff','#1a1410',.42));const dl=new T.DirectionalLight('#ffe9cf',.82);dl.position.set(-60,120,140);sc.add(dl);
 const rim=new T.DirectionalLight('#9cc4e6',.35);rim.position.set(80,40,-120);sc.add(rim);envFor(r,sc);
 starfield(sc,1200,3000,1.4);
 let os=[],row=null,sig='',fi=0,cx=0;
 /* (re)build the row for the current schedule; keeps the selected launch in view */
 function sync(){
  const ns=order.map(l=>l.id+':'+l.r+':'+gone(l)).join();
  if(ns==sig){order.forEach((l,i)=>os[i].l=l);return setFi(fi)}
  const keep=os.length&&os[fi].l.id;sig=ns;if(row){sc.remove(row);trash(row)}
  row=new T.Group();sc.add(row);os=[];let x=0;
  for(const l of order){const s=R[l.r],rk=makeRocket(s),w=Math.max(10,rk.userData.r*2+10);x+=w/2;row.add(rk);os.push({l,s,rk,x,ph:'idle',y:0,v:0,t0:0});x+=w/2}
  const tot=x;for(const o of os){o.x-=tot/2;o.rk.position.x=o.x;if(gone(o.l)){o.ph='done';o.rk.visible=false}}
  platM.map.repeat.set((tot+80)/16,2.5);const plat=new T.Mesh(new T.BoxGeometry(tot+80,3,40),platM);plat.position.y=-1.5;row.add(plat);
  const gh=new T.GridHelper(Math.max(400,tot+400),Math.round(Math.max(400,tot+400)/10),'#1f6f86','#123544');gh.material.transparent=true;gh.material.opacity=.35;gh.position.y=.05;row.add(gh);
  const stripe=new T.Mesh(new T.BoxGeometry(tot+80,.3,.6),stripeM);stripe.position.set(0,.1,20);row.add(stripe);
  let i=os.findIndex(o=>o.l.id==keep);if(i<0)i=os.findIndex(o=>!gone(o.l));setFi(Math.max(0,i));cx=os[fi].x}
 const platM=new T.MeshStandardMaterial({map:cloneTex(grit('slab','#5f6266',1),1),metalness:0,roughness:.92,envMapIntensity:.35}),stripeM=new T.MeshBasicMaterial({color:'#ffb43a'});
 const F=new PS(sc,3000,1),S=new PS(sc,2500,0);
 let free=null,dist=70,ty=30;
 dragger(cv,{down:()=>{free=cx},move:dx=>{free-=dx*dist/r._h*1.1;cx=free},up:()=>{if(free!==null){let b=0;os.forEach((o,i)=>{if(Math.abs(o.x-cx)<Math.abs(os[b].x-cx))b=i});free=null;setFi(b,true)}}});
 function setFi(i,scroll){fi=Math.max(0,Math.min(os.length-1,i));const o=os[fi];
  $('#lhud').innerHTML=`<b>${esc(o.s.n)}</b><span>${flag(SITES[o.l.s].cc)}${esc(o.l.m)} · ≈ ${o.s.hm} m tall</span><a href="#launch-${o.l.id}">Open briefing ▸</a>`;
  $$('.rc').forEach((c,j)=>c.classList.toggle('on',j==fi));if(scroll){const c=$$('.rc')[fi];c&&c.scrollIntoView({behavior:RM?'auto':'smooth',block:'nearest',inline:'center'})}}
 sync();
 function frame(dt,now){fit(r,cam,el,[F,S]);const o=os[fi],h=o.rk.userData.h;
  if(free===null)cx+=(o.x-cx)*Math.min(1,dt*3);dist+=(Math.max(62,h*1.5)-dist)*Math.min(1,dt*2);ty+=(Math.max(14,h*.5)-ty)*Math.min(1,dt*2);
  cam.position.set(cx+dist*.18,ty*.55+6,dist);cam.lookAt(cx,ty,0);
  for(const q of os)stepRocket(q,dt,now,F,S,.35);F.step(dt);S.step(dt);r.render(sc,cam)}
 return{frame,setFi,sync,all:()=>os.forEach((o,i)=>setTimeout(()=>launch(o),i*180)),reset:()=>{os.forEach(resetR);F.clear();S.clear()},launchId:id=>{const o=os.find(o=>o.l.id==id);o&&launch(o)},fi:()=>fi};
}
const renderCards=()=>$('#cards').innerHTML=order.map((l,i)=>`<a class="rc" href="#launch-${l.id}" data-i="${i}"><b>${esc(R[l.r].n)}</b><span>${esc(l.m)}</span>${hasFlag(SITES[l.s].cc)?`<span class="cc">${flag(SITES[l.s].cc)}${esc(FLAGS[SITES[l.s].cc].n)}</span>`:''}<span class="cd" data-cd="${l.id}"></span></a>`).join('');
renderCards();
$('#cards').addEventListener('mouseover',e=>{const c=e.target.closest('.rc');if(c&&LN)LN.setFi(+c.dataset.i)});
$('#cards').addEventListener('focusin',e=>{const c=e.target.closest('.rc');if(c&&LN)LN.setFi(+c.dataset.i)});
$('#pv').addEventListener('click',()=>LN&&LN.setFi(LN.fi()-1,true));
$('#nx').addEventListener('click',()=>LN&&LN.setFi(LN.fi()+1,true));
$('#cards').addEventListener('keydown',e=>{if(!LN)return;if(e.key=='ArrowRight'||e.key=='ArrowLeft'){LN.setFi(LN.fi()+(e.key=='ArrowRight'?1:-1),true);e.preventDefault()}});
$('#all').addEventListener('click',()=>LN&&LN.all());
$('#rst').addEventListener('click',()=>LN&&LN.reset());

/* ---------- pad ---------- */
/* seamless ground textures: fine speckle and stains, with optional slab joints */
function grit(key,base,joint){
 if(TX[key])return TX[key];const N=1024,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,N,N);
 const wrap=(a,b,r,f)=>{for(const u of[-N,0,N])for(const v of[-N,0,N])if(a+u>-r&&a+u<N+r&&b+v>-r&&b+v<N+r)f(a+u,b+v)};
 for(let i=0;i<(joint?60:0);i++){const r=60+hash(i,91)*170,dk=hash(i,92)>.45;wrap(hash(i,93)*N,hash(i,94)*N,r,(a,b)=>{const g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,dk?'rgba(0,0,0,.1)':'rgba(255,255,255,.05)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)})}
 for(let i=0;i<26000;i++){const v=hash(i,95);x.fillStyle=v>.5?`rgba(255,255,255,${(v-.5)*.16})`:`rgba(0,0,0,${v*.34})`;const s=1+hash(i,96)*2;x.fillRect(hash(i,97)*N,hash(i,98)*N,s,s)}
 if(joint){x.fillStyle='rgba(0,0,0,.5)';for(const p of[0,N/2]){x.fillRect(p,0,4,N);x.fillRect(0,p,N,4)}x.fillStyle='rgba(255,255,255,.1)';for(const p of[4,N/2+4]){x.fillRect(p,0,2,N);x.fillRect(0,p,N,2)}}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=16;return TX[key]=t;
}
const cloneTex=(t,n)=>{const o=t.clone();o.repeat.set(n,n);o.needsUpdate=true;return o};
const shade=(o,on=true)=>o.traverse(n=>{if(n.isMesh&&!n.material.transparent&&n.material.type!='MeshBasicMaterial'){n.castShadow=on;n.receiveShadow=on}});
/* steel lattice tower with X-bracing, work decks, a lightning mast and a crew/umbilical arm; made of thin beams */
const glowTex=()=>{if(TX.glow)return TX.glow;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.25,'rgba(255,255,255,.3)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return TX.glow=new T.CanvasTexture(c)};
function tower(h,tx,tw,reach){
 const g=new T.Group(),arm=new T.Group(),UB=GEO.ubox||(GEO.ubox=new T.BoxGeometry(1,1,1)),st=mat2('twr',{color:'#79818b',metalness:.55,roughness:.5}),dk=mat2('twrdeck',{color:'#4c535c',metalness:.5,roughness:.65}),rd=mat2('twrred',{color:'#8f3a32',metalness:.35,roughness:.6});
 const A=new T.Vector3(),B=new T.Vector3(),up=new T.Vector3(0,1,0),t0=Math.max(.07,tw*.045);
 const beam=(to,a,b,t,m=st)=>{A.set(...a);B.set(...b);const o=new T.Mesh(UB,m),L=A.distanceTo(B);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(up,B.sub(A).normalize());o.scale.set(t,L,t);to.add(o)};
 const w=tw/2,cs=[[-w,-w],[w,-w],[w,w],[-w,w]],n=Math.max(6,Math.round(h/tw/1.05)),bh=h/n;
 for(const[x,z]of cs)beam(g,[tx+x,0,z],[tx+x,h,z],t0*2);
 for(let i=0;i<n;i++){const y0=i*bh,y1=y0+bh,m=i%6==5?rd:st;
  cs.forEach(([x,z],j)=>{const[u,v]=cs[(j+1)%4];beam(g,[tx+x,y1,z],[tx+u,y1,v],t0*1.3,m);beam(g,[tx+x,y0,z],[tx+u,y1,v],t0*.75);beam(g,[tx+u,y0,v],[tx+x,y1,z],t0*.75)});
  if(i%2){const d=new T.Mesh(UB,dk);d.position.set(tx,y1,0);d.scale.set(tw*1.16,t0*.6,tw*1.16);g.add(d)}}
 beam(g,[tx,h,0],[tx,h*1.09,0],t0);
 const y=Math.round(n*.8)*bh,aw=tw*.2,ah=tw*.36,x0=tx+w,x1=x0+reach,k=Math.max(2,Math.round(reach/ah));
 for(const z of[-aw,aw])for(const q of[0,ah])beam(arm,[x0,y+q,z],[x1,y+q,z],t0);
 for(let i=0;i<=k;i++){const xx=x0+reach*i/k;for(const z of[-aw,aw]){beam(arm,[xx,y,z],[xx,y+ah,z],t0*.7);if(i<k)beam(arm,[xx,y,z],[xx+reach/k,y+ah,z],t0*.6)}}
 const d=new T.Mesh(UB,dk);d.position.set((x0+x1)/2,y,0);d.scale.set(reach,t0*.5,aw*2);arm.add(d);
 g.add(arm);return{g,arm,top:h*1.09};
}
function initPad(){
 const el=$('#pbox'),cv=$('#pad'),r=mkRenderer(cv),sc=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.5,8000);
 sc.fog=new T.Fog('#0a1626',200,900);
 sc.add(new T.HemisphereLight('#9fc6ff','#20160e',.42));const dl=new T.DirectionalLight('#ffe6cc',.82);dl.position.set(120,160,90);sc.add(dl);
 const rim=new T.DirectionalLight('#9cc4e6',.32);rim.position.set(-120,60,-100);sc.add(rim);
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;dl.castShadow=true;dl.shadow.mapSize.set(2048,2048);dl.shadow.bias=-.0006;dl.shadow.normalBias=.05;envFor(r,sc);
 const glow=new T.PointLight('#ff8a2a',0,260,2);glow.position.set(0,6,0);sc.add(glow);
 starfield(sc,1500,4000,1.5);
 // night sky that meets the ground at the same colour as the haze
 const sky=new T.Mesh(new T.SphereGeometry(5000,32,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float h;void main(){float k=pow(1.-clamp(h,0.,1.),5.);gl_FragColor=vec4(mix(vec3(.010,.018,.040),vec3(.039,.086,.149),k),1.);}'}));sky.renderOrder=-1;sc.add(sky);
 const gt=cloneTex(grit('soil','#2a2c2b'),1500/14),gnd=new T.Mesh(new T.CircleGeometry(1500,64),new T.MeshStandardMaterial({map:gt,metalness:0,roughness:1,envMapIntensity:.25}));gnd.rotation.x=-Math.PI/2;gnd.position.y=-.08;gnd.receiveShadow=true;sc.add(gnd);
 const slab=new T.MeshStandardMaterial({map:cloneTex(grit('slab','#5f6266',1),1),metalness:0,roughness:.92,envMapIntensity:.35}),pitM=new T.MeshStandardMaterial({color:'#0b0c0e',roughness:1,envMapIntensity:0}),edge=new T.MeshStandardMaterial({color:'#b08a1e',metalness:.2,roughness:.7}),clampM=new T.MeshStandardMaterial({color:'#565d66',metalness:.6,roughness:.45});
 const F=new PS(sc,1800,1),S=new PS(sc,1800,0);
 let o=null,grp=null,ang=.6,a0=null,D=100,camY=30,ly=30,shk=0,beacon=null;
 dragger(cv,{move:dx=>{ang-=dx*.006},pinch:()=>{}});
 function set(l){if(grp){sc.remove(grp);trash(grp)}grp=new T.Group();sc.add(grp);F.clear();S.clear();
  const s=R[l.r],rk=makeRocket(s),h=rk.userData.h,rr=rk.userData.r;grp.add(rk);
  // concrete pad, flame trench with painted edges, hold-down clamps, service tower
  const box=(w,hh,d,m,x,y,z)=>{const b=new T.Mesh(new T.BoxGeometry(w,hh,d),m);b.position.set(x,y,z);grp.add(b);return b};
  const tw=Math.max(1.5,Math.min(8,h*.075)),gap=Math.max(.8,h*.045),tx=-(rr+gap+tw/2),PW=(-tx+tw)*2+h*.42,PD=Math.max(PW*.8,rr*6);
  box(PW,.5,PD,slab,0,-.25,0);slab.map.repeat.set(PW/(h*.24),PD/(h*.24));
  const pw=rr*1.7,e=Math.max(.08,h*.003);box(pw,.02,PD,pitM,0,.012,0);for(const q of[-1,1])box(e*2,e,PD,edge,q*(pw/2+e),e/2,0);
  const core=rk.userData.eng.reduce((m,[x,z,er])=>Math.max(m,Math.hypot(x,z)+er),0);
  for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2,c_=box(core*.3,h*.022,core*.42,clampM,Math.sin(a)*core*1.22,h*.011,Math.cos(a)*core*1.22);c_.rotation.y=a}
  const tr=tower(h*.93,tx,tw,gap+(rr-s.d/2)),arm=tr.arm;grp.add(tr.g);
  beacon=new T.Mesh(new T.SphereGeometry(Math.max(.07,h*.0035),12,12),new T.MeshBasicMaterial({color:'#ff4a3a'}));beacon.position.set(tx,tr.top,0);grp.add(beacon);
  const gl=new T.Sprite(new T.SpriteMaterial({map:glowTex(),color:'#ff3a2a',transparent:true,blending:T.AdditiveBlending,depthWrite:false}));gl.scale.setScalar(h*.045);beacon.add(gl);
  shade(grp);const q=h*.85+rr*2,sh=dl.shadow.camera;dl.position.set(h*1.1,h*1.7,h*1.2);dl.target.position.set(0,h*.4,0);dl.target.updateMatrixWorld();Object.assign(sh,{left:-q,right:q,top:q,bottom:-q,near:h*.3,far:h*5});sh.updateProjectionMatrix();
  o={l,s,rk,x:0,ph:'idle',y:0,v:0,t0:0,arm};
  D=h*1.55+4;camY=h*.3+1.5;ly=h*.45;sc.fog.near=D*1.6;sc.fog.far=D*7;
  if(gone(l)){o.ph='done';rk.visible=false}
  return o}
 function frame(dt,now){fit(r,cam,el,[F,S]);if(!o)return;
  if(!RM&&o.ph=='idle')ang+=dt*.06;
  stepRocket(o,dt,now,F,S,1);F.step(dt);S.step(dt);
  o.arm.visible=o.ph=='idle'||o.ph=='done';
  const h=o.rk.userData.h,fy=o.ph=='up'?Math.min(o.y,h*5)+h*.45:h*.45;ly+=(fy-ly)*Math.min(1,dt*2);
  const on=o.ph=='ign'||(o.ph=='up'&&o.y<h*2);glow.intensity=on?2.5+Math.random()*1.5:0;glow.distance=h*4;
  shk=on?h*.004:shk*.9;beacon.visible=((now/600)|0)%2==0;
  const cy=camY+(ly-h*.45)*.6;cam.position.set(Math.sin(ang)*D+(Math.random()-.5)*shk,cy+(Math.random()-.5)*shk,Math.cos(ang)*D);cam.lookAt(0,ly,0);
  r.render(sc,cam)}
 return{frame,set,o:()=>o};
}
let cur=null,timers=[];const ov=$('#ov');
function clearT(){timers.forEach(clearTimeout);timers=[];ov.textContent=''}
function liftoffFX(){ov.textContent='LIFTOFF!';rumble();timers.push(setTimeout(()=>ov.textContent='',2600))}
$('#sim').addEventListener('click',()=>{
 if(!PD)return;const o=PD.o();if(!o)return;if(snd)audio();
 if(o.ph=='done'){resetR(o);$('#sim').textContent='▶ Simulate liftoff';return}
 clearT();$('#sim').disabled=true;
 [3,2,1].forEach((n,i)=>timers.push(setTimeout(()=>{ov.textContent=n;beep(330,.18)},i*900)));
 timers.push(setTimeout(()=>{beep(660,.5);liftoffFX();launch(o)},2700));
 timers.push(setTimeout(()=>{$('#sim').disabled=false;$('#sim').textContent='↺ Reset pad'},7500));
});
$('#sog').addEventListener('click',()=>{if(!cur)return;const k=cur.s;location.hash='#globe';site=null;setTimeout(()=>select(k),50)});
function fillInfo(l){
 const r=R[l.r],S=SITES[l.s];
 $('#dp').textContent=l.p;$('#dm').textContent=`${r.n} · ${l.m}`;$('#df').textContent=r.fact;
 $('#dl').innerHTML=[['Launch site',`${S.n}, ${S.c}`,flag(S.cc)],['Your time',l.t?fLoc(l.t):'NET '+l.net],['UTC',l.t?fUtc(l.t):'Time not set yet'],
  ['Status',STATUS_TXT[stOf(l)]],['Height','≈ '+r.hm+' m']].map(([a,b,pre=''])=>`<dt>${a}</dt><dd>${pre}${esc(b)}</dd>`).join('');
 const w=watchLink(l),wa=$('#watch');wa.href=w.href;wa.textContent=w.txt;$('#wnote').textContent=w.note;
 $('#sog').hidden=S.lat==null||S.lon==null;
}
function openDetail(l){
 cur=l;clearT();fillInfo(l);
 $('#sim').disabled=false;$('#sim').textContent='▶ Simulate liftoff';
 if(T&&DARK){try{if(!PD)PD=initPad();const o=PD.set(l);if(o.ph=='done')$('#sim').textContent='↺ Reset pad'}catch(e){console.error(e)}}
 tick();window.scrollTo(0,0);
}

/* ---------- router + loops ---------- */
let view='globe';
function route(){
 const h=location.hash.slice(1)||'globe';let v='globe';
 if(h=='lineup')v='lineup';else if(h.startsWith('launch-')&&Object.prototype.hasOwnProperty.call(byId,h.slice(7))){v='detail';openDetail(byId[h.slice(7)])}
 if(v!='detail'){clearT();cur=null}
 view=v;for(const s of $$('.view'))s.hidden=s.id!='v-'+v;
 for(const a of $$('.tabs a'))a.setAttribute('aria-current',a.hash=='#'+v||(v=='detail'&&a.hash=='#globe')?'page':'false');
 if(v=='lineup'&&T&&DARK&&!LN){$('#lload').hidden=false;setTimeout(()=>{try{LN=initLineup()}catch(e){console.error(e);$('#lload').textContent='3D view could not start on this device.';return}$('#lload').hidden=true},30)}
}
let prev=Date.now();
function tick(){
 const now=Date.now();let fired=false;
 for(const l of L)if(l.t&&prev<l.t&&now>=l.t&&now-l.t<6e5&&flies(l)){fired=true;LN&&LN.launchId(l.id);G&&G.fly(l.s);if(cur==l&&PD){liftoffFX();launch(PD.o())}}
 prev=now;if(fired&&G)G.labels();
 $('#utc').textContent=new Date(now).toISOString().slice(11,19);
 $('#loc').textContent=new Date(now).toLocaleTimeString([],{hour:'numeric',minute:'2-digit',second:'2-digit'});
 for(const el of $$('[data-cd]')){const c=cd(byId[el.dataset.cd],now);el.textContent=c.txt;el.className='cd '+c.c}
 const nx=nextL();
 if(nx){const c=cd(nx,now);$('#hero').href='#launch-'+nx.id;$('#hcd').textContent=c.txt;$('#hm').textContent=`${nx.m} · ${R[nx.r].n} · ${SITES[nx.s].n}`}
 else{$('#hero').href='#globe';$('#hcd').textContent='--:--:--';$('#hm').textContent='No upcoming launch has a set time yet'}
 if(cur){const d=cd(cur,now);$('#dcd').textContent=d.txt;$('#dcd').className='cd '+d.c}
}
/* Redraw everything after the schedule changes, without resetting the launch the visitor is looking at. */
function renderAll(){
 G&&G.sync();renderList();renderCards();LN&&LN.sync();   // markers first: renderList() relabels them
 if(cur){const old=cur,n=byId[cur.id];if(!n)route();else if(n.r!=old.r||gone(n)!=gone(old))openDetail(n);else{cur=n;fillInfo(n)}}
 else if(location.hash.startsWith('#launch-'))route();
 tick();showFeed();
}
renderList();route();tick();showFeed();setInterval(tick,250);
addEventListener('hashchange',route);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()>=nextAt-1000)load()});
load();
if(!T){$('#gload').textContent='The 3D engine did not load. Check your connection and reload; the schedule still works.'}
else setTimeout(()=>{
 try{initShared();G=initGlobe();renderList()}catch(e){console.error(e);$('#gload').textContent='3D view could not start on this device. The schedule still works.';return}
 let last=performance.now(),t0=last;
 const loop=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-t0)/1000;
  try{if(view=='globe')G.frame(dt,now,t);else if(view=='lineup'&&LN)LN.frame(dt,now);else if(view=='detail'&&PD)PD.frame(dt,now)}catch(e){console.error(e)}
  requestAnimationFrame(loop)};
 requestAnimationFrame(loop);
 if(cur&&!PD)openDetail(cur);
 if(view=='lineup')route();
},40);

/* ---------- holiday decorations: only from Dec 1 to Jan 6 (visitor's local date), so nothing needs removing after the season ---------- */
/* Same ideas as pixel-launch-control (draped C9 bulbs, Santa hat, snowdrift, snowfall), drawn smooth to suit this site. */
{
 const d=new Date();
 if(d.getMonth()==11||(d.getMonth()==0&&d.getDate()<=6)){
  const DPR=Math.min(2,devicePixelRatio||1),cv=(cls)=>{const c=document.createElement('canvas');c.className=cls;c.setAttribute('aria-hidden','true');return c};
  const fit2=(c,w,h)=>{c.width=Math.round(w*DPR);c.height=Math.round(h*DPR);c.style.width=w+'px';c.style.height=h+'px';const g=c.getContext('2d');g.setTransform(DPR,0,0,DPR,0,0);return g};
  // C9 bulbs on a loosely draped wire around the globe frame. Clip points, sag, spacing and tilt vary a little (seeded, so the
  // string hangs the same way every visit). Bulbs stand upright along the top and hang down the sides and bottom. Steady glow, no blinking.
  const box=$('#gbox'),gx=box.parentElement,lc=cv('xlights'),M=24;box.after(lc);gx.classList.add('xmas');
  const COL=[['#ff4a3d','#ffb3a8','#b3241c'],['#ffb52e','#ffe6a0','#c27a10'],['#3fe06a','#b8ffc8','#1f9a3e'],['#4a8cff','#b9d4ff','#2552b8'],['#ff7a2e','#ffc9a0','#b84a12']];
  const bulb=(g,[B,H,S])=>{const gr=g.createLinearGradient(-5,0,5,0);gr.addColorStop(0,H);gr.addColorStop(.35,B);gr.addColorStop(1,S);
   g.fillStyle=gr;g.beginPath();g.moveTo(-4.2,-4);g.bezierCurveTo(-5.6,-8.5,-3.4,-14.5,0,-18.5);g.bezierCurveTo(3.4,-14.5,5.6,-8.5,4.2,-4);g.closePath();g.fill();
   g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(-1.9,-10,.9,3.2,.15,0,Math.PI*2);g.fill();
   const sk=g.createLinearGradient(-3,0,3,0);sk.addColorStop(0,'#3d7a48');sk.addColorStop(1,'#1b3d22');g.fillStyle=sk;g.fillRect(-3,-4.6,6,4.8);
   g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-3,-2.6,6,.8)};
  const drawLights=()=>{if(!box.offsetWidth)return;
   const W=box.offsetWidth+2*M,H=box.offsetHeight+2*M,g=fit2(lc,W,H),e=M+2,bulbs=[];
   // sides: start, end, sag direction, sag depth, bulb "up" angle (0 = upright)
   const SIDES=[[[e,e],[W-e,e],[0,1],3,0],[[W-e,e],[W-e,H-e],[1,0],5,Math.PI],[[W-e,H-e],[e,H-e],[0,1],10,Math.PI],[[e,H-e],[e,e],[-1,0],5,Math.PI]];
   let n0=0;g.lineWidth=1.6;g.strokeStyle='#1f4226';g.lineCap='round';
   SIDES.forEach(([[x0,y0],[x1,y1],[sx,sy],D,up],si)=>{
    const len=Math.hypot(x1-x0,y1-y0),n=Math.max(2,Math.round(len/34)),T=[0];
    for(let k=1;k<n;k++)T.push((k+(hash(k,si+9)-.5)*.5)/n);T.push(1);
    for(let k=0;k<n;k++){const t0=T[k],t1=T[k+1],dd=D*(.6+.8*hash(k,si+3)),at=f=>{const t=t0+(t1-t0)*f,o=dd*Math.sin(Math.PI*f);return[x0+(x1-x0)*t+sx*o,y0+(y1-y0)*t+sy*o]};
     g.beginPath();for(let j=0;j<=24;j++){const[x,y]=at(j/24);j?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();   // wire
     const[bx,by]=at(.5+(hash(k,si+17)-.5)*.3);bulbs.push([bx,by,up+(hash(k,si+29)-.5)*.6,(n0+k)%COL.length])}
    n0+=n});
   for(const[x,y,an,ci]of bulbs){const cx=x-Math.sin(an)*10,cy=y-Math.cos(an)*10,rg=g.createRadialGradient(cx,cy,0,cx,cy,15);   // soft glow around the glass
    rg.addColorStop(0,COL[ci][0]+'55');rg.addColorStop(1,COL[ci][0]+'00');g.fillStyle=rg;g.fillRect(cx-15,cy-15,30,30)}
   for(const[x,y,an,ci]of bulbs){g.save();g.translate(x,y);g.rotate(-an);bulb(g,COL[ci]);g.restore()}
  };
  if(window.ResizeObserver)new ResizeObserver(drawLights).observe(box);else{drawLights();addEventListener('resize',drawLights)}
  // Santa hat on the O of "Orbital"; its tip flops to the left so the rest of the word stays clear (drawn in a 16x12 grid, scaled up)
  const h1=$('h1'),hat=cv('hat');hat.width=128;hat.height=96;const hg=hat.getContext('2d');h1.prepend(hat);hg.scale(8,8);   // size comes from CSS (em), so it scales with the title
  const red=hg.createLinearGradient(3,0,15,0);red.addColorStop(0,'#ff5a4a');red.addColorStop(.4,'#d42a2a');red.addColorStop(1,'#9e1b1b');
  hg.fillStyle=red;hg.beginPath();hg.moveTo(4,9.8);hg.bezierCurveTo(4.2,5,5.2,1.2,8,.5);hg.bezierCurveTo(11.6,-.2,14.6,4,15,9.8);hg.closePath();hg.fill();
  hg.beginPath();hg.moveTo(7.8,.6);hg.quadraticCurveTo(3.2,.6,1.5,5.4);hg.quadraticCurveTo(3.4,3.6,6.8,3.8);hg.closePath();hg.fill();   // floppy tip
  hg.fillStyle='rgba(255,255,255,.18)';hg.beginPath();hg.moveTo(5.4,9);hg.bezierCurveTo(5.4,5.5,6,3,7.4,1.6);hg.lineTo(7.9,2.1);hg.bezierCurveTo(6.8,3.6,6.4,6,6.5,9);hg.fill();
  const fur=(x,y,r)=>{const fg=hg.createRadialGradient(x-r*.3,y-r*.3,0,x,y,r);fg.addColorStop(0,'#ffffff');fg.addColorStop(.7,'#f1f5f9');fg.addColorStop(1,'#c3cfdb');hg.fillStyle=fg;hg.beginPath();hg.arc(x,y,r,0,Math.PI*2);hg.fill()};
  for(let x=2.6;x<=15.4;x+=1.1)fur(x,10.4+(hash(x*10|0,5)-.5)*.3,1.35);
  fur(1.7,6.3,1.5);   // pompom
  // a snowdrift under the title, and gentle snowfall behind the header
  const top=$('.top'),dr=cv('drift'),sc=cv('snow');h1.after(dr);top.prepend(sc);
  let F=[],W=0,H=0,sx=null;
  const drift=()=>{const w=Math.max(24,h1.offsetWidth),g=fit2(dr,w,18),hgt=x=>(10+Math.sin(x*.03)*4.2+Math.sin(x*.0103+2)*2.7)*Math.min(1,x/18,(w-x)/18);
   const gr=g.createLinearGradient(0,0,0,18);gr.addColorStop(0,'#ffffff');gr.addColorStop(.6,'#e4edf5');gr.addColorStop(1,'#b9c9da');
   g.fillStyle=gr;g.beginPath();g.moveTo(0,18);for(let x=0;x<=w;x+=2)g.lineTo(x,18-Math.max(0,hgt(x)));g.lineTo(w,18);g.closePath();g.fill();
   g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1;g.beginPath();for(let x=0;x<=w;x+=2){const y=18-Math.max(0,hgt(x))+.5;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()};
  const draw=()=>{sx.clearRect(0,0,W,H);for(const f of F){sx.fillStyle=f.b?'rgba(255,255,255,.95)':'rgba(214,228,242,.7)';sx.beginPath();sx.arc(f.x+Math.sin(f.p)*3.6,f.y,f.b?2.2:1.3,0,Math.PI*2);sx.fill()}};
  const size=()=>{W=top.clientWidth;H=top.clientHeight;sx=fit2(sc,W,H);
   F=Array.from({length:Math.min(70,Math.round(W*H/900))},()=>({x:Math.random()*W,y:Math.random()*H,v:.18+Math.random()*.48,p:Math.random()*6,b:Math.random()<.25}));
   drift();draw()};
  const fall=()=>{for(const f of F){f.y+=f.v;f.p+=.03;if(f.y>H+4){f.y=-4;f.x=Math.random()*W}}draw();requestAnimationFrame(fall)};
  size();if(!RM)requestAnimationFrame(fall);
  let rz=0;addEventListener('resize',()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(size)});
 }
}
}
