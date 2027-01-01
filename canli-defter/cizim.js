// Kâğıt: kalem basıncı, fırça, pastel, kova, silgi, geri al. İki katman: boya altta, çizgi üstte.
const KW=1600,KH=1200;
const KAGIT=(()=>{
const yeni=(w,h,o)=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.x=c.getContext('2d',o);return c};
const kat={},yed={};let alet='kalem',renk='#22313f',boy=1,ayna=false,arka=false,geri=[],ileri=[],bayt=0,degisti=()=>{},uyar=()=>{},kalemVar=false,parmak=true,hue=0;
try{kalemVar=localStorage.canliDefterKalem==='1'}catch{}
parmak=!kalemVar;
const EN={kalem:[5,9,17],firca:[26,46,80],pastel:[22,40,70],silgi:[30,60,110]};
const desen={};
function pastelDesen(r){if(desen[r])return desen[r];const c=yeni(128,128),d=c.x.createImageData(128,128);c.x.fillStyle=r;c.x.fillRect(0,0,1,1);const p=c.x.getImageData(0,0,1,1).data;
  for(let i=0;i<128*128;i++){const g=Math.random();d.data.set([p[0],p[1],p[2],g>.34?255:g>.16?120:0],i*4)}c.x.putImageData(d,0,0);return desen[r]=kat.boya.x.createPattern(c,'repeat')}

// ---- geri al: her adım, değişen dikdörtgenin eski hali
function kirp(r){const x=Math.max(0,Math.floor(r[0])),y=Math.max(0,Math.floor(r[1]));return[x,y,Math.min(KW,Math.ceil(r[2]))-x,Math.min(KH,Math.ceil(r[3]))-y]}
function adim(katlar,r){const[x,y,w,h]=kirp(r);if(w<=0||h<=0)return;const a={x,y,w,h,k:{}};
  for(const n of katlar){a.k[n]=yed[n].x.getImageData(x,y,w,h);bayt+=w*h*4;yed[n].x.clearRect(x,y,w,h);yed[n].x.drawImage(kat[n],x,y,w,h,x,y,w,h)}
  geri.push(a);for(const q of ileri)for(const n in q.k)bayt-=q.w*q.h*4;ileri=[];
  while(bayt>9e7&&geri.length>1){const q=geri.shift();for(const n in q.k)bayt-=q.w*q.h*4}
  degisti()}
function degis(al,ver){const a=al.pop();if(!a)return false;const b={x:a.x,y:a.y,w:a.w,h:a.h,k:{}};
  for(const n in a.k){b.k[n]=yed[n].x.getImageData(a.x,a.y,a.w,a.h);yed[n].x.putImageData(a.k[n],a.x,a.y);kat[n].x.clearRect(a.x,a.y,a.w,a.h);kat[n].x.drawImage(yed[n],a.x,a.y,a.w,a.h,a.x,a.y,a.w,a.h)}
  ver.push(b);degisti();return true}

// ---- çizgi
let cz=null;
const hangi=()=>alet==='silgi'?['cizgi','boya']:[alet==='kalem'?'cizgi':'boya'];
function kalinlik(e,v){let p;if(e.pointerType==='pen')p=Math.pow(Math.min(1,e.pressure||.05),.75);else p=Math.max(.28,.62-v*.05);
  const b=EN[alet][boy];if(alet==='kalem')return b*(.3+1.25*p);
  let k=b*(.4+.85*p);if(alet==='pastel'&&e.pointerType==='pen'){const egim=e.altitudeAngle!=null?1-e.altitudeAngle/1.571:Math.min(1,Math.hypot(e.tiltX||0,e.tiltY||0)/90);k*=1+Math.max(0,egim-.35)*1.6}return k}
function stil(x){if(alet==='silgi'){x.globalCompositeOperation='destination-out';x.strokeStyle='#000'}else{x.globalCompositeOperation='source-over';x.strokeStyle=renk==='gok'?`hsl(${hue%360} 88% 58%)`:alet==='pastel'?pastelDesen(renk):renk}}
function parca(a,b,c,k0,k1){ // a'dan c'ye, b kontrol noktası
  const L=Math.hypot(b[0]-a[0],b[1]-a[1])+Math.hypot(c[0]-b[0],c[1]-b[1]),n=Math.max(1,Math.min(24,Math.ceil(L/(renk==='gok'?7:6))));
  for(const ad of hangi()){const x=kat[ad].x;x.lineCap='round';x.lineJoin='round';let o=a;if(renk!=='gok')stil(x);const h0=hue;
    for(let i=1;i<=n;i++){const t=i/n,u=1-t,q=[u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]];if(renk==='gok'){hue=h0+L*t*.45;stil(x)}x.lineWidth=k0+(k1-k0)*t;
      x.beginPath();x.moveTo(o[0],o[1]);x.lineTo(q[0]+.01,q[1]);x.stroke();
      if(ayna){x.beginPath();x.moveTo(KW-o[0],o[1]);x.lineTo(KW-q[0]-.01,q[1]);x.stroke()}o=q}}
  const k=Math.max(k0,k1)/2+3;for(const q of ayna?[a,b,c,...[a,b,c].map(v=>[KW-v[0],v[1]])]:[a,b,c]){const r=cz.r;r[0]=Math.min(r[0],q[0]-k);r[1]=Math.min(r[1],q[1]-k);r[2]=Math.max(r[2],q[0]+k);r[3]=Math.max(r[3],q[1]+k)}}
