/* Küp Dünyası: serbest gezinti, kazma, inşa ve kodla büyü. index.html içindeki KK arayüzünü kullanır. */
{
const T=THREE,SEA=5,C=12,root=document.getElementById('world');let N=48,H=26;
const AIR=0,GRASS=1,DIRT=2,STONE=3,SAND=4,WATER=5,WOOD=6,LEAF=7,SNOW=8,GEM=9,COL=10,BOM=16,PLANK=13,CAM=49,CAM_T=50,ISIK=53;
const COLORS=['#59b33a','#d9563f','#8b8f9c','#c98a45','#35c7e8','#ffd23d'];
const BASE={1:'#6cc24a',2:'#8a5a3a',3:'#8d879c',4:'#ecd58f',5:'#3f9fe8',6:'#7a4c2a',7:'#3f9a35',8:'#f4f9ff',9:'#35d6ff',16:'#e8482c',17:'#3a3148',18:'#d94fb0',19:'#2f7fe0',20:'#3fae5a',21:'#5a1fa0'};COLORS.forEach((c,i)=>BASE[COL+i]=c);Object.assign(BASE,{32:'#24242c',33:'#f2f2f2',34:'#4fae3a',35:'#63c247',36:'#f4fff0',37:'#e6d6b4',38:'#3b3b47',39:'#fff3b0',40:'#a9adb8',41:'#cbbfa8',42:'#565a66',43:'#efe5cc',44:'#e6dabd',45:'#e9f6fb',55:'#cbbd9c',56:'#4d5563',57:'#8fb9d3',58:'#8fb5a2',59:'#a8382c',61:'#b9685a',62:'#ffe6a0',52:'#1f6b3a',60:'#f7f2ee',63:'#a9dcf7',46:'#ff9ecb',47:'#a26be0',48:'#c4573f',49:'#bfeaff',50:'#bfeaff',51:'#9a5b2c',53:'#ffe58a',54:'#d2452f'});

/* dokular: 8x8 karelik tek resim. 32-45 stadyum küpleri, 0-21 küpler, 24 çimin yanı, 25 karın yanı, 26-31 bomların yanı */
const at=document.createElement('canvas');at.width=128;at.height=128;const ag=at.getContext('2d');let q=9;const rnd=()=>(q=(q*1103515245+12345)&0x7fffffff)/0x7fffffff;
const rgb=(h,k)=>{const n=parseInt(h.slice(1),16);return`rgb(${[n>>16,n>>8&255,n&255].map(v=>Math.min(255,v*k|0))})`};
const tile=(n,c,v=.1)=>{for(let y=0;y<16;y+=2)for(let x=0;x<16;x+=2){ag.fillStyle=rgb(c,1+(rnd()-.5)*2*v);ag.fillRect(n%8*16+x,(n>>3)*16+y,2,2)}};
for(const k in BASE)tile(+k,BASE[k],k>42&&k<46||k>54?.03:k==9||k==5||k==33||k==36?.04:.1);
const dot=(n,c,x,y,w,h)=>{ag.fillStyle=c;ag.fillRect(n%8*16+x,(n>>3)*16+y,w,h)};
[[24,'#6cc24a'],[25,'#f4f9ff']].forEach(([n,c])=>{tile(n,'#8a5a3a',.12);for(let x=0;x<16;x+=2)dot(n,c,x,0,2,rnd()>.5?6:4)});
for(let y=3;y<16;y+=4)dot(PLANK,'#a56c30',0,y,16,1);
tile(9,'#8d879c');[[2,2],[9,3],[5,9],[11,11]].forEach(([x,y])=>{dot(9,'#35e0ff',x,y,4,4);dot(9,'#d6fbff',x,y,2,2)});
for(let k=0;k<6;k++){const n=26+k,c=BASE[BOM+k],m=k===1||k===5?'#ffd23d':'#3a2013';tile(n,c,.07);dot(BOM+k,m,6,6,4,4);
 if(k===2)COLORS.forEach((d,i)=>dot(n,d,i%3*5+1,i<3?4:9,4,4));else{dot(n,k===1?'#e8482c':k===5?'#2b1a3a':'#fff4e2',0,5,16,6);if(k===3)[[7,1],[5,3],[7,3],[9,3],[7,5],[7,7]].forEach(([x,y])=>dot(n,'#e8482c',x,y+3,2,2));else if(k===4)[[7,5],[5,7],[7,7],[9,7]].forEach(([x,y])=>dot(n,m,x,y,2,2));else[3,7,11].forEach(x=>dot(n,m,x,6,2,4))}}
/* tuğla, kiremit çizgileri ve çerçeveli yarı saydam cam */for(let y=3;y<16;y+=4){dot(48,'#e9c9b4',0,y,16,1);for(const x of y%8===3?[3,11]:[7,15])dot(48,'#e9c9b4',x,y-3,1,3);dot(54,'#a83220',0,y,16,1);for(const x of y%8===3?[3,11]:[7,15])dot(54,'#a83220',x,y-3,1,3)}
ag.clearRect(16,96,16,16);dot(49,'rgba(170,228,255,.38)',0,0,16,16);[[0,0,16,1],[0,15,16,1],[0,0,1,16],[15,0,1,16]].forEach(p=>dot(49,'#fff',...p));dot(49,'rgba(255,255,255,.8)',4,3,2,5);dot(49,'rgba(255,255,255,.8)',7,3,1,3);
for(let y=0;y<16;y++)for(let x=0;x<16;x++)if((x+y)%8<4)dot(60,'#d8202a',x,y,1,1);for(const[x,y,w,h]of[[2,3,5,1],[3,4,3,1],[9,9,5,1],[10,10,2,1]])dot(63,'#eefaff',x,y,w,h);
const tex=new T.CanvasTexture(at);tex.magFilter=tex.minFilter=T.NearestFilter;tex.generateMipmaps=false;tex.encoding=T.sRGBEncoding;
const isBom=b=>b>=BOM&&b<=BOM+5;
const tileOf=(b,f)=>f===3?b:b===GRASS?(f===2?DIRT:24):b===SNOW?(f===2?DIRT:25):isBom(b)&&f!==2?b+10:b;

/* arazi */
const W=new Uint8Array(72*72*82),id=(x,y,z)=>x+z*N+y*N*N,inb=(x,z)=>x>=0&&z>=0&&x<N&&z<N;
const get=(x,y,z)=>inb(x,z)&&y>=0&&y<H?W[id(x,y,z)]:AIR,solid=(x,y,z)=>{const b=get(x,y,z);return b!==AIR&&b!==WATER};
const opak=b=>b!==AIR&&b!==WATER&&b!==CAM&&b<64,op3=(x,y,z)=>opak(get(x,y,z)),engel=(x,y,z)=>{const b=get(x,y,z);return b!==AIR&&b!==WATER&&!(b>=64&&GEC.includes(b-64>>2))};
const h2=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)},sm=t=>t*t*(3-2*t);
const noise=(x,z)=>{const a=Math.floor(x),b=Math.floor(z),u=sm(x-a),v=sm(z-b);return(h2(a,b)*(1-u)+h2(a+1,b)*u)*(1-v)+(h2(a,b+1)*(1-u)+h2(a+1,b+1)*u)*v};
function gen(){W.fill(0);const M=N/2;for(let z=0;z<N;z++)for(let x=0;x<N;x++){
  let h=3.2+noise(x/9,z/9)*6+noise(x/4+40,z/4)*1.6;const m=Math.max(0,1-Math.hypot(x-38,z-9)/13);h+=m*m*17+m*2;
  const l=Math.max(0,1-Math.hypot(x-11,z-35)/11);h-=l*7;const c=Math.min(1,Math.max(0,(Math.hypot(x-M,z-M)-6)/5));h=7*(1-c)+h*c;h=Math.max(2,Math.min(H-8,Math.round(h)));
  for(let y=0;y<h;y++)W[id(x,y,z)]=y===h-1?(h>14?SNOW:h<=SEA+1?SAND:h>11?STONE:GRASS):y>h-4&&h<12?DIRT:h2(x*3+y*7,z*5-y)<.03?GEM:STONE;
  for(let y=h;y<=SEA;y++)W[id(x,y,z)]=WATER;
  const r=h2(x+.5,z+.3);if(r<.012&&h>SEA&&c>.3)W[id(x,h,z)]=GEM;
  else if(r>.968&&x>2&&z>2&&x<N-3&&z<N-3&&W[id(x,h-1,z)]===GRASS&&c>.4)trees.push([x,h,z])}
 for(const[x,h,z]of trees){for(let y=0;y<4;y++)W[id(x,h+y,z)]=WOOD;for(let y=3;y<6;y++){const r=y===5?1:2;for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if((Math.abs(a)+Math.abs(b)<r*2||y===3)&&!W[id(x+a,h+y,z+b)])W[id(x+a,h+y,z+b)]=LEAF}}trees.length=0}
const trees=[];

/* kayıt */
let D={e:{},p:null,q:0,g:0,bq:0,x:{},pn:{},map:'dunya',sq:0,gol:0,o:null,bm:10,ms:0,k5:0,lv:0,rk:0,bit:0,kupa:0,pl:null,od:[],ev:{},hz:null,ml:null,mq:0,nl:null};try{D={...D,...JSON.parse(localStorage.kupDunya||'{}')}}catch(e){}
/* her haritanın kaydı kendi adıyla durur; eski kayıtta öteki harita D.o içindeydi */D.hz=D.hz||{};if(D.o){D.hz[D.map==='stad'?'dunya':'stad']=D.o;D.o=null}
let dirty=false;const store=()=>{if(!dirty)return;dirty=false;D.p=ucus&&ucus.t>=0?[CX+.5,GY+.01,CZ+4.5]:[F.x,F.y,F.z];try{localStorage.kupDunya=JSON.stringify(D)}catch(e){}};
setInterval(store,2500);addEventListener('pagehide',()=>{dirty=true;store()});

/* sahne */
const box=document.createElement('div');box.id='dw';root.insertBefore(box,document.getElementById('msg'));
const R=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));R.outputEncoding=T.sRGBEncoding;box.append(R.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(62,1,.2,120);sc.fog=new T.Fog(0,26,58);sc.background=new T.Color();
const hemi=new T.HemisphereLight(0xffffff,0xb79a86,.8),sun=new T.DirectionalLight(0xfff1d0,.6);sun.position.set(-5,10,6);sc.add(hemi,sun);
const mSolid=new T.MeshBasicMaterial({map:tex,vertexColors:true}),mWater=new T.MeshBasicMaterial({map:tex,vertexColors:true,transparent:true,opacity:.72,depthWrite:false}),mCam=new T.MeshBasicMaterial({map:tex,vertexColors:true,transparent:true,alphaTest:.05}),mIsik=new T.MeshBasicMaterial({map:tex,vertexColors:true}),MM=[mSolid,mWater,mCam,mIsik];
const lin=c=>new T.Color(c).convertSRGBToLinear(),mats={},mat=c=>mats[c]=mats[c]||new T.MeshLambertMaterial({color:lin(c)}),cubeG=new T.BoxGeometry(1,1,1);
const FACES=[[[-1,0,0],.72,[[0,1,0,0,1],[0,0,0,0,0],[0,1,1,1,1],[0,0,1,1,0]]],[[1,0,0],.8,[[1,1,1,0,1],[1,0,1,0,0],[1,1,0,1,1],[1,0,0,1,0]]],[[0,-1,0],.5,[[1,0,1,1,0],[0,0,1,0,0],[1,0,0,1,1],[0,0,0,0,1]]],
 [[0,1,0],1,[[0,1,1,1,1],[1,1,1,0,1],[0,1,0,1,0],[1,1,0,0,0]]],[[0,0,-1],.64,[[1,0,0,0,0],[0,0,0,1,0],[1,1,0,0,1],[0,1,0,1,1]]],[[0,0,1],.9,[[0,0,1,0,0],[1,0,1,1,0],[0,1,1,0,1],[1,1,1,1,1]]]];
const chunks={};
function mesh(cx,cz){const key=cx+','+cz;(chunks[key]||[]).forEach(m=>{sc.remove(m);m.geometry.dispose()});const out=[0,1,2,3].map(()=>({p:[],u:[],c:[],i:[]}));
 for(let y=0;y<H;y++)for(let z=cz*C;z<cz*C+C;z++)for(let x=cx*C;x<cx*C+C;x++){const b=W[id(x,y,z)];if(!b)continue;if(b>=64){esya(out,x,y,z,b);continue}const wt=b===WATER,o=out[wt?1:b===CAM?2:b===62||b===ISIK?3:0];
  for(let f=0;f<6;f++){const[n,sh,cs]=FACES[f],a=x+n[0],g=y+n[1],e=z+n[2],nb=get(a,g,e);if(wt?nb!==AIR&&nb<64:opak(nb)||b===CAM&&nb===CAM)continue;if(f===2&&y===0)continue;
   const t=tileOf(b,f),s=o.p.length/3,ax=n[0]?0:n[1]?1:2,u=(ax+1)%3,v=(ax+2)%3,ao=[];
   for(const c of cs){o.p.push(x+c[0],y+(wt&&c[1]?.86:c[1]),z+c[2]);o.u.push((t%8+.02+c[3]*.96)/8,1-((t>>3)+1-(.02+c[4]*.96))/8);
    let k=3;if(!wt){const A=[a,g,e],B=[a,g,e],E=[a,g,e];A[u]+=c[u]?1:-1;B[v]+=c[v]?1:-1;E[u]=A[u];E[v]=B[v];const p=op3(...A),r=op3(...B);k=p&&r?0:3-p-r-op3(...E)}
    ao.push(k);const w=sh*(.55+.15*k);o.c.push(w,w,w)}
   if(ao[0]+ao[3]>ao[1]+ao[2])o.i.push(s,s+1,s+3,s,s+3,s+2);else o.i.push(s,s+1,s+2,s+2,s+1,s+3)}}
 chunks[key]=out.map((o,i)=>{if(!o.i.length)return null;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o.p,3));g.setAttribute('uv',new T.Float32BufferAttribute(o.u,2));g.setAttribute('color',new T.Float32BufferAttribute(o.c,3));g.setIndex(o.i);const m=new T.Mesh(g,MM[i]);sc.add(m);return m}).filter(Boolean)}
const redo=new Set();
function set(x,y,z,b){if(!inb(x,z)||y<1||y>=H)return false;const i=id(x,y,z);if(W[i]===b)return false;
 if(b===AIR&&y<=SEA&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,c])=>get(x+a,y,z+c)===WATER))b=WATER;
 const es0=W[i];if(batch)batch.c.push([i,es0]);W[i]=b;D.e[i]=b;dirty=true;if(es0>=64&&es0<80){const e=esi(x,y,z,es0),j=id(...e);if(inb(e[0],e[2])&&W[j]===(es0^4)){if(D.x[i]===es0&&D.x[j]===undefined)D.x[j]=W[j];set(...e,AIR)}}for(const a of[-1,0,1])for(const c of[-1,0,1])if(inb(x+a,z+c))redo.add(((x+a)/C|0)+','+((z+c)/C|0));return true}
const flush=()=>{if(redo.size&&stad()&&cheer<=0)sit();for(const k of redo)mesh(...k.split(',').map(Number));redo.clear()};
function reset(){for(const a of[...animals])kill(a);if(stad())genStad();else if(mal())genMal();else if(noel())genNoel();else gen();G0=D.map!=='dunya'?W.slice():G0;for(const i in D.e)W[i]=D.e[i];for(let a=0;a<N/C;a++)for(let b=0;b<N/C;b++)mesh(a,b);redo.clear();bombs.clear();tgt=null;bar();for(let i=0;i<W.length;i++)if(isBom(W[i]))bombs.add(i);showDet()}
const topAt=(x,z)=>{for(let y=H-1;y>=0;y--)if(solid(x,y,z))return y+1;return 0};

/* karakterler */
const part=(g,c,x,y,z,a,b,d)=>{const m=new T.Mesh(cubeG,typeof c==='string'?mat(c):c);m.position.set(x,y,z);m.scale.set(a,b,d);g.add(m);return m};
const fox=new T.Group();sc.add(fox);let hr,pet=null,pk;
function hero(){KK.bosalt(fox);fox.clear();hr=KK.hero(T);fox.add(hr.g);const k=KK.S.on.dost||0;if(k!==pk){if(pet)sc.remove(pet);pet=k?KK.pet(T,k):null;pk=k;if(pet){pet.position.set(F.x+1,F.y,F.z+1);sc.add(pet)}}$('#brow [data-b="5"]').hidden=!KK.S.own.mega}
const blob=new T.Mesh(new T.CircleGeometry(.4,16),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.25,depthWrite:false}));blob.rotation.x=-Math.PI/2;sc.add(blob);
const KIND={
 koyun:[['#f7f2e6',0,.55,.05,.62,.5,.8],['#4a3a36',0,.75,-.48,.34,.36,.3],['#f7f2e6',0,.96,-.46,.38,.12,.32],['#fff',-.1,.8,-.64,.08,.08,.02],['#fff',.1,.8,-.64,.08,.08,.02]],
 tavuk:[['#fff',0,.42,.05,.36,.34,.46],['#fff',0,.72,-.2,.24,.34,.22],['#ffb02e',0,.7,-.36,.14,.08,.14],['#e23b24',0,.93,-.2,.08,.12,.16],['#2b1a14',-.125,.78,-.24,.02,.07,.07],['#2b1a14',.125,.78,-.24,.02,.07,.07]],
 inek:[['#fff',0,.66,.08,.62,.54,.98],['#6b4030',.02,.72,.2,.64,.44,.36],['#6b4030',0,.92,-.54,.42,.42,.36],['#f3b9a8',0,.8,-.74,.34,.18,.08],['#f3e7cf',-.26,1.12,-.5,.1,.12,.1],['#f3e7cf',.26,1.12,-.5,.1,.12,.1],['#fff',-.12,.98,-.73,.08,.08,.02],['#fff',.12,.98,-.73,.08,.08,.02]],
 marti:[['#fff',0,.4,.05,.32,.3,.5],['#fff',0,.68,-.2,.24,.26,.24],['#ffb02e',0,.66,-.38,.09,.08,.16],['#9aa3b2',-.18,.44,.1,.08,.2,.5],['#9aa3b2',.18,.44,.1,.08,.2,.5],['#24242c',0,.42,.38,.2,.1,.16],['#2b1a14',-.125,.72,-.24,.02,.07,.07],['#2b1a14',.125,.72,-.24,.02,.07,.07]]};
const jelM=new T.MeshLambertMaterial({color:lin('#c06bff'),transparent:true,opacity:.75,emissive:lin('#5a1c9a')});
const animals=[];
function spawn(k,x,y,z){if(animals.length>60)kill(animals.find(a=>a.k!=='jole')||animals[0]);const g=new T.Group(),a={k,g,x,y,z,vy:3,r:Math.random()*6.28,t:0,s:1,go:0,lg:[]},kus=k==='tavuk'||k==='marti';
 if(k==='jole'){part(g,jelM,0,.4,0,.8,.8,.8).castShadow=false;part(g,'#2b1a14',-.17,.5,-.41,.12,.16,.02);part(g,'#2b1a14',.17,.5,-.41,.12,.16,.02);part(g,'#2b1a14',0,.28,-.41,.24,.05,.02)}
 else{KIND[k].forEach(p=>part(g,...p));const c=kus?'#ffb02e':'#4a3a36',w=kus?.08:.2,d=kus?[0]:[-.25,.3];for(const lx of[-w,w])for(const lz of d)a.lg.push(part(g,c,lx,.16,lz,kus?.06:.15,.34,kus?.06:.15))}
 sc.add(g);animals.push(a);return a}
function kill(a){sc.remove(a.g);const i=animals.indexOf(a);if(i>=0)animals.splice(i,1)}
const MAXB=420,bits=[],bitM=new T.InstancedMesh(cubeG,new T.MeshBasicMaterial(),MAXB),bm=new T.Object3D(),bc={};bitM.frustumCulled=false;for(let i=0;i<MAXB;i++)bitM.setColorAt(i,new T.Color(1,1,1));bitM.count=0;sc.add(bitM);
const bit=(x,y,z,c,v,l,s=.16,g=14)=>{if(bits.length>=MAXB)bits.shift();bits.push({x,y,z,c:bc[c]=bc[c]||lin(c),v,l,s,g})};
function burst(x,y,z,cs,n,p=1){for(let i=0;i<n;i++)bit(x,y,z,cs[i%cs.length],[(Math.random()-.5)*5*p,2+Math.random()*4*p,(Math.random()-.5)*5*p],.9)}

/* oyuncu */
const F={x:N/2+.5,y:8,z:N/2+4.5,vy:0,ground:false,yaw:0,face:0,pitch:.5};
const free=(x,y,z,r=.28)=>{for(const a of[-r,r])for(const b of[-r,r])for(const c of[.005,.9]){const X=Math.floor(x+a),Z=Math.floor(z+b);if(!inb(X,Z)||engel(X,Math.floor(y+c),Z))return false}return true};
const joy={x:0,y:0},keys={};let tool=0,night=false,clock=0,walk=0,casting=[],castT=0,fuses=[],jump=false;
const ST={walk:0,dug:0,put:0,gem:0,cast:0,edit:0,koyun:0,boom:0,pop:0,fly:0,mag:0,yik:0,mbom:0,uzun:0,renk:0,fisek:0,sur:0,gol:0,ksut:0,kgol:0,ksur:0,tez:0,tepe:0,vapur:0,ucus:0,asn:0,par:0,cor:0,bis:0,yuz:0,isi:0};let base={...ST};
const Q=[['Hadi gezelim! Sol alttaki yuvarlağı sürükle.','walk',8],['Kazma elinde. Üç küpe dokun ve kaz!','dug',3],['Aşağıdan bir küp seç. Beş tane koy!','put',5],['Değneğe dokun. Sarı düğmeye bas, sonra yere dokun!','cast',1],['Değneğe yine dokun. Tekrar sayısını değiştir ve büyü yap!','edit',1],['Koyun bloğuyla üç koyun çağır!','koyun',3],['Bom koy ve kırmızı düğmeye bas!','boom',1],['Mavi kristal bul ve kaz!','gem',2],['Fırlat bloğuyla gökyüzüne uç!','fly',1],['Gece yap ve üç jöleye dokun!','pop',3],['Hazır büyülerden evi seç ve bir ev yap!','mag',40]];
const QB=[['Üç bom koy. Sonra kırmızı düğmeye bas!','boom',3],['Pembe hedef düğmesine dokun. Sonra kaleyi yık!','yik',1],['Değneğe dokun. Bom yolu büyüsünü yap ve patlat!','mbom',4],['Bom yolundaki tekrar sayısını büyüt. Daha uzun yol yap!','uzun',1],['Renk bomu koy, her yeri boya!','renk',1],['Havai fişek büyüsü yap!','fisek',4],['Üç hedef daha yık!','yik',3]];
const SQ=[['Topa doğru koş ve topu sür!','sur',5],['Karşı kaleye dön. Top düğmesine bas ve gol at!','gol',1],['Beş gol at! Kartal gelip seni uçursun.','ucus',1],['Değneğe dokun, sarı düğmeye bas, sonra sahaya dokun. Kod şut çeksin!','ksut',1],['Şimdi kodla bir gol at!','kgol',1],['Tekrarın içine ileri koy. Topu kodla sür!','ksur',6],['Tezahürat bloğuyla tribünü coştur!','tez',1],['Tribünün en üstüne tırman!','tepe',1],['Büyük kapıdan çık, denize yürü ve vapura bin!','vapur',1]];
/* önce üç temel görev, sonra patlatma görevleri, sonra kalanlar */
const now=()=>D.map==='stad'?SQ[D.sq]:mal()?MQ[D.mq]:noel()?null:D.q<3?Q[D.q]:D.bq<QB.length?QB[D.bq]:Q[D.q];
const quest=()=>KK.say(noel()?nGorev():now()?now()[0]:mal()?'Çörekleri bul ve kuleyi yine ışıklandır!':stad()?D.bit?'Kupa senin! Yeni turnuva için kupa düğmesine dokun.':'Rakip '+tk().n+'! Beş gol at, kartal gelsin.':'Artık büyü ustasısın! Kendi büyünü yap.');
const hud=document.createElement('div');hud.id='hud';box.append(hud);
const TOOLS=[['kaz','Kazma'],[GRASS,'Çim'],[COL+2,'Taş'],[PLANK,'Tahta'],[COL+1,'Kırmızı'],[COL+5,'Sarı'],[COL+4,'Mavi'],[BOM,'Bom'],['buyu','Değnek']],STOOLS=[['top','Top'],['kaz','Kazma'],[32,'Siyah'],[33,'Beyaz'],[COL+1,'Kırmızı'],[PLANK,'Tahta'],['onar','Onar'],['buyu','Değnek']];MTOOLS=[['kaz','Kazma'],[33,'Beyaz'],[COL+4,'Mavi'],[COL+5,'Sarı'],[COL+1,'Kırmızı'],[PLANK,'Tahta'],['onar','Onar'],['buyu','Değnek']];const NTOOLS=[[BOM,'Bom'],['kaz','Kazma'],[SNOW,'Kar'],[60,'Şeker'],[COL+1,'Kırmızı'],[COL+5,'Sarı'],['onar','Onar']];let TL=TOOLS;
let bk=0;const BK=['Bom','Dev bom','Renk','Fişek','Zıpzıp','Mega'];
const url=at.toDataURL(),icon=b=>`<i style="background:url(${url}) -${tileOf(b,isBom(b)?0:3)%8*40}px -${(tileOf(b,isBom(b)?0:3)>>3)*40}px/320px 320px"></i>`;
const WAND='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 42 29 20" stroke="#7a4c2a" stroke-width="7" stroke-linecap="round"/><path d="M34 3l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ff9d00"/><path d="M12 6l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#c04bff"/></svg>';
hud.innerHTML=`<button id="qb" aria-label="Dükkân"><b></b><span></span>${KK.I.star}</button><button id="grv" aria-label="Görev: tek seferde patlat"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="#e3261a"/><circle cx="24" cy="24" r="14" fill="#fff"/><circle cx="24" cy="24" r="7" fill="#e3261a"/></svg>Görev</button><button id="ev" aria-label="Ev yapma modu"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 22h30v21H9z" fill="#ffd79a"/><path d="M24 4 3 24h42z" fill="#d2452f"/><path d="M20 29h9v14h-9z" fill="#7a4c2a"/></svg><span>Ev yap</span></button><div id="pl"><b></b><span><i></i></span></div><div id="irow"></div><div id="joy"><i></i></div><div id="tg"><b></b><span><i></i></span></div><button id="det" aria-label="Bomları patlat">${KK.I.X}</button><div id="brow">${BK.map((n,i)=>`<button data-b="${i}">${icon(BOM+i)}<small>${n}</small>${[1,2,1,1,1,4][i]>1?`<em>${[1,2,1,1,1,4][i]}</em>`:''}</button>`).join('')}<button data-al aria-label="Beş bom al, üç kristal"><strong>+5</strong><small><s></s>3</small><b hidden></b></button><button data-tg>${KK.I.P}<small>Hedef</small></button><button data-fix>${KK.I.undo}<small>Onar</small></button></div><div id="gol"><div></div><span aria-hidden="true"></span><small></small></div><button id="yeni" aria-label="Yeni turnuva başlat"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 6h24v12a12 12 0 0 1-24 0zM21 29h6v8h-6zM14 37h20v6H14z" fill="#f0a800"/><path d="M12 10H5v4a8 8 0 0 0 8 8M36 10h7v4a8 8 0 0 1-8 8" fill="none" stroke="#f0a800" stroke-width="4"/></svg>Yeni turnuva</button><button id="bis" aria-label="Bisiklet"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="32" r="8"/><circle cx="37" cy="32" r="8"/><path d="M11 32l8-15h13l5 15M19 17l6 15h-14M25 32l7-15M30 11h5M16 13h6"/></svg></button><button id="kodn" aria-label="Kurabiye adamla oyna"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3a9 9 0 0 1 8 13l9 1v7l-9 1v5l5 13h-8l-5-10-5 10h-8l5-13v-5l-9-1v-7l9-1a9 9 0 0 1 8-13z" fill="#b8743a" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/><path d="M20 10v3M28 10v3" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M20 16q4 3 8 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="24" cy="24" r="2" fill="#e3261a"/><circle cx="24" cy="30" r="2" fill="#3fae4a"/></svg><b>Oyna</b></button><div id="okl"><button data-d="0" aria-label="Yukarı"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 43 25H32v18H16V25H5z" fill="currentColor" transform="rotate(0 24 24)"/></svg></button><button data-d="1" aria-label="Sağ"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 43 25H32v18H16V25H5z" fill="currentColor" transform="rotate(90 24 24)"/></svg></button><button data-d="2" aria-label="Aşağı"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 43 25H32v18H16V25H5z" fill="currentColor" transform="rotate(180 24 24)"/></svg></button><button data-d="3" aria-label="Sol"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 43 25H32v18H16V25H5z" fill="currentColor" transform="rotate(270 24 24)"/></svg></button><button data-k aria-label="Oyuna dön">${KK.I.close}</button></div><button id="sut" aria-label="Şut çek">${KK.I.T}</button><button id="jmp" aria-label="Zıpla">${KK.I.J}</button><div id="bar"></div>`;
const $=s=>hud.querySelector(s),pick=i=>{tool=i;hud.querySelectorAll('#bar button').forEach((b,n)=>b.classList.toggle('on',n===i));hud.classList.toggle('bm',TL[i][0]===BOM&&!noel())};
const tools=()=>{TL=stad()?STOOLS:mal()?MTOOLS:noel()?NTOOLS:insa?itools():TOOLS;if(insa)tabs();$('#bar').innerHTML=TL.map(([b,n],i)=>`<button data-i="${i}" aria-label="${n}">${b==='kaz'?KK.I.D:b==='buyu'?WAND:b==='top'?KK.I.T:b==='onar'?KK.I.undo:IK[b]?resim(b):icon(b)}<small>${n}</small>${b===BOM?'<em data-bm></em>':''}</button>`).join('');pick(insa&&tab==='kup'?Math.max(0,KUPLER.findIndex(k=>k[0]===malz)):0);if(insa&&(tab==='plan'||sil))hud.querySelectorAll('#bar button').forEach(b=>b.classList.remove('on'));if(insa&&tab==='plan'&&!sil&&D.pl)hud.querySelectorAll('#bar button')[D.pl.k].classList.add('on');$('#bar').scrollLeft=0;stok()};
const pickB=i=>{bk=i;hud.querySelectorAll('#brow [data-b]').forEach((b,n)=>b.classList.toggle('on',n===i))};pickB(0);
const gem=()=>{$('#qb b').textContent=D.g;const c=now();$('#qb span').style.width=c?Math.min(100,(ST[c[1]]-base[c[1]])/c[2]*100)+'%':'100%';if(D.g>=6&&!KK.S.told&&KK.S.v3&&on&&!noel()){KK.S.told=1;KK.save();setTimeout(()=>on&&KK.say('Kristallerin birikti! Yıldızlı kristal düğmesine dokun, dükkâna gir.'),7000)}};
function stat(k,n=1){ST[k]+=n;const c=now();if(c&&ST[c[1]]-base[c[1]]>=c[2]){if(stad())D.sq++;else if(mal())D.mq++;else if(D.q>=3&&D.bq<QB.length)D.bq++;else D.q++;D.g+=3;dirty=true;base={...ST};burst(F.x,F.y+1.2,F.z,['#ffcf2e','#ff5fa0','#35e0ff','#8be04a'],30);[523,659,784,1047].forEach((f,i)=>KK.tone(f,.2,'square',.05,i*.1));setTimeout(()=>{if(on&&!insa)quest()},k==='ucus'?8000:k==='isi'?24000:mal()?k==='asn'?700:5000:stad()?5500:900)}gem()}
hud.addEventListener('click',e=>{if(e.target.closest('#qb')){KK.shop();return}
 const k=e.target.closest('#brow button');if(k){KK.tone(520,.06);if(k.dataset.b)pickB(+k.dataset.b);else if('al'in k.dataset)bomAl();else if('tg'in k.dataset)target();else repair();return}
 if(e.target.closest('#grv')){gorev();return}
 if(e.target.closest('#ev')){insaMod(!insa);return}
 const it=e.target.closest('#irow button');if(it){const k=it.dataset.t;KK.tone(520,.06);if(k==='geri')return geri();if(k==='sil')sil=!sil;else{sil=false;tab=k}tools();KK.say({plan:'Bir plan seç!',parca:'Parça seç, sonra yere dokun. Çatı odanın üstüne oturur.',kup:'Küp seç! Parçalar da bu renkten yapılır.',esya:'Eşya seç, sonra yere dokun. Yine dokunursan döner.',sil:sil?'Silmek istediğin küpe dokun.':'Silgi kapandı.'}[k]);return}
 if(e.target.closest('#kodn')){oynaAc(true);return}if(e.target.closest('#okl')){if(e.target.closest('[data-k]'))oynaAc(false);return}
 if(e.target.closest('#bis')){bisiklet();return}
 if(e.target.closest('#yeni')){yeniTur();return}
 if(e.target.closest('#det')){detonate();return}
 const b=e.target.closest('#bar button');if(!b)return;const i=+b.dataset.i;KK.tone(480+i*30,.06);if(insa){if(sil){sil=false;tabs()}if(tab==='plan')return planBasla(i);if(tab==='kup'){malz=TL[i][0];tabs()}return pick(i)}if(TL[i][0]==='onar')return mend();pick(i);if(TL[i][0]==='buyu')KK.code(true)});

