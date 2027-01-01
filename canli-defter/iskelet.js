// İskelet: çizimin maskesi, kol bacak tahmini, ağırlıklar ve hareket duruşları. Çizim ekranı bilmez.
const ISK=(()=>{
const G=5,P=8;                       // bir hücre 5 kâğıt pikseli, çevrede 8 hücre boşluk
const TUR={bacak:{n:2,en:.35},kol:{n:2,en:.35},kanat:{n:2,en:.9},kuyruk:{n:4,en:.35},kulak:{n:2,en:.5},bas:{n:1,en:1.2},etek:{n:3,en:1.4}};
const yum=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};

// duvardan (1) uzaklık; d: hücre cinsinden
function uzaklik(dolu,w,h){
  const d=new Float32Array(w*h),B=1e6,k=Math.SQRT2;
  for(let i=0;i<w*h;i++)d[i]=dolu[i]?0:B;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;let v=d[i];
    if(x)v=Math.min(v,d[i-1]+1);if(y){v=Math.min(v,d[i-w]+1);if(x)v=Math.min(v,d[i-w-1]+k);if(x<w-1)v=Math.min(v,d[i-w+1]+k)}d[i]=v}
  for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const i=y*w+x;let v=d[i];
    if(x<w-1)v=Math.min(v,d[i+1]+1);if(y<h-1){v=Math.min(v,d[i+w]+1);if(x<w-1)v=Math.min(v,d[i+w+1]+k);if(x)v=Math.min(v,d[i+w-1]+k)}d[i]=v}
  return d}

