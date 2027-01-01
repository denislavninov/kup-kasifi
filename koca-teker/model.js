/* Koca Teker: 3 boyutlu modeller. Hepsi kodla çizilir, dışarıdan resim yok. */
(function(K){
const T=THREE,PI=Math.PI;T.ColorManagement.legacyMode=false;
const mat={};
const M=(renk,o)=>{const a=renk+JSON.stringify(o||0);return mat[a]||(mat[a]=new T.MeshStandardMaterial(Object.assign({color:renk,roughness:.42,metalness:.05},o)))};
const boya=c=>M(c,{roughness:.22,metalness:.15}), lastik=c=>M(c,{roughness:.85}), krom=()=>M('#dfe6ee',{roughness:.18,metalness:.9}), koyu=()=>M('#22222c',{roughness:.6}), cam=()=>M('#18304a',{roughness:.06,metalness:.5}), isik=c=>M(c,{emissive:c,emissiveIntensity:.9});

/* parçaları malzemeye göre tek ağa toplar: az çizim çağrısı */
class Yap{constructor(){this.g=new Map()}
 ek(geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx){const q=geo.index?geo.toNonIndexed():geo.clone();
  q.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)));
  if(!this.g.has(m))this.g.set(m,[]);this.g.get(m).push(q);return this}
 geo(l){let n=0;for(const g of l)n+=g.attributes.position.count;const p=new Float32Array(n*3),r=new Float32Array(n*3),u=new Float32Array(n*2);let o=0;
  for(const g of l){p.set(g.attributes.position.array,o*3);r.set(g.attributes.normal.array,o*3);if(g.attributes.uv)u.set(g.attributes.uv.array,o*2);o+=g.attributes.position.count;g.dispose()}
  const b=new T.BufferGeometry();b.setAttribute('position',new T.BufferAttribute(p,3));b.setAttribute('normal',new T.BufferAttribute(r,3));b.setAttribute('uv',new T.BufferAttribute(u,2));return b}
 bitir(golge=true){const G=new T.Group();for(const[m,l]of this.g){const a=new T.Mesh(this.geo(l),m);a.castShadow=golge;a.receiveShadow=golge;G.add(a)}return G}}

const kutu=(a,b,c)=>new T.BoxGeometry(a,b,c), kure=(r,n=14)=>new T.SphereGeometry(r,n,n*.7|0), sil=(a,b,h,n=14)=>new T.CylinderGeometry(a,b,h,n), koni=(r,h,n=12)=>new T.ConeGeometry(r,h,n);
// yandan görünüş (z ileri, y yukarı) -> kalınlığı x olan yuvarlak kenarlı gövde
function profil(f,en,bv=.1){const s=new T.Shape();f(s);const g=new T.ExtrudeGeometry(s,{depth:en-bv*2,bevelEnabled:bv>0,bevelSize:bv,bevelThickness:bv,bevelSegments:3,curveSegments:10});
 g.translate(0,0,-(en-bv*2)/2);g.rotateY(-PI/2);return g}   // şekil x'i -> z ileri
const yuvKutu=(en,boy,uz,r=.12)=>profil(s=>{const a=uz/2-r,b=boy/2-r;s.moveTo(-a,-b);s.lineTo(a,-b);s.lineTo(a,b);s.lineTo(-a,b)},en,r);

function doku(w,h,f,tek){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;if(tek)t.wrapS=t.wrapT=T.RepeatWrapping;return t}
const once={};const tekil=(a,f)=>once[a]||(once[a]=f());
/* ---- gerçekçi kaporta: kesitlerden örülen yüzeyler ---- */
const egri=n=>{const k=n.length,d=[],m=[];for(let i=0;i<k-1;i++)d.push((n[i+1][1]-n[i][1])/(n[i+1][0]-n[i][0]));for(let i=0;i<k;i++)m.push(i==0?d[0]:i==k-1?d[k-2]:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
 return x=>{if(x<=n[0][0])return n[0][1];if(x>=n[k-1][0])return n[k-1][1];let i=0;while(x>n[i+1][0])i++;const h=n[i+1][0]-n[i][0],t=(x-n[i][0])/h,a=t*t,b=a*t;return(2*b-3*a+1)*n[i][1]+(b-2*a+t)*h*m[i]+(3*a-2*b)*n[i+1][1]+(b-a)*h*m[i+1]}};
// satırlardan yüzey; sinif(i,j) her dörtgene malzeme adı verir
function yuzey(S,sinif,mer){const n=S[0].length,p=[],ix=[],ad=[];for(const r of S)for(const q of r)p.push(...q);
 for(let i=0;i<S.length-1;i++)for(let j=0;j<n-1;j++){const a=i*n+j,b=a+1,c=a+n,d=c+1;ix.push(a,b,c,b,d,c);const s=sinif?sinif(i,j):'g';ad.push(s,s)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));let t=0;const A=new T.Vector3(),B_=new T.Vector3(),C=new T.Vector3(),o=new T.Vector3(...mer);
 for(let i=0;i<ix.length;i+=3){A.fromArray(p,ix[i]*3);B_.fromArray(p,ix[i+1]*3);C.fromArray(p,ix[i+2]*3);const m=A.clone().add(B_).add(C).divideScalar(3).sub(o);t+=B_.sub(A).cross(C.sub(A)).dot(m)}
 if(t<0)for(let i=0;i<ix.length;i+=3){const q=ix[i];ix[i]=ix[i+1];ix[i+1]=q}
 g.setIndex(ix);g.computeVertexNormals();const N=g.attributes.normal.array,cik={};
 for(let f=0;f<ad.length;f++){const c=cik[ad[f]]||(cik[ad[f]]={p:[],n:[],u:[]});let ny=0,mx=0;for(let k=0;k<3;k++){ny+=N[ix[f*3+k]*3+1];mx+=p[ix[f*3+k]*3]}
  const ust=ny/3>.72,sol=mx>0;for(let k=0;k<3;k++){const q=ix[f*3+k]*3,x=p[q],y=p[q+1],z=p[q+2];c.p.push(x,y,z);c.n.push(N[q],N[q+1],N[q+2]);
   if(ust)c.u.push((z+3)/6,(x+1.15)/2.3/3);else c.u.push(sol?(3-z)/6:(z+3)/6,(sol?2/3:1/3)+kisla((y-1.85)/2,0,.995)/3)}}
 const r={};for(const a in cik){const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(cik[a].p,3));b.setAttribute('normal',new T.Float32BufferAttribute(cik[a].n,3));b.setAttribute('uv',new T.Float32BufferAttribute(cik[a].u,2));r[a]=b}return r}
const kisla=(v,a,b)=>v<a?a:v>b?b:v;
/* alt kaporta. t: {ust,en: [z,değer] eğrileri, alt, ak:[dingil z'leri], ar: çamurluk yarıçapı, ay: teker merkezi y, sis: çamurluk şişkinliği} */
function kaporta(t){const us=egri(t.ust),en=egri(t.en),z0=t.en[0][0],z1=t.en[t.en.length-1][0],S=[],n=t.n||96;
 const halka=z=>{let w=en(z),yt=us(z),yb=t.alt;for(const a of t.ak){const q=t.ar*t.ar-(z-a)**2;if(q>0)yb=Math.max(yb,t.ay+Math.sqrt(q));w+=t.sis*Math.exp(-(((z-a)/(t.ar*.8))**2))}
  yb=Math.min(yb,yt-.14);const r=Math.min(t.r||.2,(yt-yb)*.7),L=[];for(let i=0;i<=6;i++){const q=i/6;L.push([w*(.965+.035*Math.sin(q*PI*.62)/Math.sin(PI*.62*.8)),yb+(yt-r-yb)*q])}const w1=L[6][0];
  for(let i=1;i<=6;i++){const a=i/6*PI/2;L.push([w1-r+r*Math.cos(a),yt-r+r*Math.sin(a)])}for(let i=1;i<=5;i++){const x=(w1-r)*(1-i/5);L.push([x,yt+(t.tac||.06)*(1-(x/(w1-r))**2)])}
  return[...L.map(q=>[q[0],q[1],z]),...L.slice(0,-1).reverse().map(q=>[-q[0],q[1],z])]};
 for(let i=0;i<=n;i++)S.push(halka(z0+(z1-z0)*i/n));const kap=(r)=>{const y=(r[0][1]+r[Math.floor(r.length/2)][1])/2;return r.map(q=>[0,y,q[2]])};
 return yuzey([kap(S[0]),S[0].map(q=>[...q]),...S,S[n].map(q=>[...q]),kap(S[n])],null,[0,(t.alt+us(0))/2,0]).g}