/* dokunma: joystick, bakış, dokunuş */
let jp=null,lk=null;const js=$('#joy');
js.addEventListener('pointerdown',e=>{jp=e.pointerId;mv(e)});
const mv=e=>{const r=js.getBoundingClientRect(),m=r.width/2;let x=(e.clientX-r.left-m)/m,y=(e.clientY-r.top-m)/m;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}joy.x=x;joy.y=y;js.firstChild.style.transform=`translate(${x*38}px,${y*38}px)`};
$('#sut').addEventListener('pointerdown',()=>shoot());let hold=null;$('#jmp').addEventListener('pointerdown',e=>{jump=true;hold=e.pointerId});for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId===hold)hold=null});
/* parmak kalktı haberi hiç gelmediyse eski dokunuş yenisini engellemesin */const birak=()=>{lk=jp=hold=null;joy.x=joy.y=0;js.firstChild.style.transform='';for(const k in keys)keys[k]=0};document.addEventListener('visibilitychange',birak);addEventListener('pageshow',birak);
R.domElement.addEventListener('pointerdown',e=>{if(!lk||e.isPrimary)lk={p:e.pointerId,x:e.clientX,y:e.clientY,d:0,t:performance.now()}});
addEventListener('pointermove',e=>{if(e.pointerId===jp)mv(e);else if(lk&&e.pointerId===lk.p){const a=e.clientX-lk.x,b=e.clientY-lk.y;lk.d+=Math.hypot(a,b);if(lk.d>12){F.yaw-=a*.006;F.pitch=Math.max(-.15,Math.min(1.25,F.pitch+b*.005))}lk.x=e.clientX;lk.y=e.clientY}});
const end=e=>{if(e.pointerId===jp){jp=null;joy.x=joy.y=0;js.firstChild.style.transform=''}if(lk&&e.pointerId===lk.p){const l=lk;lk=null;if(e.type==='pointerup'&&l.d<=12&&performance.now()-l.t<600)tap(e.clientX,e.clientY)}};
addEventListener('pointerup',end);addEventListener('pointercancel',end);
addEventListener('keydown',e=>{if(on){keys[e.key.toLowerCase()]=1;if(e.key===' '&&e.target===document.body){jump=true;e.preventDefault()}}});addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0});
function ray(o,d,max,f0=solid){let x=Math.floor(o.x),y=Math.floor(o.y),z=Math.floor(o.z),n=[0,0,0];const s=[Math.sign(d.x),Math.sign(d.y),Math.sign(d.z)],dl=[Math.abs(1/d.x),Math.abs(1/d.y),Math.abs(1/d.z)],f=(p,q,i)=>s[i]>0?(q+1-p)*dl[i]:s[i]<0?(p-q)*dl[i]:Infinity,t=[f(o.x,x,0),f(o.y,y,1),f(o.z,z,2)];let l=0;
 while(l<max){if(f0(x,y,z))return{x,y,z,n,l};const i=t[0]<t[1]?(t[0]<t[2]?0:2):(t[1]<t[2]?1:2);l=t[i];t[i]+=dl[i];n=[0,0,0];n[i]=-s[i];if(i===0)x+=s[0];else if(i===1)y+=s[1];else z+=s[2]}return null}
function tap(px,py){if(ucus&&ucus.t>=0||asn||tanit>0||ucK||girK>0)return;const r=R.domElement.getBoundingClientRect(),v=new T.Vector3((px-r.left)/r.width*2-1,1-(py-r.top)/r.height*2,.5).unproject(cam).sub(cam.position).normalize();if(insa)return insaTap(v);if(noel()&&noelTap(v))return;const h=ray(cam.position,v,32);
 let best=null,bl=h?h.l:32;for(const a of animals){const c=new T.Vector3(a.x,a.y+.5*a.s,a.z).sub(cam.position),l=c.dot(v);if(l>0&&l<bl&&c.addScaledVector(v,-l).length()<.6*a.s){best=a;bl=l}}
 const b=TL[tool][0];if(stad()&&b!=='buyu'){const c=new T.Vector3(B.x,B.y,B.z).sub(cam.position),l=c.dot(v);if(l>0&&l<bl+.5&&c.addScaledVector(v,-l).length()<.6)return shoot()}if(best&&b!=='buyu'){if(best.k==='jole')pop(best);else{best.vy=6;burst(best.x,best.y+1,best.z,['#ff5f8f'],6,.5);KK.tone(best.k==='tavuk'?900:best.k==='inek'?170:420,.25,'triangle',.12)}return}
 if(!h)return;
 if(b==='kaz'){const w=get(h.x,h.y,h.z);if(mal()&&h.y>=GY&&h.y<MTOP&&Math.hypot(h.x-MX,h.z-MZ)<8.6){KK.tone(900,.15,'sine',.1);KK.say('Bu kule çok sağlam! Kazma işlemez.');return}if(isBom(w))return light(h.x,h.y,h.z);if(!set(h.x,h.y,h.z,AIR))return KK.tone(150,.15);burst(h.x+.5,h.y+.5,h.z+.5,[BASE[w]||'#ffcf2e'],8,.7);KK.tone(170+Math.random()*60,.09,'sawtooth',.06);stat('dug');if(w===GEM){D.g++;stat('gem');KK.tone(880,.1);KK.tone(1320,.2,'square',.05,.09)}return}
 if(b==='buyu')return cast(h);if(b==='top')return ballAt(h.x+h.n[0]+.5,h.y+(h.n[1]<0?-1:h.n[1]),h.z+h.n[2]+.5);
 const x=h.x+h.n[0],y=h.y+h.n[1],z=h.z+h.n[2];if(b===BOM){if(solid(x,y,z)||!inb(x,z)||y>=H||!harca(bk))return;if(!place(x,y,z,BOM+bk)){D.bm+=BC[bk];stok();return}KK.tone(330,.07,'triangle',.12);stat('put');return}if(place(x,y,z,b)){KK.tone(330,.07,'triangle',.12);stat('put')}}
const over=(x,y,z)=>F.x+.28>x&&F.x-.28<x+1&&F.z+.28>z&&F.z-.28<z+1&&F.y<y+1&&F.y+.9>y;
function place(x,y,z,b){if(solid(x,y,z))return false;if(over(x,y,z)){if(!free(F.x,y+1,F.z))return false;F.y=y+1.01;F.vy=0}const ok=set(x,y,z,b);if(ok&&isBom(b))addBom(id(x,y,z));return ok}
function pop(a){kill(a);burst(a.x,a.y+.5,a.z,['#c06bff','#e6c4ff'],16);KK.tone(700,.08);KK.tone(1000,.12,'square',.05,.06);D.g++;dirty=true;stat('pop')}

/* bomlar sayılı: her tür torbadan BC kadar bom harcar, kristalle yenisi alınır */
const BC=[1,2,1,1,1,4],PAKET=5,FIYAT=3,stok=()=>{const n=$('#bar [data-bm]');if(n)n.textContent=D.bm;$('#brow [data-al] b').textContent=D.bm;hud.querySelectorAll('#brow [data-b]').forEach((b,i)=>b.classList.toggle('yok',D.bm<BC[i]))};
function harca(k){/* Noel köyünde çocuk bomsuz kalmaz */if(noel()&&D.bm<BC[k]){D.bm+=5;KK.say('Noel Baba sana beş bom daha attı!')}if(D.bm>=BC[k]){D.bm-=BC[k];dirty=true;stok();return true}KK.tone(160,.25,'sawtooth',.05);if(D.bm>0)KK.say(BK[k]+' için '+BC[k]+' bom lazım. '+(D.g>=FIYAT?'Açık mavi artı beş düğmesine dokun!':'Küçük bom kullan ya da kristal topla.'));else if(D.g>=FIYAT)KK.say('Bomların bitti! Açık mavi artı beş düğmesine dokun.');else kristal();return false}
function bomAl(){if(D.g<FIYAT){KK.tone(160,.25,'sawtooth',.05);if(D.bm>0)KK.say(FIYAT+' kristal lazım. Mavi kristalleri kazmayla kaz!');else kristal();return}D.g-=FIYAT;D.bm+=PAKET;dirty=true;gem();stok();[392,523,659].forEach((f,i)=>KK.tone(f,.12,'square',.05,i*.07));KK.say('Beş yeni bom aldın!')}
/* bomu da kristali de biten çocuk takılmasın: yakına kazılacak kristaller düşer */
function kristal(){let n=0;for(let x=-6;x<=6;x++)for(let z=-6;z<=6;z++){const X=Math.floor(F.x)+x,Z=Math.floor(F.z)+z;if(inb(X,Z)&&get(X,topAt(X,Z)-1,Z)===GEM)n++}
 for(let i=0;i<80&&n<FIYAT;i++){const a=F.yaw+(Math.random()-.5)*(i<40?1.6:6.28),q=2.5+Math.random()*3,x=Math.floor(F.x-Math.sin(a)*q),z=Math.floor(F.z-Math.cos(a)*q);if(!inb(x,z))continue;const y=topAt(x,z);if(y<2||y>H-3||get(x,y,z)===WATER||Math.abs(y-F.y)>4||get(x,y-1,z)===GEM||over(x,y,z))continue;if(set(x,y,z,GEM)){n++;burst(x+.5,y+1,z+.5,['#35e0ff','#fff'],10)}}
 KK.say('Bom da kristal de bitti! Yanındaki mavi kristalleri kazmayla kaz, sonra artı beş düğmesine dokun.')}
/* patlatma: konan bomlar kırmızı düğmeyi bekler ve konuş sırasıyla patlar */
const bombs=new Set(),rockets=[],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let shake=0,tgt=null,tn=0;
const showDet=()=>$('#det').classList.toggle('on',bombs.size>0),addBom=i=>{bombs.add(i);showDet()},pos=i=>[i%N,Math.floor(i/N/N),Math.floor(i/N)%N];
const light=(x,y,z,t=1.6)=>{const f=fuses.find(f=>f.x===x&&f.y===y&&f.z===z);if(f)f.t=Math.min(f.t,t);else fuses.push({x,y,z,t,b:0});bombs.delete(id(x,y,z));showDet()};
function detonate(){[0,.35,.7].forEach(t=>KK.tone(620,.12,'square',.07,t));let n=0;for(const i of[...bombs]){if(isBom(W[i]))light(...pos(i),1.1+.17*n++);else bombs.delete(i)}showDet()}
function rocket(x,y,z){rockets.push({x,y,z,t:.8+Math.random()*.3});KK.tone(400,.6,'sine',.08);KK.tone(900,.4,'sine',.06,.25);stat('fisek')}
function sparkle(x,y,z){const a=COLORS[1+Math.floor(Math.random()*5)],b=COLORS[1+Math.floor(Math.random()*5)];for(let i=0;i<70;i++){const u=Math.random()*2-1,t=Math.random()*6.283,r=Math.sqrt(1-u*u),v=6+Math.random();bit(x,y,z,i%4?a:i%8?b:'#ffffff',[r*Math.cos(t)*v,u*v+1.5,r*Math.sin(t)*v],1.5,.2,5)}KK.tone(90,.35,'sawtooth',.08);for(let i=0;i<5;i++)KK.tone(1200+Math.random()*1500,.06,'square',.02,.15+i*.07)}
const chip=(i,p=1)=>{const[x,y,z]=pos(i);bit(x+.5,y+.5,z+.5,BASE[W[i]]||'#8a5a3a',[(Math.random()-.5)*9*p,4+Math.random()*8*p,(Math.random()-.5)*9*p],1.6+Math.random()*.8,.3+Math.random()*.25,18)};
function boom(x,y,z,r=2.7){if(tgt&&!(tgt.w>0))tgt.a=1;const m=Math.ceil(r);for(let a=-m;a<=m;a++)for(let b=-m;b<=m;b++)for(let c=-m;c<=m;c++)if(a*a+b*b+c*c<r*r&&inb(x+a,z+c)&&y+b>(noel()?GY-1:0)&&y+b<H&&!(noel()&&tahtada(x+a,z+c))){const i=id(x+a,y+b,z+c),w=W[i];if(isBom(w)&&(a||b||c)){light(x+a,y+b,z+c,.2);continue}
   if(w&&w!==WATER){if(!(tgt&&tgt.c.has(i))&&!isBom(w)&&D.x[i]===undefined)D.x[i]=w;if(Math.random()<(r>4?.3:.6)||tgt&&tgt.c.has(i))chip(i,r>4?1.4:1);set(x+a,y+b,z+c,AIR)}}
 burst(x+.5,y+.8,z+.5,['#ff8a1f','#ffd23d','#fff'],r>4?70:30,r>4?3:1.8);KK.tone(r>4?50:70,r>4?.9:.5,'sawtooth',.14);KK.tone(45,.7,'square',.1);shake=Math.min(1,shake+(r>4?.9:.35));
 push(x,y,z,r*1.8,r>4?14:11);stat('boom');if(noel())kralVur(x,y,z,r);collapse()}
function push(x,y,z,r,v){for(const a of animals)if(Math.hypot(a.x-x,a.z-z)<r)a.vy=v;if(Math.hypot(F.x-x,F.z-z,F.y-y)<r)F.vy=v}
function paint(x,y,z){for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)for(let c=-4;c<=4;c++){const d=Math.hypot(a,b,c);if(d>4.4||!inb(x+a,z+c)||y+b<1||y+b>=H)continue;const i=id(x+a,y+b,z+c),w=W[i];if(!solid(x+a,y+b,z+c)||w===GEM||isBom(w)||w===CAM||w>=64)continue;if(!(tgt&&tgt.c.has(i))&&D.pn[i]===undefined)D.pn[i]=w;set(x+a,y+b,z+c,COL+[1,5,0,4,3][Math.floor(d)%5])}
 burst(x+.5,y+.8,z+.5,COLORS,70,2.4);[523,659,880].forEach((f,i)=>KK.tone(f,.18,'triangle',.14,i*.05));push(x,y,z,4,7);stat('renk');stat('boom')}
function bang(x,y,z,k){if(k===2)paint(x,y,z);else if(k===3){rocket(x+.5,y+.5,z+.5);rocket(x+.2,y+.5,z+.8);stat('boom')}else if(k===4){push(x,y,z,7,19);burst(x+.5,y+.5,z+.5,['#3fae5a','#fff'],40,2.5);KK.tone(180,.2,'sine',.2);KK.tone(420,.4,'sine',.16,.1);stat('boom')}else boom(x,y,z,k===5?7.6:k===1?5.2:2.7)}
/* hedefler: yere bağlı kalmayan parçalar çöker */
const TG=[['Kale',(x,y,z)=>{const a=Math.abs(x),b=Math.abs(z);if(a===4&&b===4)return y<7?COL+2:y===7?COL+1:0;if(a<2&&b<2)return y<8?PLANK:y===8&&!a&&!b?COL+5:0;if(Math.max(a,b)===4)return a===0&&z===4&&y<2?0:y<4?COL+2:y===4&&(a+b)%2?COL+2:0;return 0}],
 ['Piramit',(x,y,z)=>Math.max(Math.abs(x),Math.abs(z))<=4-(y>>1)&&y<10?(y>>1)%2?COL+3:COL+5:0],
 ['Robot',(x,y,z)=>{const a=Math.abs(x);if(z<-1||z>1)return 0;if(y<4)return a===1||a===2?COL+2:0;if(y<9)return a<3?(z===1&&y===6&&a<2?COL+1:COL+4):a===4&&y>4?COL+2:a===3&&y===8?COL+2:0;if(y<12)return a<2?(z===1&&y===10&&a===1?COL+5:COL+2):0;return y===12&&!a&&!z?COL+1:0}],
 ['Pasta',(x,y,z)=>{const d=Math.hypot(x,z);if(y<3)return d<4.5?(y===2?SNOW:COL+1):0;if(y<6)return d<2.9?(y===5?SNOW:COL+3):0;return y===6&&(Math.abs(x)===2&&!z||Math.abs(z)===2&&!x||!x&&!z)?BOM+3:0}]];
/* görev: hedefi kırmızı düğmeye bir kere basarak yık. Ayakta kalırsa aynı hedef yeniden kurulur */
/* kolaydan zora: robot, pasta, kale, piramit */const SIRA=[2,3,0,1],eksik=()=>{let n=0;for(const i of tgt.c.keys())if(!W[i])n++;return n};
function gorev(){if(tgt&&tgt.m){KK.say(tgt.n+' seni bekliyor! Bomları koy, kırmızı düğmeye bir kere bas.');return}pick(TL.findIndex(t=>t[0]===BOM));target(D.ms)}
function dene(dt){if(!tgt||!tgt.m)return;if(tgt.w>0){tgt.w-=dt;if(tgt.w<=0)target(D.ms,tgt);return}if(fuses.length||casting.length&&tgt.a>0){tgt.a=1;return}if(!(tgt.a>0))return;tgt.a-=dt;if(tgt.a>0)return;
 if(eksik()>tgt.l){tgt.w=2.6;KK.tone(220,.3,'triangle',.12);KK.tone(165,.4,'triangle',.12,.2);KK.say(tgt.n+' ayakta kaldı! Yeniden kuruluyor. Daha çok bom koy ya da dev bom dene.')}else KK.say('Bomlar uzak kaldı. Hedefin dibine koy!')}
function target(mi,at){const m=mi!==undefined;if(tgt)for(const i of tgt.c.keys())if(W[i])set(...pos(i),AIR);const by=at||bosYer(5,13),X=by.X,Z=by.Z,[n,f]=TG[m?SIRA[mi%4]:tn++%TG.length],g=at?at.g:Math.max(SEA+1,Math.min(12,Math.floor(F.y+.05))),c=new Map();
 for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++){for(let y=g;y<H;y++){const i=id(X+a,y,Z+b),w=W[i];if(w){if(w!==WATER&&!isBom(w)&&D.x[i]===undefined)D.x[i]=w;set(X+a,y,Z+b,AIR)}}if(get(X+a,g-1,Z+b)===DIRT)set(X+a,g-1,Z+b,GRASS);for(let y=g-1;y>=1&&!solid(X+a,y,Z+b);y--)set(X+a,y,Z+b,y===g-1?GRASS:DIRT)}
 for(let y=0;y<14;y++)for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){const w=f(a,y,b);if(w&&g+y<H){const i=id(X+a,g+y,Z+b);if(isBom(w)){W[i]=0;set(X+a,g+y,Z+b,w);addBom(i)}else{set(X+a,g+y,Z+b,w);c.set(i,y)}}}
 tgt={n,c,t:c.size,g,X,Z,m,l:0,a:0,w:0};for(const i of[...bombs])if(!isBom(W[i]))bombs.delete(i);showDet();F.pitch=.1;burst(X+.5,g+5,Z+.5,['#fff','#ffcf2e'],40,2);[262,330,392].forEach((f,i)=>KK.tone(f,.15,'square',.06,i*.08));bar();KK.say(m?n+' görevi! Bomları koy. Kırmızı düğmeye bir kere bas ve hepsini yık!':n+' hazır! Bomları koy ve yık!')}
const bar=()=>{$('#tg').classList.toggle('on',!!tgt);if(!tgt)return 0;let l=0;for(const i of tgt.c.keys())if(W[i])l++;$('#tg b').textContent=tgt.m?'Tek seferde '+(D.ms+1)+'/'+TG.length:tgt.n;$('#tg i').style.width=l/tgt.t*100+'%';return 1-l/tgt.t};
function collapse(){if(!tgt)return;const ok=new Set(),st=[];for(const[i,y]of tgt.c)if(y===0&&W[i]){ok.add(i);st.push(i)}
 while(st.length){const i=st.pop();for(const d of[1,-1,N,-N,N*N,-N*N]){const j=i+d;if(tgt.c.has(j)&&W[j]&&!ok.has(j)){ok.add(j);st.push(j)}}}
 const fall=k=>{chip(k,.4);set(...pos(k),AIR)};for(const i of tgt.c.keys())if(W[i]&&!ok.has(i))fall(i);
 if(bar()>=.8){for(const i of tgt.c.keys())if(W[i])fall(i);const n=tgt.n,m=tgt.m;tgt=null;bar();if(m){D.ms++;const son=D.ms>=TG.length;if(son)D.ms=0;D.g+=son?20:10;dirty=true;for(let i=0;i<(son?9:4);i++)setTimeout(()=>on&&dun()&&rocket(F.x+(Math.random()-.5)*10,F.y+2,F.z+(Math.random()-.5)*10),i*260);[523,659,784,1047,1319].forEach((f,i)=>KK.tone(f,.2,'square',.06,.3+i*.1));KK.say(son?'Dört hedefi de tek seferde yıktın! Patlatma ustası oldun! Yirmi kristal kazandın!':'Tek seferde yıktın! On kristal kazandın. Sıradaki için Görev düğmesine dokun.');stat('yik');gem();return}D.g+=5;[392,523,659,784,1047].forEach((f,i)=>KK.tone(f,.2,'square',.06,.3+i*.1));KK.say(n+' yıkıldı! Yeni hedef için pembe düğmeye dokun.');stat('yik')}}
function repair(){let n=0;const keep={};for(const i in D.x){const[x,y,z]=pos(+i);if(tgt&&y>=tgt.g&&Math.abs(x-tgt.X)<6&&Math.abs(z-tgt.Z)<6){keep[i]=D.x[i];continue}if(!solid(x,y,z)){set(x,y,z,D.x[i]);n++}}for(const i in D.pn){const w=W[i];if(w>=COL&&w<COL+6){set(...pos(+i),D.pn[i]);n++}}D.x=keep;D.pn={};dirty=true;[330,440,550].forEach((f,i)=>KK.tone(f,.12,'triangle',.12,i*.07));KK.say(n?'Dünya onarıldı!':'Onarılacak çukur yok.')}

/* büyü: kod bloklarını sırayla çalıştırır */
let lastCode='';
function cast(h){const ops=[];(function go(a){for(const b of a){if(ops.length>600)return;if(b.t==='x')for(let i=0;i<b.n;i++)go(b.k);else ops.push(b)}})(KK.prog());
 if(!ops.length){KK.say('Büyü boş! Önce blok ekle.',1);KK.code(true);return}
 const d=((Math.round(-F.yaw/(Math.PI/2))%4)+4)%4;casting.push({x:h.x,y:h.y+1,z:h.z,d,ops,n:0});
 burst(h.x+.5,h.y+1.2,h.z+.5,['#c04bff','#ffcf2e'],12);[600,800,1000].forEach((f,i)=>KK.tone(f,.1,'sine',.1,i*.06));
 const s=JSON.stringify(KK.prog(),(k,v)=>k==='i'?undefined:v);stat('cast');if(ops.filter(b=>'MEC'.includes(b.t)).length>=6)stat('uzun');if(lastCode&&lastCode!==s||!lastCode&&s!==KK.first)stat('edit');lastCode=s}
function op(c){const b=c.ops[c.n++];if(solid(c.x,c.y,c.z)){while(solid(c.x,c.y,c.z)&&c.y<H)c.y++}
 if(b.t==='F'){const x=c.x+[0,1,0,-1][c.d],z=c.z+[-1,0,1,0][c.d];if(!inb(x,z))return;c.x=x;c.z=z;while(solid(x,c.y,z)&&c.y<H-1)c.y++;while(c.y>1&&!solid(x,c.y-1,z)&&get(x,c.y-1,z)!==WATER)c.y--;if(c.ball){B.to=[x+.5,c.y+BR,z+.5];c.w=.2;KK.tone(260,.05,'triangle',.1);stat('ksur')}return}
 if(b.t==='R')c.d=(c.d+1)%4;if(b.t==='L')c.d=(c.d+3)%4;
 const X=c.x+.5,Z=c.z+.5;
 if(b.t==='P'){if(c.y<H&&place(c.x,c.y,c.z,b.c<6?COL+b.c:32+b.c-6)){c.y++;KK.tone(280+c.y*35,.07,'triangle',.1);stat('mag')}}
 if(b.t==='A'||b.t==='K'){const k=b.t==='A'?'koyun':'tavuk',a=spawn(k,X,c.y+.1,Z);a.vy=7;burst(X,c.y+.6,Z,['#fff'],6,.6);KK.tone(b.t==='A'?420:900,.2,'triangle',.12);if(k==='koyun')stat('koyun')}
 const bi='MECY'.indexOf(b.t);if(bi===3)rocket(X,c.y+.5,Z);else if(bi>=0&&c.y<H&&!harca(bi)){c.n=c.ops.length;return}else if(bi>=0&&c.y<H){if(!place(c.x,c.y,c.z,BOM+bi)){D.bm+=BC[bi];stok();return}c.y++;KK.tone(240,.08,'triangle',.12);stat('mbom')}
 if(b.t==='T'){ballAt(X,c.y,Z);B.to=[X,c.y+BR,Z];c.ball=1;c.w=.35}
 if(b.t==='S'){kick(DX4[c.d],DZ4[c.d],17,3.4,'kod');c.ball=0;c.w=.6;stat('ksut')}
 if(b.t==='O'){roar(4,1);stat('tez');c.w=.4}
 if(b.t==='W')c.w=.6;
 if(b.t==='X'){if(!harca(0)){c.n=c.ops.length;return}boom(c.x,c.y,c.z)}if(b.t==='Z'){F.vy=21;KK.tone(300,.5,'sine',.12);KK.tone(700,.4,'sine',.1,.15);stat('fly')}
 if(b.t==='N')setNight(!night);
 if(b.t==='G'){const a=animals.filter(a=>a.s<4).sort((p,q)=>Math.hypot(p.x-X,p.z-Z)-Math.hypot(q.x-X,q.z-Z))[0];if(a){a.s*=1.5;burst(a.x,a.y+1,a.z,['#8be04a','#fff'],12);KK.tone(200,.3,'square',.07)}}}
const RB=['#8a4fd0','#35c7e8','#59b33a','#ffd23d','#ff8a1f','#e3261a'];let jt=0,tr=0;
const DAY=[lin('#7fd0f7'),new T.Color(1,1,1)],NIGHT=[lin('#1b2050'),new T.Color(.2,.24,.46)];SNIGHT=new T.Color(.72,.74,.86);let nk=0;
function setNight(v){night=v;clock=0;if(v&&dun())for(let i=0;i<5;i++)jelly();else animals.filter(a=>a.k==='jole').forEach(kill)}
function jelly(){const a=Math.random()*6.28,r=5+Math.random()*5,x=Math.floor(F.x+Math.cos(a)*r),z=Math.floor(F.z+Math.sin(a)*r);if(inb(x,z)&&get(x,SEA,z)!==WATER)spawn('jole',x+.5,topAt(x,z)+.1,z+.5)}


