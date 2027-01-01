// Canlı sahne: WebGL ile karakterleri büker, eşyaları, ışıltıyı ve sahneyi çizer.
const OYUN=(()=>{
let cv,gl,prog,yerler,vb,ib,nesil=0,W=1,H=1,D=1,son=0,T=0;const doku=new WeakMap();
const VS='attribute vec4 a;uniform vec2 s;varying vec2 v;void main(){v=a.zw;gl_Position=vec4(a.x/s.x*2.-1.,1.-a.y/s.y*2.,0,1);}',FS='precision mediump float;varying vec2 v;uniform sampler2D t;uniform float k;void main(){gl_FragColor=texture2D(t,v)*k;}';
function glKur(){gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true});if(!gl)return false;nesil++;
  const s=(t,k)=>{const q=gl.createShader(t);gl.shaderSource(q,k);gl.compileShader(q);return q};prog=gl.createProgram();gl.attachShader(prog,s(gl.VERTEX_SHADER,VS));gl.attachShader(prog,s(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);gl.useProgram(prog);
  yerler={s:gl.getUniformLocation(prog,'s'),k:gl.getUniformLocation(prog,'k')};vb=gl.createBuffer();ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);const a=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,4,gl.FLOAT,false,0,0);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);return true}
function bagla(c){let d=doku.get(c);if(!d||d.n!==nesil){if(d&&d.n===nesil)gl.deleteTexture(d.t);d={n:nesil,t:gl.createTexture()};gl.bindTexture(gl.TEXTURE_2D,d.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);doku.set(c,d)}else gl.bindTexture(gl.TEXTURE_2D,d.t)}
function birak(c){const d=c&&doku.get(c);if(d){if(d.n===nesil)gl.deleteTexture(d.t);doku.delete(c)}}
const KI=new Uint16Array([0,1,2,0,2,3]),KV=new Float32Array(16);
function kare(c,x,y,ax,ay,bx,by,k=1){bagla(c);gl.uniform1f(yerler.k,k);KV.set([x-ax-bx,y-ay-by,0,0,x+ax-bx,y+ay-by,1,0,x+ax+bx,y+ay+by,1,1,x-ax+bx,y-ay+by,0,1]);gl.bufferData(gl.ARRAY_BUFFER,KV,gl.DYNAMIC_DRAW);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,KI,gl.DYNAMIC_DRAW);gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0)}
const don=(c,x,y,r,w,h,k)=>kare(c,x,y,Math.cos(r)*w,Math.sin(r)*w,-Math.sin(r)*h,Math.cos(r)*h,k);

// ---- hacim: düz çizime ışık, gölge ve parlak kenar verir (kabartma)
const HACIM={ver(s,M,x0,y0,q){const{w,h,m,ic}=M,N=w*h,G=ISK.G,P=ISK.P;let u=new Float32Array(N);for(let i=0;i<N;i++){const d=Math.min(ic[i],17)/17;u[i]=m[i]?Math.sqrt(1-(1-d)*(1-d))*13:0}
  for(let t=0;t<3;t++){const o=u.slice();for(let i=w+1;i<N-w-1;i++)if(m[i])u[i]=(o[i]*2+o[i-1]+o[i+1]+o[i-w]+o[i+w]+.5*(o[i-w-1]+o[i-w+1]+o[i+w-1]+o[i+w+1]))/8}
  const c=KAGIT.yeni(w,h),D=c.x.createImageData(w,h),lx=-.5,ly=-.62,lz=.6;for(let i=w;i<N-w;i++){if(!m[i])continue;const nx=u[i-1]-u[i+1],ny=u[i-w]-u[i+w],L=Math.hypot(nx,ny,2),k=(nx*lx+ny*ly+2*lz)/L,sp=Math.pow(Math.max(0,(nx*-.34+ny*-.44+2*.83)/L),26);let v=k-.6;const a=v<0?Math.min(.5,-v*.62):Math.min(.5,v*.55+sp*.0);const p=sp>.55&&L>2.35?(sp-.55)*.75:0;
    if(v<0)D.data.set([28,12,74,a*255],i*4);else D.data.set([255,252,235,Math.min(.6,a+p)*255],i*4)}
  c.x.putImageData(D,0,0);const b=KAGIT.yeni(w*2,h*2);b.x.imageSmoothingQuality='high';b.x.drawImage(c,0,0,w*2,h*2);
  const g=KAGIT.yeni(s.width,s.height);g.x.scale(q,q);g.x.translate(-x0,-y0);g.x.imageSmoothingQuality='high';g.x.drawImage(b,-P*G-G/2,-P*G-G/2,w*G,h*G);g.x.setTransform(1,0,0,1,0,0);s.x.setTransform(1,0,0,1,0,0);s.x.globalCompositeOperation='source-atop';s.x.drawImage(g,0,0);s.x.globalCompositeOperation='source-over'}};