/* kabin. sev: [y, ön z, arka z, yarım en]; cs: cam alt/üst satırı; pil: yan camların [baş,son] oranları */
function kabin(t){const S=t.sev.map(([y,zf,zr,w],si)=>{const c=Math.min(.13,w*.3),uz=zf-zr,a=[[0,zf+.05*(w>.3)],[w-c-.06,zf+.015],[w-c*.55,zf-c*.25],[w-c*.1,zf-c*.8]];for(const[p,q]of t.pil)a.push([w,zf-uz*p],[w,zf-uz*q]);a.push([w-c*.1,zr+c*.8],[w-c*.55,zr+c*.25],[w-c-.08,zr],[0,zr-.02]);
   return[...a.map(q=>[q[0],y,q[1]]),...a.slice(0,-1).reverse().map(q=>[-q[0],y,q[1]])]});
 const m=4+t.pil.length*2+4,cam=new Set([0,m-2]);t.pil.forEach((_,i)=>cam.add(4+i*2));
 const mid=t.sev[1];return yuzey(S,(i,j)=>{const q=j<m-1?j:2*(m-1)-1-j;return i>=t.cs[0]&&i<t.cs[1]&&cam.has(q)?'cam':'g'},[0,mid[0]+.3,(mid[1]+mid[2])/2])}

/* kaplama: yan (sol, sağ) ve üst görünüş tek resimde. çiz(x,W,H,tur) ön taraf sağda olacak şekilde çizer */
function kaplama(m,T_=1024){const c=document.createElement('canvas');c.width=c.height=T_;const x=c.getContext('2d'),W=T_,H=T_/3;
 const bant=(y,f)=>{x.save();x.beginPath();x.rect(0,y,W,H);x.clip();x.translate(0,y);f();x.restore()};
 const Z=z=>(z+3)/6*W,Y=y=>H-(y-1.85)/2*H;
 const yan=()=>{x.fillStyle=m.govde;x.fillRect(0,0,W,H);m.yan(x,W,H,Z,Y);
  // kapı, kaput ve kasa çizgileri, kapı kolu
  x.strokeStyle='rgba(0,0,0,.62)';x.lineWidth=3.2;x.beginPath();const[a,b]=m.kapi||[-.95,.85];x.moveTo(Z(a),Y(3.1));x.lineTo(Z(a),Y(2.12));x.lineTo(Z(b-.12),Y(2.12));x.quadraticCurveTo(Z(b),Y(2.3),Z(b),Y(3.1));x.stroke();x.beginPath();x.moveTo(Z(b),Y(2.86));x.lineTo(Z(2.75),Y(2.72));x.stroke();
  x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=1.5;x.beginPath();x.moveTo(Z(a)+3,Y(3.1));x.lineTo(Z(a)+3,Y(2.12)-3);x.stroke();
  x.fillStyle='#111';x.fillRect(Z(a)+12,Y(2.86),34,9);x.fillStyle='#d8dde4';x.fillRect(Z(a)+14,Y(2.855),30,4)};
 const yazi=(z)=>{if(!m.yazi)return;x.save();x.translate(z,Y(m.yy||2.5));x.transform(1,0,-.18,1,0,0);x.font="800 "+(m.yb||62)+"px 'Baloo 2',sans-serif";x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=13;x.strokeStyle=m.yk||'#111';x.strokeText(m.yazi,0,0);x.fillStyle=m.yr||'#fff';x.fillText(m.yazi,0,0);x.restore()};
 bant(0,()=>{x.save();x.translate(W,0);x.scale(-1,1);yan();x.restore();yazi(W-Z(0))});bant(H,()=>{yan();yazi(Z(0))});
 bant(2*H,()=>{x.fillStyle=m.govde;x.fillRect(0,0,W,H);m.ustc&&m.ustc(x,W,H,Z);x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=3;x.strokeRect(Z(1.15),H*.1,Z(2.72)-Z(1.15),H*.8)});
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t}
const alevler=(x,x0,x1,y,h,n,r)=>{ // önden (sağdan) arkaya yalayan alev dilleri
 for(const[k,renk]of r.map((q,i)=>[1-i*.24,q])){x.fillStyle=renk;x.beginPath();x.moveTo(x1,y-h*.5*k);const H=h*k/n,L=(x1-x0)*k;
  for(let i=0;i<n;i++){const a=y-h*.5*k+H*i,u=L*(.55+.45*Math.sin(i*2.3+1));x.bezierCurveTo(x1-L*.3,a,x1-u*.6,a-H*.25,x1-u,a+H*.25);x.bezierCurveTo(x1-u*.62,a+H*.45,x1-u*.42,a+H*.95,x1-L*.26,a+H*.72);x.quadraticCurveTo(x1-L*.18,a+H*.9,x1-L*.26,a+H)}
  x.lineTo(x1,y+h*.5*k);x.closePath();x.fill()}};
const agiz=(x,Z,Y,ic='#a01020')=>{x.fillStyle='#14060a';x.beginPath();x.moveTo(Z(2.95),Y(2.5));x.lineTo(Z(1.25),Y(2.72));x.quadraticCurveTo(Z(1.05),Y(2.62),Z(1.3),Y(2.52));x.lineTo(Z(2.95),Y(1.9));x.fill();x.fillStyle=ic;x.beginPath();x.moveTo(Z(2.95),Y(2.38));x.lineTo(Z(1.45),Y(2.63));x.lineTo(Z(2.95),Y(2.05));x.fill();x.fillStyle='#fffdf2';for(let i=0;i<8;i++){const a=2.92-i*.2,u=Y(2.5+(2.95-a)*.13);x.beginPath();x.moveTo(Z(a),u-2);x.lineTo(Z(a-.19),u-6);x.lineTo(Z(a-.1),u+30-i*2.4);x.fill()}};
const gozc=(x,Z,Y,r='#ffd21f')=>{x.fillStyle='#111';x.beginPath();x.moveTo(Z(2.5),Y(2.68));x.lineTo(Z(1.75),Y(2.92));x.lineTo(Z(1.85),Y(2.72));x.fill();x.fillStyle=r;x.beginPath();x.moveTo(Z(2.38),Y(2.7));x.lineTo(Z(1.84),Y(2.875));x.lineTo(Z(1.93),Y(2.74));x.fill();x.fillStyle='#111';x.beginPath();x.ellipse(Z(2.08),Y(2.77),4,9,0,0,7);x.fill()};
const boyam=new Map();const boyaMat=(m)=>{if(!boyam.has(m)){const t=kaplama(m);boyam.set(m,new T.MeshPhysicalMaterial({map:t,roughness:m.mat||.34,metalness:m.metal??.35,clearcoat:m.mat?.25:1,clearcoatRoughness:.04,envMapIntensity:.8}))}return boyam.get(m)};
const camM=()=>M('#0b1119',{roughness:.04,metalness:.85,envMapIntensity:1.3}), siyah=()=>M('#141418',{roughness:.55,metalness:.25}), celik=()=>M('#8b929c',{roughness:.32,metalness:.9});