/* Beşiktaş haritası: Boğaz kıyısında stadyum, futbol topu, kaleciler ve seyirci. Burada bilerek bom yok */
const BLK=32,WHT=33,PI1=34,PI2=35,LINE=36,KIREC=37,KEMER=38,LAMBA=39,GRI=40,YOL=41,ASF=42,KREM=43,KREM2=44,BUZ=45,DIKIS=55,KENAR=56,CX=42,CZ=31,GY=7;
const DX4=[0,1,0,-1],DZ4=[-1,0,1,0],stad=()=>D.map==='stad',dun=()=>D.map==='dunya';
const ringR=(dx,dz)=>Math.hypot(Math.max(Math.abs(dx)-9,0),Math.max(Math.abs(dz)-14,0)),aisle=(dx,dz)=>Math.abs(dz)>14&&(Math.abs(Math.abs(dx)-Math.abs(dz)+5)<1.2||Math.abs(dx)<2&&dz<0);
/* uzun tribünlerde beyaz koltuklar üstünde siyah BEŞİKTAŞ yazısı: 3 sütunluk harfler, yukarıdan aşağı 7 sıra */
const HARF={B:'0,6,5,6,5,6,0',E:'0,7,4,6,4,7,0','Ş':'0,7,4,7,1,7,2','İ':'2,0,2,2,2,2,0',K:'0,5,5,6,5,5,0',T:'0,7,2,2,2,2,0',A:'0,2,5,7,5,5,0'},yazi=(u,k)=>{const n=u+15,m=n%4,h=HARF['BEŞİKTAŞ'[n>>2]];return n>=0&&n<31&&m<3&&k>0&&k<8&&!!(+h.split(',')[7-k]>>(2-m)&1)};
/* çatının dikişleri: düz kenarlarda eşit aralık, köşelerde 18 derecede bir */
const dikis=(dx,dz,r)=>{const ax=Math.abs(dx),az=Math.abs(dz);if(az<=14)return(az+2)%4===0;if(ax<=9)return!dx||ax===5||ax===9;const a=Math.atan2(az-14,ax-9)/(Math.PI/10),k=Math.round(a);return Math.abs(a-k)*r*Math.PI/10<.5};
const CATI=[[7.8,21],[9.2,22],[11,23],[14,24],[15.4,23],[16.5,22],[17.5,21]];
const seats=[],SEA0=72;
function genStad(){W.fill(0);seats.length=0;const put=(x,y,z,b)=>{if(inb(x,z)&&y>=0&&y<H)W[id(x,y,z)]=b},trees=[];
 for(let z=0;z<N;z++)for(let x=0;x<N;x++){const dx=x-CX,dz=z-CZ,ax=Math.abs(dx),az=Math.abs(dz),r=ringR(dx,dz),sea=z>=SEA0;
  for(let y=0;y<(sea?3:GY);y++)put(x,y,z,sea?SAND:y===GY-1?GRASS:y>3?DIRT:STONE);if(sea){for(let y=3;y<=SEA;y++)put(x,y,z,WATER);continue}
  const gate=ax<=2&&dz>0;
  if(r<4){const box=ax<=11&&az<=16,ln=box&&(ax===11||az===16||dz===0||az===11&&ax<=6||ax===6&&az>=11||Math.round(Math.hypot(dx,dz))===4||!ax&&!dz);put(x,GY-1,z,ln?LINE:box?(Math.floor((dz+16)/4)%2?PI1:PI2):PI2)}
  else if(r<14){const k=Math.floor(r-4),al=aisle(dx,dz),side=ax-9>0&&az<=15,wr=side&&yazi(dx<0?-dz:dz,k);put(x,GY-1,z,GRI);if(!gate){for(let y=0;y<=k;y++)put(x,GY+y,z,al?GRI:wr?BLK:WHT);if(!al&&!(side&&k<8)&&h2(x+.7,z+.1)<.62)seats.push([x,GY+k+1,z])}}
  else if(r<15){for(let y=0;y<16;y++){if(gate&&y<5)continue;put(x,GY+y,z,y===0||gate&&y<9?KIREC:y===4||y===9?GRI:KEMER)}if(gate)put(x,GY-1,z,YOL)}
  else if(x>=8&&x<=12&&z<=64||z>=62&&z<=64&&x>=8)put(x,GY-1,z,(x===10&&z<62||z===63&&x>12)&&(x+z)%4<2?WHT:ASF);
  else if(ax<=3&&dz>0||r<19.5||z>=SEA0-2)put(x,GY-1,z,(x+z)%2?YOL:GRI);
  else if(x<4&&z>=22&&z<=36)put(x,GY-1,z,x===3||z===22||z===36?WHT:WATER);
  else if(h2(x+.5,z+.3)>(x>CX?.8:.9)&&!(x>52&&z>61)&&x>2&&z>2&&x<N-3&&!(x<20&&z>60)&&!(x>5&&x<16)&&!(z>58&&z<67)&&z<SEA0-4&&!(Math.abs(x-27)<6&&z>60)&&r>20.5&&!trees.some(([a,b])=>Math.abs(a-x)+Math.abs(b-z)<4))trees.push([x,z]);
  /* krem rengi kabarık çatı: ortası yüksek yastık gibi, dikişli, içte açık renk halka, dışta koyu kenar */
  if(r>=6.8&&r<17.5){const y=CATI.find(c=>r<c[0])[1],di=dikis(dx,dz,r);put(x,y,z,r<7.8?BUZ:r>16.5?KENAR:di?DIKIS:y===24?KREM:KREM2);if(r>16.5)put(x,y-1,z,KENAR);if(r<7.8&&di)put(x,y-1,z,LAMBA)}}
 /* cephe: koyu duvarın önünde aralıklı beyaz sütunlar */
 const sutun=(dx,dz)=>{for(let y=0;y<14;y++)put(CX+Math.round(dx),GY+y,CZ+Math.round(dz),y?WHT:KIREC)};
 for(const s of[-1,1]){for(let d=-14;d<=14;d+=2)sutun(s*25,d);for(let d=-8;d<=8;d+=2)if(s<0||Math.abs(d)>3)sutun(d,s*30);for(const t of[-1,1])for(let k=1;k<10;k++){const a=k*Math.PI/20;sutun(s*(9+16*Math.cos(a)),t*(14+16*Math.sin(a)))}}
 /* yol kıyısında siyah beyaz alçak duvar ve palmiyeler */
 for(let z=4;z<58;z++)if(z%14>2)put(14,GY,z,z%2?BLK:WHT);
 for(let z=5;z<58;z+=9){for(let y=0;y<6;y++)put(6,GY+y,z,WOOD);put(6,GY+6,z,LEAF);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){put(6+a,GY+6,z+b,LEAF);put(6+a*2,GY+5,z+b*2,LEAF)}}
 /* Dolmabahçe Sarayı: deniz kıyısında uzun, beyaz, çok pencereli bina */
 for(let x=55;x<80;x++)for(let z=65;z<69;z++){const o=x>63&&x<71,h=o?8:5;for(let y=0;y<h;y++)put(x,GY+y,z,y===h-1?KIREC:x%2&&y%3===1&&(z===65||z===68)?KEMER:WHT);if(!(x%2)&&(z===65||z===68))put(x,GY+h,z,WHT);else if(z===66||z===67)put(x,GY+h,z,GRI)}
 for(const s of[-1,1]){for(const x of[-4,4])for(let y=0;y<4;y++)put(CX+x,GY+y,CZ+s*16,WHT);for(let x=-3;x<=3;x++)put(CX+x,GY+3,CZ+s*16,WHT)}
 /* saat kulesi */for(let y=0;y<13;y++){const q=y<3?2:y<11?1:0;for(let a=-q;a<=q;a++)for(let b=-q;b<=q;b++)put(27+a,GY+y,68+b,y===9&&!(a&&b)?LAMBA:y===3||y===7?GRI:KIREC)}
 /* sahildeki cami: kubbe ve iki minare */for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){const e=Math.max(Math.abs(a),Math.abs(b));for(let y=0;y<11;y++){const d=Math.hypot(a,b,(y-6)*1.15);if(y<6?e===3&&!(a===0&&b===-3&&y<3):d<3.7&&d>=2.4)put(14+a,GY+y,68+b,y<6?(y>1&&y<5&&(a+b)%2?KEMER:WHT):GRI)}put(14+a,GY-1,68+b,YOL)}put(14,GY+10,68,COL+5);
 for(const a of[-5,5])for(let y=0;y<18;y++)put(14+a,GY+y,68,y>15?GRI:WHT);for(const a of[-5,5])for(const[p,q]of[[1,0],[-1,0],[0,1],[0,-1]])put(14+a+p,GY+11,68+q,WHT);
 for(const[x,z]of trees){for(let y=0;y<4;y++)put(x,GY+y,z,WOOD);for(let y=3;y<6;y++){const r=y===5?1:2;for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if((Math.abs(a)+Math.abs(b)<r*2||y===3)&&inb(x+a,z+b)&&!W[id(x+a,GY+y,z+b)])put(x+a,GY+y,z+b,LEAF)}}
 /* iskele ve vapur */const V=SEA0+3;for(let x=-2;x<=2;x++)for(let z=SEA0;z<V;z++)put(CX+x,GY-1,z,PLANK);
 for(let x=-10;x<=10;x++)for(let q=0;q<4;q++){const z=V+q,e=Math.max(0,Math.abs(x)-8);if(q<e||q>3-e)continue;for(let y=4;y<7;y++)put(CX+x,y,z,y===6?PLANK:y===5?WHT:BLK);if(q===3||Math.abs(x)===8&&q)put(CX+x,7,z,WHT);if(q>0&&q<3&&Math.abs(x)<5&&x%4)for(let y=7;y<9;y++)put(CX+x,y,z,y===8?KEMER:WHT);if(q&&Math.abs(x)<7)put(CX+x,9,z,WHT);if(q>0&&q<3&&(x===1||x===2))for(let y=10;y<13;y++)put(CX+x,y,z,y===12?BLK:COL+5)}}

/* sahnedeki hareketli parçalar */
const sg=new T.Group();sg.visible=false;sc.add(sg);
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.minFilter=T.LinearFilter;t.generateMipmaps=false;const d=()=>{f(g,w,h);t.needsUpdate=true};d();return{t,d}};
const ballT=cv(128,64,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#17171c';for(let i=0;i<4;i++){g.beginPath();g.arc(16+i*32,20,8,0,7);g.arc(i*32,44,8,0,7);g.fill();g.beginPath();g.arc(128,44,8,0,7);g.fill()}g.fillRect(0,0,w,5);g.fillRect(0,h-5,w,5)});
const BR=.36,B={x:CX+.5,y:GY+BR,z:CZ+.5,v:[0,0,0],to:null,by:'',t:9},ball=new T.Mesh(new T.SphereGeometry(BR,14,10),new T.MeshLambertMaterial({map:ballT.t}));sg.add(ball);
const bs=new T.Mesh(blob.geometry,blob.material);bs.rotation.x=-Math.PI/2;sg.add(bs);
const netT=cv(64,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(0,0,w,h)}).t;netT.wrapS=netT.wrapT=T.RepeatWrapping;netT.repeat.set(9,5);
const netM=new T.MeshBasicMaterial({map:netT,transparent:true,opacity:.75,side:T.DoubleSide,depthWrite:false});for(const s of[-1,1]){const m=new T.Mesh(cubeG,netM);m.position.set(CX+.5,GY+1.5,CZ+.5+s*17.45);m.scale.set(7,3,1.8);sg.add(m)}
const keep=[-1,1].map(s=>{const g=new T.Group();[[s>0?'#f4f4f4':'#2fae62',0,.68,0,.5,.5,.3],...(s>0?[-.15,0,.15].map(x=>['#1d1d24',x,.68,0,.07,.505,.31]):[]),['#23232b',0,.3,0,.4,.3,.26],['#f2c19c',0,1.14,0,.48,.44,.44],['#3a2418',0,1.38,0,.52,.12,.48],['#2b1a14',-.12,1.16,-.225,.07,.1,.02],['#2b1a14',.12,1.16,-.225,.07,.1,.02],[s>0?'#f4f4f4':'#2fae62',-.36,.98,0,.16,.36,.2],[s>0?'#f4f4f4':'#2fae62',.36,.98,0,.16,.36,.2],['#ffd23d',-.36,1.24,0,.24,.24,.24],['#ffd23d',.36,1.24,0,.24,.24,.24],['#fff',-.11,.08,-.03,.17,.16,.28],['#fff',.11,.08,-.03,.17,.16,.28]].forEach(p=>part(g,...p));g.rotation.y=s>0?0:Math.PI;sg.add(g);return{s,g,x:CX+.5,z:CZ+.5+s*15.2,h:0}});
const eagle=new T.Group(),wing=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.2,0,0);part(g,'#1d1d24',s*.6,0,.05,1.2,.08,.6);part(g,'#f4f4f4',s*1.35,0,.1,.4,.07,.45);eagle.add(g);return g});[['#1d1d24',0,0,0,.42,.36,1],['#f4f4f4',0,.16,-.62,.34,.32,.36],['#ffb02e',0,.1,-.86,.14,.12,.18],['#f4f4f4',0,0,.65,.36,.07,.4],['#111',-.176,.22,-.68,.01,.08,.08],['#111',.176,.22,-.68,.01,.08,.08]].forEach(p=>part(eagle,...p));eagle.scale.setScalar(1.5);sg.add(eagle);
/* rakip takımlar: yalnız forma renkleri, arma ve reklam yok. Her seviyede sayıları ve hızları artar */
/* spiker: önemli olayları hemen söyler, küçük olayları ancak son sözden sonra biraz geçince anlatır */
let spT=9,hv=0;const demek=KK.say;KK.say=(t,b,kl)=>{spT=0;demek(t,b,kl)};
/* kl: spiker.js içindeki kayıtların sıra numaraları, ad da bir kayıttır */const ad=()=>KK.S.hero|0;
const adi=()=>['Tilki','Eva','Ruby','Steve','Rafa'][KK.S.hero]||'Tilki',sec=a=>a[Math.floor(Math.random()*a.length)],anlat=(t,kl)=>{if(spT>3.2&&!KK.mesgul())KK.say(t,0,kl)};
const TAKIM=[{k:'TS',n:'Trabzonspor',a:'#7a1f3d',b:'#4fa3dc',s:'#7a1f3d'},{k:'FB',n:'Fenerbahçe',a:'#ffd500',b:'#14286b',s:'#14286b'},{k:'GS',n:'Galatasaray',a:'#c8102e',b:'#fdb912',s:'#f4f4f4',yari:1}],tk=()=>TAKIM[D.lv%3];
const board=cv(384,128,(g,w,h)=>{g.fillStyle='#14141a';g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=8;g.strokeRect(4,4,w-8,h-8);g.fillStyle='#ffd23d';g.textAlign='center';g.textBaseline='middle';g.font='800 66px "Baloo 2",sans-serif';g.fillText(D.bit?'ŞAMPİYON':'SEN '+D.k5+' - '+D.rk+' '+tk().k,w/2,h/2+6)}),bd=new T.Mesh(new T.PlaneGeometry(12,4),new T.MeshBasicMaterial({map:board.t}));bd.position.set(CX+.5,18.9,9.6);sg.add(bd);const bd2=bd.clone();bd2.position.set(CX+.5,18.9,53.4);bd2.rotation.y=Math.PI;sg.add(bd2);
const sign=cv(512,256,(g,w,h)=>{g.fillStyle='#14141a';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='800 104px "Baloo 2",sans-serif';g.fillText('BEŞİKTAŞ',w/2,92);g.font='700 50px "Baloo 2",sans-serif';g.fillText('Tüpraş Stadyumu',w/2,192)}),sn=new T.Mesh(new T.PlaneGeometry(8,4),new T.MeshBasicMaterial({map:sign.t}));sn.position.set(CX+.5,GY+7.6,60.04);sg.add(sn);
document.fonts?.ready.then(()=>{board.d();sign.d()});
/* karşı kıyı ve deniz */{const s=new T.Mesh(new T.PlaneGeometry(500,300),new T.MeshBasicMaterial({color:lin('#2b74b5')}));s.rotation.x=-Math.PI/2;s.position.set(CX,5.6,233);sg.add(s);for(let i=0;i<34;i++){const h=3+h2(i,3)*6;part(sg,i%3?'#4f8f56':'#6aa35c',CX-100+i*6,5+h/2,125+h2(i,8)*8,7,h,6);if(i%2)part(sg,'#efe3cf',CX-99+i*6,7+h,124,2,3,2)}part(sg,'#dfe6ee',CX+22,18,132,1.2,22,1.2);part(sg,'#dfe6ee',CX+22,22,132,3,4,3)}
/* haritanın dışındaki şehir: kuzeyde kavisli yol, iki yanda koru ve evler. Yalnız görüntü, üstünde yürünmez */
{const g=new T.Group();sg.add(g);const yer=(c,x0,x1,z0,z1,y)=>part(g,c,(x0+x1)/2,y-.5,(z0+z1)/2,x1-x0,1,z1-z0);
 yer('#5fae45',-90,174,-90,-.02,6.9);yer('#5fae45',-90,-.02,-.02,SEA0,6.9);yer('#5fae45',84.02,174,-.02,SEA0,6.9);
 const cok=(l,M)=>{const m=new T.InstancedMesh(cubeG,M||new T.MeshLambertMaterial(),l.length),o=new T.Object3D();l.forEach(([c,x,y,z,a,b,d,ry],i)=>{o.position.set(x,y,z);o.scale.set(a,b,d);o.rotation.y=ry||0;o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,lin(c))});m.frustumCulled=false;g.add(m)};
 const L=[],yol=(x,z)=>x>-14&&x<98&&Math.abs(z+15+Math.max(0,x-60)*.25)<9||x>4&&x<17&&z<0;
 /* yol parçaları ve kesik çizgiler */const Y=(x,z,w,d,ry)=>{L.push(['#565a66',x,6.93,z,w,.06,d,ry])};Y(10.5,-6,5,14);for(let i=0;i<10;i++)L.push(['#f4f4f4',10.5,6.98,-1-i*1.6,.3,.04,.8]);
 for(let i=0;i<34;i++){const t=(i-16)/16,x=CX+t*88,z=-12-20*t*t,a=Math.atan(40*t/88);L.push(['#565a66',x,6.92,z,6.4,.06,9,a]);L.push(['#cfc6b4',x,6.95,z+4.9,6.4,.1,.7,a],['#cfc6b4',x,6.95,z-4.9,6.4,.1,.7,a]);if(i%2)L.push(['#f4f4f4',x,6.99,z,3,.04,.3,a])}
 const yolZ=x=>-12-20*((x-CX)/88)**2,ag=(x,z,k)=>{const h=2.5+h2(x,z)*1.5,c=['#3f9a35','#378a2f','#4aa63e'][k%3];L.push(['#7a4c2a',x,7+h/2,z,1,h,1],[c,x,7+h+.8,z,4.6,2.2,4.6],[c,x,7+h+2.4,z,2.8,1.4,2.8])};
 for(let i=0,k=0;i<900&&k<210;i++){const x=-60+h2(i,1.3)*204,z=-62+h2(i,7.7)*130;if(x>-4&&x<88&&z>-3||Math.abs(z-yolZ(x))<9||x>5&&x<16&&z>-8&&z<0||z>66||x>94&&x<130&&z>26&&z<44)continue;ag(x,z,k++)}
 /* tepedeki uzun beyaz bina ve arkadaki evler */const ev=(x,z,w,h,d,c,p)=>{L.push([c,x,7+h/2,z,w,h,d],['#c98a6a',x,7+h+.3,z,w+.6,.6,d+.6]);for(let y=1.6;y<h;y+=2.2)L.push([p,x,7+y,z,w+.06,.9,d-1],[p,x,7+y,z,w-1,.9,d+.06])};
 ev(112,35,30,9,10,'#f1ede2','#7b8794');for(let i=0;i<16;i++)ev(-56+i*13,-54-h2(i,2)*8,8,6+h2(i,5)*9,7,['#efe3cf','#e8c9a8','#d9dfe6','#e9b9a0'][i%4],'#6b7683');
 cok(L)}
/* yoldaki arabalar. Oyuncu önlerindeyken dururlar */
const cars=[['#f4f4f4',4.6,1.5,9.3,1,20],['#ffc928',2,.8,9.3,1,48],['#2f9fd8',2,.8,11.8,-1,12],['#ffc928',2,.8,11.8,-1,38]].map(([c,l,h,x,d,z],n)=>{const g=new T.Group();part(g,c,0,.35+h/2,0,1.5,h,l);if(n)part(g,'#23232b',0,1.35,.1,1.3,.5,1.1);else{part(g,'#23232b',0,1.45,0,1.52,.5,4);part(g,'#ffc928',0,.5,0,1.53,.3,4.62)}for(const a of[-.65,.65])for(const b of[-.32,.32])part(g,'#17171c',a,.25,b*l,.25,.5,.5);g.rotation.y=d>0?Math.PI:0;sg.add(g);return{g,x,d,z,l}});
let crowd=null,heads=null,cheer=0,wave=0,sitting=false;
function people(){if(crowd){sg.remove(crowd,heads);crowd.material.dispose();crowd.dispose();heads.dispose()}const n=seats.length,M=new T.MeshLambertMaterial(),mk=()=>{const m=new T.InstancedMesh(cubeG,M,n);m.frustumCulled=false;sg.add(m);return m};crowd=mk();heads=mk();const o=new T.Object3D(),cl=['#1d1d24','#f4f4f4','#f4f4f4','#1d1d24','#d8342c'],sk=['#f2c19c','#c98a5c','#a8683f','#f6cda6'];
 seats.forEach(([x,y,z],i)=>{const a=Math.atan2(x-CX,z-CZ);o.rotation.y=a;o.position.set(x+.5,y+.28,z+.5);o.scale.set(.5,.56,.34);o.updateMatrix();crowd.setMatrixAt(i,o.matrix);crowd.setColorAt(i,lin(cl[Math.floor(h2(x,z)*5)]));o.position.y=y+.75;o.scale.set(.36,.36,.36);o.updateMatrix();heads.setMatrixAt(i,o.matrix);heads.setColorAt(i,lin(sk[(x+z*3)%4]))});sit()}
/* koltuğu kazılan seyirci gizlenir, yer onarılınca geri gelir */
function sit(t=-1){if(!crowd)return;const a=crowd.instanceMatrix.array,b=heads.instanceMatrix.array;for(let i=0;i<seats.length;i++){const[x,y,z]=seats[i],up=solid(x,y-1,z)&&!solid(x,y,z),ph=wave>0?Math.atan2(x-CX,z-CZ)*2:i*1.7,j=!up?-99:t<0?0:wave>0?Math.max(0,Math.sin(ph-t*5))*.8:Math.abs(Math.sin(t*8+ph))*.5;a[i*16+13]=y+.28+j;b[i*16+13]=y+.75+j}crowd.instanceMatrix.needsUpdate=heads.instanceMatrix.needsUpdate=true}
function roar(s,w){cheer=Math.max(cheer,s);wave=w?s:0;[196,247,294,392].forEach((f,i)=>{KK.tone(f,.9,'sawtooth',.025,i*.06);KK.tone(f*1.01,.9,'sawtooth',.02,.4+i*.06)})}
const atBall=()=>Math.hypot(B.x-F.x,B.z-F.z)<2.4&&Math.abs(B.y-F.y)<2.5;
function ballAt(x,y,z){B.own=null;B.x=x;B.y=y+BR+.02;B.z=z;B.v=[0,0,0];B.to=null;B.by='';for(let i=0;i<H&&solid(Math.floor(B.x),Math.floor(B.y),Math.floor(B.z));i++)B.y++;KK.tone(520,.08,'triangle',.1)}
function kick(dx,dz,v,up,by){B.own=null;mac=mac||by!=='rakip';B.to=null;B.v=[dx*v,up,dz*v];B.by=by;B.t=0;KK.tone(110,.12,'triangle',.25);KK.tone(75,.16,'square',.08);burst(B.x,B.y,B.z,['#fff','#8be04a'],8,.6)}
/* Şut: bakılan yönde kale varsa topu kaleye doğrultur, top uzaktaysa ayağa getirir */
function shoot(){if(ucus&&ucus.t>=0)return;let dx=-Math.sin(F.face),dz=-Math.cos(F.face);if(!atBall()){const q=free(F.x+dx,F.y+.1,F.z+dz)?1:0;ballAt(F.x+dx*q,F.y,F.z+dz*q);KK.say('Top ayağında! Şimdi vur.');return}
 let best=.55,g=null;for(const s of[-1]){const gx=CX+.5+(Math.random()<.5?-1:1)*(1.5+Math.random()*1.6)-B.x,gz=CZ+.5+s*17-B.z,l=Math.hypot(gx,gz),d=(gx*dx+gz*dz)/l;if(d>best&&l>.5){best=d;g=[gx/l,gz/l]}}if(g)[dx,dz]=g;kick(dx,dz,17,3+Math.random()*1.6,'sut');anlat(adi()+' vuruyor!',[14])}
function goal(){B.t=0;if(B.by==='rakip'||B.z>CZ){const o=B.by==='rakip';B.by='gol';if(o){D.rk++;dirty=true;score();KK.tone(330,.25,'triangle',.12);KK.tone(262,.4,'triangle',.12,.2);KK.say(tk().n+' golü buldu! Olsun, şimdi sıra bizde!',0,[19])}else KK.say('Orası bizim kalemiz! Topu karşı kaleye at.',0,[20]);return}
 if(!ucus&&!D.bit)D.k5=Math.min(KG,(D.k5||0)+1);if(D.k5>=KG&&!ucus)ucus={t:-3.4};const kod=B.by==='kod';B.by='gol';D.gol=(D.gol||0)+1;D.g++;dirty=true;board.d();score();roar(4.5);{const n=ad(),[t,k]=ucus&&ucus.t<0?['Gooool! Beşinci gol geldi! Kartal geliyor!',[11]]:kod?['Gooool! Bu golü kod attı! '+adi()+'!',[9,n]]:sec([['Gooool! Gooool! Golün sahibi '+adi()+'!',[6,n]],['Top ağlarda! Gooool! '+adi()+'!',[7,n]],['İnanılmaz bir gol! Tribünler ayakta! Bravo '+adi()+'!',[8,n]]]),b=D.k5===KG-1;KK.say(t+(b?' Bir gol daha, kartal geliyor!':''),0,b?[...k,10]:k)};[523,659,784,1047,784,1047].forEach((f,i)=>KK.tone(f,.2,'square',.05,i*.12));burst(B.x,B.y+1,B.z,['#1d1d24','#fff','#e3261a'],60,2);for(let i=0;i<4;i++)setTimeout(()=>on&&stad()&&rocket(CX+(Math.random()-.5)*16,GY+3,CZ+(Math.random()-.5)*20),i*350);stat('gol');if(kod)stat('kgol')}
/* görev: beş gol olunca kartal oyuncuyu alır, stadyumun ve Boğaz'ın üstünde uçurup orta sahaya indirir */
const KG=5,SURE=31;let ucus=null;const RINGG=new T.TorusGeometry(3.3,.3,6,22),RINGM=new T.MeshBasicMaterial({color:lin('#ffd23d')});
const yan=(n)=>{const l=Math.hypot(n.x,n.z)||1;return[-n.z/l,n.x/l]};
for(const u of[-.13,.13])part(eagle,'#ffb02e',u,-.24,.1,.08,.2,.1);
function kartal(dt){const u=ucus;if(u.t<0){u.t+=dt;/* önce süzülüp oyuncunun tepesine gelir */if(u.t>-1.9){const q=Math.min(1,dt*3.4),e=eagle.position,dx=F.x-e.x,dz=F.z-e.z;e.x+=dx*q;e.z+=dz*q;e.y+=(F.y+1.95-e.y)*q;if(Math.hypot(dx,dz)>.3)eagle.rotation.y=Math.atan2(-dx,-dz);eagle.rotation.z=0}
  if(u.t<0)return u.t>-1.9;u.t=0;const v=(a,b,c)=>new T.Vector3(a,b,c);u.c=new T.CatmullRomCurve3([v(F.x,F.y,F.z),v(F.x,F.y+7,F.z-1),v(CX,27,CZ-3),v(CX+17,30,CZ+24),v(CX+6,25,CZ+47),v(CX-16,27,CZ+44),v(CX-32,31,CZ+16),v(CX-22,31,CZ-20),v(CX+4,30,CZ-25),/* güneyden dönüp rakip kaleye bakarak iner */v(CX+7,28,CZ-4),v(CX+4,23,CZ+11),v(CX+.5,14,CZ+10),v(CX+.5,GY+.01,CZ+4.5)]);u.f=F.face;u.ox=u.oy=u.n=0;u.h=[];const kay=Math.min(4.6,3.9+.12*D.lv);for(let i=0;i<8;i++){const e=.23+i*.077,p=u.c.getPointAt(e),n=u.c.getTangentAt(e),[rx,rz]=yan(n),a=i*2.4+D.lv,ox=i?Math.cos(a)*kay:0,oy=i?Math.sin(a)*kay*.45:0,m=new T.Mesh(RINGG,RINGM);m.position.set(p.x+rx*ox,p.y+oy,p.z+rz*ox);m.lookAt(m.position.clone().add(n));sg.add(m);u.h.push({e,ox,oy,m})}score();roar(SURE,1);[392,523,659,784].forEach((f,i)=>KK.tone(f,.3,'triangle',.12,i*.12));KK.say('Kartal havalandı! Yuvarlağı sürükle, sarı halkalardan geç!',0,[22])}
 u.t+=dt;const k=Math.min(1,u.t/SURE),e=k*k*(3-2*k)*.45+k*.55,p=u.c.getPointAt(Math.min(1,e)),n=u.c.getTangentAt(Math.min(1,e));const z=Math.max(0,Math.min(1,(e-.12)/.07,(.88-e)/.07)),[rx,rz]=yan(n);let sx=joy.x+(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),sy=-joy.y+(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0);u.ox=Math.max(-6,Math.min(6,u.ox+sx*5*dt));u.oy=Math.max(-4,Math.min(5,u.oy+sy*4*dt));
 const hd=u.h.find(h=>!h.ok);/* kartal sıradaki halkaya biraz yanaşır, yeter ki çocuk yuvarlağı tutsun */if(hd&&z>0&&Math.hypot(sx,sy)>.15){u.ox+=(hd.ox-u.ox)*dt*.45;u.oy+=(hd.oy-u.oy)*dt*.6}
 F.x=p.x+rx*u.ox*z;F.y=p.y+u.oy*z;F.z=p.z+rz*u.ox*z;F.vy=0;F.ground=false;
 for(const h of u.h)if(!h.ok&&e>=h.e){h.ok=1;if(Math.hypot(u.ox-h.ox,u.oy-h.oy)<3.5){u.n++;D.g++;dirty=true;gem();score();burst(h.m.position.x,h.m.position.y,h.m.position.z,['#ffd23d','#fff'],26,1.6);KK.tone(523+u.n*70,.12,'square',.07);KK.tone(784+u.n*90,.2,'square',.06,.09);sg.remove(h.m)}else KK.tone(200,.12,'triangle',.08)}
 if(k>.9)u.f=0;else if(Math.hypot(n.x,n.z)>.25)u.f=Math.atan2(-n.x,-n.z);const tn=(a,b,s)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*Math.min(1,dt*s);F.face=tn(F.face,u.f,4);if(!lk)F.yaw=tn(F.yaw,u.f-sx*.12,2.6);if(!lk)F.pitch+=((k>.86?.3:.3)-F.pitch)*Math.min(1,dt*1.5);
 eagle.position.set(F.x,F.y+1.95,F.z);const o=eagle.rotation.y;eagle.rotation.y=F.face;eagle.rotation.z=eagle.rotation.z*.9+Math.max(-.6,Math.min(.6,-sx*.5+Math.atan2(Math.sin(F.face-o),Math.cos(F.face-o))/Math.max(dt,.001)*.4))*.1;
 if((u.r=(u.r||0)+dt)>1.1){u.r=0;rocket(CX+(Math.random()-.5)*22,20,CZ+(Math.random()-.5)*30)}
 if(k>=1){const n=u.n;u.h.forEach(h=>sg.remove(h.m));ucus=null;const son=D.lv%3===2;D.k5=0;D.rk=0;D.lv++;if(son){D.bit=1;D.kupa=(D.kupa||0)+1;D.g+=25}kur();ballAt(CX+.5,GY,CZ+.5);D.g+=5;dirty=true;score();gem();F.x=CX+.5;F.y=GY+.01;F.z=CZ+4.5;F.face=F.yaw=0;burst(F.x,F.y+1.2,F.z,['#1d1d24','#fff','#ffcf2e'],50,1.8);[523,659,784,1047].forEach((f,i)=>KK.tone(f,.2,'square',.05,i*.1));if(son)toren();else KK.say(n+' halkadan geçtin! Sıradaki rakip '+tk().n+'!',0,[26,23+D.lv%3]);stat('ucus')}
 return true}