// ---- çizimden karaktere
function alfa(ci,bo){const w=KW/ISK.G,h=KH/ISK.G,c=KAGIT.yeni(w,h,{willReadFrequently:true});if(bo)c.x.drawImage(bo,0,0,w,h);if(ci)c.x.drawImage(ci,0,0,w,h);const d=c.x.getImageData(0,0,w,h).data,a=new Uint8Array(w*h);for(let i=0;i<a.length;i++)a[i]=d[i*4+3];return ISK.maske(a,w,h)}
function resim(M,ci,bo,duz){const G=ISK.G,P=ISK.P,PAD=32,x0=(M.x0-P)*G-PAD,y0=(M.y0-P)*G-PAD,w=(M.x1-M.x0)*G+PAD*2,h=(M.y1-M.y0)*G+PAD*2,q=Math.min(1,1000/Math.max(w,h));
  const yc=()=>KAGIT.yeni(Math.ceil(w*q),Math.ceil(h*q)),ser=c=>{c.x.scale(q,q);c.x.translate(-x0,-y0);return c};
  const art=ser(yc());if(bo)art.x.drawImage(bo,0,0,KW,KH);if(ci)art.x.drawImage(ci,0,0,KW,KH);
  const mc=KAGIT.yeni(M.w,M.h),D=mc.x.createImageData(M.w,M.h);for(let i=0;i<M.m.length;i++)if(M.m[i])D.data.set([255,255,255,255],i*4);mc.x.putImageData(D,0,0);
  const bey=yc();bey.x.drawImage(art,0,0);bey.x.globalCompositeOperation='source-in';bey.x.fillStyle='#fff';bey.x.fillRect(0,0,bey.width,bey.height);
  const ken=yc(),r=9*q;for(let i=0;i<14;i++)ken.x.drawImage(bey,Math.cos(i*.449)*r,Math.sin(i*.449)*r);ken.x.save();ken.x.scale(q,q);ken.x.translate(-x0,-y0);ken.x.imageSmoothingEnabled=true;ken.x.drawImage(mc,-P*G-G/2,-P*G-G/2,M.w*G,M.h*G);ken.x.restore();
  const s=yc();s.x.shadowColor='rgba(15,25,60,.38)';s.x.shadowBlur=9*q;s.x.shadowOffsetY=4*q;s.x.drawImage(ken,0,0);s.x.shadowColor='transparent';s.x.drawImage(art,0,0);
  if(!duz)HACIM.ver(s,M,x0,y0,q);return{c:s,x0,y0,w,h}}