// saydamlıktan gövde maskesi: küçük çizgi aralıklarını kapatır, içini doldurur
function maske(alfa,w0,h0){
  const w=w0+2*P,h=h0+2*P,a=new Uint8Array(w*h);let say=0;
  for(let y=0;y<h0;y++)for(let x=0;x<w0;x++)if(alfa[y*w0+x]>24){a[(y+P)*w+x+P]=1;say++}
  if(say<12)return null;
  const r=3,d=uzaklik(a,w,h),dis=new Uint8Array(w*h),q=[0];dis[0]=1;
  while(q.length){const i=q.pop(),x=i%w,y=i/w|0;for(const[j,ok]of[[i-1,x>0],[i+1,x<w-1],[i-w,y>0],[i+w,y<h-1]])if(ok&&!dis[j]&&d[j]>r){dis[j]=1;q.push(j)}}
  const e=uzaklik(dis,w,h),m=new Uint8Array(w*h);
  let x0=w,x1=0,y0=h,y1=0,n=0;
  for(let i=0;i<w*h;i++)if(a[i]||(!dis[i]&&e[i]>r+.6)){m[i]=1;n++;const x=i%w,y=i/w|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  const bos=new Uint8Array(w*h);for(let i=0;i<w*h;i++)bos[i]=m[i]?0:1;
  const ic=uzaklik(bos,w,h);let mer=0;for(let i=0;i<w*h;i++)if(ic[i]>ic[mer])mer=i;
  return{w,h,m,ic,mer,n,x0,x1:x1+1,y0,y1:y1+1}}

// maskenin içinden yürüyerek uzaklık. kaynak: hücre listesi. ust: en fazla uzaklık
function yurume(M,kaynak,ust=1e9,ek){
  const{w,m}=M,N=m.length,d=new Float32Array(N).fill(1e9),kim=new Int16Array(N).fill(-1),geri=new Int32Array(N).fill(-1);
  let kova=[[]];kaynak.forEach((i,k)=>{if(d[i]>0){d[i]=0;kim[i]=k;kova[0].push(i)}});
  const K=[[1,5],[-1,5],[w,5],[-w,5],[w+1,7],[w-1,7],[-w+1,7],[-w-1,7]];
  for(let c=0;c<kova.length;c++){const b=kova[c];if(!b)continue;for(const i of b){if(Math.round(d[i]*5)!==c)continue;
    for(const[o,m5]of K){const j=i+o;if(j<0||j>=N||!(m[j]||ek&&ek[j]))continue;const y=c+m5;if(y/5>ust)continue;if(y<Math.round(Math.min(d[j],1e6)*5)){d[j]=y/5;kim[j]=kim[i];geri[j]=i;(kova[y]=kova[y]||[]).push(j)}}}kova[c]=null}
  return{d,kim,geri}}

const hucre=(M,x,y)=>{const a=Math.max(0,Math.min(M.w-1,Math.round(x/G+P))),b=Math.max(0,Math.min(M.h-1,Math.round(y/G+P)));return b*M.w+a};
const kagit=(M,i)=>[(i%M.w-P)*G,((i/M.w|0)-P)*G];

// kol, bacak, kuyruk, kulak tahmini: gövde ortasından yürüyünce varılan uçlar
function tahmin(M){
  const{w,ic,x0,x1,y0,y1}=M,bw=x1-x0,bh=y1-y0,boy=Math.max(bw,bh);
  const Y=yurume(M,[M.mer]),uc=[],r=Math.max(4,Math.round(boy*.07));
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*w+x,v=Y.d[i];if(!M.m[i]||v>1e8||v<boy*.2)continue;let en=1;
    for(let b=-r;b<=r&&en;b++)for(let a=-r;a<=r;a++){const j=i+b*w+a;if(M.m[j]&&Y.d[j]<1e8&&(Y.d[j]>v||(Y.d[j]===v&&j<i))){en=0;break}}
    if(en)uc.push(i)}
  uc.sort((a,b)=>Y.d[b]-Y.d[a]);uc.length=Math.min(uc.length,14);
  const yol=uc.map(u=>{const p=[];for(let i=u;i>=0;i=Y.geri[i])p.push(i);return p});
  const iz=yol.map(p=>{const s=new Set;for(const i of p)for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++)s.add(i+b*w+a);return s});
  const cik=[];
  yol.forEach((p,k)=>{let t=0,n=0,son=p.length-1;
    for(let s=0;s<p.length;s++){const d=ic[p[s]],ort=n?t/n:d;
      if(s>r*.6&&(d>ort*1.75+1.2||iz.some((z,j)=>j!==k&&z.has(p[s])))){son=s;break}
      if(s>1){t+=d;n++}}
    const u=p.slice(0,son+1),en=n?t/n:1,uz=Y.d[u[0]]-Y.d[u[u.length-1]];
    if(uz<boy*.11||uz<en*2.1||en>boy*.1)return;
    const a=kagit(M,u[u.length-1]),z=kagit(M,u[0]),dx=z[0]-a[0],dy=z[1]-a[1],L=Math.hypot(dx,dy)||1,ty=((u[0]/w|0)-y0)/bh;
    let tur;if(dy/L>.55&&ty>.62)tur='bacak';else if(bw>bh*1.1&&Math.abs(dx/L)>.3&&Math.min((u[0]%w)-x0,x1-(u[0]%w))<bw*.14)tur='kuyruk';else if(dy/L<-.6&&ty<.35)tur='kulak';else tur=bw>bh*1.25?(Math.abs(dx/L)>.3?'kuyruk':'kulak'):'kol';
    const pts=[];for(let s=0;s<=8;s++)pts.push(kagit(M,u[Math.round((1-s/8)*(u.length-1))]));
    cik.push({tur,p:pts,uz})});
  const ky=cik.filter(c=>c.tur==='kuyruk').sort((a,b)=>b.uz-a.uz);ky.slice(1).forEach(c=>c.tur='kulak');cik.forEach(c=>delete c.uz);
  // etek: belden aşağı tek parça genişleyen gövde
  const satir=y=>{let a=-1,b=-1,n=0,en=0,bas=-1;for(let x=x0;x<=x1;x++){if(M.m[y*w+x]){if(bas<0)bas=x}else if(bas>=0){n++;if(x-bas>en){en=x-bas;a=bas;b=x}bas=-1}}return{en,o:(a+b)/2,n}};
  if(bh>bw*.9){let bel=null,by=0;for(let y=y0+bh*.36|0;y<y0+bh*.68;y++){const q=satir(y);if(q.en&&(!bel||q.en<bel.en)){bel=q;by=y}}
    let gen=null,gy=0;if(bel)for(let y=by+4;y<y0+bh*.97;y++){const q=satir(y);if(!gen||q.en>gen.en){gen=q;gy=y}}
    if(bel&&gen&&gen.en>bel.en*1.7&&gen.en>bh*.24&&gy-by>bh*.16){const u=q=>[(q[0]-P)*G,(q[1]-P)*G],a=u([bel.o,by]),b=u([gen.o,Math.min(y0+bh*.95,gy+2)]);
      for(let i=cik.length-1;i>=0;i--){const c=cik[i],ky=c.p[0][1];if(c.tur!=='kulak'&&ky>a[1]+(b[1]-a[1])*.25&&(c.tur!=='bacak'||c.p[8][1]-b[1]<bh*G*.05))cik.splice(i,1)}
      cik.unshift({tur:'etek',p:[a,[(a[0]+b[0])/2,(a[1]+b[1])/2],b]})}}
  return cik.slice(0,9)}