let kutu;const yer=e=>[(e.clientX-kutu.left)*KW/kutu.width,(e.clientY-kutu.top)*KH/kutu.height];
function basla(e){const p=yer(e);cz={id:e.pointerId,tur:e.pointerType,s:p,m:p,k:0,r:[1e9,1e9,-1e9,-1e9],t:e.timeStamp,hz:0};cz.k=kalinlik(e,0);parca(p,p,p,cz.k,cz.k)}
function nokta(e){const p=yer(e),d=Math.hypot(p[0]-cz.s[0],p[1]-cz.s[1]);if(d<1.5)return;const dt=Math.max(1,e.timeStamp-cz.t);cz.hz+=(d/dt-cz.hz)*.3;cz.t=e.timeStamp;
  const k=cz.k+(kalinlik(e,cz.hz)-cz.k)*.45,m=[(cz.s[0]+p[0])/2,(cz.s[1]+p[1])/2];parca(cz.m,cz.s,m,cz.k,k);cz.s=p;cz.m=m;cz.k=k}
function bitir(){if(!cz)return;parca(cz.m,cz.s,cz.s,cz.k,cz.k*.8);const r=cz.r;cz=null;adim(hangi(),r)}
function vazgec(){if(!cz)return;const[x,y,w,h]=kirp(cz.r);for(const n of['cizgi','boya']){kat[n].x.clearRect(x,y,w,h);kat[n].x.drawImage(yed[n],x,y,w,h,x,y,w,h)}cz=null}

// ---- kova: çizgideki küçük açıklıkları kendisi kapatır
function kova(px,py){const S=2,w=KW/S,h=KH/S,N=w*h,al=n=>{const c=yeni(w,h,{willReadFrequently:true});c.x.drawImage(yed[n],0,0,w,h);return c.x.getImageData(0,0,w,h).data};
  const L=al('cizgi'),B=al('boya');let sx=Math.min(w-1,Math.max(0,px/S|0)),sy=Math.min(h-1,Math.max(0,py/S|0));
  const bul=(ok,R)=>{for(let r=0;r<=R;r++)for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;const x=sx+a,y=sy+b;if(x>=0&&y>=0&&x<w&&y<h&&ok(y*w+x))return y*w+x}return-1};
  const s=bul(i=>L[i*4+3]<110,9);if(s<0)return;const c=[0,1,2,3].map(k=>B[s*4+k]);
  const uygun=new Uint8Array(N),duvar=new Uint8Array(N);for(let i=0;i<N;i++){const a=B[i*4+3],es=Math.abs(a-c[3])<90&&(c[3]<40||Math.abs(B[i*4]-c[0])+Math.abs(B[i*4+1]-c[1])+Math.abs(B[i*4+2]-c[2])<110);if(L[i*4+3]<110&&es)uygun[i]=1;else duvar[i]=1}
  const d=ISK.uzaklik(duvar,w,h);let M=null,R=0;
  for(const r of[0,2.5,5,9]){const t=r?bul(i=>uygun[i]&&d[i]>r,r+6|0):s;if(t<0)break;const m=new Uint8Array(N),q=[t];m[t]=1;let sizdi=false;
    while(q.length){const i=q.pop(),x=i%w,y=i/w|0;if(!x||!y||x===w-1||y===h-1){sizdi=true;if(!arka||r)break}
      if(x&&!m[i-1]&&uygun[i-1]&&d[i-1]>r){m[i-1]=1;q.push(i-1)}if(x<w-1&&!m[i+1]&&uygun[i+1]&&d[i+1]>r){m[i+1]=1;q.push(i+1)}
      if(y&&!m[i-w]&&uygun[i-w]&&d[i-w]>r){m[i-w]=1;q.push(i-w)}if(y<h-1&&!m[i+w]&&uygun[i+w]&&d[i+w]>r){m[i+w]=1;q.push(i+w)}}
    if(!sizdi){M=m;R=r;break}if(arka&&!r){M=m}}
  if(!M){uyar('Burada açık bir yer var, boya dışarı akar. Çizgiyi kapatıp yeniden dene.');return}
  let sin=[];for(let i=0;i<N;i++)if(M[i])sin.push(i);
  const buyu=(n,ok)=>{for(let k=0;k<n;k++){const y=[];for(const i of sin){const x=i%w;for(const[j,o]of[[i-1,x>0],[i+1,x<w-1],[i-w,i>=w],[i+w,i<N-w]])if(o&&!M[j]&&ok(j)){M[j]=1;y.push(j)}}sin=y.length?y:[]}};
  if(R)buyu(Math.ceil(R)+1,j=>uygun[j]);sin=[];for(let i=0;i<N;i++)if(M[i])sin.push(i);buyu(2,()=>true);
  const m=yeni(w,h),D=m.x.createImageData(w,h);let r=[w,h,0,0];for(let i=0;i<N;i++)if(M[i]){D.data[i*4+3]=255;const x=i%w,y=i/w|0;if(x<r[0])r[0]=x;if(x>r[2])r[2]=x;if(y<r[1])r[1]=y;if(y>r[3])r[3]=y}
  m.x.putImageData(D,0,0);m.x.globalCompositeOperation='source-in';
  if(renk==='gok'){const g=m.x.createLinearGradient(r[0],r[1],r[2],r[3]);for(let i=0;i<=6;i++)g.addColorStop(i/6,`hsl(${i*52} 90% 62%)`);m.x.fillStyle=g}else m.x.fillStyle=renk;m.x.fillRect(0,0,w,h);
  kat.boya.x.globalCompositeOperation='source-over';kat.boya.x.drawImage(m,0,0,KW,KH);adim(['boya'],[r[0]*S-3,r[1]*S-3,r[2]*S+5,r[3]*S+5]);SES.pop()}