function karakter(k){ // k: {ci,bo (resim), kemik, yuz, yon}
  const M=k.M||alfa(k.ci,k.bo);if(!M)return null;const A=ISK.agirlik(M,k.kemik||[]),R=k.R||resim(M,k.ci,k.bo,k.duz),G=ISK.G,P=ISK.P;
  const n=34,ad=Math.max(R.w,R.h)/n,nx=Math.ceil(R.w/ad),ny=Math.ceil(R.h/ad),no=new Int32Array((nx+1)*(ny+1)).fill(-1),vs=[],ix=[],dis=ISK.uzaklik(M.m,M.w,M.h),mm=32/G+1;
  const nk=(i,j)=>{const t=j*(nx+1)+i;if(no[t]<0){const x=R.x0+i*ad,y=R.y0+j*ad;no[t]=vs.length;vs.push({x,y,u:i*ad/R.w,v:j*ad/R.h,b:ISK.bagla(M,A,x,y)})}return no[t]};
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){let var_=false;for(let b=0;b<=2&&!var_;b++)for(let a=0;a<=2;a++)if(dis[ISK.hucre(M,R.x0+(i+a/2)*ad,R.y0+(j+b/2)*ad)]<mm*.75){var_=true;break}if(var_){const a=nk(i,j),b=nk(i+1,j),c=nk(i+1,j+1),d=nk(i,j+1);ix.push(a,b,c,a,c,d)}}
  const h=(M.y1-M.y0)*G,w=(M.x1-M.x0)*G;
  return{M,R,A,vs,ix:new Uint16Array(ix),tv:new Float32Array(vs.length*4),h,w,px:(M.x0+M.x1)/2*G-P*G,py:(M.y1-P)*G,yon:k.yon||0,oran:k.oran||1,yuz:(k.yuz||[]).map(y=>({...y,bag:ISK.bagla(M,A,y.x,y.y)})),
    el:A.K.filter(q=>q.tur==='kol'||q.tur==='kanat').map(q=>q.uc||ucNokta(k.kemik,A,q)),bagTur:new Set(A.K.map(q=>q.tur))}}
function ucNokta(kemik,A,q){let no=1;for(const k of A.K){if(k===q)break;no+=k.n}return{x:q.eklem[0][0]+q.dx,y:q.eklem[0][1]+q.dy,b:[[no+q.n-1,1]]}}

// göz kapağı: hazır karakter kırpınca tenle aynı renkte kapanır
const kapaklar={};function kapak([ten,cz]){if(kapaklar[ten])return kapaklar[ten];const c=KAGIT.yeni(128,128),x=c.x;x.fillStyle=ten;x.beginPath();x.ellipse(64,64,62,50,0,0,7);x.fill();x.strokeStyle=cz;x.lineWidth=11;x.lineCap='round';x.beginPath();x.moveTo(8,72);x.quadraticCurveTo(64,112,120,72);x.stroke();return kapaklar[ten]=c}
// ---- oyuncular
const SURE={zipla:.94,takla:1,selam:1.8,dans:7.5,gidik:.9,don:2.2,buyu:2.4,kon:.24};
function oyuncu(ch,x,y){return{ch,x,gy:y,z:0,vz:0,olcek:0,bak:1,har:null,ht:0,t0:Math.random()*9,yol:null,kirp:2+Math.random()*3,balon:null,adim:0}}
const S={tur:'bos',sahne:null,ad:'',arka:null,oy:[],esya:[],par:[],ort:[],sec:null,secildi:0};
const tavan=()=>Math.min(H,W*.85),derin=y=>{const u=S.sahne?S.sahne.ufuk||.55:.6;return .74+.42*Math.max(0,Math.min(1,(y/H-u)/(1-u)))};
const serbest=()=>S.sahne&&S.sahne.serbest;
const boyu=o=>{const t=(o.ch.oran||1)*(S.tur==='onizleme'?Math.min(H*.66/o.ch.h,W*.66/o.ch.w):Math.min(tavan()*.43/o.ch.h,tavan()*.5/o.ch.w));return t*(S.tur==='onizleme'||serbest()?1:derin(o.gy))};
function sahneAc(ad,oz){SES.muzik(ad);S.tur='sahne';S.ad=ad;S.sahne=ad==='oz'?{ufuk:.55}:SAHNE.LISTE[ad];S.oz=oz;birak(S.arka);S.arka=SAHNE.arka(ad,W,H,oz);S.esya=(S.sahne.esya||[]).map(([a,x,y,h])=>({ad:a,x,y,h,t:9,d:0,gizli:0,o:1}));S.par=[];S.ort=[];
  const t=S.sahne.ortam,n={kar:46,kelebek:3,balik:5,kayan:1,kalp:7}[t]||0;for(let i=0;i<n;i++)S.ort.push({t,x:Math.random(),y:Math.random(),f:Math.random()*9,h:.5+Math.random(),b:Math.random()});
  for(const o of S.oy){yerles(o);o.yol=null;o.balon=null}}