const ornekle=(p,n)=>{if(p.length<2)p=[p[0],p[0]];const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const T=L[L.length-1]||1,c=[];
  for(let k=0,i=1;k<n;k++){const h=T*k/(n-1);while(i<p.length-1&&L[i]<h)i++;const u=(h-L[i-1])/((L[i]-L[i-1])||1);c.push([p[i-1][0]+(p[i][0]-p[i-1][0])*u,p[i-1][1]+(p[i][1]-p[i-1][1])*u])}return{p:c,L:T}};

// çizilen çizginin gövdeye bağlı ucunu başa alır
function yonver(M,tur,p){
  const a=p[0],b=p[p.length-1];let ters;
  if(tur==='bacak'||tur==='etek')ters=a[1]>b[1];else if(tur==='bas'||tur==='kulak')ters=a[1]<b[1];
  else{const c=kagit(M,M.mer);const Y=yurume(M,[M.mer]);const u=q=>{const v=Y.d[hucre(M,q[0],q[1])];return v<1e8?v*G:Math.hypot(q[0]-c[0],q[1]-c[1])*1.2};ters=u(a)>u(b)}
  return ters?p.slice().reverse():p}

// çizgiyi uzvun ortasına kaydırır: kalem kenardan gitse de bütün kol birlikte döner
function ortala(M,k){const o=ornekle(k.p,28),T=TUR[k.tur],c=Math.max(3,Math.min(26,o.L/G*Math.min(T.en,.6)));if(k.tur==='etek'||k.tur==='bas')return o;
  const kay=o.p.map((q,i)=>{const a=o.p[Math.max(0,i-3)],b=o.p[Math.min(27,i+3)],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L;let en=M.ic[hucre(M,q[0],q[1])],ey=0;
    for(const s of[-1,1]){let once=en>0?M.ic[hucre(M,q[0],q[1])]:0,acik=once>0;for(let d=1;d<=c;d++){const v=M.ic[hucre(M,q[0]+nx*s*d*G,q[1]+ny*s*d*G)];if(acik&&v<once-1)break;if(v>0)acik=true;once=v;if(v>en+.2){en=v;ey=s*d}}}
    return{nx,ny,s:ey,en}});
  const or=kay.slice(9).map(q=>q.en).sort((a,b)=>a-b)[11];for(const q of kay)if(q.en>or*1.7)q.s=null; // gövdeye taşan örnekler komşusuna uyar
  for(let i=26;i>=0;i--)if(kay[i].s===null)kay[i].s=kay[i+1].s||0;if(kay[27].s===null)kay[27].s=0;
  let s=kay.map(q=>q.s);for(let t=0;t<3;t++)s=s.map((v,i)=>((s[i-1]??v)+v+(s[i+1]??v))/3);
  return{p:o.p.map((q,i)=>[q[0]+kay[i].nx*s[i]*G,q[1]+kay[i].ny*s[i]*G]),L:o.L}}