/* ---- tekerlek: gerçek dişli lastik, derin jant ---- */
const tekerG={};
function yaniYazi(){return tekil('yyazi',()=>{const t=doku(512,512,x=>{x.clearRect(0,0,512,512);x.fillStyle='#f4f4f0';x.font="800 50px 'Baloo 2',sans-serif";x.textAlign='center';x.textBaseline='middle';for(const d of[0,PI])for(const[i,h]of[...'KOCA TEKER'].entries()){x.save();x.translate(256,256);x.rotate(d+(i-4.5)*.19);x.fillText(h,0,-211);x.restore()}});return new T.MeshStandardMaterial({map:t,transparent:true,roughness:.8,polygonOffset:true,polygonOffsetFactor:-2})})}
function teker(renk,jant){const a=renk+jant;if(!tekerG[a]){const Y=new Yap(),R=1.32,W=.62,L=M(renk,{roughness:.88,envMapIntensity:.45});
  const p=[[.6,-W*.74],[.66,-W*.9],[.82,-W],[1.02,-W*.99],[1.13,-W*.9],[1.18,-W*.7],[1.19,0],[1.18,W*.7],[1.13,W*.9],[1.02,W*.99],[.82,W],[.66,W*.9],[.6,W*.74]].map(q=>new T.Vector2(q[0],q[1]));Y.ek(new T.LatheGeometry(p,40),L,0,0,0,0,0,PI/2);
  for(let i=0;i<18;i++)for(const s of[-1,1]){const t=(i+(s>0?.5:0))/18*2*PI;for(const[x,d,en,ac]of[[.1,-.11,.24,.75],[.28,.03,.24,.5],[.46,.12,.24,.22]]){const g=kutu(en,.17,.17);g.rotateY(s*ac);g.translate(s*x,R-.1,d);g.rotateX(t);Y.ek(g,L)}const g=kutu(.13,.3,.16);g.rotateZ(-s*.35);g.translate(s*.6,R-.2,.15);g.rotateX(t);Y.ek(g,L)}
  const jm=M(jant,{roughness:.25,metalness:.75});
  for(const s of[-1,1]){ // derin çanak, kollar, kilit halkası, cıvatalar
   const c=[[.64,W*.86],[.6,W*.8],[.57,W*.5],[.5,W*.2],[.2,W*.16]].map(q=>new T.Vector2(q[0],q[1]*s));Y.ek(new T.LatheGeometry(c,30),M('#33363d',{roughness:.3,metalness:.9,side:T.DoubleSide}),0,0,0,0,0,-PI/2);
   Y.ek(new T.TorusGeometry(.62,.055,8,36),jm,s*W*.9,0,0,0,PI/2);for(let i=0;i<16;i++){const q=i/16*2*PI;Y.ek(sil(.022,.022,.05,6),krom(),s*(W*.9+.05),Math.sin(q)*.62,Math.cos(q)*.62,0,0,PI/2)}
   for(let i=0;i<8;i++){const g=yuvKutu(.1,.13,.42,.03);g.rotateY(-s*.22);g.translate(s*W*.52,0,.38);g.rotateX(i/8*2*PI);Y.ek(g,jm)}
   Y.ek(sil(.24,.27,.2,20),jm,s*W*.56,0,0,0,0,-s*PI/2);Y.ek(sil(.16,.2,.2,16),krom(),s*W*.8,0,0,0,0,-s*PI/2);for(let i=0;i<8;i++){const q=i/8*2*PI+.2;Y.ek(sil(.024,.024,.05,6),siyah(),s*W*.74,Math.sin(q)*.21,Math.cos(q)*.21,0,0,PI/2)}
   Y.ek(new T.RingGeometry(.68,1.12,40),yaniYazi(),s*(W+.012),0,0,0,s*PI/2)}
  tekerG[a]=Y.bitir()}
 return tekerG[a].clone()}