let px=0,pz=0,said=0;
/* kupa: üç rakip de yenilince turnuva biter. Törende kupa oyuncunun başının üstünde durur, sonra kürsüye konur */
const kupa=new T.Group(),kursu=new T.Group();let kt=0,kf=0;[['#ffc928',0,.06,0,.5,.12,.5],['#7a4c2a',0,-.06,0,.6,.14,.6],['#ffc928',0,.22,0,.16,.24,.16],['#ffdc5e',0,.42,0,.36,.18,.36],['#ffc928',0,.62,0,.54,.24,.54],['#ffdc5e',0,.8,0,.62,.12,.62],['#ffc928',-.38,.62,0,.1,.3,.12],['#ffc928',.38,.62,0,.1,.3,.12],['#ffc928',-.31,.74,0,.12,.08,.12],['#ffc928',.31,.74,0,.12,.08,.12],['#e3261a',0,.62,.275,.16,.14,.02]].forEach(p=>part(kupa,...p));
[['#f4f4f4',0,.3,0,1.6,.6,1.2],['#1d1d24',0,.62,0,1.7,.08,1.3],['#1d1d24',0,.3,.61,.5,.3,.03]].forEach(p=>part(kursu,...p));kursu.position.set(CX+.5,GY,CZ-5.5);kursu.visible=kupa.visible=false;sg.add(kupa,kursu);
function toren(){kt=16;kf=0;F.yaw=0;F.face=Math.PI;F.pitch=.12;roar(16,1);[523,523,523,523,415,466,523,466,523].forEach((f,i)=>KK.tone(f,i===8?.8:.2,'square',.05,[0,.16,.32,.48,.8,1.1,1.4,1.72,1.9][i]));KK.say(adi()+' şampiyon oldu! Üç takımı da yendin. Kupa senin! Yirmi beş kristal kazandın!',0,[ad(),'Şampiyon oldun! Üç takımı da yendin. Kupa senin!'])}
function yeniTur(){if(!D.bit)return;D.bit=D.k5=D.rk=0;kt=0;dirty=true;kur();ballAt(CX+.5,GY,CZ+.5);KK.say('Yeni turnuva başlıyor! Rakip '+tk().n+'!',0,[23+D.lv%3])}
function kupaCiz(dt){kursu.visible=!!D.bit&&kt<=0;kupa.visible=!!D.bit;if(!D.bit)return;if(kt>0){kt-=dt;kf-=dt;kupa.position.set(F.x,F.y+1.75+Math.abs(Math.sin(clock*5))*.12,F.z);kupa.scale.setScalar(1.25);if(F.ground&&kt>1&&joy.x===0&&joy.y===0&&Math.random()<dt*1.2)F.vy=5;
  if(kf<0){kf=.55;rocket(CX+(Math.random()-.5)*20,GY+4,CZ+(Math.random()-.5)*28);burst(F.x+(Math.random()-.5)*4,F.y+4,F.z+(Math.random()-.5)*4,['#1d1d24','#fff','#ffcf2e'],16,.9)}}
 else{kupa.position.set(CX+.5,GY+.78,CZ-5.5);kupa.scale.setScalar(1.8)}kupa.rotation.y+=dt*1.2}
/* rakipler: çocuk topa dokununca oyun başlar. En yakın olan topa koşar, kapınca bizim kaleye gider */
let rakip=[],mac=false;const YER=[[0,-7],[-5,-9],[5,-9],[0,-11.5]],hiz=()=>Math.min(3.8,2.3+.4*D.lv)*(D.rk-D.k5>=2?.75:1);
function kur(){for(const o of rakip)sg.remove(o.g);const t=tk(),sk=['#f2c19c','#c98a5c','#f6cda6','#a8683f'],sc=['#2b1a14','#4a2c1a','#1d1512','#6b3a1e'];mac=false;
 hud.classList.toggle('bit',!!D.bit);rakip=YER.slice(0,D.bit?0:Math.min(4,2+D.lv)).map(([hx,hz],i)=>{const g=new T.Group();[[t.a,0,.65,0,.46,.46,.28],...(t.yari?[[t.b,.117,.65,0,.232,.465,.29]]:[-.15,0,.15].map(x=>[t.b,x,.65,0,.075,.465,.29])),[t.s,0,.4,0,.46,.12,.29],[sk[i],0,1.08,0,.48,.46,.44],[sc[i],0,1.33,.01,.52,.12,.5],[sc[i],0,1.14,.22,.52,.36,.1],['#fff',-.12,1.1,-.225,.11,.11,.02],['#fff',.12,1.1,-.225,.11,.11,.02],['#2b1a14',-.12,1.09,-.237,.06,.09,.02],['#2b1a14',.12,1.09,-.237,.06,.09,.02],[t.a,-.3,.74,0,.14,.24,.18],[t.b,.3,.74,0,.14,.24,.18],[sk[i],-.3,.53,0,.12,.2,.15],[sk[i],.3,.53,0,.12,.2,.15]].forEach(p=>part(g,...p));
  const lg=[-.12,.12].map(x=>{const l=new T.Group();l.position.set(x,.36,0);part(l,t.s,0,-.1,0,.19,.16,.2);part(l,t.a,0,-.22,0,.17,.12,.18);part(l,'#17171c',0,-.31,-.03,.18,.09,.26);g.add(l);return l});sg.add(g);return{g,lg,hx,hz,x:CX+.5+hx,z:CZ+.5+hz,f:Math.PI,dur:0,t:0,w:0}});score()}
function kos(o,x,z,v,dt){const dx=x-o.x,dz=z-o.z,l=Math.hypot(dx,dz);if(l<.08)return;const s=Math.min(l,v*dt),ok=(X,Z)=>Math.abs(X-CX-.5)<11.6&&Math.abs(Z-CZ-.5)<16.2&&!solid(Math.floor(X),GY,Math.floor(Z)),a=o.x+dx/l*s,b=o.z+dz/l*s;if(ok(a,o.z))o.x=a;if(ok(o.x,b))o.z=b;o.f=Math.atan2(-dx,-dz);o.w+=s}
function oyna(dt){const uc=ucus!==null,bx=B.x-CX-.5,bz=B.z-CZ-.5,ic=Math.abs(bx)<11.5&&Math.abs(bz)<16.4&&B.y<GY+3,ac=mac&&D.sq>0&&!uc&&ic&&!B.to&&B.by!=='gol'&&Math.hypot(F.x-B.x,F.z-B.z)<20,v=hiz();
 const sira=[...rakip].sort((p,q)=>Math.hypot(p.x-B.x,p.z-B.z)-Math.hypot(q.x-B.x,q.z-B.z)),avci=D.lv>2?2:1;
 /* top sahadan çıkar da kenarda sıkışır ya da yalnız kalırsa ortaya döner */if(mac&&!uc&&!ic&&!B.to&&B.by!=='gol'&&(Math.hypot(F.x-B.x,F.z-B.z)>2.5||ringR(B.x-CX-.5,B.z-CZ-.5)<4.5)){B.dis=(B.dis||0)+dt;if(B.dis>5){B.dis=0;mac=false;ballAt(CX+.5,GY,CZ+.5);KK.say('Top dışarı çıktı! Yeni top ortada.',0,[21])}}else B.dis=0;
 for(const o of rakip){o.t+=dt;if(o.dur>0)o.dur-=dt;else if(B.own===o){/* top onda: bizim kaleye sürer, yaklaşınca vurur */kos(o,CX+.5+o.hx*.4,CZ+14,v*.8,dt);const fx=-Math.sin(o.f),fz=-Math.cos(o.f);B.x=o.x+fx*.62;B.z=o.z+fz*.62;B.y=GY+BR;B.v=[fx*v,0,fz*v];B.by='rk';
   if(Math.hypot(F.x-B.x,F.z-B.z)<.95&&Math.abs(F.y-GY)<1.2&&o.t>.45){B.own=null;B.by='';o.dur=1.6;for(const q of rakip)q.dur=Math.max(q.dur,.9);anlat('Topu geri aldı! Harika '+adi()+'!',[13,ad()]);B.v=[-Math.sin(F.face)*4,1,-Math.cos(F.face)*4];KK.tone(620,.1,'square',.06);burst(B.x,B.y,B.z,['#fff'],6,.5)}
   else if(o.z>CZ+7&&o.t>1||o.t>6){const gx=CX+.5+(Math.random()-.5)*6-o.x,gz=CZ+18-o.z,l=Math.hypot(gx,gz);o.dur=1.2;kick(gx/l,gz/l,12.5+Math.min(3,D.lv*.5),2.4,'rakip')}}
  else if(ac&&!B.own&&sira.indexOf(o)<avci&&B.by!=='rakip'){kos(o,B.x,B.z,v,dt);const q=Math.hypot(o.x-B.x,o.z-B.z),sp=Math.hypot(B.v[0],B.v[2]);if(q<.75&&B.y<GY+1.3&&sp<8){B.own=o;o.t=0;anlat(tk().n+' topu kaptı! Koş, geri al '+adi()+'!',[12,ad()]);KK.tone(240,.15,'square',.06)}}
  else kos(o,CX+.5+o.hx+(ac?bx*.4:0),ac?Math.min(CZ+.5+o.hz+4,B.z-3-Math.abs(o.hx)*.3):CZ+.5+o.hz,ac?v*.8:3,dt);
  /* sert şuta gövdesiyle engel olur: üstünden ya da yanından vurmak gerekir */
  if(!uc&&!B.own&&!B.to&&(B.by==='sut'||B.by==='kod')&&Math.hypot(B.v[0],B.v[2])>=8&&Math.hypot(o.x-B.x,o.z-B.z)<.3+BR&&B.y<GY+1.4){B.v=[(Math.random()-.5)*5,2,-B.v[2]*.3];B.by='';o.dur=.6;anlat('Rakip araya girdi! Yandan dene!',[18]);KK.tone(170,.12,'square',.08)}
  o.g.position.set(o.x,solid(Math.floor(o.x),GY-1,Math.floor(o.z))?GY:GY-1,o.z);o.g.rotation.y+=Math.atan2(Math.sin(o.f-o.g.rotation.y),Math.cos(o.f-o.g.rotation.y))*Math.min(1,dt*9);o.g.rotation.z=o.dur>.9?Math.sin(clock*16)*.12:0;o.lg.forEach((l,i)=>l.rotation.x=Math.sin(o.w*4.5+i*Math.PI)*.7)}
 if(!casting.length&&B.to&&Math.hypot(B.to[0]-B.x,B.to[2]-B.z)<.1)B.to=null}
function football(dt){const alan=ucus&&kartal(dt);if(ucus&&ucus.t>=0){px=F.x;pz=F.z}B.t+=dt;said-=dt;spT+=dt;hv-=dt;if(hv<0){hv=.25;KK.ugultu(!on?0:cheer>0?.11:Math.abs(B.z-CZ)>9&&mac?.045:.025)}oyna(dt);kupaCiz(dt);const mx=F.x-px,mz=F.z-pz,mw=Math.hypot(mx,mz);px=F.x;pz=F.z;
 if(B.by==='gol'&&B.t>2.6){ballAt(CX+.5,GY,CZ+.5);mac=false}
 if(B.own){}else if(B.to){const q=Math.min(1,dt*11);B.x+=(B.to[0]-B.x)*q;B.y+=(B.to[1]-B.y)*q;B.z+=(B.to[2]-B.z)*q}
 else{const n=Math.max(1,Math.ceil(Math.hypot(...B.v)*dt/.25)),h=dt/n;for(let i=0;i<n;i++){B.v[1]-=14*h;let g=false;
   for(let a=0;a<3;a++){const p=[B.x,B.y,B.z];p[a]+=B.v[a]*h;const t=[...p];t[a]+=Math.sign(B.v[a])*BR;if(solid(...t.map(Math.floor))||a!==1&&!inb(Math.floor(t[0]),Math.floor(t[2]))){if(a===1&&B.v[1]<0){g=true;B.y=Math.floor(t[1])+1+BR+.001}if(Math.abs(B.v[a])>5&&a!==1)KK.tone(140,.08,'triangle',.1);B.v[a]*=a===1&&Math.abs(B.v[1])<1.6?0:-.5}else[B.x,B.y,B.z]=p}
   if(g){const f=Math.exp(-h*(B.by?.9:1.5));B.v[0]*=f;B.v[2]*=f}
   if(B.by!=='gol'&&Math.abs(B.x-CX-.5)<3.5&&Math.abs(B.z-CZ-.5)>16.75&&Math.abs(B.z-CZ-.5)<18.6&&B.y>GY&&B.y<GY+3){B.v=B.v.map(v=>v*.15);goal()}
   for(const k of keep)if(B.by!=='gol'&&Math.abs(B.x-k.x)<.5+BR&&Math.abs(B.z-k.z)<.2+BR&&B.y<GY+1.7){const hard=Math.abs(B.v[2])>6;B.z=k.z-k.s*(.22+BR);B.v[2]=-k.s*Math.max(3,Math.abs(B.v[2])*.45);B.v[0]+=(Math.random()-.5)*3;if(hard){k.h=.5;KK.tone(200,.12,'square',.08);if(said<=0){said=6;KK.say(...(B.by==='rakip'?['Kalecimiz uçtu ve kurtardı! Müthiş!',0,[17]]:B.by==='kod'?['Kaleci tuttu! Kodu kalenin kenarından başlat.',0,[16]]:['Kaleci kurtardı! Az kalsın gol oluyordu!',0,[15]]))}}}}
  if(solid(Math.floor(B.x),Math.floor(B.y),Math.floor(B.z)))B.y=Math.floor(B.y)+1+BR;
  if(get(Math.floor(B.x),Math.floor(B.y),Math.floor(B.z))===WATER||B.y<0||!Number.isFinite(B.y)){ballAt(CX+.5,GY,CZ+.5);KK.say('Top denize düştü! Yeni top ortada.')}
  const dx=B.x-F.x,dz=B.z-F.z,d=Math.hypot(dx,dz);if(d<.72&&Math.abs(B.y-F.y-.3)<.9&&B.by!=='gol'&&(B.t>.35||!B.by)){if(mw>.002){const sp=Math.min(5.6,mw/dt*1.15);B.v[0]=mx/mw*sp+dx;B.v[2]=mz/mw*sp+dz;B.by='';mac=true}else if(d>.01&&d<.6){B.v[0]=dx/d*1.5;B.v[2]=dz/d*1.5}}}
 if(!B.by&&!B.to&&mw>.002&&atBall()&&Math.hypot(B.v[0],B.v[2])>1)stat('sur',mw);
 const kr=1.65+Math.min(.35,.1*D.lv);for(const k of keep){const near=(B.z-CZ-.5)*k.s>0,t=near?Math.max(CX+.5-kr,Math.min(CX+.5+kr,B.x)):CX+.5+Math.sin(clock*1.1)*1.2,s=(k.s>0?2.2:1.9+Math.min(1.4,.3*D.lv))*dt;k.x+=Math.max(-s,Math.min(s,t-k.x));k.h=Math.max(0,k.h-dt);k.g.position.set(k.x,GY+Math.sin(k.h*6.28)*.5+Math.abs(Math.sin(clock*5))*.05,k.z)}
 for(const c of cars){const f=(F.z-c.z)*c.d;if(!(Math.abs(F.x-c.x)<1.6&&f>-c.l&&f<c.l+2)){c.z+=c.d*4*dt;if(c.z>62)c.z=1;if(c.z<1)c.z=62}c.g.position.set(c.x,GY,c.z)}
 const a=clock*.45;if(!alan){const e=eagle.position,q=Math.min(1,dt*2);e.set(e.x+(CX+.5+Math.cos(a)*10-e.x)*q,e.y+(17+Math.sin(clock*.7)-e.y)*q,e.z+(CZ+.5+Math.sin(a)*13-e.z)*q);eagle.rotation.y=Math.PI-a;eagle.rotation.z=.2}wing.forEach((w,i)=>w.rotation.z=(i?1:-1)*Math.sin(clock*5)*.5);
 if(cheer>0){cheer-=dt;wave-=dt;sit(cheer>0?clock:-1)}
 if(F.y>GY+9.5&&F.ground)stat('tepe');if(F.z>SEA0+3&&F.ground)stat('vapur')}
function drawStad(dt){const s=Math.hypot(B.v[0],B.v[2]);ball.position.set(B.x,B.y,B.z);if(s>.1)ball.rotateOnWorldAxis(new T.Vector3(B.v[2]/s,0,-B.v[0]/s),s*dt/BR);let g=Math.floor(B.y);while(g>0&&!solid(Math.floor(B.x),g-1,Math.floor(B.z)))g--;bs.position.set(B.x,g+.03,B.z)}
function mend(){let n=0;for(const i in D.e)if(G0[i]&&G0[i]!==WATER&&W[i]!==G0[i]){set(...pos(+i),G0[i]);delete D.e[i];n++}dirty=true;[330,440,550].forEach((f,i)=>KK.tone(f,.12,'triangle',.12,i*.07));KK.say(n?(noel()?'Köy':mal()?'Şehir':'Stadyum')+' onarıldı!':(noel()?'Köy':mal()?'Şehir':'Stadyum')+' sapasağlam!')}
const score=()=>{const u=ucus&&ucus.t>=0;$('#gol div').innerHTML=u?`Halka <b>${ucus.n}</b>/${ucus.h.length}`:D.bit?'<b>Şampiyon!</b>':`Sen <b>${D.k5}</b> - ${D.rk} ${tk().k}`;$('#gol span').innerHTML=Array.from({length:KG},(_,i)=>`<i class="${i<D.k5?'v':''}"></i>`).join('');$('#gol small').textContent=(D.bit?'':'Maç '+(D.lv%3+1)+'/3')+(D.kupa?(D.bit?'':', ')+'Kupa '+D.kupa:'');board.d()};

/* Malmö haritası: 16 bölümü bitirenlere açılan sürpriz. Dönen kule Turning Torso, sahil, kanal ve Öresund Köprüsü. Burada da bom yok */
const CAMM=57,BAKIR=58,FALU=59,BISY=61,PENC=62,MX=40,MZ=24,KAT=8,MTOP=GY+9*KAT,mal=()=>D.map==='mal';
/* her küp grubu bir öncekinden biraz daha döner: yerden tepeye saat yönünde 90 derece. Köşeli taraf çelik omurga */
const aci=y=>Math.PI+(y-GY)/(9*KAT)*Math.PI/2,kuleYer=(x,z,y)=>{const a=aci(y),c=Math.cos(a),s=Math.sin(a),dx=x-MX,dz=z-MZ;return[dx*c+dz*s,-dx*s+dz*c]},
 kulede=(u,v,k=0)=>Math.abs(u)<5.1-k&&v>-5.1+k&&v<4.6-k||v>=4.6-k&&v<7.4-k&&Math.abs(u)<(7.4-k-v)*1.75;
function genMal(){W.fill(0);const put=(x,y,z,b)=>{if(inb(x,z)&&y>=0&&y<H)W[id(x,y,z)]=b},kutu=(x0,x1,y0,y1,z0,z1,f)=>{for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)for(let y=y0;y<=y1;y++){const b=typeof f==='function'?f(x,y,z,x===x0||x===x1||z===z0||z===z1):f;if(b!==undefined)put(x,y,z,b)}};
 const kanal=z=>z>=51&&z<=54,bis=(x,z)=>x>=20&&x<=21||z>=47&&z<=48&&x>20||x>=62&&x<=63||z>=5&&z<=6&&x>20&&x<63;
 for(let z=0;z<N;z++)for(let x=0;x<N;x++){const r=Math.hypot(x-MX,z-MZ),d=x<15||kanal(z);
  if(d){for(let y=0;y<3;y++)put(x,y,z,SAND);for(let y=3;y<=SEA;y++)put(x,y,z,WATER);continue}
  /* tahta basamaklı sahil yolu */const h=x===15?5:x===16?6:GY;for(let y=0;y<h;y++)put(x,y,z,y===h-1?x<20?PLANK:bis(x,z)?BISY:r<13?(x+z)%2?40:41:GRASS:y>3?DIRT:STONE)}
 /* kanal köprüleri */for(const X of[20,36,62])kutu(X,X+(X===36?3:1),GY-1,GY-1,51,54,PLANK);for(let z=51;z<55;z++)for(const X of[35,40])put(X,GY,z,WHT);
 /* kule */
 /* içi: çarpışma için dolu gövde. Dış kabuk aşağıda, gerçekten dönen ince katlardan yapılır */
 for(let y=GY;y<MTOP;y++)for(let x=MX-9;x<=MX+9;x++)for(let z=MZ-9;z<=MZ+9;z++){const[u,v]=kuleYer(x,z,y+.5);if(kulede(u,v,(y-GY)%KAT===KAT-1?1.9:.75))put(x,y,z,40)}
 /* tepedeki teras: cam korkuluk, dört yanda atlama boşluğu */
 for(let x=MX-9;x<=MX+9;x++)for(let z=MZ-9;z<=MZ+9;z++){const[u,v]=kuleYer(x,z,MTOP);if(kulede(u,v)){put(x,MTOP-1,z,(x+z)%2?PLANK:WHT);if(!kulede(u,v,1.05)&&Math.abs(x-MX)>1&&Math.abs(z-MZ)>1)put(x,MTOP,z,CAM)}}
 kutu(MX-1,MX+1,MTOP-1,MTOP-1,MZ-3,MZ-1,53);
 /* giriş ve asansör sahanlığı */kutu(MX-2,MX+2,GY,GY+3,MZ+4,MZ+6,(x,y)=>y>GY+2?WHT:Math.abs(x-MX)>1?WHT:CAMM);kutu(MX-1,MX+1,GY-1,GY-1,MZ+10,MZ+12,53);
 /* sahildeki renkli evler */
 const ev=(x,z,w,d,h,c)=>kutu(x,x+w-1,GY,GY+h-1,z,z+d-1,(X,y,Z,e)=>y===GY+h-1?(e?WHT:40):e?((X===x||X===x+w-1)?(Z-z)%2:(X-x)%2)&&(y-GY)%3===1&&!((X===x||X===x+w-1)&&(Z===z||Z===z+d-1))?h2(X+y,Z)<.2?PENC:CAMM:c:c);
 ev(24,28,7,5,9,43);ev(24,35,6,5,12,TUGLA);ev(24,42,7,4,8,WHT);ev(23,17,5,7,8,BAKIR);ev(52,26,8,6,10,TUGLA);ev(53,35,7,5,8,43);ev(66,24,5,8,11,WHT);ev(66,36,5,7,8,FALU);
 /* çimenli tepe */for(let x=22;x<37;x++)for(let z=8;z<17;z++){const h=Math.round(3.6-Math.hypot((x-29)*.55,z-12)*.85);if(z<8||x===22)continue;for(let y=0;y<h;y++)put(x,GY+y,z,y===h-1?GRASS:DIRT)}
 /* kaykay parkı: çukur ve rampa */for(let x=44;x<60;x++)for(let z=8;z<20;z++){const k=Math.max(Math.abs(x-51.5)/7.5,Math.abs(z-13.500)/5.500);if(k>1.02)continue;const d=k<.42?3:k<.62?2:k<.8?1:0;for(let y=GY-1;y>GY-1-d;y--)put(x,y,z,0);put(x,GY-1-d,z,d?40:(x+z)%4<2?COL+4:COL+5)}
 /* yel değirmeni */{const X=62,Z=13;for(let y=0;y<12;y++){const q=3.4-y*.13;for(let a=-4;a<=4;a++)for(let c=-4;c<=4;c++)if(Math.max(Math.abs(a),Math.abs(c),(Math.abs(a)+Math.abs(c))*.72)<=q)put(X+4+a,GY+y,Z+c,y<3?KIREC:y===3?WHT:y>10?BAKIR:WOOD)}}
 /* kırmızı kulübeler */for(const[x,z]of[[45,59],[54,62],[63,58]]){kutu(x,x+5,GY,GY+3,z,z+4,(X,y,Z,e)=>!e?0:((X===x||X===x+5)&&(Z===z||Z===z+4))?WHT:Z===z+4&&X===x+2&&y<GY+2?0:y===GY+1&&(X===x+4||X===x+1&&Z===z)?CAM:FALU);for(let k=0;k<4;k++)kutu(x-1,x+6,GY+4+k,GY+4+k,z-1+k,z+5-k,(X,y,Z)=>k===3||Z===z-1+k||Z===z+5-k?KIREMIT:X===x||X===x+5?FALU:0)}
 /* tahta at */{const X=28,Z=62,P=(x,y,z,b)=>put(X+x,GY+y,Z+z,b);for(let x=0;x<8;x++)for(let y=0;y<9;y++)for(let z=0;z<3;z++){const g=y>2&&y<6&&x<7,a=y<3&&(x<2||x===5||x===6),b=y>4&&x>4&&x<7&&y<9,s=y>6&&x===7;if(g||a||b||s)P(x,y,z,y===0?38:g&&x>1&&x<5&&y>4?COL+5:g&&x===3?COL+4:b&&x===5&&y>5?COL:y===3&&x%2&&z!==1?WHT:COL+1)}}
 /* deniz hamamı: kazıklar üstünde iskele ve beyaz-yeşil ev */kutu(5,14,GY-1,GY-1,61,62,PLANK);kutu(2,9,GY-1,GY-1,57,66,PLANK);kutu(3,8,GY,GY+3,58,65,(x,y,z,e)=>!e||x===8&&(z===61||z===62)&&y<GY+2||x===3&&z>59&&z<64&&y<GY+2?0:y===GY+3?WHT:(z+x)%2?BAKIR:WHT);kutu(2,9,GY+4,GY+4,57,66,(x,y,z,e)=>e?BAKIR:undefined);for(const[x,z]of[[2,57],[9,57],[2,66],[9,66],[12,61],[12,62]])kutu(x,x,2,GY-2,z,z,WOOD);
 /* yüzme iskelesi */kutu(8,14,GY-2,GY-2,30,32,PLANK);kutu(8,8,GY-1,GY-1,30,32,PLANK);
 /* ağaçlar */const tr=[],bosta=(x,z)=>{for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++)if(!inb(x+a,z+c)||W[id(x+a,GY,z+c)]||W[id(x+a,GY-1,z+c)]!==GRASS&&(!a&&!c))return false;return true};
 for(let z=2;z<N-2;z++)for(let x=22;x<N-2;x++)if(h2(x+.3,z+.7)>.86&&Math.hypot(x-MX,z-MZ)>14&&!(x>34&&x<46&&z>30)&&bosta(x,z)&&!tr.some(([a,b])=>Math.hypot(a-x,b-z)<5))tr.push([x,z]);
 for(const[x,z]of tr){for(let y=0;y<4;y++)put(x,GY+y,z,WOOD);for(let y=3;y<6;y++){const r=y===5?1:2;for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if((Math.abs(a)+Math.abs(b)<r*2||y===3)&&inb(x+a,z+b)&&!W[id(x+a,GY+y,z+b)])put(x+a,GY+y,z+b,LEAF)}}}