// her kemik için ağırlık haritası
function agirlik(M,kemik){
  const{w,m,ic}=M,N=m.length,K=kemik.map(k=>{
    const T=TUR[k.tur],o=ortala(M,k),L=o.L/G,ek=new Uint8Array(N),src=o.p.map(q=>{const i=hucre(M,q[0],q[1]);ek[i]=1;return i});
    const gen=[];for(let s=9;s<28;s++){let e=0;for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++)e=Math.max(e,ic[src[s]+b*w+a]||0);gen.push(e)}gen.sort((a,b)=>a-b);
    const R=Math.max(2.5,Math.min(L*T.en,gen[gen.length*.6|0])),eris=k.tur==='etek'?R*2.8+4:R*1.9+4,Y=yurume(M,src,eris,ek);
    const a=src[0],b=src[7],ax=a%w,ay=a/w|0;let ux=b%w-ax,uy=(b/w|0)-ay;const ul=Math.hypot(ux,uy)||1;ux/=ul;uy/=ul;
    const W=new Float32Array(N),t=new Float32Array(N),kar=Math.min(R*1.1,L*.3)+1;
    for(let i=0;i<N;i++){if(Y.kim[i]<0)continue;t[i]=Y.kim[i]/27;let v=1-yum(eris*.72,eris,Y.d[i]);
      if(Y.kim[i]<10){const s=((i%w)-ax)*ux+((i/w|0)-ay)*uy;v*=yum(-kar*.45,kar*.9,s)}W[i]=v}
    const ek2=[];const n=T.n;for(let s=0;s<n;s++)ek2.push(o.p[Math.round(s/n*27)]);
    const tip=o.p[27],dx=tip[0]-o.p[0][0],dy=tip[1]-o.p[0][1];
    return{tur:k.tur,n,W,t,d:Y.d,R,eklem:ek2,dx,dy,aci:Math.atan2(dy,dx),L:o.L}});
  for(let i=0;i<N;i++){let en=1e9;for(const k of K)if(k.W[i]>0)en=Math.min(en,k.d[i]/k.R);let t=0;
    for(const k of K)if(k.W[i]>0){const f=k.d[i]/k.R;if(f>en)k.W[i]*=Math.max(0,1-(f-en)*2.2);t+=k.W[i]}
    if(t>1)for(const k of K)k.W[i]/=t}
  for(const k of K)for(let s=0;s<7;s++){const o=k.W.slice();for(let i=w;i<N-w;i++)if(m[i]){let t=o[i]*2,n=2;for(const j of[i-1,i+1,i-w,i+w])if(m[j]){t+=o[j];n++}k.W[i]=t/n}}
  const cx=(M.x0+M.x1)/2*G-P*G;let sol=K.filter(k=>k.tur==='bacak').sort((a,b)=>a.eklem[0][0]-b.eklem[0][0]);
  sol.forEach((k,i)=>k.sira=sol.length===4?[0,1,1,0][i]:i%2);
  for(const k of K){k.sira=k.sira||0;k.yan=(k.dx/k.L+(k.eklem[0][0]-cx)/((M.x1-M.x0)*G)*1.2)>=0?1:-1}
  // maskenin dışındaki noktalar en yakın maske hücresini kullanır
  const yak=new Int32Array(N).fill(-1),q=[];for(let i=0;i<N;i++)if(m[i]){yak[i]=i;q.push(i)}
  for(let b=0;b<q.length;b++){const i=q[b],x=i%w;for(const[j,ok]of[[i-1,x>0],[i+1,x<w-1],[i-w,i>=w],[i+w,i<N-w]])if(ok&&yak[j]<0){yak[j]=yak[i];q.push(j)}}
  return{K,yak}}

// bir noktanın bağlı olduğu parçalar: [[matris no, ağırlık], ...]
function bagla(M,A,x,y){
  const i=A.yak[hucre(M,x,y)],c=[];let top=0,no=1;
  for(const k of A.K){const v=k.W[i];if(v>.01){top+=v;const s=Math.max(0,Math.min(k.n-1,k.t[i]*k.n-.5)),a=Math.floor(s),f=yum(.2,.8,s-a);
      if(k.n>1&&a<k.n-1){if(f<1)c.push([no+a,v*(1-f)]);if(f>0)c.push([no+a+1,v*f])}else c.push([no+Math.min(a,k.n-1),v])}no+=k.n}
  if(top<.995)c.push([0,1-top]);return c}