/* ---- kasa tipleri ---- */
const A=1.9,AK=[-A,A];
const KASA={
 pikap:{al:{ust:[[-2.9,2.86],[-2.84,3.02],[-1.2,3.05],[1.05,3.05],[1.9,3],[2.55,2.9],[2.8,2.76],[2.9,2.6]],en:[[-2.9,.99],[-2.7,1.04],[0,1.05],[2.2,1.04],[2.65,.99],[2.9,.88]],alt:2.02,ak:AK,ar:1.1,ay:1.42,sis:.07,r:.17},
  ka:{sev:[[2.98,1.3,-1.2,1],[3.1,1.2,-1.19,.985],[3.62,.56,-1.1,.85],[3.7,.44,-1.05,.81],[3.76,.25,-.92,.7],[3.79,0,-.6,.35],[3.795,-.2,-.35,.001]],cs:[1,2],pil:[[.14,.5],[.56,.93]]},kasa:1},
 klasik:{al:{ust:[[-2.9,2.62],[-2.7,2.92],[-2.2,3.05],[-1,3.06],[1,3.1],[1.7,3.12],[2.3,3.02],[2.65,2.8],[2.85,2.5]],en:[[-2.9,.8],[-2.6,.95],[0,.97],[2.1,.93],[2.6,.84],[2.85,.66]],alt:2,ak:AK,ar:1.08,ay:1.42,sis:.17,r:.3,tac:.1},
  ka:{sev:[[3,1.1,-1.35,.94],[3.14,1.02,-1.32,.92],[3.6,.62,-1.2,.82],[3.74,.44,-1.08,.75],[3.84,.16,-.85,.6],[3.89,-.1,-.6,.3],[3.9,-.3,-.4,.001]],cs:[1,2],pil:[[.16,.84]]},kasa:1},
 suv:{al:{ust:[[-2.9,2.9],[-2.84,3.04],[1.1,3.05],[2,3.02],[2.6,2.95],[2.82,2.82],[2.9,2.62]],en:[[-2.9,1],[-2.75,1.05],[0,1.05],[2.4,1.04],[2.75,.99],[2.9,.9]],alt:2.02,ak:AK,ar:1.1,ay:1.42,sis:.07,r:.14},
  ka:{sev:[[2.98,1.25,-2.84,1.01],[3.1,1.17,-2.83,1],[3.68,.62,-2.68,.89],[3.77,.5,-2.6,.85],[3.83,.3,-2.4,.72],[3.86,0,-1.8,.35],[3.865,-.8,-1.1,.001]],cs:[1,2],pil:[[.1,.33],[.37,.6],[.64,.94]]}},
 bocek:{al:{ust:[[-2.8,2.5],[-2.5,2.85],[-1.8,3.14],[-1,3.2],[.9,3.1],[1.6,3.06],[2.2,2.92],[2.6,2.66],[2.8,2.4]],en:[[-2.8,.62],[-2.4,.88],[-1,.98],[1,.97],[2.1,.86],[2.55,.7],[2.8,.5]],alt:2,ak:AK,ar:1.08,ay:1.42,sis:.2,r:.42,tac:.13},
  ka:{sev:[[3.02,1.12,-1.75,.9],[3.16,1.02,-1.6,.88],[3.62,.62,-1.1,.78],[3.78,.42,-.9,.7],[3.9,.14,-.66,.54],[3.96,-.1,-.45,.27],[3.97,-.22,-.3,.001]],cs:[1,2],pil:[[.15,.52],[.58,.85]]}}
};
/* ---- kamyonlar ---- */
const noktalar=(x,l,r)=>{x.fillStyle=r;for(const[a,b,c]of l){x.beginPath();x.arc(a,b,c,0,7);x.fill()}};
const MODEL=[
 {ad:'Gümbür',fiyat:0,kasa:'pikap',govde:'#ff5a00',ikinci:'#ffc400',sasi:'#16161b',teker:'#1d1d21',jant:'#ffb400',yazi:'GÜMBÜR',yr:'#fff',
  yan(x,W,H,Z,Y){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(.3,'#ff7a10');g.addColorStop(1,'#d93600');x.fillStyle=g;x.fillRect(0,0,W,H);alevler(x,Z(-1.6),Z(3),Y(2.5),H*.72,6,['#140a08','#ffb000','#ffe65a'])},
  ustc(x,W,H,Z){alevler(x,Z(.9),Z(3),H*.5,H*.95,7,['#140a08','#ffb000','#ffe65a']);x.fillStyle='#140a08';x.fillRect(Z(-1.2),H*.38,Z(.7)-Z(-1.2),H*.24)}},
 {ad:'Dino',fiyat:120,kasa:'pikap',govde:'#2f9a2a',ikinci:'#ff7a12',sasi:'#ff7a12',teker:'#1d1d21',jant:'#ff7a12',yazi:'DİNO',yr:'#ffe14a',yb:70,yy:2.44,
  pul(x,W,H){for(let b=0;b<H+30;b+=22)for(let a=(b/22%2)*15;a<W+30;a+=30){x.fillStyle=`rgba(${(a*7+b*13)%3?'8,60,10':'150,230,60'},.3)`;x.beginPath();x.arc(a,b,15,0,PI);x.fill();x.strokeStyle='rgba(0,35,0,.5)';x.lineWidth=2;x.stroke()}},
  yan(x,W,H,Z,Y){this.pul(x,W,H);const g=x.createLinearGradient(0,Y(2.5),0,Y(2));g.addColorStop(0,'#d9e88000');g.addColorStop(1,'#d9e880');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#0c3d12cc';for(let i=0;i<7;i++){x.beginPath();x.moveTo(Z(-2.9+i*.62),0);x.lineTo(Z(-2.5+i*.62),0);x.lineTo(Z(-2.8+i*.62),Y(2.55));x.fill()}agiz(x,Z,Y);gozc(x,Z,Y)},ustc(x,W,H){this.pul(x,W,H);x.fillStyle='#0c3d12cc';for(let i=0;i<9;i++)for(const s of[0,1]){x.beginPath();x.moveTo(i*115,s*H);x.lineTo(i*115+60,s*H);x.lineTo(i*115+20,H*.5);x.fill()}},
  sus(Y){const b=M('#efe2b4',{roughness:.5});for(let i=0;i<5;i++)Y.ek(koni(.13,.42,7),b,0,3.95-Math.abs(i-2)*.03,.35-i*.32,-.35,0,0,.7,1,1.5);for(const s of[-1,1]){Y.ek(koni(.11,.75,9),b,s*.45,3.35,1.75,.85,0,-s*.2);for(let i=0;i<3;i++)Y.ek(koni(.09,.3,6),b,s*.98,3.13,-1.5-i*.5,-.3,0,-s*.5)}}},
 {ad:'Alev',fiyat:250,kasa:'suv',govde:'#c8101c',ikinci:'#ffd21f',sasi:'#e8e8ec',teker:'#1d1d21',jant:'#e8eaf0',yazi:'İTFAİYE',yr:'#fff',yk:'#8a0a12',yb:58,yy:2.74,
  yan(x,W,H,Z,Y){x.fillStyle='#f4f4f2';x.fillRect(0,Y(2.5),W,Y(2.24)-Y(2.5));x.fillStyle='#ffc400';x.fillRect(0,Y(2.53),W,6);x.fillRect(0,Y(2.24),W,6);for(let i=-1;i<26;i++){x.fillStyle=i%2?'#c8101c':'#ffd21f';x.beginPath();x.moveTo(i*42,Y(2.2)+4);x.lineTo(i*42+42,Y(2.2)+4);x.lineTo(i*42+24,H);x.lineTo(i*42-18,H);x.fill()}},
  ustc(x,W,H){x.fillStyle='#f4f4f2';x.fillRect(0,H*.42,W,H*.16);x.fillStyle='#ffc400';x.fillRect(0,H*.4,W,5);x.fillRect(0,H*.58,W,5)},
  sus(Y){Y.ek(yuvKutu(1.5,.1,.34,.04),siyah(),0,3.9,.22);for(const s of[-1,1]){Y.ek(yuvKutu(.56,.19,.3,.07),isik(s>0?'#1f6bff':'#ff1f2a'),s*.44,4.02,.22);Y.ek(sil(.035,.035,2.5,8),krom(),s*.3,4.06,-1.35,PI/2);Y.ek(sil(.035,.035,2.5,8),krom(),s*.3,4.22,-1.35,PI/2);for(const z of[-.3,-2.4])Y.ek(kutu(.06,.3,.06),siyah(),s*.3,3.98,z);Y.ek(new T.TorusGeometry(.2,.06,8,20),M('#e8c24a',{roughness:.6}),s*1.06,2.9,-1.9,0,PI/2)}for(let i=0;i<9;i++)Y.ek(sil(.025,.025,.6,6),krom(),0,4.14,-.25-i*.28,0,0,PI/2)}},
 {ad:'Uğur',fiyat:400,kasa:'bocek',govde:'#d40a1e',ikinci:'#141418',sasi:'#141418',teker:'#1d1d21',jant:'#d40a1e',yazi:'UĞUR',yr:'#fff',yb:58,yy:2.48,
  yan(x,W,H,Z,Y){noktalar(x,[[Z(-2.1),Y(2.8),30],[Z(-1.25),Y(3.02),24],[Z(1.35),Y(2.9),24],[Z(-1.35),Y(2.3),22],[Z(1.3),Y(2.25),20],[Z(-.3),Y(3.5),30],[Z(-2.6),Y(2.45),18]],'#111115');x.fillStyle='#111115';x.fillRect(Z(2.2),0,W,H)},
  ustc(x,W,H,Z){x.fillStyle='#111115';x.fillRect(Z(2.15),0,W,H);x.fillRect(0,H*.485,Z(2.2),H*.03);noktalar(x,[.25,.75].flatMap(b=>[[Z(1.4),H*b,26],[Z(-.1),H*b,30],[Z(-1),H*b,24],[Z(-1.9),H*b,28]]),'#111115')},
  sus(Y){for(const s of[-1,1]){Y.ek(sil(.018,.025,.8,6),siyah(),s*.3,4.15,.3,.5,0,-s*.35);Y.ek(kure(.07,10),siyah(),s*.44,4.5,.5)}}},
 {ad:'Kaplan',fiyat:550,kasa:'klasik',govde:'#f07c00',ikinci:'#f5f2ea',sasi:'#141418',teker:'#1d1d21',jant:'#f5f2ea',yazi:'KAPLAN',yr:'#fff',yb:56,yy:2.42,
  cz(x,W,H,us){x.fillStyle='#140b06';for(let i=0;i<17;i++){const a=i*62+8,s=i%2;for(const[t,y]of us?[[1,0],[-1,H]]:[[1,0],[-1,H]]){x.beginPath();x.moveTo(a,y);x.quadraticCurveTo(a+34+s*9,y+t*H*.24,a+8,y+t*H*(.44+.1*s));x.quadraticCurveTo(a+10,y+t*H*.2,a-24,y);x.fill()}}},
  yan(x,W,H,Z,Y){const g=x.createLinearGradient(0,Y(2.4),0,Y(1.95));g.addColorStop(0,'#fff0');g.addColorStop(1,'#fff6e4');x.fillStyle=g;x.fillRect(0,0,W,H);this.cz(x,Z(1.3),H);agiz(x,Z,Y);gozc(x,Z,Y,'#8dff3a')},ustc(x,W,H){this.cz(x,W,H,1)},
  sus(Y){for(const s of[-1,1]){Y.ek(koni(.2,.34,10),M('#f07c00',{roughness:.35,metalness:.3}),s*.5,3.98,-.1,-.1,0,-s*.25,1,1,.5)}}},
 {ad:'Gökkuşağı',fiyat:750,kasa:'klasik',govde:'#f3effa',ikinci:'#ff4fae',sasi:'#ff4fae',teker:'#1d1d21',jant:'#ff4fae',yazi:'GÖKKUŞAĞI',yr:'#fff',yk:'#5a1f9a',yb:44,yy:2.72,metal:.25,
  sr(x,W,H,a,b){['#ff2a3c','#ff8a12','#ffd81f','#2fc04a','#1f9aff','#8a3df0'].forEach((r,i)=>{x.strokeStyle=r;x.lineWidth=15;x.beginPath();x.moveTo(-10,a+i*14.5);x.bezierCurveTo(W*.35,a+i*14.5-70,W*.55,b+i*14.5+80,W+10,b+i*14.5);x.stroke()})},
  yan(x,W,H,Z,Y){this.sr(x,W,H,H*.5,H*.42);x.fillStyle='#ffc400';for(const[a,b,r]of[[130,70,20],[820,70,16],[640,290,15],[90,300,13]]){x.beginPath();for(let i=0;i<10;i++){const q=i*PI/5-PI/2,u=i%2?r*.45:r;x[i?'lineTo':'moveTo'](a+Math.cos(q)*u,b+Math.sin(q)*u)}x.fill()}},ustc(x,W,H){this.sr(x,W,H,H*.38,H*.38)},
  sus(Y){const g=M('#ffcf3a',{roughness:.2,metalness:.95});Y.ek(koni(.13,.95,14),g,0,3.5,2.05,.8);for(let i=0;i<5;i++)Y.ek(new T.TorusGeometry(.12-i*.02,.018,6,16),M('#fff',{roughness:.3}),0,3.24+i*.13,1.79+i*.13,.8+PI/2)}},
 {ad:'Roket',fiyat:1000,kasa:'pikap',govde:'#2a1690',ikinci:'#19d8ee',sasi:'#19d8ee',teker:'#1d1d21',jant:'#c8ccd6',yazi:'ROKET',yr:'#19f0ff',yk:'#0a0630',yb:66,metal:.6,
  sm(x,W,H){const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'#12084a');g.addColorStop(1,'#5a2af0');x.fillStyle=g;x.fillRect(0,0,W,H);for(const[r,l]of[['#19d8ee',16],['#ffffff',6]]){x.strokeStyle=r;x.lineWidth=l;x.lineJoin='miter';for(const k of[.3,.78]){x.beginPath();x.moveTo(-10,H*k);for(let i=1;i<12;i++)x.lineTo(i*95-(i%2)*35,H*(k+(i%2?-.13:.12)));x.stroke()}}},
  yan(x,W,H){this.sm(x,W,H)},ustc(x,W,H){this.sm(x,W,H)},
  sus(Y){const k=celik();for(const s of[-1,1]){const p=[[.2,-1.2],[.3,-1.1],[.36,-.5],[.36,.5],[.3,.85],[.34,.9],[.27,1.2]].map(q=>new T.Vector2(q[0],q[1]));Y.ek(new T.LatheGeometry(p,22),k,s*.5,3.5,-2,PI/2+PI);Y.ek(sil(.24,.24,.1,18),isik('#4ad8ff'),s*.5,3.5,-3.12,PI/2);Y.ek(new T.TorusGeometry(.365,.03,8,24),M('#19d8ee',{metalness:.6}),s*.5,3.5,-1.6);Y.ek(new T.TorusGeometry(.365,.03,8,24),M('#19d8ee',{metalness:.6}),s*.5,3.5,-2.4)}}},
 {ad:'Ejder',fiyat:1500,kasa:'pikap',govde:'#15151b',ikinci:'#ff2a12',sasi:'#c01010',teker:'#1d1d21',jant:'#ff2a12',yazi:'EJDER',yr:'#ff3a1a',yk:'#000',yb:66,yy:2.42,metal:.55,
  yan(x,W,H,Z,Y){for(let b=0;b<H+30;b+=20)for(let a=(b/20%2)*14;a<W+30;a+=28){x.strokeStyle='rgba(255,60,20,.28)';x.lineWidth=2;x.beginPath();x.arc(a,b,14,0,PI);x.stroke()}alevler(x,Z(-2.4),Z(1.4),Y(2.35),H*.6,5,['#8a0a08','#ff3a12','#ffb01f']);agiz(x,Z,Y,'#ff5a12');gozc(x,Z,Y,'#ff2a12')},
  ustc(x,W,H,Z){alevler(x,Z(-.6),Z(2.1),H*.5,H*.8,6,['#8a0a08','#ff3a12','#ffb01f'])},
  sus(Y){const b=M('#c01812',{roughness:.3,metalness:.5}),f=M('#e8dcc0',{roughness:.4});for(const s of[-1,1]){Y.ek(koni(.13,1.15,10),f,s*.55,4.1,-.35,-1.05,0,-s*.25);Y.ek(koni(.08,.5,8),f,s*.5,3.3,1.9,.9,0,-s*.25);const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(1.5,1.05);sh.quadraticCurveTo(1.15,.55,1.3,.15);sh.quadraticCurveTo(.85,.25,.75,-.15);sh.quadraticCurveTo(.4,.05,0,-.35);const g=new T.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:1});if(s<0)g.rotateY(PI);Y.ek(g,b,s*.95,3.1,-1.7,0,s*.45,0)}for(let i=0;i<6;i++)Y.ek(koni(.09,.34,6),b,0,i<3?3.93:3.25,i<3?.2-i*.35:-1.5-(i-3)*.45,-.35)}},
 {ad:'Buzul',fiyat:2000,kasa:'suv',govde:'#8fd8f8',ikinci:'#e8fbff',sasi:'#1f6ad0',teker:'#1d1d21',jant:'#bfeaff',yazi:'BUZUL',yr:'#fff',yk:'#0a3a8a',yb:62,yy:2.7,metal:.65,mat:.16,
  bz(x,W,H){const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0f4fc0');g.addColorStop(.55,'#4ab8f0');g.addColorStop(1,'#e8fbff');x.fillStyle=g;x.fillRect(0,0,W,H);for(let i=0;i<46;i++){const a=(i*197)%W,b=(i*89)%H,q=30+(i*37)%70;x.fillStyle=i%2?'rgba(255,255,255,.22)':'rgba(10,60,160,.2)';x.beginPath();x.moveTo(a,b);x.lineTo(a+q,b+q*.3);x.lineTo(a+q*.4,b+q*.8);x.fill()}},
  yan(x,W,H){this.bz(x,W,H)},ustc(x,W,H){this.bz(x,W,H)},
  sus(Y){const b=new T.MeshStandardMaterial({color:'#c8f4ff',roughness:.05,metalness:.2,transparent:true,opacity:.82,emissive:'#3aa8f0',emissiveIntensity:.25});for(const[x,z,h,a]of[[0,-.9,1,0],[.35,-1.2,.75,-.35],[-.35,-1.15,.8,.35],[.2,-1.7,.6,-.2],[-.25,-1.8,.55,.25],[0,-2.2,.45,0]])Y.ek(new T.ConeGeometry(.17,h,5),b,x,3.84+h*.42,z,-.15,0,a);for(const s of[-1,1])for(let i=0;i<4;i++)Y.ek(new T.ConeGeometry(.05,.34,5),b,s*(.25+i*.2),1.93,3.1-i*.05,PI)}},
 {ad:'Altın Kral',fiyat:3000,kasa:'klasik',govde:'#e8a810',ikinci:'#8a10c0',sasi:'#8a10c0',teker:'#1d1d21',jant:'#ffd24a',yazi:'KRAL',yr:'#fff2b0',yk:'#4a0a70',yb:70,yy:2.5,metal:.95,mat:.18,
  al(x,W,H){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ffdf6a');g.addColorStop(.5,'#f0ae18');g.addColorStop(1,'#b87408');x.fillStyle=g;x.fillRect(0,0,W,H)},
  yan(x,W,H,Z,Y){this.al(x,W,H);x.fillStyle='#6a0a98';x.beginPath();x.moveTo(0,Y(2.62));x.bezierCurveTo(W*.3,Y(2.2),W*.6,Y(2.95),W,Y(2.5));x.lineTo(W,Y(2.2));x.bezierCurveTo(W*.6,Y(2.5),W*.3,Y(1.95),0,Y(2.3));x.fill();x.strokeStyle='#fff0a0';x.lineWidth=5;x.stroke()},ustc(x,W,H){this.al(x,W,H);x.fillStyle='#6a0a98';x.fillRect(0,H*.38,W,H*.24);x.fillStyle='#fff0a0';x.fillRect(0,H*.36,W,5);x.fillRect(0,H*.62,W,5)},
  sus(Y){const g=M('#ffcf3a',{roughness:.14,metalness:1});Y.ek(new T.CylinderGeometry(.5,.46,.3,28,1,true),M('#ffcf3a',{roughness:.14,metalness:1,side:T.DoubleSide}),0,4.05,-.35);Y.ek(new T.TorusGeometry(.47,.045,8,30),g,0,3.92,-.35,PI/2);for(let i=0;i<8;i++){const a=i/8*2*PI;Y.ek(koni(.12,.36,6),g,Math.cos(a)*.48,4.34,-.35+Math.sin(a)*.48);Y.ek(kure(.065,10),isik(['#ff2a4a','#2a8aff','#2ad06a'][i%3]),Math.cos(a)*.48,4.55,-.35+Math.sin(a)*.48)}}}
];
const rakipler={};const rakipM=r=>rakipler[r]||(rakipler[r]={kasa:'suv',govde:'#1b1c22',ikinci:r,sasi:r,teker:'#1a1a1d',jant:r,mat:.5,metal:.5,yan(x,W,H,Z,Y){x.fillStyle=r;for(let i=0;i<3;i++){x.beginPath();x.moveTo(Z(-.2-i*.55),H);x.lineTo(Z(.1-i*.55),H);x.lineTo(Z(1.1-i*.55),0);x.lineTo(Z(.8-i*.55),0);x.fill()}agiz(x,Z,Y,r);gozc(x,Z,Y,r)},ustc(x,W,H){x.fillStyle=r;x.fillRect(0,H*.3,W,H*.1);x.fillRect(0,H*.6,W,H*.1)},
  sus(Y){for(let i=0;i<5;i++)Y.ek(koni(.07,.34,8),krom(),(i-2)*.36,2.05,3.28,PI/2)}});
const RAKIP='#ff2a4a';

const boru=(Y,m,r,...n)=>{for(let i=0;i<n.length-1;i++){const a=new T.Vector3(...n[i]),b=new T.Vector3(...n[i+1]),d=b.clone().sub(a),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize())),c=a.add(b).multiplyScalar(.5);Y.ek(sil(r,r,d.length()+r,10),m,c.x,c.y,c.z,e.x,e.y,e.z);Y.ek(kure(r*1.02,8),m,...n[i+1])}};
const govdeler=new Map();
function kamyonKur(m,tekRenk){const G=new T.Group(),sal=new T.Group(),sasi=new T.Group();G.add(sal);const sm=M(m.sasi||'#16161b',{roughness:.35,metalness:.4});
 if(!govdeler.has(m)){const K_=KASA[m.kasa],Y=new Yap(),b=boyaMat(m),ic=siyah();Y.ek(kaporta(K_.al),b);const k=kabin(K_.ka);Y.ek(k.g,b);Y.ek(k.cam,camM());
  const on=K_.al.en[K_.al.en.length-1][0],ar=K_.al.en[0][0],oe=K_.al.en[K_.al.en.length-1][1],yo=egri(K_.al.ust),fy=m.kasa=='bocek'?2.42:2.5;
  // iç taban ve çamurluk içleri, fitiller
  Y.ek(kutu(1.5,.5,5),ic,0,2.3,0);for(const z of AK)for(const s of[-1,1]){const g=new T.TorusGeometry(1.1,.035,6,26,PI*.66);g.rotateZ(PI*.17);g.rotateY(PI/2);Y.ek(g,ic,s*(egri(K_.al.en)(z)+K_.al.sis*.95),1.42,z,0,0,0,2.2,1,1)}
  // ön: ızgara, farlar, tampon, kızak
  const gw=oe*1.25;Y.ek(yuvKutu(gw,.34,.1,.04),ic,0,fy-.02,on-.01);for(let i=0;i<5;i++)Y.ek(kutu(gw-.08,.022,.06),krom(),0,fy-.14+i*.065,on+.04);
  for(const s of[-1,1]){const fx=s*(oe+(m.kasa=='klasik'||m.kasa=='bocek'?.06:-.1)),fz=on-(m.kasa=='klasik'||m.kasa=='bocek'?.16:.03);Y.ek(sil(.17,.15,.16,22),krom(),fx,fy+.02,fz,PI/2);Y.ek(kure(.135,16),M('#fdfaf0',{roughness:.05,metalness:.1,emissive:'#fff2c8',emissiveIntensity:.55}),fx,fy+.02,fz+.05,0,0,0,1,1,.5);Y.ek(kutu(.16,.05,.05),isik('#ff9a1f'),fx,fy-.2,fz+.04);
   Y.ek(yuvKutu(.13,.3,.08,.03),isik('#d8101c'),s*(egri(K_.al.en)(ar)-.1),2.62,ar-.01);
   Y.ek(yuvKutu(.1,.17,.24,.04),b,s*1.18,3.14,1.02);Y.ek(sil(.018,.018,.2,6),ic,s*1.08,3.09,1.04,0,0,PI/2)}
  boru(Y,krom(),.055,[-.85,2.18,on+.02],[-.62,2.12,on+.24],[.62,2.12,on+.24],[.85,2.18,on+.02]);boru(Y,krom(),.045,[-.5,2.12,on+.24],[-.38,2.44,on+.22],[.38,2.44,on+.22],[.5,2.12,on+.24]);Y.ek(yuvKutu(1.1,.05,.34,.02),celik(),0,1.98,on+.06,-.5);
  boru(Y,ic,.055,[-.85,2.2,ar+.1],[-.7,2.16,ar-.16],[.7,2.16,ar-.16],[.85,2.2,ar+.1]);
  // kaputtan çıkan kompresör ve hava girişi
  if(m.kasa!='bocek'){const ky=yo(1.75)+.05;Y.ek(yuvKutu(.56,.2,.72,.05),celik(),0,ky+.06,1.72);for(let i=0;i<6;i++)Y.ek(kutu(.58,.14,.03),siyah(),0,ky+.07,1.45+i*.11);Y.ek(yuvKutu(.5,.1,.5,.03),krom(),0,ky+.2,1.7);Y.ek(yuvKutu(.58,.24,.42,.06),M(m.ikinci,{roughness:.25,metalness:.5}),0,ky+.36,1.72,-.12);for(const s of[-1,0,1])Y.ek(sil(.075,.075,.05,14),ic,s*.17,ky+.38,1.94,PI/2-.12);Y.ek(sil(.13,.13,.07,16),celik(),0,ky+.02,2.13,PI/2)}
  // takla kafesi, kasa içi, tepe lambaları
  if(K_.kasa){const by=3.06;Y.ek(kutu(1.62,.03,1.35),ic,0,by+.025,-2.02);const c=sm;for(const s of[-1,1])boru(Y,c,.045,[s*.72,by,-1.36],[s*.68,3.84,-1.36],[s*.62,by,-2.65]);boru(Y,c,.045,[-.68,3.84,-1.36],[.68,3.84,-1.36]);boru(Y,c,.04,[-.7,by,-1.37],[.68,3.8,-1.37]);
   if(m.ad!='Roket')for(let i=0;i<4;i++){Y.ek(sil(.13,.1,.12,16),ic,(i-1.5)*.34,3.98,-1.34,PI/2);Y.ek(sil(.115,.115,.02,16),M('#fff6d8',{emissive:'#ffe9a8',emissiveIntensity:.7,roughness:.1}),(i-1.5)*.34,3.98,-1.27,PI/2)}}
  // yan egzozlar
  for(const s of[-1,1])for(let i=0;i<4;i++)boru(Y,krom(),.045,[s*.86,2.2,1-i*.17],[s*1.13,2.12-i*.01,.82-i*.17],[s*1.22,2.1+i*.085,-.15-i*.02],[s*1.22,2.16+i*.085,-.55]);
  if(m.sus)m.sus(Y);govdeler.set(m,Y.bitir())}
 sal.add(govdeler.get(m).clone());
 if(m.yazi&&m.kasa!='bocek'){const ky=tekil('plaka'+m.ad,()=>new T.Mesh(new T.PlaneGeometry(1.25,.34),new T.MeshStandardMaterial({transparent:true,roughness:.4,map:doku(512,140,x=>{x.font="800 104px 'Baloo 2',sans-serif";x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=18;x.strokeStyle=m.yk||'#111';const q=Math.min(1,470/x.measureText(m.yazi).width);x.translate(256,78);x.scale(q,1);x.strokeText(m.yazi,0,0);x.fillStyle=m.yr;x.fillText(m.yazi,0,0)})})));const p=ky.clone();p.position.set(0,2.64,-2.935);p.rotation.y=PI;sal.add(p)}
 // boru şasi, diferansiyel, dörtlü kollar, amortisörler, şaft
 const a=m.sasi+'S'+m.ikinci;if(!tekerG[a]){const S=new Yap(),k=celik(),y2=M(m.ikinci,{roughness:.3,metalness:.3});
  for(const s of[-1,1]){boru(S,sm,.06,[s*.5,2.05,-2.6],[s*.5,1.75,-1.5],[s*.5,1.68,0],[s*.5,1.75,1.5],[s*.5,2.05,2.6]);boru(S,sm,.05,[s*.5,2.1,-1.3],[s*.5,1.7,-.5],[s*.5,2.1,0],[s*.5,1.7,.5],[s*.5,2.1,1.3])}for(const z of[-1.5,-.5,.5,1.5])boru(S,sm,.05,[-.5,1.72,z],[.5,1.72,z]);
  S.ek(yuvKutu(.62,.46,1,.08),k,0,1.95,.75);S.ek(sil(.2,.2,.5,16),k,0,1.8,-.1,PI/2);
  for(const z of AK){const q=Math.sign(z);S.ek(sil(.13,.13,2.7,16),sm,0,1.32,z,0,0,PI/2);S.ek(kure(.33,18),sm,0,1.32,z,0,0,0,.8,1,1);S.ek(sil(.24,.24,.06,18),k,0,1.32,z+q*.3,PI/2);boru(S,k,.05,[0,1.75,q*.2],[0,1.4,z-q*.3]);
   for(const s of[-1,1]){boru(S,k,.042,[s*.45,1.62,q*.35],[s*.8,1.2,z-q*.05]);boru(S,k,.036,[s*.3,1.85,q*.5],[s*.3,1.58,z]);S.ek(sil(.34,.34,.05,20),k,s*1.12,1.32,z,0,0,PI/2);
    for(const[dz,l]of[[.22,0],[-.22,1]]){boru(S,krom(),.035,[s*.88,1.36,z+dz],[s*.66,2.25,z*.9+dz]);boru(S,y2,.07,[s*.77,1.82,z*.95+dz],[s*.66,2.25,z*.9+dz]);if(l)for(let i=0;i<7;i++)S.ek(new T.TorusGeometry(.1,.022,6,14),y2,s*(.86-i*.02),1.45+i*.075,z*(.995-i*.008)+dz,PI/2)}}}
  tekerG[a]=S.bitir()}
 sasi.add(tekerG[a].clone());G.add(sasi);
 const tk=[];for(const z of[A,-A])for(const s of[1,-1]){const p=new T.Group(),t=teker(tekRenk||m.teker,m.jant);p.position.set(s*1.78,1.3,z);p.add(t);G.add(p);tk.push({p,t,on:z>0})}
 const al=new T.Group();for(const s of[-1,1]){const a=new T.Mesh(koni(.2,1.7,12),new T.MeshBasicMaterial({color:'#ff9a1f',transparent:true,opacity:.85,depthWrite:false})),c=new T.Mesh(koni(.12,1.1,10),new T.MeshBasicMaterial({color:'#bff6ff'}));for(const q of[a,c]){q.rotation.x=-PI/2;q.position.set(s*(m.ad=='Roket'?.5:1.22),m.ad=='Roket'?3.5:2.3,(m.ad=='Roket'?-2.6:0)+(q==a?-1.4:-1.1));al.add(q)}}al.visible=false;sal.add(al);
 return{G,sal,sasi,tk,al}}