const mg=new T.Group();mg.visible=false;sc.add(mg);
const kanat=[],yuzen=[],bayrak=[],seritler=[];let tren,kabuk;
{const cok=(l,M)=>{const m=new T.InstancedMesh(cubeG,M||new T.MeshLambertMaterial(),l.length),o=new T.Object3D();l.forEach(([c,x,y,z,a,b,d,ry,rz],i)=>{o.position.set(x,y,z);o.scale.set(a,b,d);o.rotation.set(0,ry||0,rz||0);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,lin(c))});m.frustumCulled=false;mg.add(m)},L=[],yer=(c,x0,x1,z0,z1,y)=>part(mg,c,(x0+x1)/2,y-.5,(z0+z1)/2,x1-x0,1,z1-z0);
 {const s=new T.Mesh(new T.PlaneGeometry(500,500),new T.MeshBasicMaterial({color:lin('#2b74b5')}));s.rotation.x=-Math.PI/2;s.position.set(-150,5.6,40);mg.add(s)}
 yer('#5fae45',15,190,-110,-.02,6.9);yer('#5fae45',72.02,190,-.02,51,6.9);yer('#5fae45',72.02,190,55,72,6.9);yer('#5fae45',15,190,72.02,96,6.9);yer('#ecd58f',11,15,-110,-.02,6);yer('#ecd58f',11,15,72.02,96,6);
 /* şehir: kırmızı çatılı evler ve ağaçlar */
 const evler=['#efe3cf','#d98f6a','#e8c9a8','#b9574a','#d9dfe6','#e6c25a'];let k=0;
 for(let i=0;i<620&&k<150;i++){const x=20+h2(i,1.9)*160,z=-100+h2(i,6.1)*192;if(x<78&&z>-7&&z<78||z>48&&z<58)continue;k++;if(i%3){const h=4+h2(i,4)*7,w=6+h2(i,9)*4;L.push([evler[k%6],x,7+h/2,z,w,h,7],['#8f4436',x,7+h+.5,z,w+.6,1,7.6],['#8f4436',x,7+h+1.4,z,w+.6,1,4.2]);for(let y=1.4;y<h-.6;y+=2.3)L.push(['#6b7683',x,7+y,z,w-1.5,.9,7.06])}
  else L.push(['#7a4c2a',x,8.5,z,1,3,1],['#3f9a35',x,11,z,4.6,2.2,4.6],['#4aa63e',x,12.6,z,2.8,1.4,2.8])}
 /* Öresund Köprüsü: iki çift yüksek ayak, eğik halatlar, üstünde yürüyen tren */
 const A=[60,118],Bz=[-170,96],dx=Bz[0]-A[0],dz=Bz[1]-A[1],bl=Math.hypot(dx,dz),ry=-Math.atan2(dz,dx),nok=t=>[A[0]+dx*t,A[1]+dz*t],nx=-dz/bl,nz=dx/bl;
 {const[x,z]=nok(.5);L.push(['#aeb6c2',x,14,z,bl,.9,5,ry],['#7d8694',x,12.6,z,bl,.5,3.6,ry])}for(let t=.02;t<1;t+=.055){const[x,z]=nok(t);if(Math.abs(t-.5)>.1)L.push(['#cfd5dd',x,9,z,1.6,8,3.4,ry])}
 for(const t of[.42,.58]){const[x,z]=nok(t);for(const s of[-1,1]){L.push(['#dfe4ea',x+nx*s*3.4,24,z+nz*s*3.4,1.5,40,1.5,ry]);for(let i=1;i<8;i++)for(const y of[-1,1]){const l=i*2.5,h=40-i*.6-14,q=nok(t+y*l/2/bl*1);L.push(['#eef1f5',q[0]+nx*s*3,14+h/2*(1)-(i-7)*-.4,q[1]+nz*s*3,Math.hypot(l,h),.16,.16,ry,Math.atan2(h,l)*y*(1)*-1])}}}
 const tg=new T.Group();[-7,0,7].forEach(q=>{part(tg,'#8b95a5',q,0,0,6.6,2,2.4);part(tg,'#2b3444',q,.35,0,6.65,.6,2.45)});tg.rotation.y=ry;mg.add(tg);tren={g:tg,f:nok,t:0};
 /* denizdeki rüzgâr türbinleri */for(const[x,z]of[[-62,-40],[-84,-14],[-70,16],[-96,40]]){L.push(['#f4f6f8',x,20,z,.9,30,.9]);const g=new T.Group();for(let i=0;i<3;i++){const b=new T.Group();part(b,'#ffffff',0,5.5,0,.7,11,.2);b.rotation.z=i*2.094;g.add(b)}g.position.set(x+.8,35,z);g.rotation.y=Math.PI/2;mg.add(g);kanat.push([g,.9])}
 /* karşı kıyı: Kopenhag */for(let i=0;i<24;i++){const h=3+h2(i,2)*7;L.push([i%3?'#8fa3b5':'#a9b8c6',-150-h2(i,5)*8,5+h/2,-110+i*8,6,h,6])}
 cok(L);
 /* değirmenin kanatları */{const g=new T.Group();for(let i=0;i<4;i++){const b=new T.Group();part(b,'#7a4c2a',0,3.6,0,.3,7.2,.2);part(b,'#f4f0e4',.75,4.2,0,1.3,5,.1);b.rotation.z=i*Math.PI/2;g.add(b)}g.position.set(66.5,GY+9.5,17.2);mg.add(g);kanat.push([g,.5])}
 /* bayraklar */for(const[x,z]of[[MX-6,MZ+13],[MX+7,MZ+13],[25,12],[5.5,56.5]]){const y=x===25?GY+3:GY;part(mg,'#ffffff',x+.5,y+4.5,z+.5,.2,9,.2);const g=new T.Group();part(g,'#1f66b0',1.7,0,0,3.4,2.1,.08);part(g,'#ffcd1f',1.7,0,0,3.42,.42,.1);part(g,'#ffcd1f',1.2,0,0,.42,2.12,.1);g.position.set(x+.6,y+7.8,z+.5);mg.add(g);bayrak.push(g)}
 /* kanalda kuğular, denizde yelkenliler */
 for(let i=0;i<3;i++){const g=new T.Group();[['#ffffff',0,.3,0,.7,.5,1.1],['#ffffff',0,.8,-.5,.2,.9,.2],['#ffffff',0,1.2,-.6,.26,.26,.4],['#ff8a1f',0,1.16,-.9,.14,.1,.24]].forEach(p=>part(g,...p));mg.add(g);yuzen.push({g,x:26+i*13,z:52.6+i*.4,v:.7,a:22,b:68})}
 for(const[x,z,c]of[[-6,20,'#ffffff'],[-18,44,'#ff6a5a'],[-30,4,'#ffd23d']]){const g=new T.Group();part(g,'#f4f4f4',0,.4,0,1.6,.9,5);part(g,'#7a4c2a',0,4,0,.2,7,.2);part(g,c,0,4.2,1.1,.12,5.4,2);part(g,c,0,3,2.4,.12,3,1);mg.add(g);yuzen.push({g,x,z,v:1.4,a:-40,b:90,k:1})}
 /* kulenin dış kabuğu: 72 ince kat, her biri alttakinden 1,25 derece dönük. Küpler arasında koyu boşluk */
 {const p=[],uv=[],c=[],ix=[],K=[[-5.5,-5.5],[5.5,-5.5],[5.5,5],[0,8.1],[-5.5,5]],B2=K.map(([u,v])=>[u*.78,v*.76]),pt=([u,v],a)=>[MX+.5+u*Math.cos(a)-v*Math.sin(a),MZ+.5+u*Math.sin(a)+v*Math.cos(a)];
  const dort=(P,U,w)=>{const s=p.length/3;for(const q of P)p.push(...q);for(const q of U)uv.push(...q);for(let i=0;i<4;i++)c.push(w,w,w);ix.push(s,s+1,s+2,s,s+2,s+3)};
  const kapak=(L,a,y,w,yon)=>{const s=p.length/3;for(const q of L){const[x,z]=pt(q,a);p.push(x,y,z);uv.push(.004,.004);c.push(w,w,w)}for(let i=1;i<4;i++)yon>0?ix.push(s,s+i+1,s+i):ix.push(s,s+i,s+i+1)};
  for(let k=0;k<9;k++){for(let q=0;q<KAT;q++){const y=GY+k*KAT+q,bos=q===KAT-1&&k<8,L=bos?B2:K,a=aci(y),b=aci(y+1);for(let i=0;i<5;i++){const A=L[i],E=L[(i+1)%5],a0=pt(A,a),e0=pt(E,a),a1=pt(A,b),e1=pt(E,b),nx=e0[1]-a0[1],nz=a0[0]-e0[0],l=Math.hypot(nx,nz),w=(bos?.3:1)*(.8+.1*nx/l+.12*nz/l),W1=i===2||i===3?.5:1,u0=(k*3%8)/8,v0=q/8,v1=(q+1)/8;
     dort([[a0[0],y,a0[1]],[a1[0],y+1,a1[1]],[e1[0],y+1,e1[1]],[e0[0],y,e0[1]]],bos||i===2||i===3?[[.004,.004],[.004,.004],[.004,.004],[.004,.004]]:[[u0,v0],[u0,v1],[u0+W1,v1],[u0+W1,v0]],w)}}
   if(k<8)kapak(K,aci(GY+k*KAT+KAT-1),GY+k*KAT+KAT-1,1,1);if(k)kapak(K,aci(GY+k*KAT),GY+k*KAT,.5,-1)}
  const t=cv(256,256,(g)=>{g.fillStyle='#f4f5f6';g.fillRect(0,0,256,256);for(let i=0;i<8;i++)for(let j=0;j<7;j++){g.fillStyle=h2(i,j*3+1)<.14?'#ffe39a':h2(i+4,j)<.4?'#6f9dbd':'#87b1cc';g.fillRect(i*32+5,256-(j+1)*32+8,22,17)}g.fillStyle='#f4f5f6';g.fillRect(0,250,6,6)});t.t.wrapS=T.RepeatWrapping;t.t.generateMipmaps=true;t.t.minFilter=T.LinearMipmapLinearFilter;
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.setAttribute('color',new T.Float32BufferAttribute(c,3));G.setIndex(ix);kabuk=new T.MeshBasicMaterial({map:t.t,vertexColors:true,side:T.DoubleSide});mg.add(new T.Mesh(G,kabuk));
  /* çelik omurga: tek dik çubuk, her küpte iki yana yatay ve çapraz kollar */const O=[],bar=(u0,v0,y0,u1,v1,y1,k,a0,a1)=>{const A=pt([u0,v0],a0),E=pt([u1,v1],a1),d=new T.Vector3(E[0]-A[0],y1-y0,E[1]-A[1]);O.push([new T.Vector3((A[0]+E[0])/2,(y0+y1)/2,(A[1]+E[1])/2),d,k])};
  for(let y=GY;y<MTOP;y+=2)bar(0,9.3,y,0,9.3,y+2,.55,aci(y),aci(y+2));for(let k=0;k<9;k++)for(const s of[-1,1])for(const[h0,h1]of[[1,1],[5,5],[1,5]]){const y=GY+k*KAT;bar(0,9.3,y+h0,s*5.4,5.2,y+h1,.26,aci(y+h0),aci(y+h1))}
  const m=new T.InstancedMesh(cubeG,new T.MeshLambertMaterial({color:lin('#eef1f4')}),O.length),o=new T.Object3D(),up=new T.Vector3(0,1,0);O.forEach(([q,d,k],i)=>{o.position.copy(q);o.scale.set(k,d.length()+.1,k);o.quaternion.setFromUnitVectors(up,d.clone().normalize());o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.frustumCulled=false;mg.add(m)}
 /* kulenin renkli ışıkları: her çörek birini yakar */
 const RNK=['#ff4d4d','#ff8a1f','#ffd23d','#8be04a','#35d6a0','#35c7e8','#4f8dff','#a56bff','#ff6ac1'];for(let i=0;i<9;i++){const y=GY+i*KAT+KAT-1,g=new T.Group(),M=new T.MeshBasicMaterial({color:lin(RNK[i])});part(g,M,0,.5,-.3,10.4,.85,10);part(g,M,0,.5,5.6,5,.85,2.4);g.position.set(MX+.5,y+(i===8?-.9:0),MZ+.5);g.rotation.y=-aci(y);mg.add(g);seritler.push({g,M,c:lin(RNK[i])})}}

/* çörek avı: dokuz çörek dokuz ışık. Her turda yerler değişir */
const YERLER=[[17,24],[29,12],[51,13],[11,31],[38,49],[31,66],[6,55],[48,65],[62,44],[68,18],[22,50],[47,40],[33,44],[58,57],[18,8]],HAVA=[[54,58,30],[29,42,34],[50,28,12],[26,60,20],[52,40,40],[36,30,40]],COR=[];
const cg=new T.CylinderGeometry(.62,.7,.42,14),halkaG=new T.TorusGeometry(1.7,.14,6,20);for(let i=0;i<9;i++){const g=new T.Group();const m=new T.Mesh(cg,mat('#c9853f'));g.add(m);[[.42,'#e8b06a'],[.26,'#8a4f22'],[.13,'#e8b06a']].forEach(([r,c],j)=>{const q=new T.Mesh(new T.CylinderGeometry(r,r,.06,14),mat(c));q.position.y=.22+j*.03;g.add(q)});for(let j=0;j<6;j++)part(g,'#ffffff',Math.cos(j*1.05)*.45,.27,Math.sin(j*1.05)*.45,.09,.09,.09);const h=new T.Mesh(halkaG,new T.MeshBasicMaterial({color:lin('#ffd23d')}));g.add(h);h.visible=false;mg.add(g);COR.push({g,h})}
const ML=()=>D.ml||(D.ml={n:0,b:[]});
function corekKur(){const l=ML(),t=l.n;COR.forEach((c,i)=>{if(i<5){const[x,z]=YERLER[(i*3+t*4)%15];c.x=x+.5;c.z=z+.5;let y=inb(x,z)?topAt(x,z):GY;c.y=Math.max(y,SEA+1)+.9}else if(i===5){c.x=MX+.5;c.z=MZ+3.5;c.y=MTOP+.9}else{const[x,y,z]=HAVA[(i-6+t*3)%6];c.x=x;c.y=y;c.z=z}c.h.visible=i>5;c.g.scale.setScalar(i>5?1.5:1.25);c.g.visible=!l.b.includes(i);c.g.position.set(c.x,c.y,c.z)});isikla();malSkor()}
const isikla=()=>seritler.forEach((s,i)=>s.g.visible=i<ML().b.length||fin>0),malSkor=()=>{const n=ML().b.length;$('#gol div').innerHTML=`Çörek <b>${n}</b>/9`;$('#gol span').innerHTML=Array.from({length:9},(_,i)=>`<i class="${i<n?'v':''}"></i>`).join('');$('#gol small').textContent=ML().n?'Işık gösterisi '+ML().n:'Kuleyi ışıklandır'};
let asn=null,asnBek=0,asnT=0,para=false,bisk=false,fin=0,tanit=0,ff=0;
/* asansör, paraşüt, bisiklet ve yol gösteren ok */
const kabin=new T.Group();{const cm=new T.MeshBasicMaterial({color:lin('#bfeaff'),transparent:true,opacity:.28,depthWrite:false});part(kabin,'#ffc928',0,-.1,0,2.6,.2,2.6);part(kabin,'#ffc928',0,3,0,2.6,.2,2.6);for(const a of[-1.2,1.2])for(const b of[-1.2,1.2])part(kabin,'#ffc928',a,1.45,b,.16,3,.16);part(kabin,cm,0,1.45,0,2.3,2.8,2.3);kabin.visible=false;mg.add(kabin)}
const parag=new T.Group();[['#ff4d4d',-2,2.6],['#ffd23d',-1,3],['#35c7e8',0,3.15],['#ffd23d',1,3],['#ff4d4d',2,2.6]].forEach(([c,x,y])=>{part(parag,c,x*.72,y+.35,0,.74,.22,1.7);part(parag,'#f4f4f4',x*.36,1.95+(y-2.6)*.4,0,.04,1.7,.04).rotation.z=-x*.3});parag.visible=false;mg.add(parag);
const bg=new T.Group();{const w=new T.TorusGeometry(.34,.06,6,16);for(const z of[-.55,.55]){const m=new T.Mesh(w,mat('#23232b'));m.position.set(0,.36,z);m.rotation.y=Math.PI/2;bg.add(m)}part(bg,'#ffcd1f',0,.55,0,.09,.09,1);part(bg,'#1f66b0',0,.75,-.45,.09,.5,.09);part(bg,'#1f66b0',0,1,-.5,.7,.08,.08);part(bg,'#1f66b0',0,.62,.4,.09,.3,.09);part(bg,'#23232b',0,.8,.4,.26,.08,.34);part(bg,'#8a5a3a',0,.95,-.75,.44,.3,.3);bg.visible=false;mg.add(bg)}
const okg=new T.Group();{const m=new T.Mesh(new T.ConeGeometry(.24,.6,4),new T.MeshBasicMaterial({color:lin('#ffc928')}));m.rotation.x=-Math.PI/2;okg.add(m);mg.add(okg)}
function bisiklet(){if(asn||para)return;bisk=!bisk;$('#bis').classList.toggle('on',bisk);KK.tone(bisk?1200:500,.12,'sine',.12);KK.tone(bisk?1500:400,.2,'sine',.1,.12);if(bisk){KK.say('Zil zil! Bisiklete bindin.');stat('bis')}}
function malTick(dt){const l=ML();if(tanit>0){tanit-=dt;if(tanit<=0||Math.hypot(joy.x,joy.y)>.3){tanit=0;quest()}}
 const wet=get(Math.floor(F.x),Math.floor(F.y+.35),Math.floor(F.z))===WATER;if(wet&&F.x<15)stat('yuz');
 /* asansör: cam kabin kulenin dışından yavaşça yükselir */
 if(!asn){const y0=Math.hypot(F.x-MX-.5,F.z-MZ-11.5)<1.3&&Math.abs(F.y-GY)<.7,y1=Math.hypot(F.x-MX-.5,F.z-MZ+1.5)<1.3&&Math.abs(F.y-MTOP)<.7;if(asnT>0)asnT-=dt;if(!y0&&!y1)asnBek=0;else if(!asnBek&&F.ground&&!(asnT>0)){asn={t:0,up:y0};asnBek=1;bisk=false;$('#bis').classList.remove('on');KK.say(y0?'Yukarı çıkıyoruz! Etrafa bak!':'Aşağı iniyoruz!');[330,392,494].forEach((f,i)=>KK.tone(f,.2,'triangle',.1,i*.12))}}
 if(asn){asn.t+=dt;const S0=asn.up?10:6,k=Math.min(1,asn.t/S0),h=Math.min(1,k/.86),e=h*h*(3-2*h),q=Math.max(0,(k-.86)/.14),yk=MTOP+.6;F.x=MX+.5;F.vy=0;F.ground=false;
  if(asn.up){F.y=GY+.2+(yk-GY)*e;F.z=MZ+11.5-q*8.6}else{const r=1-h;F.y=k<.86?GY+.2+(yk-GY)*r*r*(3-2*r):GY+.2;F.z=k<.12?MZ-1.5+k/.12*13:MZ+11.5}
  if(asn.up&&!lk)F.yaw=-Math.min(1,k*1.15)*4.4;F.face=F.yaw;if(k>=1){const up=asn.up;asn=null;F.y=(up?MTOP:GY)+.05;F.z=MZ+(up?2.9:14);F.pitch=.35;/* yuvarlağı bırakmayan çocuk hemen geri inmesin */asnT=5;KK.tone(1050,.4,'sine',.15);if(up){if(!now()||now()[1]!=='asn')KK.say('Tepedesin! Kenara yürü ve atla. Paraşüt kendisi açılır!');stat('asn')}}}
 /* paraşüt: yüksekten düşünce kendiliğinden açılır */
 if(!asn){let g=Math.floor(F.y);while(g>0&&!get(Math.floor(F.x),g-1,Math.floor(F.z)))g--;
  if(!para&&!F.ground&&F.vy<-6&&F.y-g>5){para=true;bisk=false;$('#bis').classList.remove('on');KK.tone(200,.3,'sawtooth',.06);KK.tone(700,.3,'triangle',.12,.1);KK.say('Paraşüt açıldı! Yuvarlağı sürükle, süzül!');stat('par')}
  if(para){if(F.ground||wet){para=false;burst(F.x,F.y+.4,F.z,['#fff','#ffd23d'],16,.8);KK.tone(300,.12,'triangle',.12)}else{F.vy=Math.max(F.vy,hold!==null||keys[' ']?-1:-3);const m=Math.hypot(joy.x,joy.y)>.15||keys.w||keys.a||keys.s||keys.d?3:1.2,vx=-Math.sin(F.face)*m*dt,vz=-Math.cos(F.face)*m*dt;if(free(F.x+vx,F.y,F.z))F.x+=vx;if(free(F.x,F.y,F.z+vz))F.z+=vz}}}
 /* çörekler */
 if(!fin)COR.forEach((c,i)=>{if(l.b.includes(i))return;if(Math.hypot(c.x-F.x,c.z-F.z)<(i>5?3.4:1.5)&&Math.abs(c.y-F.y-.5)<(i>5?3.4:2)){l.b.push(i);c.g.visible=false;D.g+=2;dirty=true;gem();isikla();malSkor();burst(c.x,c.y,c.z,['#e8b06a','#ffd23d','#fff'],26,1.4);const n=l.b.length;KK.tone(440+n*60,.14,'square',.06);KK.tone(660+n*60,.2,'square',.06,.1);
   if(n===9)gosteri();else KK.say(n===1?'Kanelbulle! İsveç’in tarçınlı çöreği. Kulede bir ışık yandı!':['','','İki','Üç','Dört','Beş','Altı','Yedi','Sekiz'][n]+' çörek! Kulede '+n+' ışık yanıyor.');stat('cor')}});
 if(fin>0){fin-=dt;ff-=dt;if(ff<0){ff=.45;rocket(MX+(Math.random()-.5)*26,MTOP-18+Math.random()*16,MZ+(Math.random()-.5)*26)}if(fin<=0){fin=0;l.n++;l.b=[];dirty=true;setNight(false);corekKur();KK.say('Yeni çörekler pişti! Hepsi başka yerde. Haydi bul!')}}}
function gosteri(){fin=22;ff=0;setNight(true);D.g+=25;dirty=true;gem();[523,659,784,1047,784,1047,1319].forEach((f,i)=>KK.tone(f,.25,'square',.06,.2+i*.14));KK.say('Dokuz ışık da yandı! Turning Torso gökkuşağı oldu! Yirmi beş kristal kazandın!');isikla();stat('isi')}
function drawMal(dt){const t=clock;kabuk.color.copy(mSolid.color);for(const[g,v]of kanat)g.rotation.z+=dt*v;bayrak.forEach((g,i)=>g.rotation.y=Math.sin(t*2+i)*.22);
 for(const s of yuzen){const o=s.k?'z':'x';s[o]+=s.v*dt;if(s[o]>s.b||s[o]<s.a){s.v*=-1;s[o]+=s.v*dt*2}s.g.position.set(s.x,(s.k?5.6:5.75)+Math.sin(t*1.5+s.x)*.08,s.z);s.g.rotation.y=s.k?(s.v>0?Math.PI:0):s.v>0?-Math.PI/2:Math.PI/2}
 tren.t=(tren.t+dt*.03)%1;{const[x,z]=tren.f(tren.t);tren.g.position.set(x,15.6,z)}
 let best=null,bd=1e9;COR.forEach((c,i)=>{if(!c.g.visible)return;c.g.rotation.y=t*1.4+i;c.g.position.y=c.y+Math.sin(t*2+i)*.15;c.g.rotation.x=.5;const d=Math.hypot(c.x-F.x,c.z-F.z)+(i>4?200:0)+(F.y>30?i>5?-400:0:0);if(d<bd){bd=d;best=c}});
 okg.visible=!!best&&!asn&&!fin&&D.mq>1;if(okg.visible){okg.position.set(F.x,F.y+2.35+Math.sin(t*5)*.08,F.z);okg.rotation.y=Math.atan2(-(best.x-F.x),-(best.z-F.z))}
 if(fin>0)seritler.forEach((s,i)=>s.M.color.setHSL((i/9+t*.25)%1,.9,.5));else seritler.forEach(s=>s.M.color.copy(s.c));
 kabin.visible=true;if(asn)kabin.position.set(F.x,F.y,F.z);else if(F.y<MTOP-4||asnBek===0&&F.y<MTOP-4)kabin.position.set(MX+.5,GY+.1,MZ+11.5);else kabin.position.set(MX+.5,MTOP+.1,MZ-1.5);
 parag.visible=para;parag.position.set(F.x,F.y,F.z);parag.rotation.y=F.face;bg.visible=bisk;bg.position.set(F.x,F.y,F.z);bg.rotation.y=fox.rotation.y;if(bisk)fox.position.y+=.38}
/* ilk girişte kamera kulenin çevresinde tepeden aşağı döner */
// asansörde dışarıdan bak: içeriden kule duvarı ekranı kapatıyor. Gösteride önce kuleyi göster.
function disKam(){if(asn){const S0=asn.up?10:6,k=Math.min(1,asn.t/S0),a=(k-.5)*1.3;cam.position.set(MX+.5+Math.sin(a)*27,F.y+7,MZ+Math.cos(a)*27);cam.lookAt(MX+.5,F.y+2,MZ+4)}
 else{const a=.7+(22-fin)*.09;cam.position.set(MX+.5+Math.sin(a)*66,50,MZ+Math.cos(a)*66);cam.lookAt(MX+.5,44,MZ)}cam.updateMatrixWorld()}
function tanitim(){const k=1-tanit/8,e=k*k*(3-2*k),a=2.6*(1-e),r=50-e*22;cam.position.set(MX+.5+Math.sin(a)*r,86-e*70,MZ+Math.cos(a)*r);cam.lookAt(MX+.5,58-e*30,MZ);cam.updateMatrixWorld()}
const MQ=[['Parlayan sarı yere yürü. Asansörle kulenin tepesine çık!','asn',1],['Kenara yürü ve aşağı atla! Paraşüt kendisi açılır.','par',1],['Tarçınlı çörekleri topla, kule renk renk yansın! Sarı oku izle.','cor',3],['Bisiklet düğmesine dokun ve kırmızı yolda sür!','bis',1],['Denize koş, iskeleden suya atla!','yuz',1],['Dokuz çöreği de bul! Kule gökkuşağı olsun.','isi',1]];
/* Noel köyü: Jöle Kral hediyeleri yuttu. Kalkanı kodla, kralı bomla yen; hediyeler, şapka, geyik ve kızak uçuşu ödül */
const CAMAG=52,SEKER=60,BUZK=63,KX=24,KZ=12,TX=21,TZ=24,noel=()=>D.map==='noel';
/* buz tahtası: # duvar, S başlangıç, B düğme, s şeker. Ok düğmesine basınca kurabiye adam duvara kadar kayar */
const TAHTA=['######|######|##ssB#|##s###|##s###|##S###','####B#|####s#|####s#|#sss.#|#s####|#S####','B#####|s#####|.s.sss|##s###|##s###|##S###'].map(t=>({m:t.split('|')}));
const HED=[2,2,3],NL=()=>D.nl||(D.nl={f:0,hp:3,k:1,ac:0,b:0}),kurtulan=()=>HED.slice(0,NL().f).reduce((a,b)=>a+b,0);
function genNoel(){W.fill(0);const put=(x,y,z,b)=>{if(inb(x,z)&&y>=0&&y<H)W[id(x,y,z)]=b},kutu=(x0,x1,y0,y1,z0,z1,f)=>{for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)for(let y=y0;y<=y1;y++){const b=typeof f==='function'?f(x,y,z,x===x0||x===x1||z===z0||z===z1):f;if(b!==undefined)put(x,y,z,b)}};
 for(let z=0;z<N;z++)for(let x=0;x<N;x++){const e=Math.min(x,z,N-1-x,N-1-z),r=Math.hypot(x-KX,z-KZ),h=GY+(e<4&&!(z>40&&Math.abs(x-24)<6)?Math.round((4-e)*(.5+noise(x/5,z/5)*.9)):0);
  for(let y=0;y<h;y++)put(x,y,z,y===h-1?SNOW:y>h-4?DIRT:STONE);if(r<9.4)put(x,GY-1,z,r>8.4?BUZK:(x+z)%2?BUZ:33);if(h===GY&&Math.hypot(x-39,z-38)<5.2)put(x,GY-1,z,Math.hypot(x-39,z-38)>4.3?33:BUZK);if(h===GY&&Math.abs(x-24)<2&&z>30&&z<44)put(x,GY-1,z,(x+z)%2?41:40)}
 /* buz sarayı: arenanın arkasında yarım daire kuleler */
 for(let i=0;i<9;i++){const a=Math.PI*(1+i/8),x=Math.round(KX+Math.cos(a)*10.6),z=Math.round(KZ+Math.sin(a)*9.4),h=[5,8,6,10,13,10,6,8,5][i];for(let p=-1;p<=1;p++)for(let q=-1;q<=1;q++)for(let y=0;y<h;y++)put(x+p,GY+y,z+q,y===h-1?p||q?(p+q)%2?0:BUZK:0:y%4===3?33:BUZK);put(x,GY+h-1,z,SEKER);put(x,GY+h,z,i%2?COL+5:COL+1)}
 /* kod tahtası */const L=TAHTA[Math.min(2,NL().f)];for(let z=-1;z<=6;z++)for(let x=-1;x<=6;x++){const k=x<0||z<0||x>5||z>5;put(TX+x,GY-1,TZ+z,k?SEKER:(x+z)%2?COL+5:33);if(!k&&NL().k&&L.m[z][x]==='#')put(TX+x,GY,TZ+z,BUZK)}
 /* büyük çam ağacı */{const X=10,Z=20;kutu(X-1,X,GY,GY+2,Z-1,Z,WOOD);for(let y=2;y<16;y++){const t=(y-2)%5,r=5.4-(y-2)*.36+(t<2?.7:t>3?-.5:0);for(let a=-7;a<=7;a++)for(let b=-7;b<=7;b++){const d=Math.hypot(a+.5,b+.5);if(d<r)put(X+a,GY+y,Z+b,h2(a*3+y,b*5+y)<.1&&d>r-1.2?COL+[1,5,4,3][(a+b+y+40)%4]:t===4&&d>r-1?SNOW:CAMAG)}}}
 /* Noel Baba'nın kulübesi */kutu(34,42,GY,GY+4,23,29,(x,y,z,e)=>!e?0:(x===34||x===42)&&(z===23||z===29)?WOOD:x===34&&z>24&&z<27&&y<GY+3?0:(y===GY+2||y===GY+1)&&(z===29||z===23)&&(x===36||x===37||x===39||x===40)||x===34&&z===28&&y===GY+2?62:PLANK);for(let k=0;k<5;k++)kutu(33,43,GY+5+k,GY+5+k,22+k,30-k,(x,y,z)=>k===4||z===22+k||z===30-k?SNOW:x===34||x===42?PLANK:0);kutu(40,41,GY+5,GY+11,24,25,48);kutu(40,41,GY+12,GY+12,24,25,SNOW);
 /* baston şekerler ve küçük çamlar */for(const z of[31])for(const s of[-1,1]){const x=24+s*7;kutu(x,x,GY,GY+3,z,z,SEKER);put(x-s,GY+4,z,SEKER);put(x,GY+4,z,SEKER);put(x-s*2,GY+3,z,SEKER);put(x-s*2,GY+4,z,SEKER)}
 for(const[x,z]of[[5,32],[8,40],[14,43],[33,43],[43,33],[43,17],[37,16],[5,10],[44,9],[4,25]]){const g=topAt(x,z);for(let y=0;y<7;y++){const r=y<1?0:Math.ceil((7-y)/2.4);for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(Math.abs(a)+Math.abs(b)<=r+(y<3?1:0))put(x+a,g+y,z+b,y<1?WOOD:y>4||h2(x+a+y,z+b)<.25?SNOW:CAMAG)}}}

const ng=new T.Group();ng.visible=false;sc.add(ng);
const paket=(c,s,k=.6)=>{const g=new T.Group();part(g,c,0,.5*k,0,k,k,k);part(g,s,0,.5*k,0,k*.24,k*1.04,k*1.04);part(g,s,0,.5*k,0,k*1.04,k*1.04,k*.24);part(g,s,-.16*k,1.1*k,0,.3*k,.2*k,.16*k).rotation.z=.5;part(g,s,.16*k,1.1*k,0,.3*k,.2*k,.16*k).rotation.z=-.5;return g};
const PR=[['#e3261a','#ffd23d'],['#2f9be0','#ffffff'],['#3fae4a','#e3261a'],['#a45bdc','#ffd23d'],['#ff8a1f','#ffffff'],['#ffd23d','#d8342c'],['#35d0c0','#ff5fa0']];
/* kral: yarı saydam dev jöle, içinde yuttuğu hediyeler görünür */
const kg=new T.Group(),kM=new T.MeshLambertMaterial({color:lin('#ff2f7d'),transparent:true,opacity:.58,emissive:lin('#8f1244'),depthWrite:false}),kH=[],kTac=new T.Group(),kSap=new T.Group(),kKas=[],kAgiz=[];
{const b=part(kg,kM,0,.5,0,1,1,1);b.renderOrder=3;for(const s of[-1,1]){part(kg,'#fff',s*.22,.62,.505,.2,.22,.03);part(kg,'#2b1a14',s*.2,.6,.525,.1,.14,.03);const k=part(kg,'#7a0f3c',s*.22,.79,.52,.26,.06,.05);k.rotation.z=s*.35;kKas.push(k);part(kg,'#ff9ec4',s*.36,.44,.505,.12,.07,.02)}
 kAgiz.push(part(kg,'#5a0a2c',0,.34,.51,.34,.1,.03),part(kg,'#fff',-.09,.37,.53,.07,.06,.02),part(kg,'#fff',.09,.37,.53,.07,.06,.02));
 part(kTac,'#ffc928',0,.07,0,.66,.14,.66);for(const x of[-.27,0,.27])for(const z of[-.27,.27])part(kTac,'#ffc928',x,.22,z,.13,.2,.13);for(const z of[-.27,.27])part(kTac,'#e3261a',0,.08,z*1.24,.12,.1,.03);kTac.position.y=1;kg.add(kTac);
 const sap=(g,y,k=1)=>{part(g,'#fff',0,y,0,.62*k,.13*k,.62*k);part(g,'#d8202a',0,y+.16*k,0,.5*k,.22*k,.5*k);part(g,'#d8202a',.05*k,y+.34*k,0,.34*k,.18*k,.34*k);part(g,'#d8202a',.16*k,y+.46*k,0,.2*k,.12*k,.2*k);part(g,'#fff',.28*k,y+.42*k,0,.16*k,.16*k,.16*k)};sap(kSap,.05,1.1);kSap.position.y=1;kSap.visible=false;kg.add(kSap);
 PR.forEach((p,i)=>{const g=paket(p[0],p[1],.22);g.position.set([-.24,.2,0,-.2,.26,-.02,.12][i],[.1,.14,.36,.5,.42,.66,.7][i],[.05,-.1,.12,-.16,.14,-.05,.1][i]);kg.add(g);kH.push(g)});ng.add(kg);
 kg.sap=sap}
const kub=new T.Mesh(new T.IcosahedronGeometry(1,1),new T.MeshLambertMaterial({color:lin('#8fe0ff'),transparent:true,opacity:.2,flatShading:true,emissive:lin('#1c5a86'),depthWrite:false}));kub.renderOrder=4;ng.add(kub);{const e=new T.LineSegments(new T.EdgesGeometry(kub.geometry),new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.75}));e.renderOrder=5;kub.add(e)}
const yild=[];for(let i=0;i<4;i++)yild.push(part(ng,new T.MeshBasicMaterial({color:lin('#ffd23d')}),0,0,0,.34,.34,.34));
/* Noel Baba */
const nb=new T.Group();let nbKol;{const p=(c,...a)=>part(nb,c,...a);for(const x of[-.15,.15]){p('#d8202a',x,.26,0,.24,.3,.26);p('#23232b',x,.08,.03,.26,.18,.34)}p('#d8202a',0,.72,0,.74,.66,.56);p('#fff',0,.42,0,.78,.12,.6);p('#23232b',0,.62,0,.76,.12,.58);p('#ffc928',0,.62,.3,.18,.16,.03);p('#fff',0,.84,.285,.12,.4,.02);
 p('#f2c19c',0,1.24,0,.5,.44,.44);p('#fff',0,1.08,.14,.54,.34,.3);p('#fff',0,.92,.2,.36,.2,.2);p('#fff',0,1.2,.25,.32,.07,.08);p('#ee8f80',0,1.27,.25,.1,.1,.1);for(const x of[-.13,.13]){p('#2b1a14',x,1.33,.225,.07,.09,.02);p('#fff',x,1.42,.225,.13,.05,.03)}kg.sap(nb,1.48,.95);
 const l=new T.Group();l.position.set(-.42,.96,0);part(l,'#d8202a',0,-.2,0,.2,.44,.24);part(l,'#fff',0,-.4,0,.23,.1,.27);part(l,'#3a7d3a',0,-.5,0,.17,.14,.2);l.rotation.z=-.15;nb.add(l);nbKol=new T.Group();nbKol.position.set(.42,.96,0);part(nbKol,'#d8202a',0,-.2,0,.2,.44,.24);part(nbKol,'#fff',0,-.4,0,.23,.1,.27);part(nbKol,'#3a7d3a',0,-.5,0,.17,.14,.2);nb.add(nbKol);nb.scale.setScalar(1.75);ng.add(nb)}