const sar=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a},kis=(a,b)=>Math.max(-b,Math.min(b,a));
// duruş: hareket adı ve zamana göre kök ve kemik açıları. yon: 0 önden, diğerleri yandan
function durus(K,har,t,yon,T){
  const DV=ISK.vurus!=null?ISK.vurus*Math.PI:T*8.4;const kok={y:0,x:0,r:0,sx:1,sy:1,dalga:0},S=Math.sin,a=[],ayak=K.some(k=>k.tur==='bacak');
  const f=t*9;let yukari=0,savur=0;
  if(har==='dur'){kok.sy=1+S(T*2.4)*.018;kok.sx=1-S(T*2.4)*.012}
  else if(har==='yuru'){if(ayak){kok.y=-Math.abs(S(f))*.035;kok.r=S(f)*.035}else{const u=Math.abs(S(f*.62));kok.y=-u*.14;kok.sy=.9+u*.16;kok.sx=1.08-u*.12;kok.r=S(f*.62)*.05}}
  else if(har==='zipla'){if(t<.16){kok.sy=1-t/.16*.24;kok.sx=1+t/.16*.14}else if(t<.72){const u=(t-.16)/.56;kok.y=-4*u*(1-u)*.62;kok.sy=1.1;kok.sx=.94;yukari=1}else{const u=Math.min(1,(t-.72)/.22);kok.sy=.78+.22*u;kok.sx=1.14-.14*u}}
  else if(har==='takla'){const u=Math.min(1,t/.95);kok.y=-4*u*(1-u)*.75;kok.r=yum(0,1,u)*Math.PI*2;yukari=.5}
  else if(har==='dans'){const b=DV;kok.y=-Math.abs(S(b))*.07;kok.r=S(b/2)*.13;kok.sy=1+S(b*2)*.045;kok.x=S(b/2)*.07}
  else if(har==='uc'){kok.y=S(T*5)*.025;kok.r=.05}
  else if(har==='yuz'){kok.y=S(T*3)*.02;kok.dalga=.035}
  else if(har==='suzul'){kok.y=S(T*1.6)*.04;kok.r=S(T*.9)*.13}
  else if(har==='gidik'){kok.r=S(t*32)*.07;kok.sy=1+S(t*26)*.05}
  else if(har==='don'){const u=Math.min(1,t/2.2),d=yum(0,1,u)*Math.PI*6;kok.sx=Math.cos(d);if(Math.abs(kok.sx)<.2)kok.sx=.2*(kok.sx<0?-1:1);kok.y=-Math.sin(u*Math.PI)*.05;savur=Math.sin(u*Math.PI)}
  else if(har==='buyu'){kok.r=S(t*3)*.03;kok.y=-yum(0,.4,t)*(1-yum(2,2.4,t))*.04;savur=.35*yum(0,.4,t)*(1-yum(2,2.4,t))}
  else if(har==='selam'){kok.r=S(t*4)*.03}
  let kol=0;
  for(const k of K){const y=-k.yan;let r=new Array(k.n).fill(0),sy=1,sx=1,g=k.sira?Math.PI:0;
    const hedef=(der)=>kis(sar((k.yan>0?-der:der-Math.PI)-k.aci),2);
    if(k.tur==='bacak'){const o=yon?1:.34;
      if(har==='yuru'){r[0]=S(f+g)*.55*o;r[1]=Math.max(0,S(f+g+1.9))*.75*o*(yon||1);if(!yon)sy=1-Math.max(0,S(f+g))*.22}
      else if(har==='zipla'&&yukari){r[0]=y*.35;r[1]=-y*.5}
      else if(har==='dans'){r[0]=S(DV+g)*.3;sy=1-Math.max(0,S(DV+g))*.2}
      else if(har==='yuz'){r[0]=S(T*9+g)*.38;r[1]=S(T*9+g-1)*.3}
      else if(har==='suzul'){r[0]=S(T*2+g)*.25;r[1]=S(T*2+g-1)*.2}
      else if(har==='uc'){r[0]=(yon||0)*.35+S(T*5+g)*.12}
      else if(har==='takla'){r[0]=y*.5;r[1]=-y*.9}}
    else if(k.tur==='kol'){const i=kol++;
      if(har==='yuru')r[0]=S(f+(i%2?0:Math.PI))*.42,r[1]=S(f+(i%2?0:Math.PI)-.7)*.2;
      else if(har==='zipla'||har==='takla')r[0]=yukari?hedef(1)*.85:0;
      else if(har==='dans'){const u=.5+.5*S(DV/2+(i%2)*Math.PI);r[0]=hedef(.62)*u+y*.12;r[1]=S(DV)*.2}
      else if(har==='selam'&&i===0){r[0]=hedef(1.1)*yum(0,.3,t)*(1-yum(1.5,1.8,t));r[1]=S(t*13)*.42}
      else if(har==='buyu'){r[0]=hedef(i%2?.55:.95)*yum(0,.35,t)*(1-yum(2,2.4,t));r[1]=S(t*9+i)*.22}
      else if(har==='don')r[0]=hedef(.25)*savur;
      else if(har==='uc')r[0]=hedef(.1)+S(T*9)*.25;
      else if(har==='yuz')r[0]=S(T*5+i*Math.PI)*.6,r[1]=S(T*5+i*Math.PI-1)*.3;
      else if(har==='suzul')r[0]=y*.3+S(T*1.7+i)*.3;
      else r[0]=S(T*2.4+i)*.05+(har==='gidik'?y*.3+S(t*30)*.2:0)}
    else if(k.tur==='kanat'){const hiz=har==='uc'?13:har==='zipla'||har==='takla'?18:har==='dans'?8.4:3,gen=har==='uc'?.62:har==='dur'||har==='selam'?.13:.38;r[0]=y*(S(T*hiz)*gen+.08);r[1]=y*S(T*hiz-.9)*gen*.6}
    else if(k.tur==='kuyruk'){const hiz=har==='yuru'||har==='dans'||har==='yuz'?8:har==='gidik'?16:3.2,gen=har==='dur'?.11:.2;for(let s=0;s<k.n;s++)r[s]=S(T*hiz-s*.8)*gen}
    else if(k.tur==='kulak'){const hiz=har==='dur'||har==='suzul'?2.4:9;r[0]=S(T*hiz)*.09-(har==='zipla'&&yukari?y*.25:0);r[1]=S(T*hiz-.8)*.14}
    else if(k.tur==='etek'){const hiz=har==='dur'?2.2:har==='yuru'?9:har==='dans'?8.4:har==='suzul'||har==='yuz'?3:6,gen=har==='dur'?.035:har==='dans'?.13:.08;
      for(let s=0;s<k.n;s++)r[s]=S(T*hiz-s*1.1)*gen;sx=1+savur*.5+(har==='dans'?Math.abs(S(DV))*.14:0)+(yukari?.22:0)+(har==='uc'?.12:0);sy=1-savur*.14}
    else if(k.tur==='bas'){r[0]=har==='dans'?S(DV)*.17:har==='yuru'?S(f)*.05:har==='gidik'?S(t*30)*.1:S(T*1.3)*.045}
    a.push({r,sx,sy})}
  return{kok,a}}