// ---- kalem ve avuç içi: kalem bir kez görülünce parmak ve avuç çizmez
function kur(el,dgs,uyr,parmakDegisti){degisti=dgs;uyar=uyr;
  for(const n of['boya','cizgi']){kat[n]=yeni(KW,KH);kat[n].className='kat';el.append(kat[n]);yed[n]=yeni(KW,KH,{willReadFrequently:true})}
  el.addEventListener('pointerdown',e=>{if(e.button>0)return;e.preventDefault();
    if(e.pointerType==='pen'){if(!kalemVar){kalemVar=true;parmak=false;try{localStorage.canliDefterKalem='1'}catch{}parmakDegisti()}if(cz&&cz.tur==='touch')vazgec()}
    else if(e.pointerType==='touch'&&!parmak){if(e.isPrimary)KAGIT.bosDokunus();return}
    if(cz)return;kutu=el.getBoundingClientRect();
    if(alet==='kova'){const[x,y]=yer(e);setTimeout(()=>kova(x,y),0);return}
    try{el.setPointerCapture(e.pointerId)}catch{}basla(e)});
  el.addEventListener('pointermove',e=>{if(!cz||e.pointerId!==cz.id)return;e.preventDefault();const c=e.getCoalescedEvents?e.getCoalescedEvents():[];if(c.length)for(const q of c)nokta(q);else nokta(e)});
  const son=e=>{if(cz&&e.pointerId===cz.id)bitir()};el.addEventListener('pointerup',son);el.addEventListener('pointercancel',son);el.addEventListener('lostpointercapture',son);
  // iPadOS'un el yazısı (Scribble) ve kaydırma hareketi çizgiyi yutmasın
  for(const t of['touchstart','touchmove','touchend'])el.addEventListener(t,e=>e.preventDefault(),{passive:false})}
const png=c=>new Promise(r=>c.toBlob(b=>b?b.arrayBuffer().then(r,()=>r(null)):r(null),'image/png'));
const coz=ab=>new Promise(r=>{if(!ab)return r(null);const u=URL.createObjectURL(new Blob([ab],{type:new Uint8Array(ab,0,1)[0]===82?'image/webp':'image/png'})),i=new Image;i.onload=()=>{URL.revokeObjectURL(u);r(i)};i.onerror=()=>{URL.revokeObjectURL(u);r(null)};i.src=u});
return{kur,kat,yed,yeni,png,coz,EN,
  get alet(){return alet},set alet(a){alet=a},get renk(){return renk},set renk(r){renk=r},get boy(){return boy},set boy(b){boy=b},get ayna(){return ayna},set ayna(a){ayna=a},
  get arka(){return arka},set arka(a){arka=a},get parmak(){return parmak},set parmak(p){parmak=p},get kalemVar(){return kalemVar},get ciziyor(){return!!cz},
  bosDokunus(){},geriAl:()=>!cz&&degis(geri,ileri),ileriAl:()=>!cz&&degis(ileri,geri),get geriVar(){return geri.length>0},get ileriVar(){return ileri.length>0},
  temizle(){for(const n in kat)kat[n].x.clearRect(0,0,KW,KH),kat[n].x.globalCompositeOperation='source-over';adim(['cizgi','boya'],[0,0,KW,KH])},
  async yukle(c,b){vazgec();geri=[];ileri=[];bayt=0;const[ci,bo]=await Promise.all([coz(c),coz(b)]);for(const[n,i]of[['cizgi',ci],['boya',bo]])for(const k of[kat[n],yed[n]]){k.x.globalCompositeOperation='source-over';k.x.clearRect(0,0,KW,KH);if(i)k.x.drawImage(i,0,0,KW,KH)}},
  bosMu(){const c=yeni(80,60,{willReadFrequently:true});c.x.drawImage(yed.boya,0,0,80,60);c.x.drawImage(yed.cizgi,0,0,80,60);const d=c.x.getImageData(0,0,80,60).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>8)n++;return n<8},
  async veri(){return{cizgi:await png(yed.cizgi),boya:await png(yed.boya)}}}})();