const NBX=30.2,NBZ=33.5;
/* kızak ve geyikler; ön taraf -z */
const kz=new T.Group(),kzB=[],gyk=[];{for(const x of[-.75,.75]){part(kz,'#ffc928',x,.12,.2,.12,.12,3.6);part(kz,'#ffc928',x,.4,-1.6,.12,.6,.12);for(const z of[-.9,1])part(kz,'#ffc928',x,.3,z,.1,.36,.1)}part(kz,'#c81e28',0,.6,.2,1.7,.3,3);part(kz,'#c81e28',0,1.05,-1.2,1.7,.7,.2);for(const x of[-.8,.8]){part(kz,'#c81e28',x,1,.4,.14,.6,2.6);part(kz,'#ffc928',x,1.33,.4,.18,.08,2.6)}part(kz,'#c81e28',0,1.3,1.65,1.7,1.2,.2);part(kz,'#7a4c2a',0,.95,-.1,1.4,.4,.5);
 for(let i=0;i<7;i++){const g=paket(PR[i][0],PR[i][1],.56);g.position.set(i===6?0:i%2?.38:-.38,i===6?1.86:.76+(i>3?.58:0),i===6?1.05:i%4<2?.75:1.3);g.visible=false;kz.add(g);kzB.push(g)}
 for(const[x,z]of[[-.65,-3.6],[.65,-3.6],[-.65,-5.8],[.65,-5.8]]){const g=new T.Group(),bl=[];[['#9a6236',0,.95,.05,.5,.5,1.05],['#9a6236',0,1.35,-.5,.28,.6,.28],['#a9713f',0,1.7,-.68,.36,.32,.5],[z<-5&&x>0?'#ff2a2a':'#3a2013',0,1.68,-.96,.17,.15,.1],['#fff',0,1.12,.6,.18,.2,.1],['#e3261a',0,1.14,-.5,.34,.12,.34],['#ffc928',0,1.03,-.66,.12,.12,.08]].forEach(p=>part(g,...p));for(const s of[-1,1]){part(g,'#2b1a14',s*.185,1.76,-.72,.02,.08,.08);part(g,'#e0c49a',s*.16,2.05,-.6,.07,.5,.07);part(g,'#e0c49a',s*.3,2.16,-.6,.26,.07,.07);part(g,'#e0c49a',s*.4,2.3,-.6,.07,.26,.07);for(const q of[-.32,.38])bl.push(part(g,'#6b4326',s*.17,.37,q,.13,.72,.13))}g.position.set(x,0,z);kz.add(g);gyk.push({g,bl})}
 for(const x of[-.65,.65])part(kz,'#7a4c2a',x,1.1,-3.2,.06,.06,4.2);ng.add(kz)}
const KZ0=[16.5,35,Math.PI/2];
/* kurabiye adam ve düğme */
const kur2=new T.Group();{[['#b8743a',0,.36,0,.36,.4,.18],['#b8743a',0,.78,0,.42,.4,.2],['#b8743a',-.27,.44,0,.2,.15,.16],['#b8743a',.27,.44,0,.2,.15,.16],['#b8743a',-.11,.1,0,.15,.22,.17],['#b8743a',.11,.1,0,.15,.22,.17]].forEach(p=>part(kur2,...p));for(const z of[-.11,.11]){for(const x of[-.09,.09])part(kur2,'#fff',x,.84,z,.07,.08,.02);part(kur2,'#fff',0,.7,z,.18,.04,.02);part(kur2,'#e3261a',0,.46,z*.9,.07,.07,.02);part(kur2,'#3fae4a',0,.32,z*.9,.07,.07,.02)}kur2.scale.setScalar(1.25);ng.add(kur2)}
const sekK=[];for(let i=0;i<8;i++){const m=new T.Group(),c=['#ff5fa0','#35c7e8','#ffd23d','#8be04a'][i%4];part(m,c,0,0,0,.34,.34,.34);part(m,'#fff',-.27,0,0,.16,.24,.1);part(m,'#fff',.27,0,0,.16,.24,.1);ng.add(m);sekK.push(m)}
const dgm=new T.Group();part(dgm,'#565a66',0,.08,0,.86,.16,.86);const dgB=part(dgm,new T.MeshBasicMaterial({color:lin('#ff2a2a')}),0,.24,0,.56,.22,.56);ng.add(dgm);
const isin=part(ng,new T.MeshBasicMaterial({color:lin('#ffe98a'),transparent:true,opacity:.8,depthWrite:false}),0,0,0,.3,.3,1);isin.visible=false;
/* ışıklar, ay, kuzey ışıkları, kar, uzaktaki çamlar */
const lmb=[];let karP,yldz,kuz=[];{const L=[],cz=(a,b,s,n)=>{for(let i=0;i<=n;i++){const t=i/n;L.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(t*Math.PI)*s,a[2]+(b[2]-a[2])*t])}};
 for(let i=0;i<90;i++){const y=2.4+i/90*12.6,t=(y-2)%5,r=5.6-(y-2)*.36+(t<2?.7:t>3?-.5:0),a=i*.62;L.push([10+Math.cos(a)*r,GY+y,20+Math.sin(a)*r])}
 cz([17.5,GY+5.3,31.5],[31.5,GY+5.3,31.5],1,20);cz([33.4,GY+5,22],[33.4,GY+5,31],.4,9);cz([33.4,GY+5,31.2],[43.6,GY+5,31.2],.5,11);
 const RN=['#ff3b3b','#ffd23d','#3fd96a','#3fb4ff','#ff6ac1'];for(let k=0;k<5;k++){const l=L.filter((_,i)=>i%5===k),M=new T.MeshBasicMaterial({color:lin(RN[k])}),m=new T.InstancedMesh(cubeG,M,l.length),o=new T.Object3D();l.forEach((p,i)=>{o.position.set(...p);o.scale.setScalar(.3);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.frustumCulled=false;ng.add(m);lmb.push({M,c:lin(RN[k])})}
 const y=new T.MeshBasicMaterial({color:lin('#ffe04a')}),yg=new T.Group();for(let i=0;i<4;i++)part(yg,y,0,0,0,.6,2.6,.5).rotation.z=i*Math.PI/4;yg.position.set(10,GY+17.2,20);ng.add(yg);yldz=yg;
 const T2=[],r=()=>rnd();for(let i=0;i<190;i++){const a=i*2.4,q=36+r()*46,x=24+Math.cos(a)*q,z=24+Math.sin(a)*q,s=.8+r()*.9;if(Math.max(Math.abs(x-24),Math.abs(z-24))<27)continue;T2.push(['#6b4326',x,7+s,z,.9*s,2*s,.9*s],['#23703c',x,7+3*s,z,4*s,1.8*s,4*s],['#f1f7ff',x,7+4*s,z,3.4*s,.4*s,3.4*s],['#2a7c45',x,7+4.9*s,z,2.6*s,1.6*s,2.6*s],['#f1f7ff',x,7+6.1*s,z,1.5*s,1.2*s,1.5*s])}
 const dg=[[-40,-60,34],[10,-78,44],[62,-62,36],[96,-10,30],[-58,0,30],[-40,70,26],[80,66,26]];dg.forEach(([x,z,h])=>{for(let k=0;k<6;k++)T2.push([k>2?'#eef5ff':k>1?'#a9bddb':'#7f94ba',x,7+h*(k+.5)/6-3,z,h*(1.5-k*.24),h/6+.1,h*(1.5-k*.24)])});
 const m=new T.InstancedMesh(cubeG,new T.MeshLambertMaterial(),T2.length),o=new T.Object3D();T2.forEach(([c,x,y,z,a,b,d],i)=>{o.position.set(x,y,z);o.scale.set(a,b,d);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,lin(c))});m.frustumCulled=false;ng.add(m);
 for(const[x,z,a,b]of[[24,-76,300,152],[24,124,300,152],[-76,24,152,48],[124,24,152,48]])part(ng,'#c3d2e6',x,6.4,z,a,1,b);
 const ay=new T.Mesh(new T.CircleGeometry(7,24),new T.MeshBasicMaterial({color:lin('#fff6cf'),fog:false}));ay.position.set(62,60,-92);ay.lookAt(24,8,30);ng.add(ay);
 for(let i=0;i<3;i++){const g=new T.PlaneGeometry(170,26,28,1),p=g.attributes.position;for(let j=0;j<p.count;j++)p.setZ(j,Math.sin(p.getX(j)*.07+i*2)*9);const c=[];for(let j=0;j<p.count;j++){const u=p.getY(j)<0?.75:0;c.push(u*[.2,.15,.6][i],u*[1,.8,.4][i],u*[.6,1,1][i])}g.setAttribute('color',new T.Float32BufferAttribute(c,3));const q=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.6,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false,fog:false}));q.position.set(-10+i*30,50+i*9,-95-i*4);q.renderOrder=-1;ng.add(q);kuz.push(q)}
 const kp=[];for(let i=0;i<700;i++)kp.push((r()-.5)*44,r()*22,(r()-.5)*44);const kG=new T.BufferGeometry();kG.setAttribute('position',new T.Float32BufferAttribute(kp,3));karP=new T.Points(kG,new T.PointsMaterial({color:0xffffff,size:.17,transparent:true,opacity:.9,depthWrite:false}));karP.frustumCulled=false;ng.add(karP)}
/* iki kardan adam */for(const[x,z]of[[19.5,29],[35.5,36]]){const g=new T.Group();[['#fff',0,.55,0,1.2,1.1,1.2],['#fff',0,1.4,0,.9,.8,.9],['#fff',0,2.05,0,.66,.6,.66],['#ff8a1f',0,2.05,.46,.12,.12,.4],['#23232b',-.16,2.2,.34,.1,.1,.04],['#23232b',.16,2.2,.34,.1,.1,.04],['#d8202a',0,1.78,0,.76,.16,.76],['#d8202a',.25,1.5,.44,.18,.5,.1],['#23232b',0,2.42,0,.8,.1,.8],['#23232b',0,2.7,0,.52,.5,.52]].forEach(p=>part(g,...p));g.position.set(x,GY,z);ng.add(g)}

let K={x:KX+.5,z:KZ+.5,y:GY,vy:0,s:5.4,ss:5.4,t:1,al:0,diz:0},kt3=0,kt4=0,toplar=[],atis=[],yerH=[],kosu=null,kosT=0,kir=0,ucK=null,girK=0,oyn=false,bekleK=0,sirada=-1;
const kalkan=()=>NL().k&&NL().f<3,golge=[];for(let i=0;i<3;i++){const m=new T.Mesh(new T.CircleGeometry(1,20),new T.MeshBasicMaterial({color:lin('#3a5a9a'),transparent:true,opacity:.5,depthWrite:false}));m.rotation.x=-Math.PI/2;m.visible=false;ng.add(m);const t=part(ng,'#ffffff',0,0,0,.9,.9,.9);t.visible=false;golge.push({m,t})}
const kBoy=()=>[5.4,4.5,3.6,1.05][NL().f];
function kurabiyeKoy(){const L=TAHTA[Math.min(2,NL().f)].m;for(let z=0;z<6;z++)for(let x=0;x<6;x++){if(L[z][x]==='S')kur2.p={x,z};if(L[z][x]==='B')dgm.position.set(TX+x+.5,GY,TZ+z+.5)}sekK.forEach(m=>m.a=0);let n=0;if(kalkan())for(let z=0;z<6;z++)for(let x=0;x<6;x++)if(L[z][x]==='s'){const m=sekK[n++];m.a=1;m.x=x;m.z=z;m.position.set(TX+x+.5,GY+.35,TZ+z+.5)}kur2.position.set(TX+kur2.p.x+.5,GY,TZ+kur2.p.z+.5);kur2.rotation.y=0;kur2.d=0}
function tahtaKur(){const L=TAHTA[Math.min(2,NL().f)].m,e=D.e;for(let z=0;z<6;z++)for(let x=0;x<6;x++){const b=kalkan()&&L[z][x]==='#'?BUZK:AIR;if(W[id(TX+x,GY,TZ+z)]!==b){set(TX+x,GY,TZ+z,b)}delete e[id(TX+x,GY,TZ+z)]}G0=W.slice();for(const i in D.e)if(D.x[i]!==undefined)G0[i]=D.x[i];kurabiyeKoy()}
function nSkor(){const n=kurtulan(),l=NL();$('#gol div').innerHTML=`Hediye <b>${n}</b>/7`;$('#gol span').innerHTML=Array.from({length:7},(_,i)=>`<i class="${i<n?'v':''}"></i>`).join('');$('#gol small').innerHTML=l.f>2?'Noel kurtuldu!':kalkan()?'Kalkanı kır':`Kralın canı <u>${'<s></s>'.repeat(l.hp)}</u>`;$('#kodn').classList.toggle('on',!!kalkan()&&!ucK)}
const nGorev=()=>{const l=NL();return l.f>2?yerH.length?'Hediyelere dokun ve aç!':'Noel kurtuldu! Yeniden oynamak için Noel Baba’ya dokun.':yerH.length?'Önce hediyelere dokun ve aç! Sonra kurabiye düğmesine bas.':kalkan()?['Kurabiye adam kalkanı kırabilir! Kurabiye düğmesine dokun.','Kral yeni kalkan yaptı! Kurabiye düğmesine dokun.','Son kalkan! Kurabiye düğmesine dokun.'][l.f]:'Kalkan kırıldı! Krala dokun ve bom at. Sonra kırmızı düğmeye bas!'};
function noelKur(){if(oyn)oynaAc(false);const l=NL();toplar=[];atis=[];kosu=null;kir=0;ucK=null;girK=0;for(const h of yerH)ng.remove(h.g);yerH=[];K={x:KX+.5,z:KZ+.5,y:GY,vy:0,s:kBoy(),ss:kBoy(),t:1,al:0,diz:0};if(l.f<3){l.hp=l.k?3:l.hp}tahtaKur();for(let i=l.ac;i<kurtulan();i++)hediyeYere(i);kz.position.set(KZ0[0],GY,KZ0[1]);kz.rotation.set(0,KZ0[2],0);kYuz();nSkor()}
function kYuz(){const f=NL().f,n=kurtulan();kH.forEach((g,i)=>g.visible=i>=n);kzB.forEach((g,i)=>g.visible=i<NL().ac);const iyi=f>2;kTac.visible=!iyi;kSap.visible=iyi;kKas.forEach((k,i)=>k.rotation.z=(i?1:-1)*(iyi?-.15:.35));kAgiz[0].scale.set(iyi?.24:.34,iyi?.06:.1,.03);kAgiz[1].visible=kAgiz[2].visible=!iyi}
/* kurtulan hediye ağacın önüne düşer; çocuk dokununca ya da yanına gidince açılır */
const HY=[[18.5,31.5],[21.5,32.5],[17,30],[27.5,31.8],[19,38.5],[29.5,37.5],[24.5,32.6]];
function hediyeYere(i,from){const[a,b]=PR[i],g=paket(a,b,1.05),[x,z]=HY[i];ng.add(g);yerH.push({i,g,x,z,a:from?0:1,f:from||[x,GY,z],s:.9+Math.random()*.5});if(!from)g.position.set(x,GY,z)}
function hediyeAc(h){if(h.a<1||h.ac)return;yerH.splice(yerH.indexOf(h),1);ng.remove(h.g);const l=NL();l.ac++;dirty=true;const bom=h.i%2===1,son=l.ac===7;burst(h.x,GY+1,h.z,[...PR[h.i],'#fff'],46,1.7);[523,659,784,1047].forEach((f,i)=>KK.tone(f,.16,'square',.06,i*.07));for(let i=0;i<8;i++)bit(h.x,GY+1,h.z,bom?'#e8482c':'#35d6ff',[(Math.random()-.5)*3,6+Math.random()*3,(Math.random()-.5)*3],1.3,.3);
 if(bom){D.bm+=5;stok()}else D.g+=5;gem();kYuz();KK.say(bom?'Hediyeden beş bom çıktı!':'Hediyeden beş kristal çıktı!');if(son)odul();else if(!yerH.length)setTimeout(()=>on&&noel()&&!yerH.length&&!kosu&&quest(),2600)}
/* son ödül: şapka, geyik arkadaş, sonra kızakla köyün üstünde uçuş */
function odul(){const l=NL(),ilk=!l.b;if(ilk)l.bl=1;l.b=(l.b||0)+1;D.g+=ilk?25:10;KK.S.own.noel=1;KK.S.own.geyik=1;KK.S.on.bas='noel';KK.S.on.dost='geyik';KK.save();dirty=true;store();gem();setTimeout(()=>{if(!on||!noel())return;hero();burst(F.x,F.y+1.6,F.z,['#d8202a','#fff','#ffd23d'],60,1.6);KK.say('Ho ho ho! Noel şapkası ve geyik arkadaş artık senin! '+(ilk?'Yirmi beş':'On')+' kristal de hediyem!');jing()},1700);setTimeout(()=>{if(on&&noel()&&!ucK){KK.say('Haydi kızağa! Köyün üstünde uçuyoruz!');ucK={t:0,p:0};nSkor();jing()}},8200)}
/* Jingle Bells, telifi bitmiş 1857 ezgisi */
const jing=()=>[[659,0],[659,.2],[659,.4],[659,.8],[659,1],[659,1.2],[659,1.6],[784,1.8],[523,2],[587,2.3],[659,2.4]].forEach(([f,t])=>{KK.tone(f,.17,'triangle',.13,t);KK.tone(f*2,.12,'sine',.05,t)});
/* oklar: her dokunuşta kurabiye adam o yöne duvara kadar kayar. Yanlış yol yoktur, yalnız seker; bekleyene doğru ok yanar */
const YON=[[0,-1],[1,0],[0,1],[-1,0]],acikK=(x,z)=>{const c=(TAHTA[Math.min(2,NL().f)].m[z]||'')[x];return c&&c!=='#'?c:0};
function kay(p,d){let{x,z}=p;const y=[];while(acikK(x+YON[d][0],z+YON[d][1])){x+=YON[d][0];z+=YON[d][1];y.push([x,z]);if(acikK(x,z)==='B')break}return{x,z,y}}
/* düğmeye giden en kısa yolun ilk oku */
function ipucu(){const q=[[kur2.p,-1]],g=new Set();while(q.length){const[p,i]=q.shift();if(acikK(p.x,p.z)==='B')return i;const k=p.x+','+p.z;if(g.has(k))continue;g.add(k);for(let d=0;d<4;d++){const n=kay(p,d);if(n.y.length)q.push([n,i<0?d:i])}}return-1}
const yak=d=>hud.querySelectorAll('#okl [data-d]').forEach(b=>b.classList.toggle('yan',+b.dataset.d===d));
function oynaAc(v){if(v&&(!kalkan()||ucK||oyn||kir))return;oyn=v;hud.classList.toggle('oyn',v);joy.x=joy.y=0;yak(-1);kosu=null;sirada=-1;if(v){kurabiyeKoy();bekleK=NL().f?3.5:1.2;if(!NL().f)KK.say('Oka dokun! Kurabiye adam kırmızı düğmeye kaysın!');else KK.say('Oklarla kaydır! Kırmızı düğmeye bas!')}else{cam.clearViewOffset();cam.updateProjectionMatrix()}}
function okBas(d){if(!oyn||kir)return;if(kosu){sirada=d;return}yak(-1);bekleK=4;const n=kay(kur2.p,d);kur2.d=d;if(!n.y.length){kur2.sek=1;kur2.sy=d;KK.tone(190,.12,'triangle',.12);bekleK=.25;return}kosu={y:n.y,n:0};KK.tone(420,.18,'sine',.12);KK.tone(760,.16,'sine',.08,.06)}
$('#okl').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-d]');if(b)okBas(+b.dataset.d)});
addEventListener('keydown',e=>{const d=['arrowup','arrowright','arrowdown','arrowleft'].indexOf(e.key.toLowerCase());if(oyn&&d>=0&&!e.repeat){keys[e.key.toLowerCase()]=0;okBas(d)}});
function kosTick(dt){/* yüzü hep çocuğa dönük: tepeden bakınca geriye yatar, kayarken yana eğilir */kur2.rotation.x+=((oyn?-.8:0)-kur2.rotation.x)*Math.min(1,dt*8);kur2.rotation.z+=((kosu?[0,-.35,0,.35][kur2.d]:0)-kur2.rotation.z)*Math.min(1,dt*14);kur2.sek=Math.max(0,(kur2.sek||0)-dt*4);const p=kur2.position,g=kur2.sek?Math.sin(kur2.sek*Math.PI)*.3:0;
 if(!kosu){p.set(TX+kur2.p.x+.5+(g?YON[kur2.sy][0]*g:0),GY+Math.abs(Math.sin(clock*4))*.08+g*.4,TZ+kur2.p.z+.5+(g?YON[kur2.sy][1]*g:0));if(oyn&&!kir){bekleK-=dt;if(bekleK<0){bekleK=1e9;yak(ipucu())}}return}
 let y=dt*8;while(kosu&&y>0){const[x,z]=kosu.y[kosu.n],X=TX+x+.5,Z=TZ+z+.5,l=Math.hypot(X-p.x,Z-p.z),s=Math.min(l,y);if(l>1e-4){p.x+=(X-p.x)/l*s;p.z+=(Z-p.z)/l*s}y-=s;p.y=GY;if(s<l)break;
  const k=sekK.find(m=>m.a&&m.x===x&&m.z===z);if(k){k.a=0;KK.tone(700+kosu.n*110,.09,'square',.05);burst(X,GY+.6,Z,['#ff5fa0','#ffd23d','#35c7e8'],8,.6)}
  kur2.p={x,z};if(++kosu.n>=kosu.y.length){kosu=null;burst(X,GY+.1,Z,['#fff','#cdeeff'],8,.6);if(acikK(x,z)==='B'){oynaAc(false);kir=.01;KK.say('Başardın! Kalkan kırılıyor!');KK.tone(523,.2,'square',.07);KK.tone(784,.3,'square',.07,.15)}else if(sirada>=0){const d=sirada;sirada=-1;okBas(d)}}}}
/* krala dokununca bom, dibine doğru uçar */
function bomAt(){if(kalkan()){KK.tone(1200,.2,'sine',.1);kub.vur=1;KK.say('Buz kalkanı bomu geri iter! Önce kurabiye düğmesine dokun.');return}if(NL().f>2||yerH.some(h=>h.a<1)){K.vy=6;KK.tone(420,.2,'triangle',.1);return}
 const a0=Math.atan2(F.x-K.x,F.z-K.z),r=K.ss/2+.9;let at=null;for(const q of[0,.45,-.45,.9,-.9,1.4,-1.4,2,-2]){const x=Math.floor(K.x+Math.sin(a0+q)*r),z=Math.floor(K.z+Math.cos(a0+q)*r);if(inb(x,z)&&!solid(x,GY,z)&&!atis.some(b=>b.x===x&&b.z===z)&&!over(x,GY,z)){at=[x,z];break}}if(!at||!harca(0))return;const g=new T.Mesh(cubeG,mat('#e8482c'));g.scale.setScalar(.8);ng.add(g);atis.push({g,x:at[0],z:at[1],f:[F.x,F.y+1.2,F.z],t:0});KK.tone(500,.2,'sine',.1);stat('put')}
function kralVur(x,y,z,r){const l=NL();if(l.f>2)return;const d=Math.hypot(x+.5-K.x,z+.5-K.z);if(d>r+K.ss/2+.6)return;if(kalkan()){kub.vur=1;return}if(l.hp<=0)return;l.hp--;dirty=true;K.vy=7;K.al=1;burst(K.x,K.y+K.ss*.6,K.z,['#ff4f8f','#ff9ec4','#fff'],34,2);KK.tone(170,.25,'square',.08);KK.tone(120,.3,'square',.07,.1);nSkor();if(l.hp>0){if(l.hp===1)KK.say('Çok az kaldı! Bir bom daha!');return}
 const n0=kurtulan();l.f++;l.hp=3;l.k=l.f<3?1:0;const n1=kurtulan();for(let i=n0;i<n1;i++)hediyeYere(i,[K.x,K.y+K.ss*.7,K.z]);K.ss=kBoy();for(const b of golge)b.a=0;for(const b of[...bombs]){set(...pos(b),AIR);bombs.delete(b)}fuses.length=0;showDet();kYuz();tahtaKur();nSkor();burst(K.x,K.y+2,K.z,['#ff4f8f','#ffcf2e','#fff','#8fe0ff'],110,3);[523,659,784,1047,1319].forEach((f,i)=>KK.tone(f,.2,'square',.06,.1+i*.1));
 if(l.f>2){for(let i=0;i<10;i++)setTimeout(()=>on&&noel()&&rocket(KX+(Math.random()-.5)*16,GY+4,KZ+6+(Math.random()-.5)*8),i*330);KK.say('Kralı yendin! Kral küçücük kaldı. Özür diliyor, artık senin arkadaşın! Haydi hediyeleri aç!')}else KK.say(['','İki hediye kurtuldu!','İki hediye daha kurtuldu!'][l.f]+' Kral küçüldü. Koş, hediyeleri aç!')}
function noelTap(v){const o=cam.position,vs=(x,y,z,r)=>{const c=new T.Vector3(x,y,z).sub(o),l=c.dot(v);return l>0&&c.addScaledVector(v,-l).length()<r?l:0};
 for(const h of yerH)if(vs(h.g.position.x,h.g.position.y+.6,h.g.position.z,1.1)){hediyeAc(h);return true}
 if(vs(NBX,GY+1.4,NBZ,1.5)){KK.tone(300,.2,'triangle',.1);if(NL().f>2&&NL().ac>6){const{b,bl}=NL();D.nl={f:0,hp:3,k:1,ac:0,b,bl};dirty=true;noelKur();KK.say('Eyvah! Kral yine acıktı ve hediyeleri yuttu! '+nGorev())}else KK.say('Ho ho ho! '+nGorev());return true}
 const r=kalkan()?K.ss*.92:K.ss*.72,k=vs(K.x,K.y+K.ss/2,K.z,r);if(k&&TL[tool][0]===BOM){bomAt();return true}
 if(kalkan()){const t=(GY-o.y)/v.y,x=o.x+v.x*t,z=o.z+v.z*t;if(v.y<0&&x>TX-1&&x<TX+7&&z>TZ-1&&z<TZ+7){oynaAc(true);return true}}return false}
function noelTick(dt){const l=NL(),kod=oyn;if(kod){joy.x=joy.y=0}night=false;clock=Math.min(clock,60);if(girK>0&&!document.querySelector('.dlg.on')){girK-=dt;if(girK<=0||Math.hypot(joy.x,joy.y)>.3){girK=0;quest()}}
 kosTick(dt);if(kir>0){kir+=dt;if(kir>1.3){kir=0;l.k=0;l.hp=3;dirty=true;burst(K.x,K.y+3,K.z,['#8fe0ff','#fff','#c9f2ff'],140,3.4);[1800,1400,2100,1100].forEach((f,i)=>KK.tone(f,.18,'triangle',.1,i*.05));shake=.7;tahtaKur();nSkor();K.diz=1;setTimeout(()=>on&&noel()&&quest(),900)}}
 /* kral: kalkan içinde zıplar; kalkansızken sersem, oyuncuya kar topu atar */
 K.t-=dt;K.s+=(K.ss-K.s)*Math.min(1,dt*4);K.al=Math.max(0,K.al-dt*1.6);const bekle=bombs.size||fuses.length||atis.length;if(K.t<0&&K.y<=GY){K.t=l.f>2?.9:kalkan()?1.5:1.9;K.vy=l.f>2?5:6.5;K.h=0;if(!bekle&&!kalkan()&&l.f<3||l.f>2){const a=l.f>2?Math.atan2(F.x-K.x,F.z-K.z):Math.random()*6.28;K.hx=Math.sin(a);K.hz=Math.cos(a);K.h=l.f>2?(Math.hypot(F.x-K.x,F.z-K.z)>4?3.4:0):1.6}}
 if(K.y>GY||K.vy>0){K.vy-=18*dt;K.y+=K.vy*dt;if(K.h){const x=K.x+K.hx*K.h*dt,z=K.z+K.hz*K.h*dt;if(l.f>2?x>3&&z>3&&x<45&&z<45&&!solid(Math.floor(x),GY,Math.floor(z)):Math.hypot(x-KX-.5,z-KZ-.5)<3){K.x=x;K.z=z}}if(K.y<=GY){K.y=GY;K.vy=0;K.yas=1;if(l.f<3){KK.tone(70,.18,'sine',.12);if(Math.hypot(F.x-K.x,F.z-K.z)<14)shake=Math.max(shake,.12);burst(K.x,GY+.2,K.z,['#fff'],8,1.4)}}}K.yas=Math.max(0,(K.yas||0)-dt*3);if(kalkan()){K.x+=(KX+.5-K.x)*dt*2;K.z+=(KZ+.5-K.z)*dt*2}
 /* krala çarpınca geri sek */if(!ucK&&l.f<3){const R0=kalkan()?K.ss*.95:K.s/2+.3,d=Math.hypot(F.x-K.x,F.z-K.z);if(d<R0&&F.y<GY+K.s){const q=(R0-d+.05)/(d||1),x=F.x+(F.x-K.x)*q,z=F.z+(F.z-K.z)*q;if(free(x,F.y,z)){F.x=x;F.z=z}}}
 if(l.f<3&&!kalkan()&&!kod&&!yerH.length){kt3+=dt;if(kt3>3.4&&Math.hypot(F.x-K.x,F.z-K.z)<18){kt3=0;const b=golge.find(b=>!b.a);if(b){b.a=1;b.t0=0;b.f=[K.x,K.y+K.s,K.z];b.to=[F.x+(Math.random()-.5)*1.6,F.z+(Math.random()-.5)*1.6];KK.tone(260,.25,'sine',.08)}}}
 for(const b of golge){b.m.visible=b.t.visible=!!b.a;if(!b.a)continue;b.t0+=dt/1.5;const k=Math.min(1,b.t0);b.m.position.set(b.to[0],GY+.04,b.to[1]);b.m.scale.setScalar(.4+k*.8);b.t.position.set(b.f[0]+(b.to[0]-b.f[0])*k,b.f[1]+(GY+.4-b.f[1])*k+Math.sin(k*Math.PI)*5,b.f[2]+(b.to[1]-b.f[2])*k);b.t.rotation.x+=dt*6;if(k>=1){b.a=0;burst(b.to[0],GY+.4,b.to[1],['#fff','#dcefff'],30,1.6);KK.tone(120,.12,'triangle',.12);if(Math.hypot(F.x-b.to[0],F.z-b.to[1])<1.35&&F.y<GY+1.6){F.vy=7;KK.tone(520,.15,'triangle',.1);if(!kt4&&!bekle){kt4=1;KK.say('Kar topu! Gölgeyi görünce kaç!')}}}}
 for(const b of[...atis]){b.t+=dt/.55;const k=Math.min(1,b.t);b.g.position.set(b.f[0]+(b.x+.5-b.f[0])*k,b.f[1]+(GY+.5-b.f[1])*k+Math.sin(k*Math.PI)*3,b.f[2]+(b.z+.5-b.f[2])*k);b.g.rotation.x=k*6.28;if(k>=1){ng.remove(b.g);atis.splice(atis.indexOf(b),1);if(!place(b.x,GY,b.z,BOM)){D.bm++;stok()}else{KK.tone(330,.08,'triangle',.12);if(bombs.size===1&&l.hp===3)KK.say('Şimdi kırmızı düğmeye bas! Ya da bir bom daha at.')}}}
 for(const h of[...yerH]){if(h.a<1){h.a=Math.min(1,h.a+dt/1.7);const k=h.a;h.g.position.set(h.f[0]+(h.x-h.f[0])*k,h.f[1]+(GY-h.f[1])*k+Math.sin(k*Math.PI)*9*h.s,h.f[2]+(h.z-h.f[2])*k);h.g.rotation.y+=dt*5;if(k>=1){burst(h.x,GY+.3,h.z,['#fff'],14);KK.tone(500+h.i*60,.1,'triangle',.1)}}else{h.g.position.y=GY+Math.abs(Math.sin(clock*3+h.i))*.25;h.g.rotation.y+=dt;if(Math.hypot(F.x-h.x,F.z-h.z)<1.2)hediyeAc(h)}}
 if(ucK)kizakUc(dt)}