// 2x3 matrisler: 0 gövde, sonra kemiklerin parçaları
function matrisler(K,poz){
  const c=[[1,0,0,1,0,0]];
  K.forEach((k,n)=>{let u=[1,0,0,1,0,0];for(let s=0;s<k.n;s++){const[x,y]=k.eklem[s],r=poz.a[n].r[s],C=Math.cos(r),Z=Math.sin(r),q=s?1:poz.a[n].sy,X=s?1:poz.a[n].sx;
    const a=[C*X,Z*X,-Z*q,C*q,x-C*X*x+Z*q*y,y-Z*X*x-C*q*y];
    u=[u[0]*a[0]+u[2]*a[1],u[1]*a[0]+u[3]*a[1],u[0]*a[2]+u[2]*a[3],u[1]*a[2]+u[3]*a[3],u[0]*a[4]+u[2]*a[5]+u[4],u[1]*a[4]+u[3]*a[5]+u[5]];c.push(u)}});
  return c}
const uygula=(Mt,b,x,y)=>{let X=0,Y=0;for(const[i,w]of b){const m=Mt[i];X+=w*(m[0]*x+m[2]*y+m[4]);Y+=w*(m[1]*x+m[3]*y+m[5])}return[X,Y]};
return{G,P,TUR,maske,uzaklik,tahmin,agirlik,bagla,durus,matrisler,uygula,yonver,ornekle,hucre,yum}})();
if(typeof module!=='undefined')module.exports=ISK;