function yerles(o){const i=S.oy.indexOf(o),n=S.oy.length;o.x=W*(n<2?.5:.25+.5*i/(n-1));o.gy=serbest()?H*.68:H*((S.sahne.ufuk||.55)+.45*(1-(S.sahne.ufuk||.55)));o.z=0}
function ekle(ch){const o=oyuncu(ch,W/2,H*.85);S.oy.push(o);if(S.sahne)S.oy.forEach(yerles);S.sec=o;S.secildi=T;return o}
function sac(x,y,ad,n,g=1,yay=6.28,yon=-1.57){for(let i=0;i<n&&S.par.length<260;i++){const a=yon+(Math.random()-.5)*yay,h=(.25+Math.random()*.75)*tavan()*.55*g;S.par.push({ad,x,y,vx:Math.cos(a)*h,vy:Math.sin(a)*h,r:Math.random()*6,vr:(Math.random()-.5)*6,t:0,o:.8+Math.random()*.8,b:tavan()*(.012+Math.random()*.016),g:ad==='kabarcik'?-.25:ad==='kar'||ad==='isik'?.12:.9})}}
function yap(o,h){if(!o)return;
  if(h==='uc'){const n=[],y0=ekranY(o),c=Math.min(H*.36,y0-H*.1),yn=o.x>W/2?-1:1;for(let i=0;i<=40;i++){const u=i/40;n.push([o.x+yn*Math.sin(u*6.28)*W*.24*(u<.5?1:-1)*(u<.5?1:-1),y0-Math.sin(u*Math.PI)*c-Math.sin(u*12.5)*H*.04*Math.sin(u*Math.PI)])}yolBasla(o,n);o.har=null;SES.vin();return}
  o.har=h;o.ht=0;if(h!=='dans'&&h!=='selam')o.yol=o.yol&&h==='zipla'?o.yol:null;
  ({zipla:SES.zip,takla:SES.vin,gidik:SES.gul,selam:SES.pop,don:SES.vin,buyu:SES.parla}[h]||(()=>{}))();if(h==='selam')SES.gevele(3)}
function dansEt(){SES.dans();for(const o of S.oy){o.har='dans';o.ht=0;o.yol=null}}
const ekranY=o=>o.gy-o.z;
function yolBasla(o,n){o.yol={n,s:0,i:0,L:0,ox:o.x-n[0][0],oy:ekranY(o)-n[0][1],bitti:true};if(o.har==='dans')SES.sus();o.har=null;o.vz=0;S.sec=o}
const yolEkle=(o,p)=>{if(o.yol)o.yol.n.push(p)};
function konus(o,c){o.balon={c,t:0};SES.gevele(9)}

