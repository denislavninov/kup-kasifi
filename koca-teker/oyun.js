/* Koca Teker: ekranlar, çizim, ses, kayıt. Fizik fizik.js içinde, modeller model.js içinde. */
{
const T=THREE,PI=Math.PI,$=i=>document.getElementById(i),{min,max,sin,cos,abs,random}=Math,kis=F.kis;
/* ---- simgeler ---- */
const SV=(d,ek='')=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" ${ek}>${d}</svg>`;
const YP='M24 3l6.3 13.4 14.7 1.9-10.8 10.1 2.8 14.6L24 35.8 11 43l2.8-14.6L3 18.3l14.7-1.9z';
const SIM={
 para:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="#ffc814" stroke="#d98a00" stroke-width="4"/><path transform="translate(9.6 9) scale(.6)" d="'+YP+'" fill="#fff3b0"/></svg>',
 yildiz:`<svg viewBox="0 0 48 48"><path d="${YP}" fill="currentColor" stroke="#3b1f6b" stroke-width="2.5" stroke-linejoin="round"/></svg>`,
 ileri:'<svg viewBox="0 0 48 48"><path d="M13 7l27 17-27 17z" fill="currentColor" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/></svg>',
 geri:SV('<path d="M30 8L14 24l16 16"/>','style="stroke-width:7"'),sol:SV('<path d="M31 6L13 24l18 18"/>','style="stroke-width:10"'),sag:SV('<path d="M17 6l18 18-18 18"/>','style="stroke-width:10"'),
 tekrar:SV('<path d="M39 25a15 15 0 1 1-5-12"/><path d="M36 4v10H26"/>'),ev:SV('<path d="M6 24L24 8l18 16M12 21v19h24V21"/>'),dur:SV('<path d="M17 10v28M31 10v28"/>','style="stroke-width:8"'),
 muzik:SV('<path d="M18 36V10l20-4v25"/><circle cx="13" cy="36" r="5" fill="currentColor"/><circle cx="33" cy="31" r="5" fill="currentColor"/>'),
 korna:SV('<path d="M6 19v10h8l16 10V9L14 19z" fill="currentColor"/><path d="M37 16q6 8 0 16"/>'),
 hediye:'<svg viewBox="0 0 48 48"><rect x="6" y="20" width="36" height="24" rx="4" fill="#ff5a1f"/><rect x="3" y="12" width="42" height="11" rx="3" fill="#ff8a3f"/><path d="M20 12h8v32h-8z" fill="#ffd21f"/><path d="M24 12C10 12 10 1 17 3c5 1 7 9 7 9s2-8 7-9c7-2 7 9-7 9z" fill="none" stroke="#ffd21f" stroke-width="4"/></svg>',
 teker:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" fill="none" stroke="#3b1f6b" stroke-width="9"/><circle cx="24" cy="24" r="21" fill="none" stroke="#3b1f6b" stroke-width="5" stroke-dasharray="6 5"/><circle cx="24" cy="24" r="10" fill="#ffd21f"/><circle cx="24" cy="24" r="3.4" fill="#3b1f6b"/></svg>',
 bayrak:'<svg viewBox="0 0 48 48"><path d="M10 44V5" stroke="#3b1f6b" stroke-width="5" stroke-linecap="round"/><path d="M12 6h30v21H12z" fill="#fff" stroke="#3b1f6b" stroke-width="2"/><path d="M12 6h10v7H12zM32 6h10v7H32zM22 13h10v7H22zM12 20h10v7H12zM32 20h10v7H32z" fill="#3b1f6b"/></svg>',
 hedef:'<svg viewBox="0 0 48 48"><path d="M24 2l5 11 11-5-4 12 11 4-11 5 5 11-12-4-5 11-5-11-11 5 4-12L1 24l11-5L7 8l12 4z" fill="#ff5a1f" stroke="#ffd21f" stroke-width="3" stroke-linejoin="round"/></svg>',
 geri2:'<svg viewBox="0 0 48 48"><path d="M17 7L6 18l11 11M8 18h20a12 12 0 0 1 0 24H16" fill="none" stroke="#3b1f6b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 cop:'<svg viewBox="0 0 48 48"><path d="M9 13h30M19 12V7h10v5" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 19h24l-2 24H14z" fill="currentColor"/></svg>',
 goz:'<svg viewBox="0 0 48 48"><path d="M4 24C12 10 36 10 44 24 36 38 12 38 4 24z" fill="#fff" stroke="#3b1f6b" stroke-width="5" stroke-linejoin="round"/><circle cx="24" cy="24" r="7" fill="#3b1f6b"/></svg>',
 kilit:'<svg viewBox="0 0 48 48"><path d="M14 22v-7a10 10 0 0 1 20 0v7" fill="none" stroke="#3b1f6b" stroke-width="5"/><rect x="8" y="21" width="32" height="23" rx="6" fill="#3b1f6b"/><circle cx="24" cy="32" r="4" fill="#ffd21f"/></svg>',
 alev:'<svg viewBox="0 0 48 48"><path d="M26 2c2 10 14 14 14 28a16 16 0 0 1-32 0c0-8 5-11 6-18 4 2 6 6 6 9 4-4 7-10 6-19z" fill="#ffd21f"/><path d="M25 22c1 6 7 8 7 14a8 8 0 0 1-16 0c0-4 3-6 4-9 2 1 3 2 3 4 2-2 3-5 2-9z" fill="#fff"/></svg>',
 gaz:`<svg viewBox="0 0 68 92"><rect x="3" y="3" width="62" height="82" rx="15" fill="#35c24d" stroke="#fff" stroke-width="5"/><rect x="5.5" y="74" width="57" height="9" rx="5" fill="#1d8a33"/><path d="M18 42l16-17 16 17M18 62l16-17 16 17" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 fren:`<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="56" rx="14" fill="#f0303c" stroke="#fff" stroke-width="5"/><rect x="5.5" y="49" width="53" height="8" rx="4" fill="#a8121e"/><path d="M19 21h26M19 35h26" stroke="#fff" stroke-width="8" stroke-linecap="round"/></svg>`};
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=SIM[e.dataset.i]);

/* ---- kayıt ---- */
const KY='kocaTeker';let K={para:0,acik:[0],sec:0,tek:0,g:[],y:[],hed:'',muz:1,pist:{s:0,l:['','',''],t:[10,15,13]}};
try{const q=JSON.parse(localStorage.getItem(KY)||'null');if(q)K=Object.assign(K,q)}catch(e){}
const kaydet=()=>{try{localStorage.setItem(KY,JSON.stringify(K))}catch(e){}document.querySelectorAll('.pr').forEach(e=>e.textContent=K.para)};
const TEKR=['','#2b2b35','#16b8c9','#ff3b6b','#8a4dff','#ffb01f','#ffffff'];
const gun=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};

/* ---- ses ---- */
let A=null,ana,motor,gur;
function sesAc(){if(!A){try{A=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  ana=A.createDynamicsCompressor();const s=A.createGain();s.gain.value=.8;ana.connect(s).connect(A.destination);
  const b=A.createBuffer(1,A.sampleRate,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=random()*2-1;gur=b;
  sesYukle()}
 if(A.state!='running')A.resume()}
const ton=(f,s,tip='triangle',v=.2,f2=f,g=0)=>{if(!A||A.state!='running')return;const t=A.currentTime+g,o=A.createOscillator(),n=A.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+s);n.gain.setValueAtTime(v,t);n.gain.exponentialRampToValueAtTime(.001,t+s);o.connect(n).connect(ana);o.start(t);o.stop(t+s)};
const hisir=(s,v,f,q=1,f2=f)=>{if(!A||A.state!='running')return;const t=A.currentTime,b=A.createBufferSource(),n=A.createGain(),z=A.createBiquadFilter();b.buffer=gur;z.type='lowpass';z.Q.value=q;z.frequency.setValueAtTime(f,t);z.frequency.exponentialRampToValueAtTime(f2,t+s);n.gain.setValueAtTime(v,t);n.gain.exponentialRampToValueAtTime(.001,t+s);b.connect(z).connect(n).connect(ana);b.start(t,random()*.5);b.stop(t+s)};
let pz=0;const SES={para(){const s=performance.now();pz=s-pz2<700?min(pz+1,9):0;pz2=s;ton(880*Math.pow(2,[0,2,4,7,9,12,14,16,19,21][pz]/12),.16,'triangle',.16)},
 kir(){if(cal(random()<.5?'carp1':'carp2',.75,.85+random()*.35))return;hisir(.35,.7,2600,1,300);ton(140,.25,'square',.16,50)},patla(){if(cal('patla',1,.9+random()*.2))return;hisir(.9,1,1400,1,60);ton(90,.7,'sine',.7,28)},in(g){hisir(.18,min(.6,g*.03),500);ton(110,.16,'sine',.35,50)},hiz(){hisir(.7,.4,500,4,5000);ton(220,.5,'sawtooth',.08,880)},
 takla(){[523,659,784,1047].forEach((f,i)=>ton(f,.22,'triangle',.2,f,i*.07))},halka(){[784,988,1318].forEach((f,i)=>ton(f,.3,'triangle',.18,f,i*.06))},korna(){if(cal('korna',.7,K.sec==2?1.25:.9+K.sec*.05))return;for(const f of[233,294,370])ton(f,.55,'sawtooth',.1)},
 dus(){ton(600,.8,'triangle',.25,90)},carp(){if(cal('carp1',.9,.75+random()*.15))return;ton(170,.25,'square',.2,60);hisir(.2,.5,1500)},tik(){ton(620,.07,'triangle',.2,820)},bitti(){[523,523,523,698,880,1047].forEach((f,i)=>ton(f,.35,'triangle',.24,f,[0,.12,.24,.36,.54,.72][i]))},yil(i){ton([784,988,1318][i],.4,'triangle',.28)}};let pz2=0;
/* kayıtlı sesler: ses/ klasöründe. Döngü süreleri ses üretiminden gelir (ses.py) */
const TN={},DON={gosteri:24.61538,yikim:24.40678,motor:1.53846},muz={};
function sesYukle(){for(const a of['motor','carp1','carp2','patla','korna','gosteri','yikim'])fetch('ses/'+a+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject(r.status)).then(b=>new Promise((t,h)=>A.decodeAudioData(b,t,h))).then(b=>{TN[a]=b;if(a=='motor'){const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=b;s.loop=true;s.loopStart=.3;s.loopEnd=.3+DON.motor;f.type='lowpass';f.frequency.value=900;g.gain.value=0;s.connect(f).connect(g).connect(ana);s.start(0,.3);motor={s,f,g}}}).catch(e=>console.warn('ses',a,e))}
const cal=(a,v=1,h=1)=>{if(!A||A.state!='running'||!TN[a])return false;const s=A.createBufferSource(),g=A.createGain();s.buffer=TN[a];s.playbackRate.value=h;g.gain.value=v;s.connect(g).connect(ana);s.start();return true};
// gösteri ve menüde hızlı parça, yıkımda ağır parça; geçişler yumuşak
function muzikAyar(){if(!A||A.state!='running')return;const is=!K.muz?'':O&&O.tur=='arena'?'yikim':'gosteri',sv=ek=='hud'?.42:ek=='ara'?.14:.34;
 for(const a of['gosteri','yikim']){let m=muz[a];if(a==is&&!m&&TN[a]){const s=A.createBufferSource(),g=A.createGain();s.buffer=TN[a];s.loop=true;s.loopStart=.2;s.loopEnd=.2+DON[a];g.gain.value=0;s.connect(g).connect(ana);s.start(0,.05);m=muz[a]={s,g}}
  if(m){const h=a==is?sv:0;m.g.gain.value+=(h-m.g.gain.value)*.06;if(!h&&m.g.gain.value<.004){m.s.stop();muz[a]=null}}}}
function motorAyar(k,calis){if(!motor)return;const v=abs(k.v),V=[0,10,19,29,47];let i=0;while(i<3&&v>V[i+1])i++;const t=(v-V[i])/(V[i+1]-V[i]);
 let d=.72+(i?.28:0)+t*(i?.85:1.05);if(!k.yerde)d=2.25;if(!G.gaz&&k.yerde)d*=.86;if(k.nitroAcik||k.hizT>0)d*=1.16;
 const p=motor.s.playbackRate;p.value+=(d-p.value)*.14;motor.f.frequency.value+=((G.gaz?1500+v*80:620)-motor.f.frequency.value)*.15;motor.g.gain.value+=((calis?(G.gaz?.4:.24):0)-motor.g.gain.value)*.1}

/* ---- çizici ---- */
const R=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
let oran=min(devicePixelRatio||1,1.75);const kam=new T.PerspectiveCamera(60,1,.5,1400);
// Ana Ekran'dan açılan iPad uygulamasında sayfa durum çubuğu kadar kısa ölçülüyor, altta boş şerit kalıyor: ekranın gerçek boyunu kullan
const tamBoy=()=>{const w=innerWidth,h=innerHeight;if(!(navigator.standalone||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches))return h;const a=min(screen.width,screen.height),b=max(screen.width,screen.height),s=w>h?a:b;return abs(w-(w>h?b:a))<2&&s>h&&s-h<70?s:h};let boyH=0;
function boyut(){boyH=tamBoy();document.documentElement.style.setProperty('--h',boyH+'px');R.setPixelRatio(oran);R.setSize(innerWidth,boyH,false);kam.aspect=innerWidth/boyH;kam.updateProjectionMatrix()}
addEventListener('resize',boyut);boyut();
$('c').addEventListener('webglcontextlost',e=>{e.preventDefault();kaydet();setTimeout(()=>location.reload(),300)});
// yansıma: basit gökyüzü odası
const env=(()=>{const s=new T.Scene(),p=new T.PMREMGenerator(R);s.add(new T.Mesh(new T.SphereGeometry(50,24,16),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){vec3 c=mix(vec3(.95,.97,1.),vec3(.25,.55,.95),smoothstep(0.,.7,p.y));c=mix(c,vec3(.35,.3,.3),smoothstep(0.02,-.12,p.y));c+=vec3(5.)*smoothstep(.93,.98,dot(p,normalize(vec3(.4,.8,.45))));gl_FragColor=vec4(c,1.);}'})));const t=p.fromScene(s,.02).texture;p.dispose();return t})();

/* ---- temalar: gök üst, ufuk, deniz, yol a, yol b, kenar ---- */
const TEMA=[['#1f8fe8','#c9f0ff','#18b5c9','#ffcf1a','#5a4fcf','#ff6a2a'],['#2aa0f0','#e6f8ff','#1a9fd0','#1f7fe0','#ff3355','#ffb52e'],['#ff8a4a','#ffe3b0','#e0705a','#3b3f6b','#ffd21f','#ff4b5c'],['#6a4df0','#ffc9ef','#8a5cf0','#ff5fa8','#fff0fa','#36d6e8'],['#19b3a6','#e2fff0','#12a08a','#ffffff','#27b35a','#ff7a1a'],['#1d2b7a','#ff9a8a','#2a2a7a','#ff7a1a','#2d2a5a','#ffe14a'],['#3fb4ff','#fff4c2','#35c9e0','#9a5cff','#ffe14a','#ff4b8a'],['#0f7bd8','#bff3ff','#0aa3b8','#ff4b3b','#fff3e0','#1f4fd0'],['#ff5f8f','#ffe6c0','#c94a90','#22c3d6','#ffffff','#8a3df0'],['#12123a','#7a4df0','#1c1450','#ffcf1a','#ff3b6b','#36e0e8'],
 ['#12a0d8','#e6fff0','#0fb8a0','#8a3df0','#c8f03a','#ff7a1a'],['#3a0f2a','#ff8a3a','#7a1f1a','#2a2a33','#ff5a1f','#ffc400'],['#2a7ae0','#e8f8ff','#8ad0f0','#e8f6ff','#2a8fe8','#ff3b6b'],['#ff8ac0','#fff0d8','#ff9ac8','#ff4fa0','#ffffff','#3ad0c0'],['#e86a1a','#ffe08a','#c85a2a','#2f8a4a','#ffe9a8','#d02a3a'],['#0f5ac8','#a8ffe0','#0a8a7a','#ffd21f','#ff4b3b','#ffffff']];
const ALAN={kum:['#3aa5ee','#ffe9c0','#e0a55a','#c4823c'],kar:['#3f9fe8','#e2f4ff','#cfe3f5','#8fbce0'],hurda:['#ff9a5a','#ffe0b8','#9a8a80','#7a6a66'],gece:['#0d1440','#4a3fb0','#5a6ad0','#3f4bb0'],orman:['#3aa0e8','#dcf6d4','#6fae4a','#4a8a3a'],seker:['#ff7ab8','#ffe6f4','#ffb0d4','#ff86bc'],buz:['#1a5ab8','#c8eeff','#a0d2f0','#5aa4dc'],lav:['#2a0a14','#ff6a2a','#5a322e','#8a3018'],kral:['#12062a','#a0206a','#4a3a72','#6a4a98'],ay:['#05061a','#2a2560','#b9b6c9','#8d89a6']};

function gokKur(S,ust,ufuk,geceMi){const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color(ust)},b:{value:new T.Color(ufuk)},g:{value:geceMi?1:0}},
  vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 a,b;uniform float g;varying vec3 p;float h(vec3 q){return fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5);}void main(){vec3 q=normalize(p);vec3 c=mix(b,a,smoothstep(-.02,.62,q.y));float s=dot(q,normalize(vec3(.35,.5,.79)));c+=vec3(1.,.9,.6)*(smoothstep(.994,.997,s)*.9+pow(max(s,0.),24.)*.28)*(1.-g);vec3 k=floor(q*260.);c+=vec3(step(.9965,h(k)))*g*smoothstep(.05,.4,q.y);gl_FragColor=vec4(c,1.);\n#include <encodings_fragment>\n}'});
 const g=new T.Mesh(new T.SphereGeometry(900,32,20),m);g.frustumCulled=false;g.renderOrder=-1;S.add(g);return g}
let golge=true;function isikKur(S,gece){S.add(new T.HemisphereLight(gece?'#9a9cff':'#e6f6ff',gece?'#4a3a80':'#c9a98a',gece?.5:.42));const g=new T.DirectionalLight(gece?'#d5d8ff':'#fff1d0',gece?.95:1.25);g.castShadow=golge;g.shadow.mapSize.set(1024,1024);const c=g.shadow.camera;c.left=c.bottom=-26;c.right=c.top=26;c.near=1;c.far=130;g.shadow.bias=-.0006;g.shadow.normalBias=.05;S.add(g,g.target);S.environment=env;return g}
const gunes=(g,x,y,z)=>{g.position.set(x+22,y+50,z+26);g.target.position.set(x,y,z)};

/* yol ağı */
const pur=MD.doku(64,256,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);for(let i=0;i<260;i++){x.fillStyle=`rgba(0,0,0,${random()*.07})`;x.fillRect(random()*w,0,1+random()*1.4,h)}},1);
function yolCiz(Y,tm){const P=Y.P,ps=[],ns=[],cs=[],us=[],c=h=>new T.Color(h),A_=c(tm[3]),B_=c(tm[4]),C_=c(tm[5]),W_=c('#ffffff'),K_=c('#20202a'),D_=c(tm[5]).lerp(c('#ffffff'),.25);
 const q=(b,a,e,d,r)=>{const u=b.clone().sub(a),v=d.clone().sub(a),n=u.cross(v).normalize();for(const[t,uu,vv]of[[a,0,0],[b,1,0],[d,0,1],[b,1,0],[e,1,1],[d,0,1]]){ps.push(t.x,t.y,t.z);ns.push(n.x,n.y,n.z);cs.push(r.r,r.g,r.b);us.push(uu,vv*.02)}};
 const kes=(p,d,y,w)=>new T.Vector3(p.x-cos(p.h)*(d*(w||1)),p.y+y,p.z+sin(p.h)*d*(w||1));
 const dilim=(ka,kb,r,w)=>{ // ka/kb: kesit -> nokta
  const k=w/2; q(ka(k,0),ka(-k,0),kb(k,0),kb(-k,0),r);q(ka(-k-.7,-1),ka(k+.7,-1),kb(-k-.7,-1),kb(k+.7,-1),D_);
  for(const s of[-1,1]){const f=(a,b,c1,d)=>s>0?q(a,b,c1,d,C_):q(b,a,d,c1,C_);
   f(ka(s*(k+.7),.65),ka(s*k,.65),kb(s*(k+.7),.65),kb(s*k,.65));f(ka(s*k,.65),ka(s*k,0),kb(s*k,.65),kb(s*k,0));f(ka(s*(k+.7),-1),ka(s*(k+.7),.65),kb(s*(k+.7),-1),kb(s*(k+.7),.65))}};
 for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];if(a.sec!=b.sec)continue;
  let r=a.k=='rampa'?(Math.floor(i/2)%2?W_:C_):Math.floor(a.s/6)%2?A_:B_;
  const alcak=!a.kor;dilim((d,y)=>kes(a,d,alcak&&y>0?.1:y),(d,y)=>kes(b,d,alcak&&y>0?.1:y),r,a.w);
  if(i>=Y.bitis&&i<Y.bitis+4)for(let u=0;u<14;u++)q(...[[a,u+1],[a,u],[b,u+1],[b,u]].map(([p,e])=>kes(p,(e/14-.5)*a.w,.04)),(u+i)%2?W_:K_);
  // ön ve arka yüz
  for(const[p,y]of[[a,i==0||P[i-1].sec!=a.sec?-1:0],[b,i+2>=P.length||P[i+2].sec!=b.sec?1:0]])if(y){const k=p.w/2+.7;const u=[kes(p,-k,-1),kes(p,k,-1),kes(p,-k,0),kes(p,k,0)];y>0?q(u[0],u[1],u[2],u[3],C_):q(u[1],u[0],u[3],u[2],C_)}}
 for(const d of Y.D){const n=56,nokta=(j)=>(l,y)=>{const a=j/n*2*PI,p=F.donguKonum(d,a,0);return new T.Vector3(p.x-cos(d.h)*l-sin(d.h)*sin(a)*y,p.y+cos(a)*y,p.z+sin(d.h)*l-cos(d.h)*sin(a)*y)};
  for(let j=0;j<n;j++)dilim(nokta(j),nokta(j+1),Math.floor(j/4)%2?A_:W_,d.w)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setAttribute('normal',new T.Float32BufferAttribute(ns,3));g.setAttribute('color',new T.Float32BufferAttribute(cs,3));g.setAttribute('uv',new T.Float32BufferAttribute(us,2));
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,map:pur,roughness:.55,envMapIntensity:.55}));m.receiveShadow=true;return m}

/* ---- parçacıklar ve uçan parçalar ---- */
const PN=420,pg=new T.BufferGeometry(),pP=new Float32Array(PN*3),pC=new Float32Array(PN*4),pB=new Float32Array(PN),pv=[];let pi_=0;
for(const[a,b,n]of[['position',pP,3],['renk',pC,4],['boy',pB,1]])pg.setAttribute(a,new T.BufferAttribute(b,n).setUsage(T.DynamicDrawUsage));for(let i=0;i<PN;i++)pv.push({o:0});
const pM=new T.Points(pg,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{h:{value:800}},vertexShader:'attribute vec4 renk;attribute float boy;varying vec4 c;uniform float h;void main(){c=renk;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=boy*h/max(1.,-p.z);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec4 c;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(c.rgb,c.a*smoothstep(.5,.1,d)*.85);\n#include <encodings_fragment>\n}'}));pM.frustumCulled=false;
const _c=new T.Color();
function toz(x,y,z,vx,vy,vz,renk,boy,om,yc=0){const i=pi_=(pi_+1)%PN;Object.assign(pv[i],{x,y,z,vx,vy,vz,boy,o:om,om,yc});_c.set(renk);pC[i*4]=_c.r;pC[i*4+1]=_c.g;pC[i*4+2]=_c.b}
function tozAdim(dt){for(let i=0;i<PN;i++){const p=pv[i];if(p.o<=0){pB[i]=0;continue}p.o-=dt;p.vy-=p.yc*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;pP[i*3]=p.x;pP[i*3+1]=p.y;pP[i*3+2]=p.z;const t=max(0,p.o/p.om);pC[i*4+3]=min(1,t*1.6);pB[i]=p.boy*(1.5-t*.5)}for(const a of['position','renk','boy'])pg.attributes[a].needsUpdate=true}
const sac=(n,x,y,z,hz,rk,boy,om,yc)=>{for(let i=0;i<n;i++){const a=random()*2*PI,u=random()*1.4,v=hz*(.4+random()*.6);toz(x,y,z,cos(a)*cos(u)*v,sin(u)*v,sin(a)*cos(u)*v,Array.isArray(rk)?rk[random()*rk.length|0]:rk,boy*(.6+random()*.7),om*(.6+random()*.5),yc)}};
const KONF=['#ff4b5c','#ffd21f','#3fcf5a','#29a8ff','#9a5cff','#ffffff'];
let ucan=[];
function firlat(m,x,y,z,vx,vy,vz,om=3.2){m.position.set(x,y,z);O.S.add(m);ucan.push({m,vx,vy,vz,a:random()*8-4,b:random()*8-4,c:random()*6-3,o:om});if(ucan.length>70){const q=ucan.shift();O.S.remove(q.m)}}
function ucanAdim(dt){const yc=O.D.yc||24;ucan=ucan.filter(u=>{u.o-=dt;u.vy-=yc*dt;const p=u.m.position;p.x+=u.vx*dt;p.y+=u.vy*dt;p.z+=u.vz*dt;u.m.rotation.x+=u.a*dt;u.m.rotation.y+=u.b*dt;u.m.rotation.z+=u.c*dt;
  if(O.D.tur=='arena'){const y=F.arenaYer(O.D,p.x,p.z).y+.4;if(p.y<y){p.y=y;u.vy=abs(u.vy)*.42;u.vx*=.7;u.vz*=.7;u.a*=.6;u.b*=.6;u.c*=.6}}
  if(u.o<.5)u.m.scale.setScalar(max(.01,u.o*2)*(u.s||1));if(u.o<=0){O.S.remove(u.m);return false}return true})}
const pKut=new T.BoxGeometry(1,1,1);const parca=(x,y,z,n,rk,hz,hh=0,boy=.5,yon=0)=>{for(let i=0;i<n;i++){const m=new T.Mesh(pKut,MD.boya(rk[i%rk.length])),s=boy*(.5+random());m.scale.set(s,s*(.3+random()*.7),s*(.5+random()));const u={};firlat(m,x+random()*2-1,y+random()*1.5,z+random()*2-1,sin(yon)*hh+(random()-.5)*hz,5+random()*hz*.8,cos(yon)*hh+(random()-.5)*hz,2+random());ucan[ucan.length-1].s=s}};

/* ---- sahneler ---- */
let O=null,ek='',mod='gosteri',no=0; // O: etkin sahne {S,D,kg,...}
function temizle(){if(!O)return;O.S.traverse(o=>{if(o.isMesh&&o.userData.tek){o.geometry.dispose()}if(o.isInstancedMesh)o.dispose()});O.S.remove(pM);if(kam.far!=1400){kam.far=1400;kam.updateProjectionMatrix()}ucan=[];for(const p of pv)p.o=0;O=null}
const kamyonum=()=>MD.kamyonKur(MD.MODEL[K.sec],TEKR[K.tek]||null);
function manzara(S,x,z,uz,tabanY,rs){const r=F.rasgele(rs),b=[['#ff4b5c','#ffd21f'],['#29a8ff','#ffffff'],['#3fcf5a','#fff36b'],['#9a5cff','#ff7ac6']];const L=[];
 for(let i=0;i<Math.ceil(uz/55)+6;i++){const g=MD.NES.bulut().clone(),a=r()*2*PI,s=1.2+r()*2;L.push({g,s,t:r(),y:tabanY-34+r()*60,d:(60+r()*190)*(r()<.5?-1:1)})}
 for(let i=0;i<Math.ceil(uz/120)+4;i++){const q=b[i%4],g=MD.NES.balon(q[0],q[1]).clone();L.push({g,s:1.4+r()*1.8,t:r(),y:tabanY+4+r()*50,d:(38+r()*110)*(r()<.5?-1:1),bal:1})}
 return L}

function gosteriSahne(n,lv){lv=lv||F.GOSTERI[n];const D=F.dunya('gosteri',n,lv),S=new T.Scene(),tm=TEMA[lv.tema],gece=lv.tema==9,P=D.yol.P;S.fog=new T.Fog(tm[1],150,720);
 const gok=gokKur(S,tm[0],tm[1],gece),g=isikKur(S,gece),yol=yolCiz(D.yol,tm);yol.userData.tek=1;S.add(yol);
 let en=1e9;for(const p of P)en=min(en,p.y);const dn=new T.Mesh(new T.CircleGeometry(1000,48),new T.MeshStandardMaterial({color:tm[2],roughness:.35,metalness:.1,envMapIntensity:.7}));dn.rotation.x=-PI/2;dn.userData.tek=1;dn.position.y=en-46;S.add(dn);
 // ayaklar
 const Y=new MD.Yap(),b1=MD.boya(tm[5]),b2=MD.boya('#ffffff');for(let i=16;i<P.length;i+=36){const p=P[i],h=p.y-en+46;if(lv.pist&&P.some((q,j)=>abs(j-i)>30&&q.y<p.y&&(q.x-p.x)**2+(q.z-p.z)**2<280))continue;for(const s of[-1,1]){const x=p.x-cos(p.h)*s*(p.w/2-1),z=p.z+sin(p.h)*s*(p.w/2-1);Y.ek(MD.sil(.55,.9,h,10),b2,x,p.y-h/2-1,z);for(let k=0;k<4;k++)Y.ek(MD.sil(.8,.84,2.4,10),b1,x,p.y-4-k*9,z)}}
 // alttaki adacıklar
 const r=F.rasgele(n+5),yes=MD.M('#4fc25a',{roughness:.9}),kum=MD.M('#ffe2a0',{roughness:.9}),agac=MD.M('#2f9e52',{roughness:.9}),gov=MD.M('#a8683a');for(let i=0;i<P.length/45;i++){const p=P[lv.pist?min(P.length-1,i*45+(r()*45|0)):r()*P.length|0],d=(50+r()*150)*(r()<.5?-1:1),x=p.x-cos(p.h)*d,z=p.z+sin(p.h)*d,q=12+r()*18,y=en-46;if(!gece){Y.ek(MD.sil(q,q*1.15,2.5,18),kum,x,y,z);Y.ek(MD.kure(q*.86,16),yes,x,y+.6,z,0,0,0,1,.35,1);for(let k=0;k<6;k++){const a=r()*6.3,m=q*.55*r();Y.ek(MD.sil(.5,.7,5,6),gov,x+cos(a)*m,y+q*.28+2,z+sin(a)*m);Y.ek(MD.koni(3,7,8),agac,x+cos(a)*m,y+q*.28+6.5,z+sin(a)*m)}}}
 const yy=Y.bitir();yy.traverse(o=>{o.castShadow=false;o.userData.tek=1});S.add(yy);
 let M=manzara(S,0,0,lv.pist?3600:P.length,0,n+3);if(lv.pist)M=M.filter(m=>m.t*3600<P.length);for(const m of M){const p=P[lv.pist?m.t*3600|0:m.t*(P.length-1)|0];m.g.position.set(p.x-cos(p.h)*m.d,p.y+m.y,p.z+sin(p.h)*m.d);m.g.scale.setScalar(m.s);m.y0=m.g.position.y;S.add(m.g)}
 const tak=(i,w,...a)=>{const q=MD.NES.tak(...a,w),p=P[i];q.position.set(p.x,p.y,p.z);q.rotation.y=p.h;S.add(q)};tak(D.yol.basla+12,P[20].w,'KOCA TEKER','#ffffff','#ffd21f');tak(D.yol.bitis+1,P[D.yol.bitis].w,lv.sonsuz?'DEVAM!':'BİTİŞ',lv.sonsuz?'#19c8ff':'#111111','#ffffff');
 // paralar tek seferde, ötekiler ayrı
 const pr=D.yol.N.filter(o=>o.t=='para'),pm=new T.InstancedMesh(MD.NES.para(),MD.NES.paraM(),pr.length);pm.frustumCulled=false;S.add(pm);const ng=new Map();
 for(const o of D.yol.N){if(o.t=='para')continue;const w=P[o.i].w;let q;if(o.t=='top'){q=new T.Group();q.add(MD.NES.kopru(w));const t=MD.NES.top().clone();t.name='top';q.add(t)}else if(o.t=='kol'){q=new T.Group();q.add(MD.NES.kolA().clone());const t=MD.NES.kol(Math.round(w*2)/2).clone();t.name='kol';q.add(t)}else q=(o.t=='araba'?MD.NES.araba(['#6f95a8','#b98a2e','#7d8f52'][o.no%3]):MD.NES[o.t]()).clone();
  q.position.set(o.x,o.y+(o.kat||0)*2.1,o.z);q.rotation.y=o.h+(o.t=='araba'?(o.no%3-1)*.5+PI/2:0);const e=P[min(P.length-1,o.i+1)],f=P[o.i-1];if(o.t=='ok'&&e&&f)q.rotation.x=-Math.atan((e.y-f.y)/2),q.rotation.order='YXZ';S.add(q);ng.set(o,q)}
 const kg=kamyonum();S.add(kg.G,pM);return{S,D,g,gok,dn,kg,pr,pm,ng,M,tur:'yol',tm}}

function yikimSahne(n){const D=F.dunya('yikim',n),S=new T.Scene(),lv=F.YIKIM[n],c=ALAN[lv.tema],gece=['gece','ay','lav','kral'].includes(lv.tema);S.fog=new T.Fog(c[1],160,700);
 const gok=gokKur(S,c[0],c[1],gece),g=isikKur(S,gece),r=lv.r;
 const gg=new T.RingGeometry(.01,r+1,96,46),p=gg.attributes.position,cl=[],a=new T.Color(c[2]),b=new T.Color(c[3]),w=new T.Color('#ffd21f'),t=new T.Color();for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getY(i),y=F.arenaYer(D,x,z).y;p.setXYZ(i,x,y,-z*-1);const m=Math.hypot(x,z);t.copy(a).lerp(b,.25+.25*sin(x*.35)*cos(z*.3)+.2*sin(x*.9+z*.7)*.5);if(y>.15)t.lerp(w,Math.floor(y/1.1)%2?.55:.12);if(abs(m-9)<.6||abs(m-r*.82)<.7)t.set('#ffffff').lerp(a,.25);cl.push(t.r,t.g,t.b)}
 gg.setAttribute('color',new T.Float32BufferAttribute(cl,3));gg.index.array.reverse();gg.computeVertexNormals();const yer=new T.Mesh(gg,new T.MeshStandardMaterial({vertexColors:true,roughness:.95,envMapIntensity:.4}));yer.receiveShadow=true;yer.userData.tek=1;S.add(yer);
 // duvar, tribün, seyirciler
 const Y=new MD.Yap(),N=44;for(let i=0;i<N;i++){const A=i/N*2*PI,x=sin(A)*(r+1),z=cos(A)*(r+1);Y.ek(MD.yuvKutu(2*PI*(r+1)/N-.2,2.6,1.4,.2),MD.boya(i%2?'#ffffff':'#ff4b5c'),x,1.1,z,0,A)}
 for(let k=0;k<5;k++){const q=new T.CylinderGeometry(r+6+k*3.2,r+6+k*3.2,2.4,64,1,true);Y.ek(q,MD.M(k%2?'#6a5acf':'#8a7ae8',{side:T.DoubleSide,roughness:.9}),0,2.4+k*2.2,0);Y.ek(new T.RingGeometry(r+2.8+k*3.2,r+6+k*3.2,64,1),MD.M('#57489f',{side:T.DoubleSide,roughness:.9}),0,1.3+k*2.2,0,-PI/2)}
 for(let i=0;i<8;i++){const A=i/8*2*PI,x=sin(A)*(r+21),z=cos(A)*(r+21);Y.ek(MD.sil(.5,.7,30,10),MD.boya('#ffffff'),x,15,z);Y.ek(MD.kutu(7,3.6,.8),MD.isik(gece?'#fffbe0':'#dff4ff'),x,30,z,0,A);Y.ek(MD.koni(1.6,4.5,4),MD.boya(KONF[i%5]),x,33.5,z)}
 const yy=Y.bitir(false);yy.children.forEach(o=>{o.userData.tek=1;o.receiveShadow=o.material.side!=T.DoubleSide});S.add(yy);
 const sy=[];for(const f of[0,1]){const m=new T.InstancedMesh(new T.CapsuleGeometry(.62,.8,3,8),new T.MeshLambertMaterial({color:'#fff'}),230),q=new T.Matrix4();for(let i=0;i<230;i++){const k=random()*5|0,A=random()*2*PI,u=r+4.2+k*3.2;q.makeTranslation(sin(A)*u,2.3+k*2.2,cos(A)*u);m.setMatrixAt(i,q);m.setColorAt(i,_c.set(KONF[random()*6|0]))}m.frustumCulled=false;S.add(m);sy.push(m)}
 const M=manzara(S,0,0,300,0,n+9);for(const m of M){const A=m.t*2*PI;m.g.position.set(sin(A)*(r+70+abs(m.d)),m.bal?40+m.y*.6:34+abs(m.y),cos(A)*(r+70+abs(m.d)));m.g.scale.setScalar(m.s);m.y0=m.g.position.y;if(lv.tema!='ay'||m.bal)S.add(m.g)}
 const ng=new Map();for(const o of D.N){const q=(o.t=='kutu'?MD.NES.yigin():o.t=='araba'?MD.NES.araba(['#6f95a8','#b98a2e','#7d8f52','#a04048'][o.no%4]):MD.NES[o.t]()).clone();q.position.set(o.x,F.arenaYer(D,o.x,o.z).y,o.z);q.rotation.y=o.h;S.add(q);ng.set(o,q)}
 const rk=D.rak.map(q=>{const k=MD.kamyonKur(MD.rakipM(q.dev?'#ffc400':['#ff2a4a','#19c8ff','#a6f01f','#ff8a12','#c04cff'][q.no%5]));S.add(k.G);const c=[];if(q.dev)k.G.scale.setScalar(1.9);for(let i=0;i<q.can;i++){const m=new T.Mesh(new T.SphereGeometry(q.dev?.2:.28,10,8),MD.isik('#ff3b50'));m.position.set((i-(q.can-1)/2)*(q.dev?.48:.8),5.9,0);k.G.add(m);c.push(m)}k.can=c;return k});
 const ok=new MD.Yap().ek(MD.koni(.75,1.5,4),MD.isik('#ffd21f'),0,0,1.1,PI/2).ek(MD.kutu(.5,.4,1.5),MD.isik('#ffd21f'),0,0,-.3).bitir(false);S.add(ok);
 const kg=kamyonum();S.add(kg.G,pM);return{S,D,g,gok,kg,ng,M,rk,ok,sy,tur:'arena',tm:['','','',c[2],'','']}}

// ana menü ve garaj sahnesi: bulutların üstünde dönen sahne
function menuSahne(){const S=new T.Scene();S.fog=new T.Fog('#7a2a5a',60,420);const gok=gokKur(S,'#0d0630','#8a2a6a',true),g=isikKur(S);g.intensity=1.5;gunes(g,0,0,0);
 const Y=new MD.Yap(),koyu=MD.M('#1a1a20',{roughness:.45,metalness:.6}),tur=MD.isik('#ff6a12');
 const sacD=MD.doku(512,512,(x)=>{x.fillStyle='#2b2c33';x.fillRect(0,0,512,512);for(let a=0;a<16;a++)for(let b=0;b<16;b++){x.save();x.translate(a*32+16,b*32+16);x.rotate((a+b)%2?PI/4:-PI/4);x.fillStyle='#17181c';x.fillRect(-10,-2,20,6);x.fillStyle='#50525c';x.fillRect(-10,-3,20,4);x.restore()}},1);sacD.repeat.set(3,3);
 const zem=new T.Mesh(new T.CircleGeometry(5.6,56),new T.MeshStandardMaterial({map:sacD,roughness:.38,metalness:.7}));zem.rotation.x=-PI/2;zem.position.y=.02;zem.receiveShadow=true;zem.userData.tek=1;S.add(zem);
 Y.ek(MD.sil(5.9,6.2,.8,56),koyu,0,-.42,0);Y.ek(new T.TorusGeometry(5.75,.09,10,72),tur,0,.02,0,PI/2);Y.ek(new T.TorusGeometry(6.15,.05,8,72),tur,0,-.5,0,PI/2);
 // arena zemini, tribün ve ışık kuleleri
 Y.ek(MD.sil(70,70,.4,48),MD.M('#4a2a22',{roughness:.95}),0,-1.1,0);
 for(let k=0;k<6;k++)Y.ek(new T.CylinderGeometry(46+k*4,46+k*4,3,64,1,true),MD.M(k%2?'#2a1a48':'#38245e',{side:T.DoubleSide,roughness:.9}),0,.8+k*2.6,0);
 for(let i=0;i<9;i++){const a=i/9*2*PI+.35,x=sin(a)*44,z=-cos(a)*44;Y.ek(MD.sil(.35,.5,26,8),koyu,x,12,z);for(let u=0;u<4;u++)for(let w=0;w<2;w++)Y.ek(MD.sil(.75,.75,.3,14),MD.M('#fff6dc',{emissive:'#fff2cc',emissiveIntensity:1.6}),x+cos(a)*(u-1.5)*1.8,24+w*1.8,z+sin(a)*(u-1.5)*1.8,PI/2,0,0)}
 for(const s of[-1,1]){Y.ek(MD.NES.araba('#6f95a8').children[0].geometry.clone(),koyu,s*13,-.9,-7,0,s*.7);Y.ek(MD.sil(.5,.7,1.1,16),koyu,s*8.6,-.5,-5.5);Y.ek(new T.TorusGeometry(.5,.06,8,20),tur,s*8.6,.06,-5.5,PI/2)}
 const yy=Y.bitir();yy.children.forEach(o=>o.userData.tek=1);S.add(yy);
 const ci=new T.InstancedMesh(new T.CapsuleGeometry(.5,.7,3,8),new T.MeshLambertMaterial({color:'#fff'}),420),qm=new T.Matrix4();for(let i=0;i<420;i++){const k=random()*6|0,a=random()*2*PI,u=44.5+k*4;qm.makeTranslation(sin(a)*u,2+k*2.6,cos(a)*u);ci.setMatrixAt(i,qm);ci.setColorAt(i,_c.set(KONF[random()*6|0]).multiplyScalar(.55))}S.add(ci);
 const on=new T.DirectionalLight('#ff7a3a',.9);on.position.set(-14,5,-12);const ma=new T.DirectionalLight('#5a7aff',.7);ma.position.set(16,6,-10);S.add(on,ma);const M=[];
 const q={S,g,gok,M,D:{yc:24,tur:''},tur:'menu',t:0,zip:0};q.koy=()=>{if(q.kg)S.remove(q.kg.G);q.kg=MD.kamyonKur(MD.MODEL[q.bak??K.sec],TEKR[K.tek]||null);S.add(q.kg.G)};q.koy();S.add(pM);return q}

/* küçük resimler */
function foto(S,w,h,poz,bak,fov=40){const k=new T.PerspectiveCamera(fov,w/h,.5,1400);k.position.set(...poz);k.lookAt(...bak);const pr=R.getPixelRatio();R.setPixelRatio(1);R.setSize(w,h,false);R.render(S,k);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(R.domElement,0,0,w,h);R.setPixelRatio(pr);boyut();return c.toDataURL('image/jpeg',.86)}
let gRes=[];
function resimler(){
 const S=new T.Scene(),g=isikKur(S);S.background=new T.Color('#8fdcff');gunes(g,0,0,0);
 gRes=MD.MODEL.map(m=>{const k=MD.kamyonKur(m);S.add(k.G);const r=foto(S,220,210,[6.2,4.6,8.4],[0,2.2,0],38);S.remove(k.G);return r});
 O=gosteriSahne(6);{const D=O.D,b=D.yol.BOS[0],p=D.yol.P[b.i],k=O.kg;const x=p.x+sin(p.h)*13,z=p.z+cos(p.h)*13,y=p.y+6;paraCiz(0);k.G.position.set(x,y,z);k.G.rotation.set(-.35,p.h,.12,'YXZ');k.al.visible=true;gunes(O.g,x,y,z);O.gok.position.set(x,0,z);$('rg').src=foto(O.S,720,540,[x+sin(p.h)*11-cos(p.h)*9,y-.5,z+cos(p.h)*11+sin(p.h)*9],[x,y+1.4,z],52)}temizle();
 O=gosteriSahne(0,{tema:12,ad:'',yol:[['S',50],['W',4,3,22],['L'],['S',60],['T',50,60],['R',6,20],['G',30,-4],['S',90]],sonsuz:1});{const D=O.D,P=D.yol.P,p=P[88],k=O.kg;paraCiz(0);k.G.position.set(p.x,p.y+1.2,p.z);k.G.rotation.set(-.25,p.h,0,'YXZ');k.al.visible=true;gunes(O.g,p.x,p.y,p.z);O.gok.position.set(p.x,0,p.z);$('rs').src=foto(O.S,560,560,[p.x+8,p.y+4.6,p.z-12],[p.x-1,p.y+4,p.z+8],56)}temizle();
 O=gosteriSahne(3,F.pist('ldhlzlw',10));{O.S.fog.near=1100;O.S.fog.far=4000;paraCiz(0);O.kg.G.visible=false;const P=O.D.yol.P,p=P[P.length>>1];for(const m of O.M)m.g.visible=false;gunes(O.g,p.x,p.y,p.z);O.gok.position.set(p.x,0,p.z);const q=P[200],a=q.h+2.4;$('rp').src=foto(O.S,560,560,[q.x+sin(a)*95,q.y+60,q.z+cos(a)*95],[q.x,q.y+2,q.z],50)}temizle();
 O=yikimSahne(0);{const k=O.kg,q=O.rk[0];k.G.position.set(0,1,0);k.G.rotation.set(-.3,.3,0,'YXZ');q.G.position.set(-3.2,1.6,6);q.G.rotation.set(.2,2.6,.5,'YXZ');[...O.ng.values()].slice(0,5).forEach((m,i)=>m.position.set(-9+i*4.6,0,10+i%2*4));sac(26,-1,3,3.4,7,['#ffb01f','#ff5a1f','#fff0a0'],1.5,1);tozAdim(.12);pM.material.uniforms.h.value=540;gunes(O.g,0,0,0);$('ry').src=foto(O.S,720,540,[9,4.5,-7],[-1,2.4,3.4],50)}temizle()}

/* ---- kamyonu çizme ---- */
function kamyonKoy(kg,k,dt){const G=kg.G;G.position.set(k.x,k.y,k.z);G.rotation.order='YXZ';
 const t=k.takla||0;G.rotation.set(-(k.bas+t),k.h,-k.yat);if(t){const a=-(k.bas+t),c=1.9;const y=c-cos(a)*c,z=-sin(a)*c;G.position.y+=y;G.position.x+=sin(k.h)*z;G.position.z+=cos(k.h)*z}
 const s=kg.sal;s.position.y+=((k.yay||0)*.75-s.position.y)*min(1,30*dt);kg.iv=(kg.iv||0)+((k.v-(kg.ov??k.v))/max(dt,.001)-(kg.iv||0))*min(1,6*dt);kg.ov=k.v;
 s.rotation.x+=(-kis(kg.iv*.006,-.11,.11)-s.rotation.x)*min(1,9*dt);s.rotation.z+=(kis(-(k.don||0)*(k.v||0)*.0035,-.14,.14)*-1-s.rotation.z)*min(1,8*dt);
 if(k.yerde&&k.v>6)s.position.y+=(random()-.5)*.03;
 kg.don=(kg.don||0)+k.v/1.3*dt;const di=kis((k.don||0)*.42,-.55,.55);for(const q of kg.tk){q.t.rotation.x=kg.don;if(q.on)q.p.rotation.y+=(di-q.p.rotation.y)*min(1,12*dt);q.p.position.y+=((k.yerde===false?.98:1.3)-q.p.position.y)*min(1,12*dt)}
 const al=k.nitroAcik||k.hizT>0;kg.al.visible=!!al;if(al)kg.al.scale.set(1,1,.8+random()*.6)}
const kv=new T.Vector3(),kb=new T.Vector3(),hv=new T.Vector3();let kamIlk=1,sars=0;
function kamera(dt){const k=O.D.k,dik=innerWidth<innerHeight;let uz=dik?15:11.5,yk=dik?7.2:5.2;
 if(k.dongu){const d=k.dongu.d;hv.set(d.x-sin(d.h)*9+cos(d.h)*(dik?30:23),d.y+12,d.z-cos(d.h)*9-sin(d.h)*(dik?30:23));kv.lerp(hv,min(1,3*dt));hv.set(k.x,k.y+1,k.z);kb.lerp(hv,min(1,9*dt))}
 else{const h=O.kh=O.kh===undefined||kamIlk?k.h:O.kh+F.aci(k.h-O.kh)*min(1,(O.tur=='yol'?5:3.2)*dt);hv.set(k.x-sin(h)*uz,k.y+yk,k.z-cos(h)*uz);
  if(O.tur=='arena'){const m=Math.hypot(hv.x,hv.z),s=O.D.r+1;if(m>s){hv.x*=s/m;hv.z*=s/m;hv.y+=min(5,(m-s)*.5)}}
  if(O.son){O.son+=dt;const a=h+PI*.8+O.son*.35;hv.set(k.x-sin(a)*12,k.y+4.6,k.z-cos(a)*12)}
  const y=kamIlk?hv.y:kv.y+(hv.y-kv.y)*min(1,(k.yerde?9:6)*dt),q=kamIlk?1:min(1,(O.son?3:16)*dt);kv.x+=(hv.x-kv.x)*q;kv.z+=(hv.z-kv.z)*q;kv.y=y;
  hv.set(k.x+sin(h)*(O.son?0:5),k.y+2.3,k.z+cos(h)*(O.son?0:5));kb.lerp(hv,kamIlk?1:min(1,14*dt))}
 kamIlk=0;sars*=Math.exp(-6*dt);kam.position.copy(kv);kam.position.x+=(random()-.5)*sars;kam.position.y+=(random()-.5)*sars;kam.up.set(0,1,0);kam.lookAt(kb);
 const f=(dik?72:58)+kis((k.v-14)*.75,0,20);kam.fov+=(f-kam.fov)*min(1,4*dt);kam.updateProjectionMatrix()}
const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_v=new T.Vector3(),_s=new T.Vector3();
function paraCiz(t){if(!O.pm)return;O.pr.forEach((o,i)=>{_e.set(0,t*3+i*.35,0);_q.setFromEuler(_e);_s.setScalar(o.yok?.0001:1);_v.set(o.x,o.y+1.9+(o.hava?0:sin(t*3+i)*.15),o.z);O.pm.setMatrixAt(i,_m.compose(_v,_q,_s))});O.pm.instanceMatrix.needsUpdate=true}

/* ---- olaylar ---- */
let sozZ=0;const soz=(s)=>{const e=$('soz');e.textContent=s;e.classList.remove('g');void e.offsetWidth;e.classList.add('g')};const sec=a=>a[random()*a.length|0];
function kirCiz(o,h,v){const q=O.ng.get(o);if(!q)return;const x=q.position.x,y=q.position.y,z=q.position.z;sars=max(sars,.5);SES.kir();
 const il=max(8,v*.75);
 if(o.t=='araba'){ // ezilir, yerde yassı kalır
  q.scale.set(1.12,.34,1.08);parca(x,y+1,z,9,['#8fb7c9','#22222c','#ffd21f','#dfe6ee'],13,il*.5,.55,h);sac(12,x,y+1,z,8,['#ffb01f','#fff0a0','#8a8a99'],.8,.7,6);return}
 if(o.t=='lobut'||(o.t=='kutu'&&O.tur=='yol')){O.S.remove(q);const a=h+(random()-.5)*1.1;firlat(q,x,y,z,sin(a)*il*1.25,8+random()*9,cos(a)*il*1.25);if(o.t=='kutu')parca(x,y+1,z,3,['#c98a45','#8a5522'],9,il*.6,.5,h);return}
 O.S.remove(q);const r={kutu:['#c98a45','#8a5522','#b87835'],varil:['#ff3b30','#ffd21f','#33333f'],kule:['#29a8ff','#ffd21f','#ff4b5c','#3fcf5a','#9a5cff']}[o.t];parca(x,y+1,z,o.t=='kule'?18:11,r,15,il*.5,o.t=='kule'?1.25:.8,h);sac(10,x,y+1,z,7,['#e8d5b0','#ffffff'],1.1,.6,2)}
function patlama(x,y,z,b=1){SES.patla();sars=max(sars,1.3*b);sac(34,x,y,z,15*b,['#ffb01f','#ff5a1f','#fff0a0'],2.1*b,.7,2);sac(14,x,y+1,z,5*b,['#55505f','#8a8494'],2.8*b,1.4,-4)}
function olay(e){const k=O.D.k;switch(e.t){
 case'para':SES.para();sac(4,e.o.x,e.o.y+1.9,e.o.z,5,['#ffe14a','#fff'],.4,.4);break;
 case'kir':kirCiz(e.o,e.h,e.hiz);if(O.tur=='yol'&&e.o.t=='lobut'){O.lob=(O.lob||0)+1;if(O.lob%10==0)soz('Strayk!');}else if(random()<.3)soz(sec(['Bam!','Güm!','Çatır!','Pat!']));break;
 case'patla':patlama(e.x,e.y,e.z);break;
 case'rakipVur':SES.carp();O.rk[e.r.no].can.forEach((m,i)=>m.visible=i<e.r.can);parca(e.r.x,e.r.y+2,e.r.z,5,['#4b4f63','#ff3b6b'],11,0,.5);soz(sec(['Güm!','Bam!','Tosladın!']));break;
 case'rakipBitti':{const r=O.rk[e.r.no];O.S.remove(r.G);patlama(e.x,e.y,e.z,1.3);parca(e.x,e.y,e.z,14,['#4b4f63','#ff3b6b','#22222c'],18,0,1);for(let i=0;i<4;i++)firlat(MD.teker('#1a1a1d','#ff2a4a'),e.x,e.y,e.z,(random()-.5)*24,11+random()*8,(random()-.5)*24,4);if(e.r.dev){for(const d of[[5,0],[-4,4],[0,-5]])patlama(e.x+d[0],e.y+2,e.z+d[1],1.6);for(let i=0;i<30;i++)parca(e.x,e.y+2,e.z,1,['#ffc400','#22222c'],26,0,1.5)}soz(e.r.dev?'Dev devrildi! +100':'Patladı!');break}
 case'takla':SES.takla();soz(e.n>1&&e.n%3==0?'Takla ustası!':'Takla! +10');sac(18,k.x,k.y+2,k.z,10,KONF,.6,.9,8);break;
 case'halka':{SES.halka();soz(sec(['Süper!','Harika!','Tam ortadan!']));const q=O.ng.get(e.o);if(q)O.S.remove(q);sac(30,e.o.x,e.o.y+1.9,e.o.z,14,KONF,.8,1,6);break}
 case'zipla':SES.hiz();ton(180,.45,'sine',.5,720);soz(sec(['Hoppa!','Zıpla!','Uç uç!']));sac(16,k.x,k.y+.5,k.z,9,['#19f0ff','#fff'],.8,.5);break;
 case'hiz':SES.hiz();soz('Turbo!');break;case'in':if(e.g>4){SES.in(e.g);if(e.g>14)sars=max(sars,.35);sac(8,k.x,k.y+.3,k.z,6,'#ffffff',1.2,.5)}break;
 case'carp':SES.carp();sars=.7;sac(10,e.x,e.y,e.z,9,['#fff0a0','#ffb01f'],.6,.4);break;case'korkuluk':ton(200,.1,'square',.07,120);break;
 case'dustu':SES.dus();if(SZ){SZ.can--;if(SZ.can<=0){szBit();break}soz(SZ.can==1?'Son can!':'Dikkat! '+SZ.can+' can');kamIlk=1;break}soz(sec(['Hop! Tekrar!','Az kaldı!','Bir daha!']));kamIlk=1;break;case'dogdu':sac(12,k.x,k.y+1,k.z,7,KONF,.7,.6);break;
 case'dongu':SES.hiz();break;case'donguBitti':soz('Vay be! +10');SES.takla();break;
 case'bitti':if(SZ)szEtap();else bitti();break}}
/* ---- Sonsuz Yol ---- */
let SZ=null; // {tohum,etap,can,once (önceki etapların metresi), para, tema}
const szMetre=()=>{const D=O.D,P=D.yol.P;return Math.max(0,Math.round(SZ.once+P[D.k.i].s-P[D.yol.basla].s))};
function szBasla(){SZ={tohum:random()*1e6|0,etap:0,can:3,once:0,para:0,tema:-1,kay:0,rek:K.sz||0};szKur()}
function szKur(k){const lv=F.sonsuzEtap(SZ.tohum,SZ.etap,SZ.tema);SZ.tema=lv.tema;mod='sonsuz';temizle();O=gosteriSahne(SZ.etap,lv);if(k){Object.assign(O.D.k,{v:k.v,nitro:k.nitro,taklaSay:k.taklaSay})}kamIlk=1;durdu=false;ekran('hud');hudKur();soz(SZ.etap?(SZ.etap+1)+'. Etap!':'Sonsuz Yol');son=0}
// etap kapısı: beyaz parlama arkasında sıradaki yol kurulur, hız ve nitro sürer
function szEtap(){const D=O.D,bu=O,tuslar=new Map(pt);O.son=.01;SES.halka();SES.hiz();$('parla').className='g';setTimeout(()=>{if(O!=bu||!SZ)return;SZ.once=szMetre();SZ.para+=D.para+20;SZ.etap++;K.para+=SZ.para-SZ.kay;SZ.kay=SZ.para;K.sz=Math.max(K.sz||0,SZ.once);kaydet();if(SZ.can<3)SZ.can++;szKur(D.k);for(const[a,b]of tuslar)if(!SZ.birak.has(a))pt.set(a,b);girdi();requestAnimationFrame(()=>$('parla').className='')},260);SZ.birak=new Set()}
function szKaydet(){const m=szMetre(),kz=SZ.para+O.D.para,yeni=m>SZ.rek;K.para+=kz-SZ.kay;K.sz=Math.max(K.sz||0,m);kaydet();SZ=null;return{m,kz,yeni}}
function szBit(){O.son=3;const{m,kz,yeni}=szKaydet();(yeni?SES.bitti:SES.takla)();if(yeni)sac(50,O.D.k.x,O.D.k.y+3,O.D.k.z,16,KONF,.8,1.8,10);const bu=O;setTimeout(()=>{if(O!=bu)return;ekran('son');$('sb').textContent=yeni?'Yeni rekor!':'Harika sürüş!';$('yld').innerHTML=`<b class="mt">${m} m</b>`;$('kzn').innerHTML='<i>'+SIM.para+'</i>+'+kz;$('s_il').style.display='none'},700)}
/* ---- Pist Yap ---- */
const yo=(a,ek='')=>`<svg viewBox="0 0 60 44"><path d="${a}" fill="none" stroke="#3b1f6b" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="${a}" fill="none" stroke="#ff8a1f" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>${ek}</svg>`,
 PSIM={d:yo('M9 22h42'),l:yo('M46 38C46 20 36 12 14 12','<path d="M19 3l-11 9 11 9" fill="none" stroke="#3b1f6b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),r:yo('M14 38c0-18 10-26 32-26','<path d="M41 3l11 9-11 9" fill="none" stroke="#3b1f6b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),
 z:yo('M8 34c8 0 13-3 17-10M44 34h8','<path d="M29 15c5-7 12-5 15 7" fill="none" stroke="#3b1f6b" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 7"/>'),
 i:yo('M8 20c6 0 9-3 12-9M44 37h8','<circle cx="36" cy="15" r="9" fill="none" stroke="#3b1f6b" stroke-width="7"/><circle cx="36" cy="15" r="9" fill="none" stroke="#ffd21f" stroke-width="3.6"/>'),
 w:yo('M7 28c6-16 11-16 15.500 0s10 16 15 0 10-16 15.500 0'),h:yo('M7 36h46M30 36a14 14 0 1 1 .1 0'),t:yo('M8 37h8M44 37h8','<ellipse cx="30" cy="35" rx="15" ry="5.500" fill="#19c8ff" stroke="#3b1f6b" stroke-width="3.500"/><path d="M30 26V7M22 14l8-8 8 8" fill="none" stroke="#3b1f6b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),
 k:yo('M8 37h44','<path d="M10 20L50 10" stroke="#3b1f6b" stroke-width="11" stroke-linecap="round"/><path d="M10 20L50 10" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M10 20L50 10" stroke="#ff2a3a" stroke-width="6" stroke-dasharray="7 7"/><circle cx="30" cy="15" r="6.500" fill="#ffd21f" stroke="#3b1f6b" stroke-width="3"/>'),
 b:yo('M8 38h44',[18,30,42].map(x=>`<path d="M${x-4} 32c-3-8 1-10 1-15a3.400 3.400 0 1 1 6 0c0 5 4 7 1 15z" fill="#fff" stroke="#3b1f6b" stroke-width="2.600"/><path d="M${x-2.5} 18h5" stroke="#ff2a3a" stroke-width="2.600"/>`).join('')),
 a:yo('M8 38h44','<path d="M12 29v-7l7-2 5-8h14l6 8 5 2v7z" fill="#4f9fd0" stroke="#3b1f6b" stroke-width="3" stroke-linejoin="round"/><path d="M24 20l3-5h9l4 5z" fill="#fff"/><circle cx="20" cy="29" r="4.500" fill="#3b1f6b"/><circle cx="41" cy="29" r="4.500" fill="#3b1f6b"/>'),
 y:yo('M8 36c16 0 22-25 44-25')};
let pGec=[],pBu=0,pTum=0,pAci=.55,pSil=0;const pD=()=>K.pist.l[K.pist.s],pHedef=new T.Vector3(),pGoz=new T.Vector3();
function pistYap(){SZ=null;mod='pist';pSil=0;pKur(1);ekran('yap');pCiz();if(!pD())soz2('Bir parçaya dokun!')}
function pKur(ilk){const lv=F.pist(pD(),K.pist.t[K.pist.s])||F.pist('',0);temizle();O=gosteriSahne(3,lv);O.yap=1;O.dn.scale.setScalar(4);O.S.fog.near=1100;O.S.fog.far=4000;kamyonKoy(O.kg,O.D.k,.016);O.kg.G.position.y=O.D.yol.P[10].y;if(ilk)O.ilk=1}
function pCiz(){const s=K.pist.s,d=pD();$('pps').innerHTML=K.pist.l.map((l,i)=>`<button class="dg kare ${i==s?'se':''}" data-n="${i}" aria-label="Pist ${i+1}">${i+1}</button>`).join('');$('ps').textContent=d.length+' / '+F.PEN;
 $('p_sil').classList.toggle('t',!!pSil);$('p_sil').lastElementChild.style.display=pSil?'':'none';$('p_goz').classList.toggle('s',!!pTum);const t=TEMA[K.pist.t[s]];$('p_renk').firstElementChild.style.background=`linear-gradient(90deg,${t[3]} 50%,${t[4]} 50%)`;
 for(const i of['p_geri','p_sil'])$(i).style.opacity=(i=='p_geri'?d||pGec.length:d)?1:.45;$('p_sur').style.opacity=d?1:.45}
let szT=0;function soz2(t){const e=$('psoz');e.textContent=t;e.className='g';clearTimeout(szT);szT=setTimeout(()=>e.className='',2200)}
function pYaz(d,ekle){K.pist.l[K.pist.s]=d;pSil=0;kaydet();pKur();pCiz();if(ekle){pTum=0;pCiz();const P=O.D.yol.P,p=P[max(0,P.length-75)];sac(26,p.x,p.y+3,p.z,12,KONF,1.6,.9,7)}}
function pEkle(c){const d=pD();if(d.length>=F.PEN){SES.takla();soz2('Pist tamam! Şimdi sür!');return}if(!F.pist(d+c,0)){ton(200,.2,'square',.1,120);soz2('Burası dolu, başka parça dene');return}pGec=[];SES.yil(d.length%3);pYaz(d+c,1)}
// düzenleyici kamerası: son parçaya bakar, göz düğmesiyle bütün pisti gösterir, parmakla döner
function pKamera(dt){const P=O.D.yol.P,dik=innerWidth<innerHeight;let x,y,z,uz,h;if(pTum||!pD()){let a=1e9,b=-1e9,c=1e9,d=-1e9,e=1e9,f=-1e9;for(const p of P){a=min(a,p.x);b=max(b,p.x);c=min(c,p.z);d=max(d,p.z);e=min(e,p.y);f=max(f,p.y)}x=(a+b)/2;z=(c+d)/2;y=(e+f)/2;uz=max(70,Math.hypot(b-a,d-c)*(dik?1.35:.85)+(f-e));h=.3}
 else{const p=P[max(0,P.length-100)];x=p.x;y=p.y;z=p.z;uz=dik?150:112;h=p.h}
 const a=h+PI+pAci,q=O.ilk?1:min(1,4*dt);O.ilk=0;hv.set(x+sin(a)*uz*.82,y+uz*.58,z+cos(a)*uz*.82);if(O.pu===undefined)O.pu=1;pGoz.lerp(hv,q);hv.set(x,y-uz*.1,z);pHedef.lerp(hv,q);kam.position.copy(pGoz);kam.up.set(0,1,0);kam.fov=50;kam.far=5000;kam.updateProjectionMatrix();kam.lookAt(pHedef);for(const m of O.M)m.g.visible=m.g.position.distanceToSquared(pGoz)>(uz*1.15)**2}
function pSur(){if(!pD()){soz2('Önce bir parça ekle!');return}basla('pist',0)}
function pBitti(){const D=O.D,kz=D.para+(pD().length>=5?15:0);O.son=.01;SES.bitti();soz('Bitti!');for(const a of[-4,4])sac(40,D.k.x-cos(D.k.h)*a,D.k.y+3,D.k.z+sin(D.k.h)*a,18,KONF,.8,1.8,12);K.para+=kz;kaydet();const bu=O;setTimeout(()=>{if(O!=bu)return;ekran('son');$('sb').textContent='Süper pist!';$('yld').innerHTML=`<b class="mt">${Math.round(D.yol.P[D.yol.bitis].s)} m</b>`;$('kzn').innerHTML='<i>'+SIM.para+'</i>+'+kz;$('s_il').style.display='none'},2400)}
let sonZ=0;
function bitti(){if(mod=='pist')return pBitti();const D=O.D;O.son=.01;SES.bitti();soz('Bitti!');for(const a of[-4,4])sac(40,D.k.x-cos(D.k.h)*a,D.k.y+3,D.k.z+sin(D.k.h)*a,18,KONF,.8,1.8,12);
 const y=F.yildiz(D),l=mod=='gosteri'?K.g:K.y,kz=D.para+y*10;l[no]=max(l[no]||0,y);K.para+=kz;kaydet();const bu=O;
 setTimeout(()=>{if(O!=bu)return;ekran('son');$('sb').textContent=['Aferin!','Çok iyi!','Mükemmel!'][y-1];$('yld').innerHTML=[0,1,2].map(i=>`<i class="${i<y?'d':''}" style="animation-delay:${i*.3}s">${SIM.yildiz}</i>`).join('');for(let i=0;i<y;i++)setTimeout(()=>SES.yil(i),i*300+100);$('kzn').innerHTML='<i>'+SIM.para+'</i>+'+kz;$('s_il').style.display=no+1<(mod=='gosteri'?F.GOSTERI:F.YIKIM).length?'':'none'},2400)}

/* ---- giriş ---- */
const G={sol:0,sag:0,gaz:0,fren:0,nitro:0},DG={sol:'sol',sag:'sag',gaz:'gaz',fren:'fren',nit:'nitro'},pt=new Map(),tus={};
const TUS={ArrowLeft:'sol',ArrowRight:'sag',ArrowUp:'gaz',ArrowDown:'fren',' ':'nitro',a:'sol',d:'sag',w:'gaz',s:'fren'};
function girdi(){for(const k in G)G[k]=tus[k]||0;for(const d of pt.values())if(d)G[DG[d]]=1;for(const d in DG)$(d).classList.toggle('bas',!!G[DG[d]])}
// parmak ekranda kayarsa altındaki düğmeye geçer; düğme kenarında 18 piksel pay var
const hangi=(x,y,ilk)=>{let b=null,e=ilk?26:60;for(const d in DG){const r=$(d).getBoundingClientRect(),q=Math.hypot(max(r.left-x,0,x-r.right),max(r.top-y,0,y-r.bottom));if(q<e){e=q;b=d}}return b};
const hud=$('hud');hud.addEventListener('pointerdown',e=>{if(e.target.closest('.yv'))return;e.preventDefault();pt.set(e.pointerId,hangi(e.clientX,e.clientY,1));girdi()});
addEventListener('pointermove',e=>{if(pt.has(e.pointerId)){const d=hangi(e.clientX,e.clientY);if(d&&d!=pt.get(e.pointerId)){pt.set(e.pointerId,d);girdi()}}});
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{if(SZ&&SZ.birak)SZ.birak.add(e.pointerId);if(pt.delete(e.pointerId))girdi()});
const birak=()=>{pt.clear();for(const k in tus)tus[k]=0;girdi()};
addEventListener('keydown',e=>{const t=TUS[e.key];if(t){tus[t]=1;girdi();if(ek=='hud')e.preventDefault()}if(e.key=='Escape'&&ek=='hud')dur()});addEventListener('keyup',e=>{const t=TUS[e.key];if(t){tus[t]=0;girdi()}});
for(const t of['touchstart','touchmove','gesturestart','dblclick','contextmenu'])document.addEventListener(t,e=>{if(t!='touchstart'||e.target.closest&&e.target.closest('#hud'))e.preventDefault()},{passive:false});
for(const t of['pointerdown','pointerup','touchend','keydown'])addEventListener(t,sesAc);

/* ---- ekranlar ---- */
let durdu=false,hazir=false;
function ekran(a){ek=a;document.querySelectorAll('.ek').forEach(e=>e.classList.toggle('ac',e.id==a));birak()}
const bas=(i,f)=>(typeof i=='string'?$(i):i).addEventListener('click',e=>{SES.tik();f(e)});
function menu(a='menu'){if(!O||O.tur!='menu'){temizle();O=menuSahne()}O.bak=undefined;durdu=false;ekran(a);kaydet();$('hediye').classList.toggle('var',K.hed!=gun());$('hediye').style.opacity=K.hed==gun()?.55:1;muzCiz();
 $('sg').textContent=topla(K.g)+' / '+F.GOSTERI.length*3;$('sy').textContent=topla(K.y)+' / '+F.YIKIM.length*3;$('ss').textContent=(K.sz||0)+' m';$('sp').textContent=K.pist.l.filter(x=>x).length+' / 3'}
const topla=l=>l.reduce((a,b)=>a+(b||0),0),muzCiz=()=>{for(const i of['muz','ses1'])$(i).classList.toggle('kp',!K.muz);$('muz').style.opacity=K.muz?1:.5};
function bolumler(m){mod=m;menu('bolum');const g=m=='gosteri',L=g?F.GOSTERI:F.YIKIM,y=g?K.g:K.y;$('bb').textContent=g?'Gösteri':'Yıkım';const ilk=L.findIndex((_,i)=>!y[i]);
 $('blm').className=L.length>10?'cok':'';$('blm').innerHTML=L.map((l,i)=>{const kl=i&&!y[i-1],r=g?`linear-gradient(90deg,${TEMA[l.tema][3]} 50%,${TEMA[l.tema][4]} 50%)`:ALAN[l.tema][2];return`<button class="bl ${kl?'kl':''} ${i==ilk?'ye':''}" ${kl?'disabled':''} data-n="${i}" aria-label="${l.ad}"><u style="background:${r};${g?`background-size:${100/3}% 100%`:''}"></u>${kl?`<i>${SIM.kilit}</i>`:`<b>${i+1}</b><em>${[0,1,2].map(q=>`<i style="color:${q<(y[i]||0)?'#ffd21f':'#e3dbf3'}">${SIM.yildiz}</i>`).join('')}</em>`}</button>`}).join('')}
bas('blm',e=>{const b=e.target.closest('.bl');if(b&&!b.disabled)basla(mod,+b.dataset.n)});
function hudKur(){const a=O.tur=='arena';$('hk').style.display=a?'':'none';$('hc').style.display=SZ?'':'none';$('ilr').lastElementChild.style.display=a?'none':'';kare=topK=0}
function basla(m,n){if(m=='sonsuz')return szBasla();SZ=null;mod=m;no=n;const pl=m=='pist'&&F.pist(pD(),K.pist.t[K.pist.s]);temizle();O=pl?gosteriSahne(3,pl):m=='gosteri'?gosteriSahne(n):yikimSahne(n);kamIlk=1;durdu=false;ekran('hud');hudKur();soz(pl?'Senin pistin!':(m=='gosteri'?F.GOSTERI:F.YIKIM)[n].ad);son=0}
const don=()=>{if(SZ)szKaydet();mod=='pist'?pistYap():mod=='sonsuz'?menu('modlar'):bolumler(mod)},bastan=()=>{if(SZ)szKaydet();basla(mod,no)};
const dur=()=>{if(ek!='hud'||O.son)return;durdu=true;$('fps').textContent=akic?akic+' kare/sn':'';ekran('ara')};
bas('oyna',()=>menu('modlar'));bas('gar',()=>garaj());bas('mg',()=>bolumler('gosteri'));bas('my',()=>bolumler('yikim'));document.querySelectorAll('[data-git]').forEach(b=>bas(b,()=>{if(O.bak!==undefined){O.bak=undefined;O.koy()}menu(b.dataset.git)}));
// sürüş ekranında touchstart iptal edildiği için iPad click göndermez: bu düğmeler parmak değer değmez çalışır
const dokun=(i,f)=>{$(i).addEventListener('pointerdown',e=>{e.preventDefault();sesAc();SES.tik();f()});$(i).addEventListener('click',e=>{if(!e.detail)f()})};
dokun('dur',dur);bas('a_dv',()=>{durdu=false;son=0;ekran('hud')});bas('a_tk',bastan);bas('a_ev',don);bas('s_ev',don);bas('s_tk',bastan);bas('ms',()=>basla('sonsuz'));bas('mp',pistYap);
$('pal').innerHTML=Object.keys(F.PARCA).map(c=>`<button data-c="${c}" aria-label="${F.PARCA[c][0]}">${PSIM[c]}<span>${F.PARCA[c][0]}</span></button>`).join('');
$('pal').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pEkle(b.dataset.c)});bas('p_sur',pSur);
bas('pps',e=>{const b=e.target.closest('button');if(!b)return;K.pist.s=+b.dataset.n;pGec=[];pTum=pD()?1:0;pYaz(pD());O.ilk=1});
bas('p_geri',()=>{const d=pD();if(!d&&pGec.length)pYaz(pGec.pop(),1);else if(d)pYaz(d.slice(0,-1))});
bas('p_sil',()=>{if(!pD())return;if(!pSil){pSil=1;pCiz();const b=++pBu;setTimeout(()=>{if(b==pBu&&pSil){pSil=0;pCiz()}},3500);return}pGec=[pD()];pYaz('');soz2('Geri al ile geri gelir')});
bas('p_goz',()=>{pTum=pTum?0:1;pCiz()});bas('p_renk',()=>{K.pist.t[K.pist.s]=(K.pist.t[K.pist.s]+1)%TEMA.length;pYaz(pD())});
{let p=null,x0=0;$('yap').addEventListener('pointerdown',e=>{if(e.target.id=='yap'){p=e.pointerId;x0=e.clientX}});addEventListener('pointermove',e=>{if(e.pointerId===p){pAci-=(e.clientX-x0)*.008;x0=e.clientX}});for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{if(e.pointerId===p)p=null})}bas('s_il',()=>basla(mod,no+1));
const muzDegis=()=>{K.muz=K.muz?0:1;kaydet();muzCiz()};bas('muz',muzDegis);dokun('ses1',muzDegis);$('korna').addEventListener('pointerdown',()=>{sesAc();SES.korna()});dokun('kurtar',()=>{if(O.D&&!O.son&&!O.D.k.dongu){F.dogur(O.D,O.D.k);kamIlk=1;soz('Hop!')}});
bas('hediye',()=>{if(K.hed==gun())return;K.hed=gun();K.para+=100;SES.takla();O.zip=7;sac(60,0,5,0,14,KONF,.7,1.6,9);menu()});
$('menu').addEventListener('pointerdown',e=>{if(e.target.id=='menu'&&!O.zy){O.zip=8;sesAc();SES.korna()}});
function garaj(){menu('garaj');garajCiz()}
function garajCiz(){const i=O.bak??K.sec,m=MD.MODEL[i],ac=K.acik.includes(i);$('gad').textContent=m.ad;
 $('gs').innerHTML=MD.MODEL.map((q,j)=>`<button data-n="${j}" class="${j==i?'se':''}" aria-label="${q.ad}"><img alt="" src="${gRes[j]}">${K.acik.includes(j)?'':`<span class="fy"><i>${SIM.para}</i>${q.fiyat}</span>`}</button>`).join('');
 $('tk').innerHTML=TEKR.map((c,j)=>`<button data-n="${j}" class="${j==K.tek?'se':''}" aria-label="Tekerlek rengi" style="background:${c||'conic-gradient(#ff4b5c,#ffd21f,#3fcf5a,#29a8ff,#9a5cff,#ff4b5c)'}"></button>`).join('');
 const a=$('al');a.style.visibility=ac?'hidden':'';a.innerHTML=`Al <i>${SIM.para}</i>${m.fiyat}`;a.style.opacity=K.para>=m.fiyat?1:.5}
bas('gs',e=>{const b=e.target.closest('button');if(!b)return;const j=+b.dataset.n;O.bak=j;if(K.acik.includes(j)){K.sec=j;kaydet()}O.koy();O.zip=5;garajCiz()});
bas('tk',e=>{const b=e.target.closest('button');if(!b)return;K.tek=+b.dataset.n;kaydet();O.koy();garajCiz()});
bas('al',()=>{const j=O.bak;if(j===undefined||K.acik.includes(j))return;const m=MD.MODEL[j];if(K.para<m.fiyat){ton(200,.2,'square',.1,120);return}K.para-=m.fiyat;K.acik.push(j);K.sec=j;kaydet();SES.bitti();O.zip=9;sac(80,0,5,0,15,KONF,.8,1.8,9);garajCiz()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){kaydet();if(ek=='hud')dur();if(motor)motor.g.gain.value=0;if(A)A.suspend()}else{son=0;if(A)A.resume()}});

/* ---- ana döngü ---- */
let son=0,hata=0,kare=0,topK=0;
// bütün sürüş bu kadar hızlı akar; zıplamaların boyu değişmez, bölümler aynı kalır
const HIZ=1.4;
// yavaş cihaz: önce çözünürlük, sonra gölge kısılır; kısmak işe yaramadıysa (30 karede sabit ekran) geri alınır
let onK=0,kisT=0,akic=0;function akicilik(){const s=topK/45;topK=0;akic=Math.round(1/s);if(kisT||ek!='hud')return;
 if(onK&&s>onK*.93){oran=min(oran+.25,devicePixelRatio||1,1.75);boyut();kisT=1;return}
 if(s<.0215){onK=0;return}onK=s;if(oran>.9){oran=max(.85,oran-.25);boyut()}else if(golge){golge=false;O.g.castShadow=false;onK=0}else kisT=1}
function ciz(dt,t){const S=O;
 if(S.tur=='menu'){S.t+=dt;const k=S.kg,gr=ek=='garaj',dik=innerWidth<innerHeight;S.zy=max(0,(S.zy||0)+(S.zv||0)*dt);if(S.zip){S.zv=S.zip;S.zip=0;S.zy=.01}if(S.zy>0)S.zv-=24*dt;else if(S.zv<-3)S.zv*=-.3;else S.zv=0;
  if(random()<.6)for(const s of[-1,1])toz(s*8.6+(random()-.5)*.5,.2,-5.5+(random()-.5)*.5,(random()-.5),6+random()*5,(random()-.5),sec(['#ffcf3a','#ff7a12','#ff4a12']),1.5,.55);k.G.position.y=S.zy+.02;k.G.rotation.y=S.t*.35+.5;k.sal.position.y=sin(S.t*22)*.012;const a=.0,uz=dik?18:gr?15.5:12.6;kam.position.set(sin(a)*uz+(gr||dik?0:-1.6),gr?4.6:3.7,cos(a)*uz);kam.up.set(0,1,0);kam.lookAt(gr||dik?0:-1.6,gr?.7:dik?1.5:2.15,0);kam.fov=dik?58:46;kam.updateProjectionMatrix();S.gok.position.set(0,0,0)}
 else if(S.yap){const k=S.D.k;ucanAdim(dt);pKamera(dt);paraCiz(t);gunes(S.g,pHedef.x,pHedef.y,pHedef.z);S.gok.position.set(pGoz.x,0,pGoz.z);S.dn.position.x=pGoz.x;S.dn.position.z=pGoz.z}
 else{const D=S.D,k=D.k;
  if(!durdu){{const z=dt*HIZ,n=Math.ceil(z*60-.01);for(let i=0;i<n;i++)F.adim(D,k,G,z/n)}for(const e of D.olay.splice(0))if(O==S)olay(e);if(O!=S)return;
   kamyonKoy(S.kg,k,dt);ucanAdim(dt);
   if(k.nitroAcik||k.hizT>0)for(let i=0;i<2;i++)toz(k.x-sin(k.h)*3.2+random()-.5,k.y+2+random()*.6,k.z-cos(k.h)*3.2+random()-.5,-sin(k.h)*4,1,-cos(k.h)*4,sec(['#ffb01f','#ff5a1f','#8ff3ff']),.9,.35);
   else if(k.yerde&&abs(k.v)>7&&!k.dongu&&random()<(S.tur=='arena'?.8:.25))toz(k.x-sin(k.h)*2.4+(random()-.5)*3.4,k.y+.3,k.z-cos(k.h)*2.4+(random()-.5)*3.4,0,1.5,0,S.tur=='arena'?S.tm[3]:'#ffffff',S.tur=='arena'?1.5:.8,.5);
   kamera(dt);for(const u of ucan){const m=u.m;if(m)m.visible=m.position.distanceToSquared(kam.position)>40}
   for(const[o,q]of S.ng){if(o.t=='top'){const s=o.sal||0,t=q.getObjectByName('top'),w=D.yol.P[o.i].w;t.position.set(s*w*.48,2.3+abs(s)*1.1,0);t.rotation.z=-s*.55}else if(o.t=='kol')q.getObjectByName('kol').rotation.y=D.zaman*1.5+o.faz;else if(o.t=='halka'&&!o.yok)q.rotation.z=t}
   if(S.rk)D.rak.forEach((r,i)=>{if(r.can<=0)return;const g=S.rk[i];g.G.position.set(r.x,r.y,r.z);g.G.rotation.order='YXZ';g.G.rotation.set(-r.bas,r.h,0);g.d=(g.d||0)+r.v/1.3*dt;for(const q of g.tk)q.t.rotation.x=g.d;if(r.can==1&&random()<.3)toz(r.x,r.y+3,r.z,0,4,0,'#55505f',1.4,.9)});
   if(S.ok){let b=null,e=1e9;for(const o of D.N)if(!o.yok){const q=(o.x-k.x)**2+(o.z-k.z)**2;if(q<e){e=q;b=o}}for(const o of D.rak)if(o.can>0){const q=(o.x-k.x)**2+(o.z-k.z)**2;if(q<e){e=q;b=o}}S.ok.visible=!!b;if(b){S.ok.position.set(k.x,k.y+6.3+sin(t*5)*.25,k.z);S.ok.rotation.y=Math.atan2(b.x-k.x,b.z-k.z)}S.sy.forEach((m,i)=>m.position.y=abs(sin(t*(S.son?9:4)+i*1.6))*(S.son?1:.35))}
   // gösterge
   if((kare&3)==0){$('hpr').textContent=D.para+(SZ?SZ.para:0);if(SZ){$('hm').textContent=szMetre()+' m';$('hkp').textContent='♥'.repeat(max(0,SZ.can));$('hks').textContent='♥'.repeat(3-max(0,SZ.can))}const o=D.tur=='yol'?k.i/D.yol.bitis:1-D.kalan/D.hedef;$('ilr').firstElementChild.style.width=kis(o*100,0,100)+'%';if(D.tur=='arena')$('hkl').textContent=D.kalan;$('nit').style.setProperty('--d',k.nitro*360+'deg');$('nit').classList.toggle('hv',!k.yerde&&k.havada>.12&&!k.takla&&!k.dongu)}}
  paraCiz(t);gunes(S.g,k.x,k.y,k.z);S.gok.position.set(k.x,0,k.z);if(S.dn){S.dn.position.x=k.x;S.dn.position.z=k.z}
  motorAyar(k,!durdu&&!(S.son>2))}
 if((S.tur=='menu'||S.yap)&&motor)motor.g.gain.value*=.85;if(!(kare&1))muzikAyar();
 for(const m of S.M)if(m.bal){m.g.position.y=m.y0+sin(t*.6+m.t*20)*2;m.g.rotation.y=t*.1+m.t*9}
 tozAdim(durdu?0:dt);pM.material.uniforms.h.value=R.domElement.height/(2*Math.tan(kam.fov*PI/360));if(!window.__atla)R.render(S.S,kam)}
function dongu(z){requestAnimationFrame(dongu);if(!hazir||document.hidden)return;const gec=son?(z-son)/1000:.016,dt=min(.1,gec);son=z;kare++;if(kare%30==0&&tamBoy()!=boyH)boyut();
 // yavaş cihazda çözünürlüğü kıs
 if(gec<.2){topK+=gec;if(kare%45==0)akicilik()}else topK=0,kare=0;
 try{ciz(dt,z/1000);if(hata)hata-=.01}catch(e){console.error(e);if(++hata>30){hata=0;kaydet();try{menu()}catch(_){location.reload()}}}}
(async()=>{try{await Promise.race([Promise.all([document.fonts.load("800 40px 'Baloo 2'",'Aşİ'),document.fonts.load("700 40px 'Baloo 2'",'Aşİ')]),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 await new Promise(r=>setTimeout(r,30));try{resimler()}catch(e){console.error(e)}O=null;menu();hazir=true;requestAnimationFrame(dongu)})();
// yeni sürüm: tarayıcının sakladığı eski sayfayı beklemeden geç; sürerken ya da pist dizerken bölme
let yeniS='';const gec_=()=>{if(!yeniS||['hud','ara','son','yap'].includes(ek))return;try{if(sessionStorage.ktS==yeniS)return;sessionStorage.ktS=yeniS}catch(e){return}kaydet();location.replace('./?v='+yeniS)};
const surumBak=()=>{if(!window.SURUM)return;fetch('surum.json?'+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{if(j.v&&j.v!=window.SURUM){yeniS=j.v;gec_()}}).catch(()=>{})};
surumBak();document.addEventListener('visibilitychange',()=>{if(!document.hidden)surumBak()});for(const b of document.querySelectorAll('[data-git]'))b.addEventListener('click',gec_);
window.KT={R,ses:()=>({A,TN,muz,motor,ana}),get O(){return O},basla,menu,garaj,bolumler,K,G,tus,ciz:(dt,t)=>ciz(dt,t),dur1:v=>hazir=v,SZ:()=>SZ,szEtap,pistYap};
}