/* ezilen hurda arabalar: aynı yöntem, sedan oranları */
function hurda(c){const m={govde:c,kapi:[-.2,.9],mat:.5,metal:.3,yan(x,W,H,Z,Y){for(let i=0;i<60;i++){x.fillStyle=i%3?'rgba(120,62,24,.35)':'rgba(0,0,0,.16)';x.beginPath();x.ellipse(Math.random()*W,H*(.45+Math.random()*.55),4+Math.random()*26,3+Math.random()*9,0,0,7);x.fill()}x.fillStyle='rgba(0,0,0,.5)';x.fillRect(0,Y(2.24),W,4)},ustc(x,W,H){for(let i=0;i<30;i++){x.fillStyle='rgba(130,70,30,.3)';x.beginPath();x.ellipse(Math.random()*W,Math.random()*H,8+Math.random()*30,4+Math.random()*12,0,0,7);x.fill()}}};
 // gövde kaplamanın y aralığına uysun diye 1.85 yukarıda kurulup indirilir
 const Y=new Yap(),b=boyaMat(m),t=g=>{g.translate(0,-1.75,0);return g};Y.ek(t(kaporta({ust:[[-2.35,2.5],[-2.2,2.68],[-1.3,2.74],[.9,2.72],[1.8,2.62],[2.25,2.5],[2.4,2.34]],en:[[-2.35,.84],[-2.1,.93],[0,.95],[1.9,.91],[2.25,.82],[2.4,.7]],alt:2,ak:[-1.45,1.45],ar:.46,ay:2.1,sis:.03,r:.16,n:80})),b);
 const k=kabin({sev:[[2.66,1.05,-1.6,.88],[2.74,.95,-1.5,.865],[3.12,.3,-1,.7],[3.18,.16,-.9,.65],[3.22,-.05,-.7,.5],[3.235,-.3,-.45,.001]],cs:[1,2],pil:[[.16,.5],[.55,.84]]});Y.ek(t(k.g),b);Y.ek(t(k.cam),camM());Y.ek(kutu(1.5,.3,4.1),siyah(),0,.42,0);
 for(const s of[-1,1]){for(const z of[-1.45,1.45]){Y.ek(sil(.39,.39,.24,20),M('#19191c',{roughness:.9}),s*.84,.39,z,0,0,PI/2);Y.ek(sil(.24,.24,.26,14),celik(),s*.85,.39,z,0,0,PI/2)}Y.ek(yuvKutu(.34,.14,.1,.03),M('#f4f1e2',{roughness:.1,emissive:'#fff2c8',emissiveIntensity:.2}),s*.56,.7,2.33);Y.ek(yuvKutu(.4,.14,.08,.03),M('#9a0f18',{roughness:.2}),s*.58,.74,-2.33)}
 Y.ek(yuvKutu(.66,.16,.1,.03),siyah(),0,.66,2.36);Y.ek(yuvKutu(1.62,.14,.16,.05),krom(),0,.44,2.37);Y.ek(yuvKutu(1.7,.14,.16,.05),krom(),0,.46,-2.36);return Y.bitir()}