/* kızak uçuşu: köyün üstünde iki tur, çocuk içinde; bacalara hediye yağar */
const yol=t=>{const a=Math.PI*.75+t*Math.PI*4,k=Math.min(1,t*5,(1-t)*5),e=k*k*(3-2*k),r=20-Math.sin(a*2)*3;return[(24.5+Math.cos(a)*r)*e+KZ0[0]*(1-e),GY+e*(17+Math.sin(t*19)*2.4),(24+Math.sin(a)*r)*e+KZ0[1]*(1-e)]};
function kizakUc(dt){ucK.t+=dt/24;const t=Math.min(1,ucK.t),p=yol(t),q=yol(Math.min(1,t+.012));kz.position.set(...p);const dx=q[0]-p[0],dz=q[2]-p[2],dy=q[1]-p[1],l=Math.hypot(dx,dz);if(l>.02){const y=Math.atan2(-dx,-dz);kz.rotation.y+=Math.atan2(Math.sin(y-kz.rotation.y),Math.cos(y-kz.rotation.y))*Math.min(1,dt*4);kz.rotation.x+=(Math.atan2(dy,l)*.7-kz.rotation.x)*Math.min(1,dt*3)}
 const s=Math.sin(kz.rotation.y),c=Math.cos(kz.rotation.y);F.x=p[0]-c*.38;F.y=p[1]+1.15;F.z=p[2]+s*.38;F.vy=0;F.face=kz.rotation.y;bit(p[0]+s*2,p[1]+.3,p[2]+c*2,Math.random()<.5?'#ffd23d':'#fff',[(Math.random()-.5),-.4,(Math.random()-.5)],1.1,.16,1);
 ucK.p-=dt;if(ucK.p<0&&t>.1&&t<.9){ucK.p=1.05;const r=PR[Math.floor(Math.random()*7)];for(let i=0;i<3;i++)bit(p[0],p[1]-.3,p[2],r[0],[(Math.random()-.5)*2,1,(Math.random()-.5)*2],2.6,.55,7);KK.tone(1500,.1,'sine',.06);KK.tone(1900,.12,'sine',.05,.08);if(Math.random()<.55)rocket(p[0]+(Math.random()-.5)*14,p[1]-6,p[2]+(Math.random()-.5)*14)}
 if(t>=1){ucK=null;kz.position.set(KZ0[0],GY,KZ0[1]);kz.rotation.set(0,KZ0[2],0);F.x=20.5;F.z=38;F.y=GY+.05;F.yaw=0;F.pitch=.2;nSkor();KK.say('Bütün hediyeler yerine ulaştı! Mutlu yıllar!');jing();setTimeout(altin,3800)}}
/* altın bilet: ilk zaferden sonra çıkar, çocuk annesine gösterir. Gösterdim denene kadar kaybolmaz */
function altin(){if(on&&noel()&&NL().bl===1)KK.bilet(()=>{NL().bl=2;dirty=true;store();quest()})}
function drawNoel(dt){const l=NL(),t=clock+girK*0;ng.t=(ng.t||0)+dt;const u=ng.t,kod=oyn;
 const sq=1-(K.yas||0)*.16*Math.cos((K.yas||0)*9)+Math.sin(u*3)*.015;kg.position.set(K.x,K.y,K.z);kg.scale.set(K.s*(2-sq),K.s*sq,K.s*(2-sq));kg.rotation.y=girK>5?0:Math.atan2(F.x-K.x,F.z-K.z)+(K.diz&&!kalkan()&&l.f<3?Math.sin(u*2.4)*.25:0);kM.emissive.setRGB(.27+K.al*.7,.01+K.al*.4,.06+K.al*.4);
 kub.visible=!!kalkan();if(kub.visible){kub.vur=Math.max(0,(kub.vur||0)-dt*2);const s=K.ss*.98+(kir?Math.sin(u*60)*.12:0)+kub.vur*.3;kub.position.set(K.x,GY+K.ss*.42,K.z);kub.scale.setScalar(s);kub.rotation.y=u*.2;kub.material.opacity=.27+kub.vur*.4+(kir?.3:0)}
 yild.forEach((m,i)=>{m.visible=!kalkan()&&l.f<3;const a=u*3+i*1.57;m.position.set(K.x+Math.cos(a)*K.s*.55,K.y+K.s*1.42,K.z+Math.sin(a)*K.s*.55);m.rotation.y=a*2;m.rotation.z=.78});
 isin.visible=kir>0;if(kir>0){const A=dgm.position,y=GY+2;isin.position.set((A.x+K.x)/2,y,(A.z+K.z)/2);isin.lookAt(K.x,GY+3,K.z);isin.scale.set(.35,.35,Math.hypot(A.x-K.x,A.z-K.z))}
 kur2.visible=dgm.visible=!!kalkan()||kir>0;sekK.forEach((m,i)=>{m.visible=!!m.a&&kalkan();m.rotation.y=u*2+i});dgB.position.y=kir>0?.16:.24+Math.sin(u*5)*.02;
 nb.visible=true;hud.classList.toggle('kiz',!!ucK);if(pet)pet.visible=!ucK;if(ucK){const s=Math.sin(kz.rotation.y),c=Math.cos(kz.rotation.y);nb.position.set(kz.position.x+c*.42,kz.position.y+.75,kz.position.z-s*.42);nb.rotation.y=kz.rotation.y+Math.PI;nb.scale.setScalar(1.15)}else{nb.scale.setScalar(1.75);nb.position.set(NBX,GY+Math.abs(Math.sin(u*2.2))*.06,NBZ);nb.rotation.y=girK>0?-.25:Math.atan2(F.x-NBX,F.z-NBZ)}nbKol.rotation.z=2.5+Math.sin(u*6)*.35;
 gyk.forEach((g,i)=>{g.bl.forEach((m,j)=>m.rotation.x=ucK?Math.sin(u*11+j*2+i)*.7:0);g.g.position.y=ucK?Math.sin(u*7+i)*.1:0});kzB.forEach((g,i)=>g.visible=i<l.ac);
 lmb.forEach((o,i)=>o.M.color.copy(o.c).multiplyScalar(.45+.75*(Math.sin(u*3+i*1.3)>0?1:.1)));yldz.rotation.y=u;kuz.forEach((m,i)=>{m.material.opacity=.45+Math.sin(u*.6+i*2)*.2;m.position.x=-10+i*30+Math.sin(u*.15+i)*14});
 {const p=karP.geometry.attributes.position;for(let i=0;i<p.count;i++){let y=p.getY(i)-dt*(1.6+i%5*.25);if(y<0)y+=22;p.setY(i,y);p.setX(i,p.getX(i)+Math.sin(u+i)*dt*.3)}p.needsUpdate=true;karP.position.set(cam.position.x,Math.max(GY-1,cam.position.y-9),cam.position.z)}
 if(Math.random()<dt*3)bit(41,GY+13.4,25,'#dfe6f0',[.4,1.2,0],2.2,.5,-.3);
 if(girK>0){const k=1-girK/11;if(k<.55){const a=-.7+k*2.2;cam.position.set(K.x+Math.sin(a)*(15-k*6),GY+4.5+k*2,K.z+Math.cos(a)*(15-k*6));cam.lookAt(K.x,GY+3,K.z)}else{const e=(k-.55)/.45;cam.position.set(NBX-2.4+e,GY+3.4,NBZ+7-e*1.5);cam.lookAt(NBX-.4,GY+1.9,NBZ)}}
 else if(ucK){const a=kz.rotation.y+2.5+Math.sin(ucK.t*9)*.5;cam.position.set(kz.position.x-Math.sin(a+Math.PI)*8.5,Math.max(GY+2,kz.position.y+3.6),kz.position.z-Math.cos(a+Math.PI)*8.5);cam.lookAt(kz.position.x,kz.position.y+1,kz.position.z)}
 else if(kir>0){cam.position.set(24,GY+11,38);cam.lookAt(24,GY+2,18)}
 else if(kod){const w=cam.aspect;{const W=box.clientWidth,h=box.clientHeight,yan=W>h;cam.setViewOffset(W,h,yan?W*.13:0,yan?0:h*.14,W,h)}const q=w<1?1.42:1;cam.position.set(TX+3,GY+8.6*q,TZ+3+4.6*q);cam.lookAt(TX+3,GY,TZ+3-.5)}
 cam.updateMatrixWorld()}
const tahtada=(x,z)=>x>=TX-1&&x<=TX+6&&z>=TZ-1&&z<=TZ+6,NSKY=lin('#2b4384'),NSOL=new T.Color(.86,.89,1);
let G0=new Uint8Array(0);
/* haritalar arası geçiş: her haritanın kazı, yapı ve konum kaydı ayrı durur */
const SIZE={dunya:48,stad:84,mal:72,noel:48};
function start(){kt=0;hist=[];sira=[];acik.clear();pk0=null;if(ucus&&ucus.h)ucus.h.forEach(h=>sg.remove(h.m));ucus=stad()&&D.k5>=KG?{t:-3.4}:null;N=SIZE[D.map];H=mal()?82:26;asn=null;para=false;fin=0;tanit=0;for(const k in chunks){chunks[k].forEach(m=>{sc.remove(m);m.geometry.dispose()});delete chunks[k]}fuses.length=casting.length=rockets.length=bits.length=0;night=false;clock=0;const s=stad(),ma=mal(),nl=noel(),u=s||ma||nl;reset();ng.visible=nl;hud.classList.toggle('nl',nl);sg.visible=s;mg.visible=ma;hud.classList.toggle('st',s);hud.classList.toggle('ml',ma);sc.fog.near=nl?46:ma?90:u?70:26;sc.fog.far=nl?150:ma?230:u?185:58;cam.far=ma?240:u?190:120;cam.updateProjectionMatrix();
 const p=D.p;if(p&&p.every(Number.isFinite)&&inb(p[0]|0,p[2]|0)){[F.x,F.y,F.z]=p;/* stadyum yenilenince eski yeri duvarda kalan oyuncu orta sahadan başlar */if(!free(F.x,F.y,F.z)&&(s||mal())){F.x=(s?CX:MX)+.5;F.z=s?CZ+4.5:MZ+17.5;F.y=GY+.01}else if(!free(F.x,F.y,F.z))F.y=topAt(F.x|0,F.z|0)+.01}else{F.x=(s?CX:ma?MX:N/2)+.5;F.z=s?CZ+4.5:ma?MZ+17.5:nl?37.5:N/2+4.5;F.y=u?GY+.01:topAt(F.x|0,F.z|0)+.01;F.yaw=F.face=0;F.pitch=s?.32:ma?.05:nl?.12:.5}F.vy=0;if(ma)asnBek=1;
 if(s){kur();people();ballAt(CX+.5,GY,CZ+.5);score();board.d()}if(ma)corekKur();if(nl)noelKur();px=F.x;pz=F.z;tools();planBak();base={...ST};
 (s?[['marti',34,70],['marti',50,70],['marti',38,69],['marti',60,70],['marti',43,73]]:nl?[]:ma?[['marti',18,28],['marti',18,40],['marti',19,58],['marti',6,60],['marti',30,48],['koyun',29,11],['koyun',33,13]]:[['koyun',20,20],['koyun',28,22],['koyun',19,27],['inek',29,27],['inek',22,17],['tavuk',26,20],['tavuk',22,24],['tavuk',30,30]]).forEach(([k,x,z])=>spawn(k,x+.5,topAt(x,z)+.1,z+.5));if(pet)pet.position.set(F.x+1,F.y,F.z+1)}
function travel(m){if(D.map===m)return;insaMod(false);hist=[];sira=[];if(mal()){para=bisk=false;$('#bis').classList.remove('on');if(asn){asn=null;F.y=GY+.05;F.z=MZ+14}if(fin){fin=0;ML().n++;ML().b=[]}}D.hz[D.map]={e:D.e,p:ucus&&ucus.t>=0?[CX+.5,GY+.01,CZ+4.5]:[F.x,F.y,F.z],x:D.x,pn:D.pn};const o=D.hz[m]||{e:{},p:null,x:{},pn:{}};delete D.hz[m];Object.assign(D,o,{map:m});dirty=true;start();gem()}

/* inşa modu: ev parçaları, eşyalar ve adım adım tamamlanan planlar. Eşyalar 64'ten başlar: 64 + tür*4 + yön */
const PEMBE=46,MOR=47,TUGLA=48,KIREMIT=54,GRIK=COL+2,es=(k,r=0)=>64+k*4+r;
const ESYA=[
 ['Kapı',[[51,0,0,.4,1,2,.6],[CAM_T,.25,1.2,.39,.75,1.7,.61],[COL+5,.8,.9,.34,.9,1.02,.66]]],['',[]],
 ['Yatak',[[PLANK,.04,0,-.98,.96,.28,.98],[33,.08,.28,-.9,.92,.46,.96],[PEMBE,.04,.3,-.35,.96,.54,.98],[33,.2,.46,-.85,.8,.62,-.45],[PLANK,.04,0,-1,.96,.9,-.9]]],['',[]],
 ['Masa',[[PLANK,.02,.62,.02,.98,.74,.98],[WOOD,.1,0,.1,.24,.62,.24],[WOOD,.76,0,.1,.9,.62,.24],[WOOD,.1,0,.76,.24,.62,.9],[WOOD,.76,0,.76,.9,.62,.9]]],
 ['Sandalye',[[PLANK,.2,.36,.2,.8,.46,.8],[PLANK,.2,.46,.2,.8,1,.3],[WOOD,.22,0,.22,.32,.36,.32],[WOOD,.68,0,.22,.78,.36,.32],[WOOD,.22,0,.68,.32,.36,.78],[WOOD,.68,0,.68,.78,.36,.78]]],
 ['Lamba',[[WOOD,.32,0,.32,.68,.08,.68],[WOOD,.45,.08,.45,.55,.8,.55],[ISIK,.24,.78,.24,.76,1.2,.76]]],
 ['Çiçek',[[COL,.24,0,.24,.3,.42,.3],[COL,.66,0,.4,.72,.54,.46],[COL,.38,0,.68,.44,.36,.74],[COL+1,.17,.42,.17,.37,.6,.37],[COL+5,.59,.54,.33,.79,.72,.53],[PEMBE,.31,.36,.61,.51,.54,.81]]],
 ['Çit',[[33,.06,0,.42,.22,.9,.58],[33,.42,0,.42,.58,.9,.58],[33,.78,0,.42,.94,.9,.58],[33,0,.3,.46,1,.42,.54],[33,0,.62,.46,1,.74,.54]]],
 ['Halı',[[COL+1,0,0,0,1,.05,1],[COL+5,.12,.05,.12,.88,.06,.88],[COL+1,.24,.06,.24,.76,.07,.76]]],
 ['Kitaplık',[[WOOD,0,0,.3,1,1,.45],[WOOD,0,0,.3,.08,1,.8],[WOOD,.92,0,.3,1,1,.8],[WOOD,0,0,.3,1,.08,.8],[WOOD,0,.46,.3,1,.54,.8],[WOOD,0,.92,.3,1,1,.8],...[COL+1,COL+4,COL+5,COL,MOR].map((c,i)=>[c,.1+i*.16,.08,.45,.24+i*.16,.4-i%2*.06,.74]),...[COL+3,PEMBE,33,COL+4,COL+1].map((c,i)=>[c,.1+i*.16,.54,.45,.24+i*.16,.82+i%2*.06,.74])]],
 ['Ocak',[[33,.02,0,.1,.98,.86,.98],[32,.02,.86,.1,.98,.9,.98],[32,.2,.16,.97,.8,.56,1],[COL+1,.2,.9,.25,.42,.92,.47],[COL+1,.58,.9,.55,.8,.92,.77],[COL+5,.2,.66,.97,.3,.76,1],[COL+5,.45,.66,.97,.55,.76,1]]],
 ['Televizyon',[[WOOD,.05,0,.3,.95,.3,.75],[32,.4,.3,.45,.6,.4,.6],[32,0,.4,.45,1,1.05,.6],[COL+4,.06,.46,.6,.94,.99,.62],[COL+5,.62,.72,.62,.82,.9,.63],[COL,.06,.46,.62,.94,.6,.63]]],
 ['Koltuk',[[MOR,0,.1,.1,1,.42,.95],[MOR,0,.42,.1,1,.95,.32],[MOR,0,.42,.32,.16,.62,.95],[MOR,.84,.42,.32,1,.62,.95],[COL+5,.3,.44,.32,.62,.74,.44]]],
 ['Ayıcık',[[COL+3,.3,0,.36,.7,.42,.64],[COL+3,.27,.4,.34,.73,.78,.68],[COL+3,.24,.72,.44,.38,.88,.56],[COL+3,.62,.72,.44,.76,.88,.56],[43,.4,.44,.68,.6,.6,.74],[32,.45,.54,.73,.55,.6,.76],[32,.34,.62,.67,.41,.7,.7],[32,.59,.62,.67,.66,.7,.7],[COL+3,.26,0,.6,.42,.16,.86],[COL+3,.58,0,.6,.74,.16,.86],[COL+1,.38,.34,.62,.62,.42,.7]]]];
const ACIK=[[51,.02,0,.42,.16,2,1.4],[COL+5,.16,.9,1.2,.22,1.02,1.3]],GEC=[0,1,7,9],EB=[0,2,4,5,13,6,9,7,10,11,12,14,8];
const acik=new Set(),don=(x,z,d)=>{for(;d--;)[x,z]=[-z,x];return[x,z]};
function esya(out,x,y,z,b){const k=b-64>>2,r=b-64&3;for(const[t,a0,b0,c0,a1,b1,c1]of k===0&&acik.has(id(x,y,z))?ACIK:ESYA[k][1]){const[p,q]=don(a0-.5,c0-.5,r),[u,v]=don(a1-.5,c1-.5,r),X=x+.5+Math.min(p,u),Z=z+.5+Math.min(q,v),w=Math.abs(p-u),l=Math.abs(q-v),o=out[t===ISIK?3:0];
  for(const[n,sh,cs]of FACES){const s=o.p.length/3;for(const c of cs){o.p.push(X+c[0]*w,y+b0+c[1]*(b1-b0),Z+c[2]*l);o.u.push((t%8+.02+c[3]*.96)/8,1-((t>>3)+1-(.02+c[4]*.96))/8);o.c.push(sh,sh,sh)}o.i.push(s,s+1,s+2,s+2,s+1,s+3)}}}
/* kapı iki küp yüksek, yatak iki küp uzundur: ikinci küpün yeri */
const esi=(x,y,z,b)=>{const k=b-64>>2,r=b-64&3;return k===0?[x,y+1,z]:k===1?[x,y-1,z]:k===2?[x+DX4[r],y,z+DZ4[r]]:k===3?[x-DX4[r],y,z-DZ4[r]]:null};

let insa=false,tab='plan',sil=false,malz=0,hist=[],batch=null,sira=[],gz=new Set(),gl=[],ps=0,gt=0,IK={};
const KUPLER=[[PLANK,'Tahta'],[33,'Beyaz'],[TUGLA,'Tuğla'],[GRIK,'Taş'],[WOOD,'Kütük'],[COL+1,'Kırmızı'],[PEMBE,'Pembe'],[MOR,'Mor'],[COL+5,'Sarı'],[COL,'Yeşil'],[COL+4,'Mavi'],[32,'Siyah'],[CAM,'Cam']];
const bak=()=>((Math.round(-F.yaw/(Math.PI/2))%4)+4)%4,kare=(r,f)=>{for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)f(a,b,Math.max(Math.abs(a),Math.abs(b)))};
/* parçalar: sağ +x, çocuğa doğru +z, dokunulan küp 0,0,0 */
const halka=(r,y,b,z0=0)=>{const l=[];for(;r>=0;r--,y++)kare(r,(a,c,e)=>{if(e===r)l.push([a,y,c+z0,b])});return l};
const oda=(m,ust)=>{const l=[],t=ust?1:0;kare(2,(a,c,e)=>{l.push([a,ust?0:-1,c,PLANK]);for(let y=0;y<3;y++)if(e===2){if(!ust&&!a&&c===2&&y<2){if(!y)l.push([0,0,2,es(0)],[0,1,2,es(1)]);continue}l.push([a,y+t,c,y===1&&(!a||!c)?CAM:m])}else l.push([a,y+t,c,0])});return l};
const duvar=(m,f)=>{const l=[];for(let y=0;y<3;y++)for(let a=-2;a<=2;a++){const b=f?f(a,y):m;if(b)l.push([a,y,0,b])}return l};
const PARCA=[['Oda',m=>oda(m||33)],['Çatı',m=>halka(3,0,m||KIREMIT)],['Duvar',m=>duvar(m||33)],['Pencere',m=>duvar(m||33,(a,y)=>y===1&&Math.abs(a)<2?CAM:m||33)],['Kapılı',m=>duvar(m||33,(a,y)=>!a&&y<2?es(y):m||33)],
 ['Kule',m=>{const l=[];for(let y=0;y<6;y++)kare(1,(a,c,e)=>l.push([a,y,c-1,y===3&&(!a)!==(!c)?CAM:m||GRIK]));return[...l,...halka(2,6,m===MOR?PEMBE:MOR,-1)]}],
 ['Merdiven',m=>{const l=[];for(let i=0;i<4;i++)for(let y=0;y<=i;y++)for(const a of[0,1])l.push([a,y,-i,m||PLANK]);return l}],
 ['Bahçe',()=>{const l=[];kare(3,(a,c,e)=>{if(e===3){if(a||c<3)l.push([a,0,c-3,es(8,Math.abs(a)===3&&Math.abs(c)<3?1:0)])}else if((a*3+c*5+40)%4===0)l.push([a,0,c-3,es(7,(a+c+8)%4)])});return l}]];
/* planlar: her adım bir tür iş. Çocuk hayalet küplere dokunur, küpler yerine oturur */
const PLAN=[
 {n:'Kulübe',r:4,s:['Zemini döşe','Duvarları ör','Kapıyı ve pencereleri tak','Çatıyı kapat','Eşyaları yerleştir'],f(p){kare(3,(a,c,e)=>{p(0,a,-1,c,PLANK);if(e===3)for(let y=0;y<3;y++){if(!a&&c===3&&y<2)p(2,0,y,3,es(y));else if(y===1&&(c===3?Math.abs(a)===2:Math.abs(a)===3?Math.abs(c)<2:Math.abs(a)<2))p(2,a,y,c,CAM);else p(1,a,y,c,Math.abs(a)===3&&Math.abs(c)===3?WOOD:33)}});p(0,0,-1,4,GRIK);halka(4,3,KIREMIT).forEach(([a,y,c,b])=>p(3,a,y,c,b));
  [[-2,-1,es(2)],[-2,-2,es(3)],[2,-2,es(4)],[1,-2,es(5,3)],[2,1,es(6)],[0,0,es(9)],[0,-1,es(9)],[-1,-2,es(14)],[-2,1,es(10,3)]].forEach(([a,c,b])=>p(4,a,0,c,b));for(const a of[-3,-2,-1,1,2,3])p(4,a,0,4,es(7,a&3))}},
 {n:'Şato',r:5,s:['Zemini döşe','Kuleleri yükselt','Duvarları ör','Kapıyı ve pencereleri tak','Kule tepelerini tak','Eşyaları yerleştir'],f(p){kare(4,(a,c)=>p(0,a,-1,c,(a+c)%2?33:PEMBE));for(const s of[-4,4])for(const t of[-4,4]){for(let y=0;y<6;y++)kare(1,(a,c,e)=>{if(e)p(1,s+a,y,t+c,PEMBE)});kare(1,(a,c)=>p(4,s+a,6,t+c,MOR));kare(1,(a,c)=>{if(!a||!c)p(4,s+a,7,t+c,MOR)});p(4,s,8,t,MOR);p(4,s,9,t,COL+5)}
  kare(4,(a,c,e)=>{if(e<4||Math.abs(a)>2&&Math.abs(c)>2)return;const u=Math.abs(a)===4?c:a;for(let y=0;y<5;y++){if(c===4&&!a&&y<2)p(3,0,y,4,es(y));else if(Math.abs(u)===1&&(y===1||y===2)&&!(c===4&&y===1))p(3,a,y,c,CAM);else if(y<4||u%2===0)p(2,a,y,c,33)}});
  [[0,-3,es(13)],[-1,-3,es(6)],[1,-3,es(6)],[0,-2,es(9)],[0,-1,es(9)],[0,0,es(9)],[0,1,es(9)],[0,2,es(9)],[-3,1,es(2)],[-3,0,es(3)],[3,1,es(10,1)],[3,0,es(14,1)]].forEach(([a,c,b])=>p(5,a,0,c,b));for(const a of[-2,-1,1,2])p(5,a,0,5,es(7,a&3))}},
 {n:'Ağaç ev',r:4,s:['Ağacın gövdesini dik','Tahta zemini döşe','Merdiveni ve çiti kur','Duvarları ör','Yapraktan çatı yap','Eşyaları yerleştir'],f(p){kare(1,(a,c)=>{for(let y=0;y<5;y++)p(0,a,y,c,WOOD)});kare(3,(a,c,e)=>{p(1,a,5,c,PLANK);if(e===3&&!(c===3&&(a===1||a===2)))p(2,a,6,c,es(8,Math.abs(a)===3&&Math.abs(c)<3?1:0));if(e===2)for(let y=6;y<9;y++){if(!a&&c===2&&y<8)p(3,0,y,2,es(y-6));else p(3,a,y,c,y===7&&(!a||!c)?CAM:Math.abs(a)===2&&Math.abs(c)===2?WOOD:COL+5)}});for(let i=0;i<5;i++)p(2,-3+i,i,4,PLANK);halka(3,9,LEAF).forEach(([a,y,c,b])=>p(4,a,y,c,b));
  [[-1,0,es(2)],[-1,-1,es(3)],[1,-1,es(6)],[1,0,es(14,1)],[0,0,es(9)]].forEach(([a,c,b])=>p(5,a,6,c,b));for(const a of[2,3,4])p(5,a,0,3,es(7,a&3))}},
 {n:'Kafe',r:4,s:['Zemini döşe','Duvarları ör','Camları ve kapıyı tak','Çatıyı kapat','Masaları yerleştir'],f(p){kare(4,(a,c)=>p(0,a,-1,c,(a+c)%2?33:COL+4));for(let a=-4;a<=4;a++)for(let c=-4;c<=1;c++){if(Math.abs(a)===4||c===-4||c===1)for(let y=0;y<3;y++){if(c===1&&!a&&y<2)p(2,0,y,1,es(y));else if(c===1&&Math.abs(a)<4&&y<2||Math.abs(a)===4&&y===1&&c>-4&&c<1)p(2,a,y,c,CAM);else p(1,a,y,c,TUGLA)}p(3,a,3,c,33)}for(let a=-4;a<=4;a++){p(3,a,3,2,a%2?33:COL+1);p(3,a,4,1,a%2?33:COL+1)}
  [[-2,-3,es(11)],[-1,-3,es(11)],[1,-3,es(10)],[2,-3,es(10)],[3,-3,es(6)],[-3,-3,es(6)],[2,-1,es(4)],[3,-1,es(5,3)],[-3,-1,es(13,1)],[-3,3,es(4)],[-2,3,es(5,1)],[3,3,es(4)],[2,3,es(5,3)],[-1,2,es(7)],[1,2,es(7,1)]].forEach(([a,c,b])=>p(4,a,0,c,b))}}];
/* 5. sandalye yönleri: sırtı masadan uzak durur */
const planYap=k=>{const m=new Map();PLAN[k].f((s,x,y,z,b)=>m.set(x+','+y+','+z,[s,x,y,z,b]));return[...m.values()]};
const cevir=(X,g,Z,d,x,y,z,b)=>{const[a,c]=don(x,z,d);return[X+a,g+y,Z+c,b>=64?b-(b&3)+((b&3)+d&3):b]};