function kontrol(o,dt){const Y=o.yol;o.ht+=dt;if(o.har&&o.ht>SURE[o.har]){if(o.har==='dans'&&!S.oy.some(q=>q!==o&&q.har==='dans'&&q.ht<SURE.dans))SES.sus();o.har=null}
  let duz='dur',hiz=0;const zem=!serbest();
  if(Y&&!(o.har==='zipla'&&0)){const V=Math.max(tavan()*.42,130)*(o.ch.bagTur.has('bacak')||!zem||o.z>0?1:.85);let adim=V*dt;const ex=o.x;
    while(adim>0&&Y.i<Y.n.length-1){const a=Y.n[Y.i],b=Y.n[Y.i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||.001,k=l-Y.L;if(adim<k){Y.L+=adim;Y.s+=adim;adim=0}else{adim-=k;Y.s+=k;Y.i++;Y.L=0}}
    const a=Y.n[Y.i],b=Y.n[Math.min(Y.i+1,Y.n.length-1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,u=Y.L/l,f=Math.max(0,1-Y.s/(tavan()*.4)),x=a[0]+(b[0]-a[0])*u+Y.ox*f,y=Math.max(Math.min(o.ch.h*o.olcek*1.06+6,H*.6),Math.min(H*.985,a[1]+(b[1]-a[1])*u+Y.oy*f));
    o.x=x;const uf=H*S.sahne.ufuk+H*.015;if(!zem){o.gy=y;o.z=0}else if(y>=uf&&(o.z<=0||y>=o.gy)){o.gy=y;o.z=0}else{o.gy=Math.max(o.gy,uf);o.z=o.gy-y}
    hiz=(o.x-ex)/dt;if(Math.abs(hiz)>V*.18)o.hedefBak=hiz>0?1:-1;duz=o.z>H*.012?'uc':zem?'yuru':serbest();
    if(Y.i>=Y.n.length-1&&Y.bitti){o.yol=null;o.vz=0}else if(Y.i>=Y.n.length-1)duz=o.z>0?'uc':'dur'}
  else if(zem&&o.z>0){o.vz+=H*2.6*dt;o.z-=o.vz*dt;duz='uc';if(o.z<=0){o.z=0;o.vz=0;o.har='kon';o.ht=0;SES.kon();sac(o.x,o.gy,S.sahne.ortam==='kar'?'kar':'yildiz',7,.35)}}
  if(!zem&&duz==='dur')duz=serbest();o.duz=duz;
  const hb=o.hedefBak||1;o.bak+=(hb-o.bak)*Math.min(1,dt*12);o.olcek+=(boyu(o)-o.olcek)*(o.olcek?Math.min(1,dt*6):1);
  if(o.balon&&(o.balon.t+=dt)>9){birak(o.balon.c);o.balon=null}
  if(S.tur!=='sahne')return;
  const h=o.ch.h*o.olcek,w=o.ch.w*o.olcek;
  for(const e of S.esya){if(e.gizli>0||e.omur!=null)continue;const ex=e.x*W,ey=e.y*H,eh=e.h*tavan(),E=SAHNE.ES[e.ad],yakin=Math.abs(ex-o.x)<w*.3+eh*.25&&(E.ucar?ey>ekranY(o)-h&&ey-eh<ekranY(o):zem?o.z<eh*.7&&Math.abs(ey-o.gy)<eh*.28:ekranY(o)>ey-eh&&ekranY(o)-h<ey);if(yakin&&!e.degdi&&(o.yol||o.z>0)){tepki(e);if(E.t==='trambolin'&&zem){o.yol=null;o.har='takla';o.ht=0;o.z=1;o.vz=-H*1.25;SES.zip()}}e.degdi=yakin}}
function tepki(e){const E=SAHNE.ES[e.ad];e.t=0;const x=e.x*W,y=e.y*H-e.h*tavan()*.6;sac(x,y,E.p,12,.8);if(E.t==='patla'){e.gizli=3.5;SES.pop()}else if(E.t==='uc')SES.vin();else if(E.t==='don')SES.parla();else SES.pop()}
// basit yer çekimi: parmak bıraktığında trambolinden çıkan hız eksi olabilir
function buyuEt(o,dt,Mt){const t=o.ht;if(t<.3||t>2.1)return;const el=o.ch.el.length?o.ch.el:[{x:o.ch.px,y:o.ch.py-o.ch.h*.75,b:[[0,1]]}];
  for(const q of el){const p=nokta(o,Mt,q);if(Math.random()<dt*34)sac(p[0],p[1],Math.random()<.55?'kar':'isik',1,1,2.2,p[0]<o.x?-2.4:-.75)}
  const n=Math.floor((t-.5)/.42);if(n>=0&&n<4&&(o.buyuN??-1)<n){o.buyuN=n;const y=(n%2?1:-1)*(.5+.33*n);S.esya.push({ad:n%2?'kristal2':'kristal',x:Math.max(.04,Math.min(.96,(o.x+y*o.ch.w*o.olcek*.8+y*tavan()*.1)/W)),y:Math.min(.99,(o.gy+H*.012*(n-1.5))/H),h:.13+.05*Math.random(),t:0,d:0,gizli:0,o:1,omur:0});const e=S.esya[S.esya.length-1];sac(e.x*W,e.y*H-e.h*tavan()*.5,'isik',10,.5);SES.tik();if(S.esya.length>24){const i=S.esya.findIndex(q=>q.omur!=null);if(i>=0)S.esya.splice(i,1)}}}

// ---- çizim
function nokta(o,Mt,q,dx=0,dy=0){const p=ISK.uygula(Mt,q.bag||q.b,q.x+dx,q.y+dy);return yerlestir(o,p[0],p[1])}
let KK=null;function yerlestir(o,x,y){const k=KK,c=o.ch;x-=c.px;y-=c.py;if(k.dalga)y+=Math.sin(x/c.w*4.5-T*6)*k.dalga*c.h*(.35+Math.abs(x/c.w));const f=c.yon?o.bak*c.yon:1;x*=k.sx*(Math.abs(f)<.08?.08*(f<0?-1:1):f);y*=k.sy;
  const m=-c.h*(k.orta||0),q=y-m,C=Math.cos(k.r),Z=Math.sin(k.r),s=o.olcek;return[o.x+(x*C-q*Z+k.x*c.h)*s,ekranY(o)+(x*Z+q*C+m+k.y*c.h)*s]}
function cizOyuncu(o,dt){const c=o.ch,har=o.har==='kon'?'zipla':o.har||o.duz||'dur',t=o.har?o.ht+(o.har==='kon'?.72:0):T+o.t0,P=ISK.durus(c.A.K,har,t,c.yon,T+o.t0);KK=P.kok;if(['takla','suzul','yuz','uc','gidik'].includes(har))KK.orta=.5;
  const Mt=ISK.matrisler(c.A.K,P),v=c.tv;
  if(S.tur==='sahne'&&!serbest()){const k=Math.max(.25,1-o.z/(H*.6)+P.kok.y*.5),g=Math.min(c.w,c.h)*o.olcek*.42*k;don(SAHNE.par('golge'),o.x,o.gy,0,g*1.15,g*.24,k)}
  else if(S.tur==='onizleme')don(SAHNE.par('golge'),o.x,o.gy,0,c.w*o.olcek*.5,c.w*o.olcek*.09,.8);
  for(let i=0,j=0;i<c.vs.length;i++){const q=c.vs[i],p=ISK.uygula(Mt,q.b,q.x,q.y),s=yerlestir(o,p[0],p[1]);v[j++]=s[0];v[j++]=s[1];v[j++]=q.u;v[j++]=q.v}
  bagla(c.R.c);gl.uniform1f(yerler.k,1);gl.bufferData(gl.ARRAY_BUFFER,v,gl.DYNAMIC_DRAW);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,c.ix,gl.DYNAMIC_DRAW);gl.drawElements(gl.TRIANGLES,c.ix.length,gl.UNSIGNED_SHORT,0);
  o.kirp-=dt;if(o.kirp<0)o.kirp=2+Math.random()*3;const kp=o.kirp<.13?.12:1;
  for(const y of c.yuz){const a=nokta(o,Mt,y),b=nokta(o,Mt,y,y.b,0),d=nokta(o,Mt,y,0,y.b),ax=b[0]-a[0],ay=b[1]-a[1],bx=d[0]-a[0],by=d[1]-a[1];
    if(y.tur==='kapak'){if(kp<1)kare(kapak(y.kp),a[0],a[1],ax,ay,bx,by)}else if(y.tur==='goz'){kare(SAHNE.par('goz'),a[0],a[1],ax,ay,bx*kp,by*kp);if(kp===1){const g=o.yol?(c.yon?c.yon:(o.hedefBak||1))*.3:Math.sin(T*.7+o.t0)*.22;kare(SAHNE.par('bebek'),a[0]+ax*g,a[1]+ay*g+by*.08,ax*.58,ay*.58,bx*.58,by*.58)}}
    else{const ac=o.balon&&o.balon.t<2.2?Math.sin(T*22)>0:har==='gidik'||har==='takla'||har==='zipla';kare(SAHNE.par(ac?'agiz2':'agiz'),a[0],a[1],ax,ay,bx,by)}}
  if(o.har==='buyu')buyuEt(o,dt,Mt);else o.buyuN=-1;
  if(o.har==='don'&&Math.random()<dt*26)sac(o.x+(Math.random()-.5)*c.w*o.olcek,ekranY(o)-Math.random()*c.h*o.olcek*.6,S.sahne&&S.sahne.ortam==='kar'?'kar':'yildiz',1,.3);
  if(o.duz==='uc'&&o.yol&&Math.random()<dt*14)sac(o.x,ekranY(o)-c.h*o.olcek*.3,'isik',1,.15)}
function cizBalon(o){const b=o.balon,g=Math.min(1,b.t*5),s=(g+Math.sin(g*3.14)*.15)*Math.min(1,(9-b.t)*4),w=tavan()*.24*s,h=w*b.c.height/b.c.width,c=o.ch,ty=ekranY(o)-c.h*o.olcek*1.03;const x=Math.max(w+6,Math.min(W-w-6,o.x+w*.35)),y=Math.max(h+70,ty-h);don(b.c,x,y,0,w,h,1)}
function cizEsya(e,dt){const E=SAHNE.ES[e.ad],s=tavan();e.t+=dt;let b=e.h*s,k=1,r=0,y=e.y*H,x=e.x*W;if(e.gizli>0){e.gizli-=dt;if(e.gizli>0)return;e.t=0}
  if(e.omur!=null){e.omur+=dt;k=Math.min(1,e.omur*5)*Math.min(1,Math.max(0,(9-e.omur)*3));k*=1+.15*Math.sin(Math.min(1,e.omur*4)*3.14);if(e.omur>9)e.bitti=true}
  const t=e.t,sn=t<1?Math.sin(t*22)*Math.exp(-t*5):0;let sx=1+sn*.2,sy=1-sn*.2;if(E.ucar)y+=Math.sin(T*1.3+e.x*20)*s*.012;if(E.t==='salla')r=Math.sin(T*1.6+e.x*9)*.05+(t<1.5?Math.sin(t*12)*.2*Math.exp(-t*2):0);
  if(E.t==='don'&&t<1)r=ISK.yum(0,1,t)*6.283;if(E.t==='uc'&&t<4){if(t<2){y-=t*t*H*.4;if(Math.random()<dt*40)sac(x,y,'yildiz',1,.3,1,1.57)}else y+=(4-t)*(4-t)*-.25*H}
  const w=b/2*k*sx,h=b/2*k*sy,piv=E.t==='salla'&&!E.ucar;don(SAHNE.esya(e.ad),x+(piv?Math.sin(r)*h:0),y-(piv?Math.cos(r)*h:b/2*k*(2*sy-1)),r,w,h,1)}
function ortam(dt){const s=tavan();for(const o of S.ort){let x,y,r=0,w,h,k=1,ad=o.t;
  if(o.t==='kar'){o.y+=dt*(.045+.05*o.b);o.x+=Math.sin(T*.8+o.f)*dt*.012;if(o.y>1.05){o.y=-.05;o.x=Math.random()}x=o.x*W;y=o.y*H;w=h=s*(.005+.011*o.b);r=T*.5+o.f;k=.9}
  else if(o.t==='kelebek'){x=W*(.5+.42*Math.sin(T*.13*o.h+o.f));y=H*(.42+.16*Math.sin(T*.5+o.f*3));h=s*.022;w=h*Math.abs(Math.sin(T*9+o.f));r=.3*Math.sin(T+o.f)}
  else if(o.t==='balik'){const y_=o.f%2>1?1:-1;o.x+=dt*.03*o.h*y_;if(o.x>1.1)o.x=-.1;if(o.x<-.1)o.x=1.1;x=o.x*W;y=H*(.15+.55*o.y)+Math.sin(T*2+o.f)*s*.01;h=s*.03*o.h;w=h*y_*(1+.06*Math.sin(T*12+o.f))}
  else if(o.t==='kayan'){o.f+=dt;const u=(o.f%7)/1.2;if(u>1)continue;x=W*(o.b*.6+u*.35);y=H*(.05+.3*o.y+u*.2);w=s*.09;h=w;r=.5;k=Math.sin(u*3.14)}
  else{o.y-=dt*.03*o.h;if(o.y<-.05){o.y=1.05;o.x=Math.random()}x=(o.x+.02*Math.sin(T+o.f))*W;y=o.y*H;w=h=s*.012*o.h;k=.55;ad='kalp'}
  don(SAHNE.par(ad),x,y,r,w,h,k)}}
function parca(dt){const q=[];for(const p of S.par){p.t+=dt;if(p.t>p.o)continue;p.vx*=1-dt*1.6;p.vy=p.vy*(1-dt*1.6)+p.g*tavan()*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;const u=p.t/p.o,k=Math.min(1,u*8)*(1-u*u);don(SAHNE.par(p.ad),p.x,p.y,p.r,p.b*(1.1-u*.3),p.b*(1.1-u*.3),k);q.push(p)}S.par=q}
function boyut(){if(!cv||!cv.parentElement)return;const r=cv.parentElement.getBoundingClientRect(),w=Math.max(1,r.width),h=Math.max(1,r.height);D=Math.min(2,devicePixelRatio||1);const cw=Math.round(w*D),chh=Math.round(h*D);if(cv.width===cw&&cv.height===chh&&W===w&&H===h)return;
  const ow=W,oh=H;W=w;H=h;cv.width=cw;cv.height=chh;for(const o of S.oy){o.x*=W/ow;o.gy*=H/oh;o.z=0;o.yol=null;o.olcek=0}if(S.tur==='sahne'){birak(S.arka);S.arka=SAHNE.arka(S.ad,W,H,S.oz)}else onYer()}
function onYer(){const o=S.oy[0];if(o){o.x=W/2;o.gy=H*.88;o.z=0}}
const SIRA=['dur','yuru','zipla','dans','selam','don'];
function kareCiz(dt){T+=dt;ISK.vurus=S.tur==='sahne'?SES.vurus():null;boyut();if(!gl||gl.isContextLost()||S.tur==='bos')return;gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(yerler.s,W,H);
  if(S.tur==='onizleme'){const o=S.oy[0];if(!o)return;const i=Math.floor(T/2.3)%SIRA.length;if(S.on!==i){S.on=i;o.har=['zipla','dans','selam','don'].includes(SIRA[i])?SIRA[i]:null;o.ht=0}o.ht+=dt;if(o.har&&o.ht>SURE[o.har])o.har=null;o.duz=SIRA[i]==='yuru'?'yuru':'dur';o.bak=o.ch.yon||1;o.olcek=boyu(o);cizOyuncu(o,dt);return}
  kare(S.arka,W/2,H/2,W/2,0,0,H/2);const arkada=S.sahne.ortam==='balik'||S.sahne.ortam==='kayan';if(arkada)ortam(dt);
  for(const o of S.oy)kontrol(o,dt);
  const l=[...S.esya.map(e=>({y:SAHNE.ES[e.ad].ucar?-1:e.y*H,e})),...S.oy.map(o=>({y:o.gy+.1,o}))].sort((a,b)=>a.y-b.y);
  for(const q of l)if(q.e)cizEsya(q.e,dt);else cizOyuncu(q.o,dt);S.esya=S.esya.filter(e=>!e.bitti);
  parca(dt);for(const o of S.oy)if(o.balon)cizBalon(o);if(!arkada)ortam(dt);if(OYUN.ust)OYUN.ust(T)}
let don_=0;function dongu(z){requestAnimationFrame(dongu);const dt=Math.min(.05,(z-son)/1000||0);son=z;if(OYUN.el)return;try{kareCiz(dt)}catch(e){if(don_++<3)console.error(e)}}
return{S,kur(c){cv=c;cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>glKur());const ok=glKur();requestAnimationFrame(dongu);return ok},alfa,resim,karakter,sahneAc,ekle,yap,dansEt,yolBasla,yolEkle,konus,tepki,sac,kareCiz,ekranY,birak,oyuncu,onYer,boyut,
 get W(){return W},get H(){return H},el:false,ust:null,
 bul(x,y){let en=null,d=1e9;for(const o of S.oy){const h=o.ch.h*o.olcek,w=o.ch.w*o.olcek,q=Math.max(Math.abs(x-o.x)/(w/2+18),Math.abs(y-(ekranY(o)-h/2))/(h/2+18));if(q<d){d=q;en=o}}return{o:en,ic:d<1}},
 esyaBul(x,y){for(let i=S.esya.length-1;i>=0;i--){const e=S.esya[i],b=e.h*tavan();if(!(e.gizli>0)&&Math.abs(x-e.x*W)<b*.42&&y<e.y*H+6&&y>e.y*H-b)return e}return null},
 bosalt(){SES.dur();for(const o of S.oy){birak(o.ch.R.c);if(o.balon)birak(o.balon.c)}S.oy=[];S.sec=null;S.tur='bos';S.par=[]},bosluk(k){birak(k.R.c)}}})();