/* ---- nesneler ---- */
const NES={
 kutu:()=>tekil('kutu',()=>{const t=doku(128,128,(x)=>{x.fillStyle='#c98a45';x.fillRect(0,0,128,128);x.fillStyle='#b87835';for(let i=0;i<4;i++)x.fillRect(0,i*32,128,3);x.strokeStyle='#8a5522';x.lineWidth=16;x.strokeRect(8,8,112,112);x.beginPath();x.moveTo(10,118);x.lineTo(118,10);x.stroke();x.fillStyle='#5d3511';for(const a of[9,119])for(const b of[9,119]){x.beginPath();x.arc(a,b,4,0,7);x.fill()}});
  const Y=new Yap(),m=new T.MeshStandardMaterial({map:t,roughness:.8});Y.ek(kutu(2.1,2.1,2.1),m,0,1.05,0);return Y.bitir()}),
 yigin:()=>tekil('yigin',()=>{NES.kutu();const m=once.kutu.children[0].material,Y=new Yap();for(const[x,y,z,r]of[[-1.15,1.05,0,.1],[1.15,1.05,.2,-.1],[0,3.15,.1,.3]])Y.ek(kutu(2.1,2.1,2.1),m,x,y,z,0,r);return Y.bitir()}),
 varil:()=>tekil('varil',()=>{const Y=new Yap();for(const[x,z,c]of[[-.9,0,'#ff3b30'],[.9,.3,'#ff3b30'],[0,-1.3,'#ff3b30']]){Y.ek(sil(.72,.72,1.9,18),boya(c),x,.95,z);for(const y of[.35,.95,1.55])Y.ek(new T.TorusGeometry(.73,.07,6,20),M('#ffd21f'),x,y,z,PI/2)}return Y.bitir()}),
 araba:(c='#7f9fb0')=>tekil('araba'+c,()=>hurda(c)),
 kule:()=>tekil('kule',()=>{const Y=new Yap(),r=['#29a8ff','#ffd21f','#ff4b5c','#3fcf5a'];for(let y=0;y<4;y++)for(let i=0;i<4-(y>2);i++){const a=(i/4+y*.125)*2*PI;Y.ek(yuvKutu(1.7,1.5,1.7,.12),boya(r[(i+y)%4]),Math.cos(a)*1.15,.78+y*1.5,Math.sin(a)*1.15,0,-a)}Y.ek(koni(1.5,1.8,4),boya('#9a5cff'),0,6.9,0,0,PI/4);return Y.bitir()}),
 lobut:()=>tekil('lobut',()=>{const Y=new Yap(),p=[[0,0],[.36,0],[.55,.7],[.56,1.1],[.3,2],[.24,2.3],[.36,2.75],[.28,3.1],[0,3.2]].map(q=>new T.Vector2(q[0],q[1]));Y.ek(new T.LatheGeometry(new T.SplineCurve(p).getPoints(26),18),M('#fffaf2',{roughness:.2}));for(const y of[1.98,2.25])Y.ek(new T.TorusGeometry(.265,.05,6,18),boya('#ff2d46'),0,y,0,PI/2);return Y.bitir()}),
 halka:()=>tekil('halka',()=>{const Y=new Yap(),r=['#ff4b5c','#ffd21f'];for(let i=0;i<14;i++){const g=new T.TorusGeometry(5,.42,10,5,PI/7*1.01);g.rotateZ(i*PI/7);Y.ek(g,isik(r[i%2]))}return Y.bitir(false)}),
 ok:()=>tekil('ok',()=>{const t=doku(128,128,x=>{x.fillStyle='#ff2d8a';x.fillRect(0,0,128,128);x.strokeStyle='#fff36b';x.lineWidth=17;x.lineJoin='miter';for(const y of[40,82,124]){x.beginPath();x.moveTo(20,y);x.lineTo(64,y-32);x.lineTo(108,y);x.stroke()}});
  const m=new T.Mesh(new T.PlaneGeometry(7.5,6),new T.MeshBasicMaterial({map:t}));m.rotation.set(-PI/2,0,PI);const g=new T.Group();m.position.y=.09;g.add(m);return g}),
 para:()=>tekil('para',()=>{const Y=new Yap(),m=M('#ffc814',{roughness:.25,metalness:.55,emissive:'#a86400',emissiveIntensity:.55});Y.ek(sil(.72,.72,.2,20),m,0,0,0,PI/2);Y.ek(new T.TorusGeometry(.72,.11,8,22),m);const s=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,q=i%2?.19:.44;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}const g=new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false});Y.ek(g,m,0,0,-.15);return Y.bitir().children[0].geometry}),
 paraM:()=>M('#ffc814',{roughness:.25,metalness:.55,emissive:'#a86400',emissiveIntensity:.55}),
 kopru:(w)=>tekil('kopru'+w.toFixed(1),()=>{const Y=new Yap();for(const s of[-1,1])Y.ek(sil(.35,.5,13,10),boya('#6a3df0'),s*(w/2+1.2),4,0);Y.ek(kutu(w+4,.8,.9),boya('#6a3df0'),0,10.6,0);for(let i=0;i<8;i++)Y.ek(kutu((w+4)/16,.82,.92),boya('#ffd21f'),-(w+4)/2+(i*2+.5)*(w+4)/16,10.6,0);return Y.bitir()}).clone(),
 tramp:()=>tekil('tramp',()=>{const Y=new Yap(),c=celik();Y.ek(new T.TorusGeometry(4.6,.28,10,44),boya('#19c8ff'),0,.42,0,PI/2);Y.ek(sil(4.45,4.45,.08,44),M('#1b1e2a',{roughness:.6}),0,.34,0);for(const q of[1.2,2.5,3.8])Y.ek(new T.RingGeometry(q-.16,q+.16,44),isik('#19f0ff'),0,.4,0,-PI/2);for(let i=0;i<12;i++){const a=i/12*2*PI;Y.ek(sil(.07,.07,.4,6),c,Math.cos(a)*4.6,.2,Math.sin(a)*4.6)}return Y.bitir()}),
 kolA:()=>tekil('kolA',()=>{const Y=new Yap();Y.ek(sil(.75,.95,.9,24),siyah(),0,.45,0);Y.ek(sil(.5,.5,1.9,20),boya('#ffd21f'),0,1.4,0);Y.ek(kure(.5,16),isik('#ff2a2a'),0,2.5,0);return Y.bitir()}),
 kol:w=>tekil('kol'+w,()=>{const Y=new Yap(),L=w-1.2;for(let i=0;i<10;i++)Y.ek(sil(.42,.42,L/10,18),boya(i%2?'#ffffff':'#ff2a3a'),0,1.5,(i-4.5)*L/10,PI/2);for(const s of[-1,1])Y.ek(kure(.6,16),boya('#ff2a3a'),0,1.5,s*L/2);return Y.bitir()}),
 top:()=>tekil('top',()=>{const Y=new Yap();Y.ek(kure(1.7,20),M('#3a3548',{roughness:.3,metalness:.6}));for(let i=0;i<14;i++){const a=i*2.4,y=1-(i+.5)/7,r=Math.sqrt(1-y*y),v=new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v));Y.ek(koni(.3,.6,8),M('#ff4b5c'),v.x*1.85,v.y*1.85,v.z*1.85,e.x,e.y,e.z)}for(let i=0;i<7;i++)Y.ek(new T.TorusGeometry(.24,.08,6,10),krom(),0,1.9+i*.9,0,0,i%2*PI/2,0,1,2,1);return Y.bitir()}),
 tak:(yazi,a,b,w=17)=>tekil('tak'+yazi+w.toFixed(1),()=>{const t=doku(1024,160,(x,W,H)=>{for(let i=0;i<32;i++)for(let j=0;j<5;j++){x.fillStyle=(i+j)%2?a:b;x.fillRect(i*32,j*32,32,32)}x.fillStyle=a=='#111111'?'#e3202b':'#3b1f6b';x.fillRect(190,0,644,160);x.fillStyle='#fff';x.font="800 120px 'Baloo 2',sans-serif";x.textAlign='center';x.textBaseline='middle';x.fillText(yazi,512,90)});
  const Y=new Yap(),m=new T.MeshStandardMaterial({map:t,roughness:.6});for(const s of[-1,1]){Y.ek(sil(.5,.6,11,14),boya('#ffffff'),s*(w/2+.6),5,0);for(let i=0;i<4;i++)Y.ek(sil(.62,.62,1.1,14),boya('#ff4b5c'),s*(w/2+.6),1.2+i*2.5,0);Y.ek(kure(.8),boya('#ffd21f'),s*(w/2+.6),11,0)}
  const g=Y.bitir(),p=new T.Mesh(new T.PlaneGeometry(w+1,2.8),m);p.position.set(0,9,-.1);p.rotation.y=PI;g.add(p);return g}).clone(),
 balon:(a,b)=>tekil('balon'+a+b,()=>{const Y=new Yap();const p=[[.3,-4.6],[1.2,-3.6],[3,-1],[3.6,1],[3.2,2.8],[1.8,4.1],[0,4.5]].map(q=>new T.Vector2(q[0],q[1])),c=new T.SplineCurve(p).getPoints(14);
  for(let i=0;i<12;i++)Y.ek(new T.LatheGeometry(c,2,i*PI/6,PI/6),M(i%2?a:b,{roughness:.6}));Y.ek(kutu(1.5,1.1,1.5),M('#a8683a'),0,-6.9,0);for(const s of[-1,1])for(const q of[-1,1])Y.ek(sil(.04,.04,2,4),koyu(),s*.6,-5.5,q*.6);return Y.bitir(false)}),
 bulut:()=>tekil('bulut',()=>{const Y=new Yap(),m=new T.MeshLambertMaterial({color:'#ffffff',emissive:'#c4dcf2',emissiveIntensity:.55});for(const[x,y,z,r]of[[0,0,0,5],[5,-.8,.5,3.8],[-5.2,-.9,0,3.9],[2.4,2.3,-.5,3.6],[-2.4,1.8,.6,3.4],[9,-1.8,0,2.2],[-9,-1.9,0,2.3]])Y.ek(kure(r,12),m,x,y,z,0,0,0,1,.8,.9);return Y.bitir(false)})
};
K.MD={Yap,M,boya,krom,koyu,isik,kutu,kure,sil,koni,yuvKutu,doku,MODEL,RAKIP,rakipM,kamyonKur,teker,NES};
})(window);