/* küçük resimler: her parça bir kere çizilir */
function resimler(){const c=new T.PerspectiveCamera(28,1,.5,200),bg=sc.background;sc.background=lin('#fff6df');const nf=[sc.fog.near,sc.fog.far];sc.fog.near=900;sc.fog.far=999;blob.visible=fox.visible=false;const pr=R.getPixelRatio();R.setPixelRatio(1);R.setSize(112,112,false);
 const ciz=(k,l,yon=.75)=>{let lo=[99,99,99],hi=[0,0,0];const ch=new Set();for(const[x,y,z,b]of l){if(!b)continue;const p=[24+x,8+y,24+z];W[id(...p)]=b;p.forEach((v,i)=>{lo[i]=Math.min(lo[i],v);hi[i]=Math.max(hi[i],v+1)});ch.add((p[0]/C|0)+','+(p[2]/C|0))}
  for(const q of ch)mesh(...q.split(',').map(Number));const m=new T.Vector3((lo[0]+hi[0])/2,(lo[1]+hi[1])/2,(lo[2]+hi[2])/2),r=Math.hypot(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/2;c.position.set(yon,.55,1).normalize().multiplyScalar(r/Math.sin(.244)*.92).add(m);c.lookAt(m);R.render(sc,c);IK[k]=R.domElement.toDataURL();
  for(const[x,y,z]of l)W[id(24+x,8+y,24+z)]=0;for(const q of ch){chunks[q].forEach(o=>{sc.remove(o);o.geometry.dispose()});delete chunks[q]}};
 EB.forEach(k=>ciz('e'+k,k===0?[[0,0,0,es(0)],[0,1,0,es(1)]]:k===2?[[0,0,0,es(2)],[0,0,-1,es(3)]]:[[0,0,0,es(k)]]));PARCA.forEach(([,f],k)=>ciz('p'+k,f(0)));PLAN.forEach((_,k)=>ciz('l'+k,planYap(k).map(q=>q.slice(1))));
 sc.background=bg;[sc.fog.near,sc.fog.far]=nf;blob.visible=fox.visible=true;R.setPixelRatio(pr);cw=0}
const resim=k=>`<img src="${IK[k]}" alt="">`,itools=()=>tab==='plan'?PLAN.map((p,i)=>['l'+i,p.n]):tab==='parca'?PARCA.map((p,i)=>['p'+i,p[0]]):tab==='esya'?EB.map(k=>['e'+k,ESYA[k][0]]):KUPLER;
const tabs=()=>{$('#irow').innerHTML=[['plan','Planlar',resim('l0')],['parca','Parçalar',resim('p0')],['kup','Küpler',icon(malz||PLANK)],['esya','Eşyalar',resim('e2')],['sil','Sil',KK.I.D],['geri','Geri al',KK.I.undo]].map(([k,n,s])=>`<button data-t="${k}" aria-label="${n}" class="${k==='sil'?sil?'on':'':k===tab&&!sil?'on':''}">${s}<small>${n}</small></button>`).join('')};
function insaMod(v){if(insa===v)return;insa=v;sil=false;hud.classList.toggle('ins',v);$('#ev span').textContent=v?'Bitti':'Ev yap';if(night)setNight(false);clock=0;if(v){tab='plan';F.pitch=Math.max(.25,Math.min(.5,F.pitch))}tools();planBak();KK.say(v?D.pl?PLAN[D.pl.k].n+' yarım kaldı! Parlayan küplere dokun.':'Ev yapma zamanı! Aşağıdan bir plan seç ya da kendi evini kur.':'Harika bir yapı! Şimdi içini gez.')}
/* yap: bir hareketin bütün küplerini tek "Geri al" adımı olarak toplar */
const adim=()=>{const b={c:[],od:JSON.stringify(D.od||[]),pl:D.pl};hist.push(b);if(hist.length>40)hist.shift();return b};
function sok(b,l){l=l.filter(q=>inb(q[0],q[2])&&q[1]>=1&&q[1]<H);const n=Math.max(1,Math.ceil(l.length/22));for(let i=0;i<l.length;i+=n)sira.push([b,l.slice(i,i+n)])}
function geri(){const b=hist.pop();if(!b){KK.tone(160,.15);KK.say('Geri alınacak bir şey yok.');return}sira=sira.filter(s=>s[0]!==b);batch=null;for(let i=b.c.length;i--;){const[j,w]=b.c[i];set(...pos(j),w)}D.od=JSON.parse(b.od);if(!D.pl||!b.pl||b.pl!==D.pl)D.pl=b.pl||null;dirty=true;planBak();[500,380].forEach((f,i)=>KK.tone(f,.09,'triangle',.12,i*.07))}
/* başka yapının üstüne kurmasın: önce tam önüne, doluysa çevresine bakar */
const yapi=(x,y,z)=>{const i=id(x,y,z),w=W[i];return w&&D.e[i]===w&&(w===PLANK||w===WOOD||w>=COL&&w<16||w>=32)};
function bosYer(r,u){const cl=v=>Math.max(r+1,Math.min(N-2-r,v));let best=null;for(const a of[0,.5,-.5,1,-1,1.6,-1.6,2.3,-2.3,3.1])for(const e of[0,5]){const X=cl(Math.floor(F.x-Math.sin(F.yaw+a)*(u+e))),Z=cl(Math.floor(F.z-Math.cos(F.yaw+a)*(u+e)));let n=0;kare(r,(p,q)=>{for(let y=SEA;y<H;y++)if(yapi(X+p,y,Z+q))n++});if(Math.hypot(X-F.x,Z-F.z)<r)n+=5;if(!best||n<best.n)best={X,Z,n};if(!n)return best}return best}
function planBasla(k){if(D.pl&&D.pl.k===k){planSoz();return}const p=PLAN[k],r=p.r,q=bosYer(r,r+4);if(q.n>12){KK.say('Burada yer kalmadı. Biraz yürü, sonra planı yine seç.');KK.tone(160,.2);return}
 sira=[];const b=adim(),g=Math.max(SEA+2,Math.min(H-14,Math.floor(F.y+.05)));D.pl={k,X:q.X,Z:q.Z,g,d:bak()};batch=b;
 kare(r,(a,c)=>{const x=q.X+a,z=q.Z+c;for(let y=g;y<H;y++)if(W[id(x,y,z)])set(x,y,z,AIR);for(let y=g-1;y>=1&&(!solid(x,y,z)||y===g-1);y--)set(x,y,z,y===g-1?GRASS:DIRT)});
 for(const a of animals)if(Math.abs(a.x-q.X)<r+1.5&&Math.abs(a.z-q.Z)<r+1.5){a.x=q.X+(q.X>N/2?-1:1)*(r+2.5);a.y=topAt(a.x|0,a.z|0)+.1}
 batch=null;dirty=true;const dx=q.X+.5-F.x,dz=q.Z+.5-F.z;F.yaw=Math.atan2(-dx,-dz);if(!free(F.x,F.y,F.z))F.y=topAt(F.x|0,F.z|0)+.01;F.pitch=.35;[262,330,392].forEach((f,i)=>KK.tone(f,.15,'triangle',.12,i*.08));ps=-1;planBak();tab='plan';tools()}
let pc=null,pk0=null;
/* hangi adımda olduğumuz dünyadan okunur: boş kalan ilk adım */
function planBak(){const o=D.pl;gz=new Set();gl=[];$('#pl').classList.toggle('on',!!o&&insa&&dun());if(!o||stad()){ps=-1;return}
 if(pk0!==o){pk0=o;pc=planYap(o.k).map(([s,x,y,z,b])=>{const c=cevir(o.X,o.g,o.Z,o.d,x,y,z,b);return{s,c,i:id(c[0],c[1],c[2])}})}
 const P=PLAN[o.k],dol=q=>{const w=get(...q.c);return solid(...q.c)&&(q.c[1]>=o.g||w!==GRASS&&w!==DIRT)},bek=new Set();for(const[,l]of sira)for(const q of l)bek.add(id(q[0],q[1],q[2]));const n=P.s.findIndex((_,s)=>pc.some(q=>q.s===s&&!dol(q)));
 if(n<0){if(insa&&!sira.length)planBitti();return}for(const q of pc)if(q.s===n&&!dol(q)&&!bek.has(q.i)){gz.add(q.i);gl.push(q.c)}
 let v=0,t=0;for(const q of pc)if(q.s===n){t++;if(dol(q))v++}$('#pl b').textContent=(n+1)+'/'+P.s.length+' '+P.s[n];$('#pl i').style.width=v/t*100+'%';if(n!==ps){const ilk=ps<0;ps=n;if(insa){if(!ilk){burst(o.X+.5,o.g+2,o.Z+.5,['#ffcf2e','#fff','#7fe3ff'],24,1.6);[523,659,784].forEach((f,i)=>KK.tone(f,.15,'square',.05,i*.08))}planSoz()}}}
const planSoz=()=>KK.say((ps===0?PLAN[D.pl.k].n+' yapıyoruz! ':'')+PLAN[D.pl.k].s[Math.max(0,ps)]+'! Parlayan küplere dokun.');
function planBitti(){const o=D.pl,P=PLAN[o.k],ilk=!(D.ev||(D.ev={}))[o.k];D.ev[o.k]=1;D.pl=null;hist=[];const n=ilk?15:5;D.g+=n;dirty=true;gem();$('#pl').classList.remove('on');ps=-1;for(let i=0;i<7;i++)setTimeout(()=>on&&dun()&&rocket(o.X+(Math.random()-.5)*10,o.g+8,o.Z+(Math.random()-.5)*10),i*260);[523,659,784,1047,1319].forEach((f,i)=>KK.tone(f,.2,'square',.06,.2+i*.1));KK.say(P.n+' hazır! '+n+' kristal kazandın. '+(o.k===2?'Merdivenden çık':'Kapıdan içeri gir')+', sonra eşya ekle!')}
function planTikla(x,y,z){const n=pc.filter(q=>q.s===ps).length,l=gl.map(c=>[Math.hypot(c[0]-x,(c[1]-y)*1.6,c[2]-z),c]).sort((a,b)=>a[0]-b[0]).slice(0,Math.max(3,Math.ceil(n/5))).map(q=>q[1]);
 /* alttan üste dizilsin; kapının ve yatağın iki yarısı birlikte gelsin */const s=new Set(l.map(c=>id(c[0],c[1],c[2])));for(const c of[...l])if(c[3]>=64){const e=esi(...c);if(e){const j=id(...e);if(gz.has(j)&&!s.has(j)){s.add(j);l.push([...e,c[3]^4])}}}
 l.sort((a,b)=>a[1]-b[1]);sok(adim(),l);planBak()}
/* odalar: çatı ve ikinci kat kendiliğinden hizalansın diye hatırlanır */
const odaVar=q=>[[-2,-2],[2,-2],[-2,2],[2,2]].filter(([a,c])=>solid(q.x+a,q.t-1,q.z+c)).length>2;
const odaBul=(x,z,r)=>(D.od||[]).filter(q=>!q.c&&odaVar(q)&&Math.max(Math.abs(q.x-x),Math.abs(q.z-z))<=r).sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z)||b.t-a.t)[0];
function parcaKoy(k,h){let x=h.x+h.n[0],y=h.y+h.n[1],z=h.z+h.n[2];const d=bak();let l=PARCA[k][1](malz),b;D.od=D.od||[];
 if(k===1){const q=odaBul(x,z,6);if(!q){KK.tone(160,.2);KK.say('Önce bir oda koy. Çatı onun üstüne oturur.');return}b=adim();q.c=1;sok(b,l.map(c=>[q.x+c[0],q.t+c[1],q.z+c[2],c[3]]));return}
 if(k===0){const q=odaBul(x,z,3),yan=q&&(h.n[1]===0||y>=q.t);b=adim();if(yan){if(q.t+4>H-5){hist.pop();KK.say('Bu ev çok yüksek oldu! Şimdi çatıyı koy.');return}l=oda(malz||33,1).map(c=>cevir(q.x,q.t,q.z,d,...c));D.od.push({x:q.x,z:q.z,t:q.t+4});q.c=1}else{const[a,c]=don(0,-2,d);x+=a;z+=c;x=Math.max(3,Math.min(N-4,x));z=Math.max(3,Math.min(N-4,z));y=Math.min(y,H-9);l=l.map(c=>cevir(x,y,z,d,...c));D.od.push({x,z,t:y+3});if(D.od.length>40)D.od.shift()}}
 else{b=adim();l=l.map(c=>cevir(x,y,z,d,...c));if(k===7)l=l.map(c=>[c[0],inb(c[0],c[2])?topAt(c[0],c[2]):0,c[2],c[3]]).filter(c=>Math.abs(c[1]-y)<3);else l=l.filter(c=>!solid(c[0],c[1],c[2]))}
 /* yamaçta boşlukta kalmasın */if(k!==7&&k!==6){const t=[];for(const c of l)if(c[1]===y&&c[3]&&inb(c[0],c[2]))for(let i=1;i<6&&y-i>0&&!solid(c[0],y-i,c[2]);i++)t.push([c[0],y-i,c[2],c[3]>=64||c[3]===CAM?malz||33:c[3]]);l=[...t,...l]}
 dirty=true;sok(b,l.sort((p,q)=>p[1]-q[1]))}
function esyaKoy(k,h){let d=bak(),x=h.x,y=h.y,z=h.z;const w=get(x,y,z);if(w>=64&&w-64>>2===k&&k>3){batch=adim();set(x,y,z,es(k,(w&3)+1&3));batch=null;KK.tone(420,.07,'triangle',.12);return}
 /* kapı duvara dokununca duvarın içine takılır */if(k===0&&!h.n[1]&&yapi(x,y,z)){while(y>1&&!solid(x+h.n[0],y-1,z+h.n[2])&&solid(x,y-1,z))y--;d=h.n[2]>0?0:h.n[2]<0?2:h.n[0]<0?1:3;batch=adim();set(x,y,z,AIR);set(x,y+1,z,AIR);set(x,y,z,es(0,d));set(x,y+1,z,es(1,d));batch=null}
 else{x+=h.n[0];y+=h.n[1];z+=h.n[2];while(y>1&&!solid(x,y-1,z))y--;if(!inb(x,z)||y>=H-1||solid(x,y,z))return;let o=1;if(k===0||k===2){o=0;for(let i=0;i<4&&!o;i++){const r=(d+i)%4,e=esi(x,y,z,es(k,r));if(inb(e[0],e[2])&&!solid(...e)){d=r;o=1}}}if(!o){KK.tone(160,.15);KK.say('Buraya sığmadı. Biraz daha geniş bir yere koy.');return}
  batch=adim();set(x,y,z,es(k,d));if(k===0||k===2)set(...esi(x,y,z,es(k,d)),es(k+1,d));batch=null}
 burst(x+.5,y+.6,z+.5,['#fff','#ffcf2e'],6,.5);KK.tone(330,.07,'triangle',.12);KK.tone(495,.1,'triangle',.1,.07);stat('put')}
function insaTap(v){const o=cam.position,hg=!sil&&gz.size?ray(o,v,40,(x,y,z)=>solid(x,y,z)||inb(x,z)&&y>=0&&y<H&&gz.has(id(x,y,z))):null;
 if(hg&&gz.has(id(hg.x,hg.y,hg.z)))return planTikla(hg.x,hg.y,hg.z);
 const h=ray(o,v,40);/* plan sürerken nereye dokunursa dokunsun en yakın parça gelir */if(tab==='plan'&&!sil&&gz.size)return planTikla(...(h?[h.x,h.y,h.z]:[D.pl.X,F.y,D.pl.Z]));if(!h)return;const c=TL[tool]&&TL[tool][0];
 if(sil){batch=adim();const w=get(h.x,h.y,h.z);if(set(h.x,h.y,h.z,AIR)){burst(h.x+.5,h.y+.5,h.z+.5,[BASE[w]||'#ffcf2e'],8,.7);KK.tone(200,.09,'sawtooth',.06);if(w===GEM){D.g++;stat('gem')}else gem()}else hist.pop();batch=null;return}
 if(tab==='plan'){KK.say(D.pl?'Parlayan küplere dokun.':'Aşağıdan bir plan seç.');return}
 if(tab==='parca')return parcaKoy(+c.slice(1),h);if(tab==='esya')return esyaKoy(+c.slice(1),h);
 let x=h.x+h.n[0],y=h.y+h.n[1],z=h.z+h.n[2];batch=adim();if(c===CAM&&!h.n[1]&&yapi(h.x,h.y,h.z)&&get(h.x,h.y,h.z)<64&&get(h.x,h.y,h.z)!==CAM)set(h.x,h.y,h.z,CAM);else if(!place(x,y,z,c)){hist.pop();batch=null;return}batch=null;KK.tone(330,.07,'triangle',.12);stat('put')}
const gM=new T.InstancedMesh(cubeG,new T.MeshBasicMaterial({color:lin('#4fd8ff'),transparent:true,opacity:.4,depthWrite:false}),420);gM.frustumCulled=false;gM.count=0;sc.add(gM);
let sq=0,kt2=0;
function insaTick(dt){if(sira.length){sq+=dt;let n=0;while(sq>.035&&sira.length&&n<3){sq-=.035;n++;const[b,l]=sira.shift();batch=b;let s=0;for(const c of l)if(set(...c))s=c;batch=null;if(s){KK.tone(240+s[1]*28,.05,'triangle',.08);if(Math.random()<.5)burst(s[0]+.5,s[1]+.6,s[2]+.5,['#fff'],2,.4)}}if(!sira.length||D.pl)planBak();if(!sira.length)stat('put')}
 /* yaklaşınca kapı açılır */kt2-=dt;if(kt2<0&&dun()){kt2=.12;const v=new Set(),X=Math.floor(F.x),Y=Math.floor(F.y+.1),Z=Math.floor(F.z);for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++)for(let y=Y-1;y<=Y+1;y++){const w=get(X+a,y,Z+c);if(w>=64&&w<68&&Math.hypot(X+a+.5-F.x,Z+c+.5-F.z)<1.7)v.add(id(X+a,y,Z+c))}for(const i of new Set([...v,...acik]))if(v.has(i)!==acik.has(i)){v.has(i)?acik.add(i):acik.delete(i);if(W[i]>=64){const[x,,z]=pos(i);redo.add((x/C|0)+','+(z/C|0));KK.tone(v.has(i)?300:220,.1,'triangle',.08)}}}}
function hayalet(){const s=insa&&dun()?gl:[];gM.count=Math.min(420,s.length);gt+=.03;gM.material.opacity=.34+Math.sin(clock*4)*.12;for(let i=0;i<gM.count;i++){const c=s[i];bm.position.set(c[0]+.5,c[1]+.5,c[2]+.5);bm.rotation.set(0,0,0);bm.scale.setScalar(c[1]<D.pl.g?1.03:.9);bm.updateMatrix();gM.setMatrixAt(i,bm.matrix)}gM.instanceMatrix.needsUpdate=true}

/* zaman adımı */
function tick(dt){clock+=dt;if(!insa&&clock>(night?70:240))setNight(!night);if(night&&dun()&&Math.random()<dt*.25&&animals.filter(a=>a.k==='jole').length<5)jelly();
 let jx=joy.x+(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),jy=joy.y+(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);const l=Math.hypot(jx,jy);
 const wet=get(Math.floor(F.x),Math.floor(F.y+.35),Math.floor(F.z))===WATER;
 if(l>.15){const s=Math.min(1,l)*(bisk&&!wet?8.6:4.6)*dt/l,sn=Math.sin(F.yaw),cs=Math.cos(F.yaw),mx=(jx*cs+jy*sn)*s,mz=(-jx*sn+jy*cs)*s,ox=F.x,oz=F.z;let hit=false;
  if(free(F.x+mx,F.y,F.z))F.x+=mx;else hit=true;if(free(F.x,F.y,F.z+mz))F.z+=mz;else hit=true;
  if(hit&&(F.ground||wet)&&free(F.x,F.y+1.05,F.z)&&(free(F.x+mx*4,F.y+1.05,F.z)||free(F.x,F.y+1.05,F.z+mz*4)))F.vy=7.6;
  F.face=Math.atan2(-mx,-mz);const w=Math.hypot(F.x-ox,F.z-oz);walk+=w;if(w)stat('walk',w);dirty=true}
 if(jump){jump=false;if(F.ground||wet){F.vy=8.4;KK.tone(420,.08,'triangle',.08)}}

 if(hr.jet&&(hold!==null||keys[' '])&&!F.ground&&F.y<H+5){F.vy=Math.min(5.5,F.vy+48*dt);jt+=dt;if(jt>.05){jt=0;const s=Math.sin(F.face),c=Math.cos(F.face);bit(F.x+s*.25,F.y+.3,F.z+c*.25,Math.random()<.5?'#ff8a1f':'#ffd23d',[(Math.random()-.5),-4,(Math.random()-.5)],.4,.2,2);KK.tone(90+Math.random()*40,.06,'sawtooth',.03)}}
 if(KK.S.on.iz&&l>.15){tr+=dt;if(tr>.045){tr=0;RB.forEach((c,i)=>bit(F.x,F.y+.1+i*.11,F.z,c,[0,0,0],1,.13,0))}}
 if(pet){const dx=F.x-pet.position.x,dz=F.z-pet.position.z,q=Math.hypot(dx,dz);if(q>9)pet.position.set(F.x+.8,F.y,F.z+.8);else if(q>1.5){pet.position.x+=dx/q*Math.min(q-1.4,5.5*dt);pet.position.z+=dz/q*Math.min(q-1.4,5.5*dt);pet.rotation.y=Math.atan2(-dx,-dz)}let g=Math.min(H-1,Math.floor(F.y+1.5));const X=Math.floor(pet.position.x),Z=Math.floor(pet.position.z);while(g>0&&!get(X,g-1,Z))g--;if(F.y-g>3)g=F.y;pet.position.y+=(g+Math.abs(Math.sin(clock*(q>1.6?10:3)))*(q>1.6?.25:.06)-pet.position.y)*Math.min(1,dt*10)}
 F.vy-=wet?-6*dt:20*dt;if(wet)F.vy=Math.min(F.vy,2.2);F.vy=Math.max(F.vy,-16);F.ground=false;let dy=F.vy*dt;while(dy){const s=Math.sign(dy)*Math.min(.4,Math.abs(dy));if(free(F.x,F.y+s,F.z)){F.y+=s;dy-=s;if(Math.abs(dy)<1e-6)dy=0}else{if(s<0){F.ground=true;F.y=Math.max(Math.floor(F.y+s)+1.001,F.y+s)}F.vy=0;dy=0}}
 /* yerde sabit dur: yoksa her karede birkaç milimetre inip çıkar, kamera da titrer */if(F.vy<=0&&!free(F.x,F.y-.012,F.z)&&free(F.x,Math.floor(F.y-.012)+1.001,F.z)){F.y=Math.floor(F.y-.012)+1.001;F.vy=0;F.ground=true}
 if(!free(F.x,F.y,F.z)){for(let i=0;i<H&&!free(F.x,F.y,F.z);i++)F.y=Math.floor(F.y)+1.01}
 if(F.y<-3){F.y=topAt(F.x|0,F.z|0)+1;F.vy=0}
 for(const a of[...animals]){a.t-=dt;const jl=a.k==='jole';if(a.t<0){a.t=jl?1:1+Math.random()*3;a.go=jl||Math.random()<.55;if(jl){a.r=Math.atan2(-(F.x-a.x),-(F.z-a.z));a.vy=6}else a.r+=(Math.random()-.5)*3}
  if(a.go){const v=(jl?1.9:1)*dt,x=a.x-Math.sin(a.r)*v,z=a.z-Math.cos(a.r)*v,X=Math.floor(x),Z=Math.floor(z),y=Math.floor(a.y+.05);if(!inb(X,Z)||get(X,y-1,Z)===WATER||get(X,y,Z)===WATER||solid(X,y+1,Z))a.r+=2;else if(solid(X,y,Z)){if(a.vy<=0&&solid(Math.floor(a.x),Math.floor(a.y-.05),Math.floor(a.z)))a.vy=7}else{a.x=x;a.z=z}}
  a.vy-=20*dt;let y=a.y+a.vy*dt;const X=Math.floor(a.x),Z=Math.floor(a.z);if(a.vy<0&&solid(X,Math.floor(y),Z)){y=Math.floor(y)+1;a.vy=0}while(solid(X,Math.floor(y+.01),Z)&&y<H)y=Math.floor(y+.01)+1;if(y<0)y=topAt(X,Z);a.y=y;
  a.g.position.set(a.x,a.y,a.z);a.g.rotation.y+=Math.atan2(Math.sin(a.r-a.g.rotation.y),Math.cos(a.r-a.g.rotation.y))*Math.min(1,dt*8);const s=a.g.scale.x+(a.s-a.g.scale.x)*Math.min(1,dt*5);a.g.scale.setScalar(s);if(jl)a.g.scale.y=s*(1+a.vy*.02);
  a.lg.forEach((m,i)=>m.rotation.x=a.go?Math.sin(clock*9+i*2.4)*.5:0);
  if(jl&&Math.hypot(a.x-F.x,a.z-F.z)<.75&&Math.abs(a.y-F.y)<1){F.vy=8;a.r+=Math.PI;a.t=1.5;KK.tone(240,.15,'sine',.12)}}
 for(let i=fuses.length;i--;){const f=fuses[i];f.t-=dt;f.b+=dt;if(f.b>.18){f.b=0;burst(f.x+.5,f.y+1.1,f.z+.5,['#ffd23d'],2,.5);KK.tone(700,.03)}if(f.t<=0){fuses.splice(i,1);const w=get(f.x,f.y,f.z);if(isBom(w)){set(f.x,f.y,f.z,AIR);bang(f.x,f.y,f.z,w-BOM)}}}
 castT+=dt;if(castT>.07){castT=0;for(const c of[...casting]){if(c.w>0){c.w-=.07;continue}if(c.n<c.ops.length)op(c);else casting.splice(casting.indexOf(c),1)}}
 for(let i=bits.length;i--;){const p=bits[i];p.l-=dt;p.v[1]-=p.g*dt;p.x+=p.v[0]*dt;p.y+=p.v[1]*dt;p.z+=p.v[2]*dt;if(p.v[1]<0&&p.s>.2&&solid(Math.floor(p.x),Math.floor(p.y-p.s/2),Math.floor(p.z))){p.v[1]*=-.35;p.v[0]*=.6;p.v[2]*=.6}if(p.l<0)bits.splice(i,1)}
 for(let i=rockets.length;i--;){const k=rockets[i];k.t-=dt;k.y+=13*dt;bit(k.x,k.y,k.z,'#ffd23d',[0,-3,0],.35,.14);if(k.t<0){rockets.splice(i,1);sparkle(k.x,k.y,k.z)}}
 dene(dt);if(stad())football(dt);else if(mal())malTick(dt);else if(noel())noelTick(dt);insaTick(dt);
 shake*=Math.exp(-dt*5);
 flush()}
let cw=0,ch=0,far=0,camY=null,camD=7;
function draw(dt){const w=box.clientWidth,h=box.clientHeight;if(w!==cw||h!==ch){cw=w;ch=h;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 nk+=((night?1:0)-nk)*Math.min(1,dt*1.5);sc.background.copy(DAY[0]).lerp(NIGHT[0],nk);if(noel())sc.background.copy(NSKY);sc.fog.color.copy(sc.background);mSolid.color.copy(DAY[1]).lerp(dun()?NIGHT[1]:SNIGHT,nk);if(noel())mSolid.color.copy(NSOL);if(stad())drawStad(dt);mWater.color.copy(mSolid.color);mCam.color.copy(mSolid.color);hayalet();hemi.intensity=.8-(dun()?.45:.15)*nk;sun.intensity=.6-.45*nk;
 fox.position.set(F.x,F.y,F.z);fox.rotation.y+=Math.atan2(Math.sin(F.face-fox.rotation.y),Math.cos(F.face-fox.rotation.y))*Math.min(1,dt*12);hr.legs.forEach((m,i)=>m.rotation.x=Math.sin(walk*5+(i%3?1:0)*Math.PI)*.6*Math.min(1,Math.hypot(joy.x,joy.y)+(keys.w||0)));if(hr.tail){if(hr.cape&&KK.S.hero)hr.tail.rotation.x=-.18-Math.min(.9,Math.hypot(joy.x,joy.y)*.6+Math.max(0,-F.vy)*.05);else hr.tail.rotation.y=Math.sin(clock*4)*.35}
 let g=Math.floor(F.y+.1);while(g>0&&!solid(Math.floor(F.x),g-1,Math.floor(F.z)))g--;blob.position.set(F.x,g+.02,F.z);
 far+=((insa&&D.pl&&dun()?1.7:tgt?1:0)-far)*Math.min(1,dt*3);if(camY===null||Math.abs(camY-F.y)>3)camY=F.y;camY+=(F.y-camY)*Math.min(1,dt*16);camY=Math.max(F.y-.7,Math.min(F.y+.7,camY));const o=new T.Vector3(F.x,camY+1.1+far*1.6,F.z),d=new T.Vector3(Math.sin(F.yaw)*Math.cos(F.pitch),Math.sin(F.pitch),Math.cos(F.yaw)*Math.cos(F.pitch)),c=ray(o,d,7.5+far*3,op3);const cd=c?Math.max(.9,c.l-.35):7+far*3;/* engelde hemen yaklaş, açılınca yavaşça uzaklaş */camD=cd<camD?cd:camD+(cd-camD)*Math.min(1,dt*4);cam.position.copy(o).addScaledVector(d,camD);cam.lookAt(o);if(shake>.01&&!calm){cam.position.x+=(Math.random()-.5)*shake;cam.position.y+=(Math.random()-.5)*shake}cam.updateMatrixWorld();if(noel())drawNoel(dt);if(mal()){drawMal(dt);if(tanit>0)tanitim();else if(asn||fin>14&&Math.hypot(joy.x,joy.y)<.3)disKam()}
 bitM.count=bits.length;bits.forEach((p,i)=>{bm.position.set(p.x,p.y,p.z);bm.rotation.set(p.l*5,p.l*4,0);bm.scale.setScalar(p.s*Math.min(1,p.l*4));bm.updateMatrix();bitM.setMatrixAt(i,bm.matrix);bitM.setColorAt(i,p.c)});bitM.instanceMatrix.needsUpdate=true;if(bitM.instanceColor)bitM.instanceColor.needsUpdate=true;
 R.render(sc,cam)}
let on=false,last=0,auto=true,dn=0;/* sıradaki kare önce istenir: tek bir hata oyunu dondurmaz. Aynı anda yalnız bir döngü çalışır */const dongu=()=>{if(!on)return;const no=++dn;last=performance.now();requestAnimationFrame(function f(t){if(!on||no!==dn)return;requestAnimationFrame(f);KK.kalp++;loop(t)})},loop=t=>{/* ilk karede t geçmişte kalabilir */const dt=Math.max(0,Math.min(.05,(t-last)/1000||0));last=t;if(!auto)return;try{tick(dt)}catch(e){KK.hata(e)}try{draw(dt)}catch(e){KK.hata(e)}};

resimler();start();gem();
hero();
window.DW={hero,dongu,cizici:R,kaydet(){dirty=true;store()},gems:()=>D.g,state:()=>({g:D.g,q:D.q,bq:D.bq}),restore(o){Object.assign(D,o);base={...ST};dirty=true;store();gem()},spend(n){if(D.g<n)return false;D.g-=n;dirty=true;store();gem();return true},enter(m='dunya'){if(on&&D.map===m)return;const yeni=!on||D.map!==m;travel(m);hero();const git=()=>{if(m==='stad'&&yeni){const g=now(),q=D.bit?'Kupa senin! Yeni turnuva için kupa düğmesine dokun.':g?g[0]:'Rakip '+tk().n+'! Beş gol at, kartal gelsin.';KK.say('Burası Beşiktaş stadyumu! Tribünler tıklım tıklım! '+q,0,g||D.bit?[5,q]:[5,23+D.lv%3])}else if(m==='mal'&&yeni){const ilk=!ML().g;ML().g=1;dirty=true;if(ilk)tanit=8;if(ilk)KK.say('Burası İsveç’in Malmö şehri! Bu da dönerek yükselen kule, Turning Torso!');else quest()}else if(m==='noel'&&yeni){if(!NL().f&&NL().k&&!NL().b){girK=11;KK.say('Ho ho ho! Ben Noel Baba. Eyvah! Jöle Kral yedi hediyemi yuttu. Bana yardım eder misin?')}else quest();jing();setTimeout(()=>{if(!ucK)altin()},3000)}else quest()};if(m!=='stad')KK.ugultu(0);if(on){git();return}on=true;dongu();git()},leave(){if(on){dirty=true;store()}on=false;KK.ugultu(0)},quest,arm(){pick(TL.length-1)},insa(v){if(v!==undefined&&dun())insaMod(v);return insa},
 fresh(m='dunya'){travel(m);Object.assign(D,{e:{},p:null,x:{},pn:{}});if(m==='dunya'){insaMod(false);D.pl=null;D.od=[];D.ev={}}if(m==='mal'){D.ml=null;D.mq=0}if(m==='noel')D.nl=null;if(m==='stad')D.gol=D.sq=D.k5=D.lv=D.rk=D.bit=D.kupa=0;start();gem();dirty=true;store()},
 test:{get N(){return N},sc,get K(){return K},NL,oynaAc,okBas,ipucu,get oyn(){return oyn},kur2,noelTap,bomAt,hediyeAc,get yerH(){return yerH},get kos(){return kosu},set girK(v){girK=v},get girK(){return girK},get ucK(){return ucK},set ucK(v){ucK=v},noelKur,odul,get asn(){return asn},get para(){return para},get fin(){return fin},set tanit(v){tanit=v},get tanit(){return tanit},COR,bisiklet,get bisk(){return bisk},F,ST,animals,tick,draw,tap,get,setNight,pick,cam,R,set auto(v){auto=v},fuses,casting,bombs,target,detonate,repair,pickB,get tgt(){return tgt},set tn(v){tn=v},bits,place,kupa,insaMod,planBasla,parcaKoy,esyaKoy,geri,free,ray,solid,get gl(){return gl},get sira(){return sira},get insa(){return insa},get acik(){return acik},get kt(){return kt},get rakip(){return rakip},kur,joy,eagle,get ucus(){return ucus},gorev,bomAl,stok,rs(){R.render(sc,cam)},B,keep,shoot,mend,seats,travel,get cheer(){return cheer},get D(){return D}}};
}
