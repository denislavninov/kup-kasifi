/* Koca Teker: bölümler, yol kurma ve sürüş fiziği. Çizim yok; node ile de denenebilir.
   Yön h: ileri = (sin h, 0, cos h), sağ = (-cos h, 0, sin h). Uzunluklar metre. */
(function(K){
const YC=24, EN=14;                       // yerçekimi, yol genişliği
const sin=Math.sin, cos=Math.cos, PI=Math.PI, abs=Math.abs, min=Math.min, max=Math.max;
const kis=(v,a,b)=>v<a?a:v>b?b:v, aci=a=>{while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a};

/* ---- Gösteri bölümleri ----
   S düz(uzunluk) · T dönüş(derece, yarıçap; artı=sol) · U yokuş(yükseklik, uzunluk) · W dalga(adet, boy, aralık)
   R rampa(yükseklik, uzunluk) + G boşluk(uzunluk, kot) · L takla halkası · N genişlik · E korkuluk(1/0)
   Son öğe: {p:para deseni c/z, o:[[tür, yer 0-1, yan]]} */
const B=(...a)=>a;
const GOSTERI=[
 {ad:'İlk Zıplama',tema:0,yol:B(['S',70,{p:'c'}],['R',4,16],['G',18,-1],['S',80,{p:'c',o:[['kutu',.75,-3],['kutu',.75,0],['kutu',.75,3]]}],['W',3,1.6,18,{p:'c'}],['S',60,{p:'z'}],['R',4.5,16],['G',20,-2],['S',90,{p:'c'}])},
 {ad:'Dalgalı Yol',tema:1,yol:B(['S',60,{p:'c'}],['W',4,2,20,{p:'c'}],['T',35,70],['S',50,{p:'z'}],['R',4.5,16],['G',22,-2],['S',85,{p:'c',o:[['araba',.7,-3],['araba',.85,3]]}],['T',-35,70],['W',3,2.2,20],['S',60,{o:[['ok',.5,0]]}],['R',5,18],['G',26,-3],['S',95,{p:'c'}])},
 {ad:'Araba Ezme',tema:2,yol:B(['S',60,{p:'c'}],['S',90,{o:[['araba',.1,-3],['araba',.25,3],['araba',.4,0],['araba',.6,-4],['araba',.6,1],['araba',.85,3]]}],['U',5,40],['S',60,{p:'z'}],['R',4,15],['G',20,-3],['S',90,{o:[['araba',.7,-3.5],['araba',.7,0],['araba',.7,3.5]]}],['T',45,60],['S',60,{p:'c'}],['R',5,18],['G',24,-3],['S',90,{p:'c'}])},
 {ad:'Takla Halkası',tema:3,yol:B(['S',80,{p:'c'}],['L'],['S',80,{p:'c'}],['T',-40,60],['S',60,{p:'z',o:[['ok',.6,0]]}],['R',5,18],['G',28,-3],['S',90,{p:'c'}],['W',3,2,20],['S',70,{o:[['kutu',.5,-3],['varil',.5,0],['kutu',.5,3]]}],['L'],['S',90,{p:'c'}])},
 {ad:'Dev Bovling',tema:4,yol:B(['S',60,{p:'c'}],['U',8,50],['S',40],['U',-10,50,{p:'c'}],['S',70,{o:[['lobut',.7,0]]}],['T',50,55],['S',60,{p:'z'}],['R',5,17],['G',26,-3],['S',110,{p:'c',o:[['lobut',.85,0]]}],['W',4,2.2,20],['S',60],['R',4.5,16],['G',22,-2],['S',110,{o:[['lobut',.8,0]]}])},
 {ad:'Sallanan Toplar',tema:5,yol:B(['S',70,{p:'c'}],['S',90,{p:'c',o:[['top',.3,0],['top',.75,0]]}],['T',-45,60],['S',60,{p:'z'}],['R',5,17],['G',26,-4],['S',95,{p:'c',o:[['top',.85,0]]}],['T',45,60],['W',3,2.4,20],['S',60,{o:[['ok',.5,0]]}],['R',5,18],['G',32,-4],['S',100,{p:'c'}])},
 {ad:'Uçan Kamyon',tema:6,yol:B(['S',70,{p:'c',o:[['ok',.7,0]]}],['R',6,20],['G',36,-4],['S',100,{p:'c',o:[['ok',.9,0]]}],['R',6,20],['G',38,-4],['S',100,{p:'z'}],['L'],['S',80,{p:'c',o:[['ok',.7,0]]}],['R',6,20],['G',40,-6],['S',110,{p:'c'}])},
 {ad:'İnce Köprü',tema:7,yol:B(['S',60,{p:'c'}],['N',9],['S',60,{p:'c'}],['T',40,60],['S',50,{p:'c'}],['N',14],['S',60],['R',5,17],['G',25,-3],['S',90,{p:'c'}],['E',0],['T',-50,70],['N',10],['S',60,{p:'c'}],['N',14],['E',1],['W',4,2.4,20],['S',60,{o:[['araba',.4,-3],['araba',.4,3]]}],['R',5,18],['G',28,-4],['S',100,{p:'c'}])},
 {ad:'Çift Halka',tema:8,yol:B(['S',80,{p:'c'}],['L'],['S',50,{p:'c'}],['L'],['S',80,{p:'z',o:[['lobut',.8,0]]}],['T',60,60],['S',60,{o:[['ok',.6,0]]}],['R',6,20],['G',36,-5],['S',100,{p:'c',o:[['top',.85,0]]}],['T',-60,60],['W',4,2.5,21],['S',60,{p:'c'}],['R',5,18],['G',26,-4],['S',100,{o:[['araba',.7,-3.5],['araba',.7,0],['araba',.7,3.5]]}])},
 {ad:'Büyük Gösteri',tema:9,yol:B(['S',70,{p:'c',o:[['ok',.7,0]]}],['R',6,20],['G',36,-4],['S',95,{p:'c',o:[['lobut',.85,0]]}],['T',45,60],['W',4,2.5,21],['S',60],['L'],['S',80,{p:'z',o:[['top',.5,0],['top',.9,0]]}],['T',-45,60],['S',60,{o:[['araba',.3,-3],['araba',.5,3],['ok',.9,0]]}],['R',6,20],['G',40,-6],['S',100,{p:'c'}],['L'],['S',70,{o:[['ok',.7,0]]}],['R',6,20],['G',40,-8],['S',120,{p:'c',o:[['lobut',.85,0]]}])}
];

// bölümleri uzatan hazır parçalar
const EK={
 a:[['T',45,60],['S',50,{p:'z'}],['R',5,18],['G',26,-3],['S',95,{p:'c'}],['T',-45,60]],
 b:[['W',4,2.2,20],['S',60,{p:'c',o:[['ok',.6,0]]}],['R',5.5,19],['G',30,-4],['S',105,{p:'c',o:[['kutu',.82,-3],['kutu',.82,0],['kutu',.82,3]]}]],
 c:[['T',-50,60],['S',70,{p:'c',o:[['araba',.3,-3],['araba',.5,3],['araba',.8,0]]}],['U',6,40],['S',45,{p:'c'}],['R',4.5,16],['G',24,-6],['S',95,{p:'z'}],['T',50,60]],
 d:[['S',60,{p:'c'}],['L'],['S',95,{p:'c',o:[['lobut',.85,0]]}],['R',5,18],['G',28,-3],['S',95,{p:'c'}]],
 e:[['S',80,{p:'c',o:[['top',.3,0],['top',.8,0]]}],['T',40,60],['W',3,2.4,21],['S',55,{p:'z'}],['R',5.5,19],['G',30,-4],['S',100,{p:'c'}]]};
['a','ba','ca','ab','cd','eb','bc','ad','ec','bde'].forEach((e,i)=>{GOSTERI[i].yol=GOSTERI[i].yol.concat(...[...e].map(q=>EK[q]))});

/* 11-20: trambolin (tramp), dönen kol (kol) ve dev düşüşler */
GOSTERI.push(
 {ad:'Trambolin',tema:10,yol:B(['S',70,{p:'c'}],['S',120,{o:[['tramp',.2,0]]}],['T',40,60],['S',60,{p:'z'}],['S',130,{o:[['tramp',.2,0],['kutu',.88,-3],['kutu',.88,0],['kutu',.88,3]]}],['R',5.5,19],['G',32,-4],['S',90,{p:'c'}],['T',-40,60],['S',70,{p:'c',o:[['ok',.8,0]]}],['R',6,20],['G',40,-5],['S',200,{o:[['tramp',.5,0]]}],['L'],['S',90,{p:'c'}])},
 {ad:'Dönen Kollar',tema:11,yol:B(['S',80,{p:'c'}],['S',110,{p:'c',o:[['kol',.35,0],['kol',.85,0]]}],['R',5,18],['G',28,-3],['S',95,{p:'c'}],['T',50,60],['W',4,2.4,21],['S',90,{o:[['kol',.5,0]]}],['T',-50,60],['S',60,{p:'z',o:[['ok',.7,0]]}],['R',6,20],['G',40,-5],['S',110,{p:'c',o:[['kol',.9,0]]}],['L'],['S',110,{o:[['top',.4,0],['kol',.85,0]]}],['R',5,18],['G',26,-3],['S',95,{p:'c'}])},
 {ad:'Dev Düşüş',tema:12,yol:B(['S',60,{p:'c'}],['U',18,90],['S',60,{p:'c'}],['R',4,16],['G',34,-16],['S',130,{p:'c'}],['T',-45,60],['U',16,80],['S',60,{p:'z'}],['R',5,18],['G',40,-18],['S',140,{p:'c',o:[['lobut',.85,0]]}],['T',45,60],['S',140,{o:[['tramp',.25,0]]}],['U',20,100],['S',60],['R',5,18],['G',44,-22],['S',140,{p:'c'}])},
 {ad:'Üçlü Halka',tema:13,yol:B(['S',80,{p:'c'}],['L'],['S',45,{p:'c'}],['L'],['S',45,{p:'c'}],['L'],['S',90,{p:'z',o:[['ok',.8,0]]}],['R',6,20],['G',42,-6],['S',110,{p:'c',o:[['araba',.7,-3.5],['araba',.7,0],['araba',.7,3.5]]}],['T',60,60],['W',5,2.6,21],['S',90,{o:[['kol',.5,0]]}],['T',-60,60],['S',80,{p:'c'}],['L'],['S',60,{p:'c'}],['R',5.5,19],['G',32,-4],['S',110,{p:'c'}])},
 {ad:'Dar Köprüler',tema:14,yol:B(['S',60,{p:'c'}],['N',8.5],['S',80,{p:'c'}],['T',50,55],['S',50,{p:'c'}],['T',-50,55],['N',14],['S',60],['R',5,17],['G',28,-4],['S',90,{p:'c'}],['E',0],['N',9.5],['S',60,{p:'c'}],['T',-45,65],['S',50,{p:'c'}],['N',14],['E',1],['S',150,{o:[['tramp',.25,0]]}],['R',5.5,19],['G',34,-5],['S',95,{p:'c',o:[['top',.85,0]]}],['N',9],['W',4,2,21,{p:'c'}],['N',14],['S',70],['R',5,18],['G',28,-4],['S',95,{p:'c'}])},
 {ad:'Zıp Zıp Yol',tema:15,yol:B(['S',60,{p:'c'}],['S',260,{o:[['tramp',.1,0],['tramp',.42,0],['tramp',.74,0]]}],['T',45,60],['S',60,{p:'z',o:[['ok',.7,0]]}],['R',6,20],['G',42,-5],['S',230,{o:[['tramp',.38,0],['tramp',.72,0]]}],['T',-45,60],['W',5,2.5,21],['S',60],['R',5.5,19],['G',32,-5],['S',210,{o:[['tramp',.5,0]]}])},
 {ad:'Hurda Yağmuru',tema:2,yol:B(['S',70,{p:'c'}],['S',150,{p:'c',o:[['araba',.1,-3],['araba',.2,3],['araba',.3,0],['araba',.42,-4],['araba',.42,1],['varil',.55,3],['araba',.66,-2],['araba',.78,3],['araba',.9,0]]}],['R',5,18],['G',30,-4],['S',110,{o:[['araba',.75,-4],['araba',.75,0],['araba',.75,4]]}],['T',45,60],['S',100,{o:[['kol',.4,0],['lobut',.85,0]]}],['T',-45,60],['S',60,{o:[['ok',.7,0]]}],['R',6,20],['G',42,-6],['S',170,{p:'c',o:[['araba',.5,-3],['araba',.6,3],['araba',.7,0],['lobut',.88,0]]}],['L'],['S',100,{p:'c'}])},
 {ad:'Gece Uçuşu',tema:9,yol:B(['S',70,{p:'c',o:[['ok',.7,0]]}],['R',6,20],['G',44,-6],['S',95,{p:'c',o:[['ok',.85,0]]}],['R',6,20],['G',44,-6],['S',95,{p:'z',o:[['ok',.85,0]]}],['R',6,20],['G',46,-8],['S',100,{p:'c'}],['L'],['S',100,{o:[['top',.5,0],['kol',.95,0]]}],['T',60,60],['U',14,80],['S',55,{p:'c'}],['R',5,18],['G',42,-18],['S',140,{p:'c'}],['T',-60,60],['S',70,{p:'c',o:[['ok',.7,0]]}],['R',6,20],['G',44,-6],['S',110,{p:'c'}])},
 {ad:'Çılgın Karışık',tema:11,yol:B(['S',70,{p:'c'}],['L'],['S',110,{o:[['kol',.5,0],['top',.9,0]]}],['R',5.5,19],['G',34,-4],['S',180,{p:'c',o:[['tramp',.5,0]]}],['T',-60,60],['N',9],['W',4,2.2,21,{p:'c'}],['N',14],['S',70,{o:[['ok',.7,0]]}],['R',6,20],['G',44,-8],['S',120,{o:[['lobut',.85,0]]}],['T',60,60],['U',18,90],['S',60],['R',5,18],['G',42,-20],['S',130,{p:'c'}],['L'],['S',60,{p:'c'}],['L'],['S',100,{p:'c',o:[['kol',.85,0]]}])},
 {ad:'Efsane Final',tema:14,yol:B(['S',70,{p:'c',o:[['ok',.7,0]]}],['R',6,20],['G',44,-5],['S',100,{p:'c',o:[['kol',.9,0]]}],['T',50,60],['S',230,{o:[['tramp',.12,0],['tramp',.5,0]]}],['L'],['S',45],['L'],['S',45],['L'],['S',90,{p:'z',o:[['top',.5,0],['top',.9,0]]}],['T',-50,60],['U',22,100],['S',60,{p:'c'}],['R',5,18],['G',46,-24],['S',150,{p:'c',o:[['lobut',.8,0]]}],['W',5,2.6,21],['S',70,{o:[['ok',.7,0]]}],['R',6,20],['G',44,-8],['S',190,{p:'c',o:[['araba',.55,-3.5],['araba',.55,0],['araba',.55,3.5],['lobut',.85,0]]}])});

/* ---- Sonsuz Yol: her etap tohumdan kurulur, etap ilerledikçe zorlaşır ---- */
function sonsuzEtap(tohum,e,onceki){const R=rasgele(tohum*131+e*17),z=min(1,e/10),sec=l=>l[R()*l.length|0],yon=R()<.5?1:-1;let don=yon;
 const PAR={
  zipla:()=>{const g=22+z*16+R()*6,h=g>30;return[['S',60,{p:sec(['c','z']),o:h?[['ok',.7,0]]:[]}],['R',h?6:5,h?20:18],['G',Math.round(g),-3-Math.round(R()*3)],['S',95,{p:'c'}]]},
  dalga:()=>[['W',3+(R()*3|0),1.8+z*.8,21],['S',50,{p:'z'}]],
  bovling:()=>[['S',100,{p:'c',o:[['lobut',.8,0]]}]],
  araba:()=>[['S',110,{p:'c',o:[.15,.35,.55,.75,.92].map(t=>['araba',t,(R()-.5)*8])}]],
  halka:()=>[['S',50],['L'],['S',60,{p:'c'}]].concat(R()<z*.6?[['L'],['S',60,{p:'c'}]]:[]),
  tramp:()=>[['S',150,{o:[['tramp',.2,0]]}]].concat(R()<.5?[['S',120,{o:[['tramp',.15,0]]}]]:[]),
  top:()=>[['S',110,{p:'c',o:[['top',.35,0],['top',.8,0]]}]],
  kol:()=>[['S',110,{p:'c',o:[['kol',.4,0]].concat(R()<z?[['kol',.9,0]]:[])}]],
  dusus:()=>[['U',14+Math.round(z*6),80],['S',55,{p:'c'}],['R',5,18],['G',36+Math.round(z*6),-16-Math.round(z*4)],['S',130,{p:'c'}]],
  dar:()=>[['N',10-z*1.5],['S',70,{p:'c'}],['N',14],['S',40]]};
 const ad=['zipla','dalga','bovling','araba','tramp'].concat(e>0?['halka','top']:[],e>1?['kol','dusus','dar']:[]);
 let yol=[['S',40,{p:'c'}]],son='';const say=4+(e>2)+(e>5);
 for(let i=0;i<say;i++){let a;do a=sec(ad);while(a==son);if(i%2&&son!='zipla'&&son!='dusus')a='zipla';son=a;yol=yol.concat(PAR[a]());if(i<say-1&&R()<.75){yol.push(['T',don*(30+R()*25|0),60]);don=-don}}
 yol.push(['S',70,{p:'c'}]);let tema;do tema=R()*16|0;while(tema===onceki);return{ad:e?(e+1)+'. Etap':'Sonsuz Yol',tema,yol,sonsuz:1}}

/* ---- Yıkım bölümleri: n = tür sayıları, rakip = rakip kamyon sayısı ---- */
const YIKIM=[
 {ad:'Kum Ocağı',tema:'kum',r:50,tepe:3,n:{kutu:7,araba:4,varil:3},rakip:1},
 {ad:'Kar Meydanı',tema:'kar',r:54,tepe:4,n:{kutu:7,araba:5,varil:4,kule:1},rakip:2},
 {ad:'Hurdalık',tema:'hurda',r:56,tepe:4,n:{kutu:6,araba:8,varil:5,kule:2},rakip:3},
 {ad:'Gece Stadı',tema:'gece',r:58,tepe:5,n:{kutu:8,araba:6,varil:6,kule:3},rakip:4},
 {ad:'Ay Üssü',tema:'ay',r:60,tepe:6,n:{kutu:8,araba:5,varil:7,kule:4},rakip:5,yc:10},
 {ad:'Dev Kamyon',tema:'orman',r:58,tepe:5,n:{kutu:8,araba:6,varil:6,kule:2},rakip:3,dev:1},
 {ad:'Şeker Arena',tema:'seker',r:62,tepe:6,n:{kutu:12,araba:6,varil:6,kule:7},rakip:5},
 {ad:'Buz Pisti',tema:'buz',r:62,tepe:5,n:{kutu:9,araba:10,varil:8,kule:4},rakip:6},
 {ad:'Lav Çukuru',tema:'lav',r:64,tepe:6,n:{kutu:10,araba:9,varil:14,kule:4},rakip:6},
 {ad:'Kral Kamyon',tema:'kral',r:66,tepe:6,n:{kutu:10,araba:8,varil:9,kule:5},rakip:5,dev:2}
];

function yolKur(lv){
 let x=0,y=0,z=0,h=0,w=EN,kor=1,sec=0,s=0,egim=0;
 const P=[],N=[],D=[],BOS=[],CP=[];
 const koy=k=>P.push({x,y,z,h,w,kor,sec,s,k});
 const yurut=(uz,yf,donus,k)=>{const n=max(1,Math.round(uz)),y0=y,i0=P.length;
  for(let i=1;i<=n;i++){h+=(donus||0)/n;x+=sin(h);z+=cos(h);s++;if(yf)y=y0+yf(i/n);koy(k||'yol')}return i0};
 const nes=(t,i,d,ek)=>{const p=P[i];N.push(Object.assign({t,i,d,x:p.x-cos(p.h)*d,y:p.y,z:p.z+sin(p.h)*d,h:p.h},ek))};
 koy('yol');yurut(14,null,0);const basla=10;
 for(const c of lv.yol){const e=typeof c[c.length-1]=='object'?c[c.length-1]:{};let i0=P.length,n0=P.length;
  if(c[0]=='S')i0=yurut(c[1]);
  else if(c[0]=='T')i0=yurut(abs(c[1])*PI/180*c[2],c[3]?t=>c[3]*t*t*(3-2*t):null,c[1]*PI/180);
  else if(c[0]=='U')i0=yurut(c[2],t=>c[1]*t*t*(3-2*t));
  else if(c[0]=='W')i0=yurut(c[1]*c[3],t=>c[2]*(1-cos(t*c[1]*2*PI))/2,0);
  else if(c[0]=='N'){const w0=w;for(let i=1;i<=12;i++){w=w0+(c[1]-w0)*i/12;yurut(1)}}
  else if(c[0]=='E')kor=c[1];
  else if(c[0]=='R'){i0=yurut(c[2],t=>c[1]*t*t,0,'rampa');egim=2*c[1]/c[2]}
  else if(c[0]=='G'){ // havadaki paralar ve halka, 31 m/sn ile uçuş eğrisinin üstünde
   const V=31,vy=min(19,V*egim),T=c[1]/V,a=P.length-1,p=P[a];
   BOS.push({i:a,uz:c[1]});
   const hava=(t,tur)=>N.push({t:tur,i:a,d:0,x:p.x+sin(h)*V*t,z:p.z+cos(h)*V*t,y:p.y+vy*t-YC/2*t*t+(tur=='halka'?1.2:0),h,hava:1});
   for(let k=1;k<=5;k++)if(k!=3)hava(T*k/5,'para');hava(T*.6,'halka');
   x+=sin(h)*c[1];z+=cos(h)*c[1];y=p.y+c[2];s+=c[1];sec++;koy('yol');egim=0}
  else if(c[0]=='L'){const R=10,kay=w+3;D.push({i:P.length-1,x,y,z,h,R,w,kay,son:P.length});
   x+=-cos(h)*kay;z+=sin(h)*kay;s+=2*PI*R;sec++;koy('yol')}
  const n=P.length-n0;
  if(e.p)for(let m=5;m<n-2;m+=e.p=='z'?5:7)nes('para',n0+m,e.p=='z'?sin(m/9)*4:0);
  for(const o of e.o||[]){const i=min(P.length-1,n0+Math.round(o[1]*n));
   if(o[0]=='lobut')for(let r=0;r<4;r++)for(let q=0;q<=r;q++)nes('lobut',min(P.length-1,i+r*2),(q-r/2)*2.4);
   else nes(o[0],i,o[2],o[0]=='top'||o[0]=='kol'?{faz:i*.7}:null);
   if(o[0]=='tramp'){const p=P[i];for(let q=1;q<=5;q++){const t=q*.28;N.push({t:'para',i,d:0,x:p.x+sin(p.h)*31*t,z:p.z+cos(p.h)*31*t,y:p.y+20*t-YC/2*t*t,h:p.h,hava:1})}}}
 }
 const bitis=P.length-46;
 // bitişten sonra çarpılacak kutu duvarı
 if(!lv.sonsuz)for(let q=-2;q<=2;q++)for(let k=0;k<2;k++)nes('kutu',bitis+22,q*2.3,{kat:k,son:1});
 // kayıt noktaları: her parçanın başı ve uzun parçalarda 70 metrede bir
 for(let i=0,b=0;i<P.length;i++){if(i&&P[i].sec!=P[i-1].sec)b=i;
  let u=i;while(u<P.length&&P[u].sec==P[i].sec&&u-i<70)u++;
  if(i==b+8||(i>b+8&&(i-b-8)%70==0&&u-i>=70))CP.push(i)}
 N.forEach((o,i)=>{o.no=i});
 return{P,N,D,BOS,CP,basla,bitis,tur:'yol',lv,top:N.filter(o=>o.t=='para').length}}

/* ---- Pist Yap: her harf bir parça; her parça kendi yaklaşma ve iniş yoluyla gelir, hangi sırayla dizilirse dizilsin sürülebilir ---- */
const PARCA={
 d:['Düz',()=>[['S',60,{p:'c'}]]],l:['Sola',()=>[['T',45,60,2]]],r:['Sağa',()=>[['T',-45,60,2]]],
 z:['Zıpla',()=>[['S',50,{p:'c'}],['R',5,18],['G',28,-3],['S',95,{p:'c'}]]],
 i:['Dev uçuş',()=>[['S',55,{p:'c',o:[['ok',.6,0]]}],['R',6,20],['G',44,-14],['S',125,{p:'c'}]]],
 w:['Dalga',()=>[['W',4,2.3,21],['S',25]]],h:['Halka',()=>[['S',45],['L'],['S',45,{p:'c'}]]],
 t:['Trambolin',()=>[['S',150,{o:[['tramp',.22,0]]}]]],k:['Dönen kol',()=>[['S',85,{p:'z',o:[['kol',.55,0]]}]]],
 b:['Bovling',()=>[['S',85,{p:'c',o:[['lobut',.65,0]]}]]],a:['Arabalar',()=>[['S',90,{p:'c',o:[['araba',.3,-3],['araba',.5,3],['araba',.7,-1]]}]]],
 y:['Yokuş',()=>[['U',15,80],['S',15]]]},PEN=30;
// yeni kısım eski yolun içinden geçiyor mu
function cakisir(Y,bas){const P=Y.P,A=[];for(let i=0;i<P.length;i+=3)A.push([i,P[i].x,P[i].y,P[i].z,6]);
 for(const b of Y.BOS){const p=P[b.i],q=P[b.i+1];for(const t of[.25,.5,.75])A.push([b.i,p.x+(q.x-p.x)*t,p.y+2,p.z+(q.z-p.z)*t,9])}
 for(const d of Y.D)for(const t of[-8,0,8])A.push([d.i,d.x+sin(d.h)*t-cos(d.h)*d.kay/2,d.y+3,d.z+cos(d.h)*t+sin(d.h)*d.kay/2,26]);
 const yeni=A.filter(a=>a[0]>=bas);for(const a of yeni)for(const b of A){if(abs(a[0]-b[0])<42)continue;const u=a[1]-b[1],v=a[3]-b[3];if(u*u+v*v<290){const d=a[2]-b[2];if(d>0?d<b[4]+2.5:-d<a[4]+2.5)return true}}return false}
const pistBel=new Map([['',[]]]);
// dizi -> yol parçaları; yer yoksa null. Önüne yol çıkarsa kendiliğinden üstünden geçer.
function pistYol(d){if(pistBel.has(d))return pistBel.get(d);const on=pistYol(d.slice(0,-1));let son=null;if(on){const bas=yolKur({yol:on,sonsuz:1}).P.length;
  for(const e of[[],[['U',14,75]],[['U',-14,75]],[['U',28,130]],[['U',-28,130]]]){const yol=on.concat(e,PARCA[d[d.length-1]][1]());if(!cakisir(yolKur({yol:yol.concat([['S',70]]),sonsuz:1}),max(0,bas-2))){son=yol;break}}}
 if(pistBel.size>600)pistBel.clear(),pistBel.set('',[]);pistBel.set(d,son);return son}
const pist=(d,tema)=>{const y=pistYol(d);return y&&{ad:'Senin pistin',tema,yol:y.concat([['S',70,{p:'c'}]]),pist:1,sonsuz:0}};

// yol üstünde yer: {y, d, i, e(ileri eğim), h, w, kor} ya da null
function yolYer(Y,x,z,ip,gen){const P=Y.P;let en=1e9,iy=ip;
 for(let i=max(0,ip-25),b=min(P.length-1,ip+60);i<=b;i++){const p=P[i],q=(p.x-x)**2+(p.z-z)**2;if(q<en){en=q;iy=i}}
 const p=P[iy],t=(x-p.x)*sin(p.h)+(z-p.z)*cos(p.h),d=-(x-p.x)*cos(p.h)+(z-p.z)*sin(p.h);
 let q=t>0?P[iy+1]:P[iy-1],y=p.y,e=0,var_=abs(t)<=1;
 if(q&&q.sec==p.sec){e=(q.y-p.y)*(t>0?1:-1);y=p.y+(q.y-p.y)*min(1,abs(t))}
 else{const r=t>0?P[iy-1]:P[iy+1];if(r&&r.sec==p.sec)e=(p.y-r.y)*(t>0?1:-1);if(abs(t)>.6)var_=false}
 if(abs(d)>p.w/2+(gen||.3))var_=false;
 return{var:var_,y,d,i:iy,t,e,h:p.h,w:p.w,kor:p.kor,ref:p.y}}

/* ---- Kamyon ---- */
function kamyon(x,y,z,h){return{x,y,z,h,v:0,vy:0,yan:0,yerde:true,bas:0,yat:0,don:0,nitro:1,nitroAcik:false,hizT:0,takla:0,taklaYon:0,taklaSay:0,havada:0,i:0,cp:0,dus:0,yay:0,yayV:0,sok:0,dongu:null,bekle:0,oncekiN:false}}

function yerBul(D,k,x,z){return D.tur=='yol'?yolYer(D.yol,x,z,k.i):arenaYer(D,x,z)}

/* D: dünya {tur, yol | arena alanları, olay:[], zaman, ...}; g: {sol,sag,gaz,fren,nitro} */
function adim(D,k,g,dt){
 const yc=D.yc||YC,ol=D.olay;D.zaman+=dt;
 if(D.bitti){const hz=D.tur=='yol'&&k.i<D.yol.bitis+27;g={gaz:hz?1:0,fren:!hz&&k.v>3?1:0,sol:0,sag:0,nitro:0}}
 const basti=g.nitro&&!k.oncekiN;k.oncekiN=!!g.nitro;
 k.yayV+=(-k.yay*140-k.yayV*13)*dt;k.yay=kis(k.yay+k.yayV*dt,-.55,.4);
 if(k.dongu)return donguAdim(D,k,g,dt);
 const yon=(g.sol?1:0)-(g.sag?1:0);
 let Z=yerBul(D,k,k.x,k.z);if(D.tur=='yol')k.i=Z.i;
 k.hizT=max(0,k.hizT-dt);
 const nit=g.nitro&&k.nitro>0&&k.yerde&&!k.nitroBos;k.nitroAcik=!!nit;
 if(nit){k.nitro=max(0,k.nitro-dt*.38);if(k.nitro<=0)k.nitroBos=true}else k.nitro=min(1,k.nitro+dt*.1);
 if(!g.nitro)k.nitroBos=false;
 const V=(k.hizT>0||nit)?42:D.tur=='yol'?31:25;
 if(k.yerde){
  if(nit)k.v+=(V-k.v)*1.6*dt+6*dt;
  else if(g.gaz)k.v+=k.v<V?(4+(V-k.v)*.75)*dt:-(k.v-V)*1.2*dt;
  else k.v-=k.v*.55*dt;
  if(g.fren)k.v=k.v>.5?max(0,k.v-36*dt):max(-10,k.v-12*dt);
  k.v-=Z.e*6*dt*(k.v>12?1:0);
  const q=yon*(D.tur=='yol'?1.25:2.1)*min(1,abs(k.v)/7)*(k.v<-.5?-1:1);
  k.don+=(q-k.don)*min(1,9*dt);
 }else{k.don+=(yon*.7-k.don)*min(1,4*dt)}
 k.h+=k.don*dt;
 if(D.tur=='yol'){ // yola hizalama yardımı
  const P=D.yol.P,il=P[min(P.length-1,k.i+(k.yerde?Math.round(kis(k.v*.28,2,10)):3))],f=aci(il.h-k.h);
  if(!yon&&k.v>1)k.h+=kis(f*2.6,-1.5,1.5)*dt+(k.yerde?0:0);
  if(abs(f)>.75)k.h+=(f-Math.sign(f)*.75)*min(1,8*dt);
  if(!k.yerde&&!yon)k.yan-=Z.d*1.5*dt;
  if(k.yerde&&!yon&&abs(Z.d)>Z.w*.3)k.yan-=Math.sign(Z.d)*5*dt;
 }
 k.yan*=Math.exp(-3*dt);
 k.x+=(sin(k.h)*k.v-cos(k.h)*k.yan)*dt;k.z+=(cos(k.h)*k.v+sin(k.h)*k.yan)*dt;
 // dikey
 Z=yerBul(D,k,k.x,k.z);if(D.tur=='yol')k.i=Z.i;
 const eg=Z.e*cos(aci(Z.h-k.h))*k.v, once=k.y;
 if(k.yerde&&Z.var&&D.tur=='yol'&&k.dus>=1){ // ikinci denemeden sonra rampada hız desteği
  for(const b of D.yol.BOS)if(k.i<=b.i&&b.i-k.i<22&&k.v>6)k.v=max(k.v,min(k.v+40*dt,b.uz>32?40:32))}
 k.vy-=yc*dt;k.y+=k.vy*dt;
 if(Z.var&&k.y<=Z.y+(k.yerde?.06:0)&&once>Z.y-2.5){
  const carp=eg-k.vy;k.y=Z.y;
  if(!k.yerde||carp>6){if(carp>5)k.yayV-=min(9,carp*.45);if(!k.yerde){ol.push({t:'in',g:carp});k.havada=0;
   if(k.takla){if(k.takla>PI*1.3)taklaBitti(D,k);k.taklaKac=1}}}
  k.vy=min(19,max(-30,eg));k.yerde=true;
 }else{if(k.yerde&&k.vy>7)ol.push({t:'ucus'});k.yerde=false;k.havada+=dt}
 // havada takla
 if(basti&&!k.yerde&&!k.takla&&k.havada>.08&&k.y-(Z.var?Z.y:k.y-9)>1){k.takla=.001;k.taklaYon=k.havada<9?-1:1;ol.push({t:'taklaBas'})}
 if(k.takla){k.takla+=dt*(k.taklaKac?16:8);if(k.takla>=2*PI){if(!k.taklaKac)taklaBitti(D,k);k.takla=0;k.taklaKac=0}}
 // duruş: dört köşeden yer
 if(k.yerde){const f=(a,b)=>{const q=yerBul(D,k,k.x+sin(k.h)*a-cos(k.h)*b,k.z+cos(k.h)*a+sin(k.h)*b);return q.var&&abs(q.y-k.y)<3?q.y:k.y+a*Z.e*cos(aci(Z.h-k.h))};
  const ba=Math.atan2(f(1.7,0)-f(-1.7,0),3.4),ya=Math.atan2(f(0,1.4)-f(0,-1.4),2.8);
  k.bas+=(ba-k.bas)*min(1,16*dt);k.yat+=(ya-k.yat)*min(1,14*dt)}
 else{k.bas+=(Math.atan2(k.vy,max(12,k.v))*.75-k.bas)*min(1,2.2*dt);k.yat+=(-k.don*.25-k.yat)*min(1,3*dt)}
 if(D.tur=='yol')yolKural(D,k,Z,dt);else arenaKural(D,k,g,dt);
}
function taklaBitti(D,k){k.taklaSay++;k.nitro=min(1,k.nitro+.35);D.para+=10;D.olay.push({t:'takla',n:k.taklaSay})}

function yolKural(D,k,Z,dt){const Y=D.yol,P=Y.P,ol=D.olay;
 // korkuluk
 const sn=Z.w/2-1.9;
 if(Z.kor&&abs(Z.d)>sn&&abs(Z.d)<Z.w/2+1.2&&k.y<Z.y+1.3&&k.y>Z.y-1.5){const s=Math.sign(Z.d),f=abs(Z.d)-sn;
  k.x+=cos(Z.h)*s*f;k.z-=sin(Z.h)*s*f;k.h+=aci(Z.h-k.h)*min(1,7*dt);k.yan=0;if(!k.surt){ol.push({t:'korkuluk'});}k.surt=.3}
 k.surt=max(0,(k.surt||0)-dt);
 // takla halkasına giriş
 for(const d of Y.D)if(k.i>=d.i-1&&k.i<=d.i+1&&k.yerde&&P[k.i].sec==P[d.i].sec&&k.v>1){const t=(k.x-d.x)*sin(d.h)+(k.z-d.z)*cos(d.h);
  if(t>-.9){k.dongu={d,a:0,yan:kis(Z.d,-d.w/2+2,d.w/2-2)};k.v=max(k.v,25);k.h=d.h;ol.push({t:'dongu'});return}}
 // kayıt noktası, düşme, bitiş
 if(k.yerde&&Z.var)for(let c=k.cp+1;c<Y.CP.length;c++)if(k.i>=Y.CP[c]){k.cp=c;k.dus=0}
 const alt=min(Z.ref,P[min(P.length-1,k.i+30)].y);
 if(k.y<alt-13){k.dus++;ol.push({t:'dustu'});dogur(D,k);return}
 if(!D.bitti&&k.i>=Y.bitis){D.bitti=true;D.sure=D.zaman;ol.push({t:'bitti'})}
 if(k.i>P.length-7&&k.v>0)k.v=max(0,k.v-90*dt);
 // nesneler
 for(const o of Y.N){if(o.yok||o.i<k.i-45||o.i>k.i+45)continue;
  if(o.t=='top'){o.sal=sin(D.zaman*1.7+o.faz);const dd=o.sal*Z.w*.48,ox=o.x-cos(o.h)*dd,oz=o.z+sin(o.h)*dd;
   if((ox-k.x)**2+(oz-k.z)**2<10&&k.y<o.y+4&&!(k.carpT>D.zaman)){k.carpT=D.zaman+.8;k.yan+=(Z.d>dd?1:-1)*13;k.v*=.6;k.yayV-=3;ol.push({t:'carp',x:ox,y:o.y+2,z:oz})}continue}
  if(o.t=='kol'){o.aci=D.zaman*1.5+o.faz;const a=o.h+o.aci,u=k.x-o.x,w=k.z-o.z,L=Z.w/2-.6,b=kis(u*sin(a)+w*cos(a),-L,L),ex=u-sin(a)*b,ez=w-cos(a)*b;
   if(ex*ex+ez*ez<4.4&&k.y<o.y+2.4&&!(k.carpT>D.zaman)){k.carpT=D.zaman+1;k.yan+=(Z.d>0?1:-1)*(abs(Z.d)>Z.w*.3?-9:10);k.v*=.55;k.yayV-=3;ol.push({t:'carp',x:o.x+sin(a)*b,y:o.y+1.8,z:o.z+cos(a)*b})}continue}
  const dx=o.x-k.x,dz=o.z-k.z,il=dx*sin(k.h)+dz*cos(k.h),yn=-dx*cos(k.h)+dz*sin(k.h),dy=o.y+(o.kat||0)*2-k.y;
  if(o.t=='para'){if(abs(il)<3&&abs(yn)<2.9&&abs(dy)<(o.hava?4.5:3.2)){o.yok=1;D.para++;D.toplanan++;ol.push({t:'para',o})}}
  else if(o.t=='halka'){if(abs(il)<2.5&&abs(yn)<6&&abs(dy)<6){o.yok=1;D.para+=5;k.nitro=min(1,k.nitro+.4);ol.push({t:'halka',o})}}
  else if(o.t=='tramp'){if(k.yerde&&abs(il)<2.8&&abs(yn)<5.4){k.vy=20;k.y+=.3;k.yerde=false;k.havada=0;k.v=max(k.v,24);k.yayV+=5;ol.push({t:'zipla'})}}
  else if(o.t=='ok'){if(k.yerde&&abs(il)<2.5&&abs(yn)<4.5){if(!(k.okT>D.zaman)){k.okT=D.zaman+1;ol.push({t:'hiz'})}k.v=max(k.v,40);k.hizT=1.6}}
  else if(abs(il)<3&&abs(yn)<(o.t=='araba'?2.9:2.4)&&dy>-2.5&&dy<3.2){o.yok=1;k.v*=o.t=='araba'?.95:.985;if(o.t=='araba'&&k.yerde){k.yayV+=3.5}D.para+=o.t=='araba'?5:1;D.kirilan++;ol.push({t:'kir',o,hiz:k.v,h:k.h})}
 }}

function dogur(D,k){if(D.tur=='yol'){const p=D.yol.P[D.yol.CP[k.cp]||D.yol.basla];k.x=p.x;k.y=p.y+1.5;k.z=p.z;k.h=p.h;k.i=D.yol.CP[k.cp]||D.yol.basla;k.v=8}
 else{k.x=0;k.z=0;k.y=arenaYer(D,0,0).y+3;k.v=0}
 k.vy=0;k.yan=0;k.takla=0;k.taklaKac=0;k.bas=k.yat=0;k.don=0;k.dongu=null;k.yerde=false;k.havada=0;k.hizT=0;D.olay.push({t:'dogdu'})}

function donguKonum(d,a,yan){const s=-(0),f=sin(a)*d.R,yk=(1-cos(a))*d.R,l=yan+d.kay*a/(2*PI);
 return{x:d.x+sin(d.h)*f-cos(d.h)*l,y:d.y+yk,z:d.z+cos(d.h)*f+sin(d.h)*l}}
function donguAdim(D,k,g,dt){const u=k.dongu,d=u.d;k.v=max(23,k.v-(sin(u.a)*9)*dt);u.a+=k.v/d.R*dt;
 const yon=(g.sol?1:0)-(g.sag?1:0);u.yan=kis(u.yan-yon*6*dt,-d.w/2+2,d.w/2-2);
 const q=donguKonum(d,min(u.a,2*PI),u.yan);k.x=q.x;k.y=q.y;k.z=q.z;k.bas=u.a;k.yat=0;k.h=d.h;k.yerde=true;k.don=0;
 if(u.a>=2*PI){k.dongu=null;k.bas=0;k.i=d.son;k.vy=0;k.y=d.y;k.x+=sin(d.h)*1;k.z+=cos(d.h)*1;D.para+=10;k.nitro=min(1,k.nitro+.5);D.olay.push({t:'donguBitti'})}}

/* ---- Yıkım alanı ---- */
function rasgele(t){return()=>{t|=0;t=t+0x6D2B79F5|0;let r=Math.imul(t^t>>>15,1|t);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296}}
function arenaKur(lv,no){const R=rasgele(77+no*13),T=[],N=[];
 for(let i=0;i<lv.tepe;i++){const a=i/lv.tepe*2*PI+.5,m=lv.r*(.45+.12*(i%2));T.push({x:sin(a)*m,z:cos(a)*m,r:10+R()*3,y:3.2+R()*1.3})}
 const bos=(x,z,r)=>T.every(t=>(t.x-x)**2+(t.z-z)**2>(t.r+1)**2)&&N.every(o=>(o.x-x)**2+(o.z-z)**2>(r+o.r)**2)&&x*x+z*z>140;
 const CAP={kutu:2.6,araba:3,varil:2.2,kule:3.6};
 for(const t of ['kule','araba','varil','kutu'])for(let i=0;i<(lv.n[t]||0);i++)for(let d=0;d<400;d++){const a=R()*2*PI,m=Math.sqrt(R())*(lv.r-7),x=sin(a)*m,z=cos(a)*m;
  if(bos(x,z,CAP[t]+1)){N.push({t,x,z,y:0,r:CAP[t],h:R()*6,no:N.length});break}}
 const rak=[];for(let i=0;i<lv.rakip;i++){const a=i/lv.rakip*2*PI+1,m=lv.r*.75;rak.push({x:sin(a)*m,z:cos(a)*m,y:0,h:a+PI,v:0,can:3,kx:0,kz:0,hx:0,hz:0,sure:0,bas:0,no:i,bek:0})}
 for(let i=0;i<(lv.dev||0);i++){const a=i*PI+.4,m=lv.r*.6;rak.push({x:sin(a)*m,z:cos(a)*m,y:0,h:a+PI,v:0,can:9,dev:1,kx:0,kz:0,hx:0,hz:0,sure:0,bas:0,no:rak.length,bek:0})}
 return{tur:'arena',lv,r:lv.r,T,N,rak,yc:lv.yc||0,hedef:N.length+rak.length,kalan:N.length+rak.length}}
function arenaYer(D,x,z){let y=0,ex=0,ez=0;for(const t of D.T){const dx=x-t.x,dz=z-t.z,q=Math.hypot(dx,dz);if(q<t.r){const a=PI*q/t.r;y+=t.y*(1+cos(a))/2;if(q>.01){const s=-t.y*PI/t.r*sin(a)/2;ex+=s*dx/q;ez+=s*dz/q}}}
 const e=Math.hypot(ex,ez);return{var:true,y,d:0,i:0,e,h:e?Math.atan2(ex,ez):0,w:99,ref:y}}
function kirA(D,k,o,hiz){if(o.yok)return;o.yok=1;D.kalan--;D.para+=o.t=='kule'?8:o.t=='araba'?5:3;D.kirilan++;D.olay.push({t:'kir',o,hiz,h:k.h});
 if(o.t=='varil'){D.olay.push({t:'patla',x:o.x,y:1,z:o.z});D.sira.push({o,z:D.zaman+.16})}}
function arenaKural(D,k,g,dt){const ol=D.olay;
 const m=Math.hypot(k.x,k.z),s=D.r-2.5;
 if(m>s){const nx=k.x/m,nz=k.z/m;k.x=nx*s;k.z=nz*s;const c=sin(k.h)*nx+cos(k.h)*nz;
  if(c*k.v>9&&!(k.carpT>D.zaman)){k.carpT=D.zaman+.5;k.v*=-.35;k.yayV-=2;ol.push({t:'korkuluk'})}
  else if(c*k.v>0){const te=Math.atan2(nx,nz),f=aci(k.h-te);k.h+=(f>=0?1:-1)*2.6*dt;k.v*=1-1.2*dt}}
 D.sira=D.sira.filter(q=>{if(q.z>D.zaman)return true;
  for(const o of D.N)if(!o.yok&&(o.x-q.o.x)**2+(o.z-q.o.z)**2<64)kirA(D,k,o,18);
  for(const r of D.rak)if(r.can>0&&(r.x-q.o.x)**2+(r.z-q.o.z)**2<64)rakVur(D,r,2,r.x-q.o.x,r.z-q.o.z);return false});
 for(const o of D.N){if(o.yok)continue;const q=Math.hypot(o.x-k.x,o.z-k.z);if(q<o.r+1.1&&k.y<5&&(abs(k.v)>3||!k.yerde)){kirA(D,k,o,k.v);k.v*=o.t=='kule'?.75:.93;if(o.t=='araba')k.yayV+=3.5}
  else if(q<o.r+.6&&k.y<3){k.x+=(k.x-o.x)/q*.2;k.z+=(k.z-o.z)/q*.2}}
 for(const r of D.rak){if(r.can<=0)continue;r.sure-=dt;r.bek=max(0,r.bek-dt);
  if(r.sure<=0){r.sure=2.5+((r.no*7+D.zaman*3)%3);if((r.no+Math.floor(D.zaman/5))%3==0){r.hx=k.x;r.hz=k.z}else{const a=(D.zaman*1.3+r.no*2.1)%(2*PI),u=D.r*.65;r.hx=sin(a)*u;r.hz=cos(a)*u}}
  const f=aci(Math.atan2(r.hx-r.x,r.hz-r.z)-r.h);r.h+=kis(f*2,-1.5,1.5)*dt;
  r.v+=((r.bek?0:r.dev?10:12)-r.v)*min(1,1.5*dt);r.kx*=Math.exp(-2*dt);r.kz*=Math.exp(-2*dt);
  r.x+=(sin(r.h)*r.v+r.kx)*dt;r.z+=(cos(r.h)*r.v+r.kz)*dt;
  const mm=Math.hypot(r.x,r.z);if(mm>D.r-3){r.x*=(D.r-3)/mm;r.z*=(D.r-3)/mm;r.sure=0}
  const Z=arenaYer(D,r.x,r.z);r.y+=(Z.y-r.y)*min(1,12*dt);r.bas+=(Math.atan(Z.e*cos(aci(Z.h-r.h)))-r.bas)*min(1,10*dt);
  const dx=r.x-k.x,dz=r.z-k.z,q=Math.hypot(dx,dz)||1;
  const DY=r.dev?6.6:4.3;if(q<DY&&abs(r.y-k.y)<(r.dev?7:3.5)){const yk=(sin(k.h)*k.v*dx+cos(k.h)*k.v*dz)/q,ters=-(sin(r.h)*r.v*dx+cos(r.h)*r.v*dz)/q;
   const it=DY-q;if(r.dev){k.x-=dx/q*it;k.z-=dz/q*it}else{r.x+=dx/q*it;r.z+=dz/q*it}
   if(yk+ters>6&&!r.bek){if(yk>4)rakVur(D,r,k.v>28?2:1,dx,dz);r.bek=1;k.v*=r.dev?-.5:.55;k.yan+=(-dx*cos(k.h)+dz*sin(k.h))/q*-5;k.yayV-=2.5;ol.push({t:'carp',x:r.x-dx/2,y:k.y+2,z:r.z-dz/2})}}
 }
 if(!D.bitti&&D.kalan<=0){D.bitti=true;D.sure=D.zaman;ol.push({t:'bitti'})}}
function rakVur(D,r,n,dx,dz){const q=Math.hypot(dx,dz)||1;r.can-=n;const it=r.dev?8:22;r.kx=dx/q*it;r.kz=dz/q*it;r.bek=1;
 if(r.can<=0){D.kalan--;D.para+=r.dev?100:15;D.kirilan++;D.olay.push({t:'rakipBitti',r,x:r.x,y:r.y+1.5,z:r.z})}else D.olay.push({t:'rakipVur',r})}

function dunya(mod,no,lv){const o={olay:[],zaman:0,para:0,toplanan:0,kirilan:0,bitti:false,sira:[],mod,no};
 if(mod=='gosteri'){o.tur='yol';o.yol=yolKur(lv||GOSTERI[no]);const p=o.yol.P[o.yol.basla];o.k=kamyon(p.x,p.y,p.z,p.h);o.k.i=o.yol.basla}
 else{Object.assign(o,arenaKur(YIKIM[no],no));o.k=kamyon(0,arenaYer(o,0,0).y,0,0)}
 return o}
function yildiz(D){if(D.tur=='yol'){const p=D.toplanan/D.yol.top;return 1+(p>=.5)+(p>=.8||(p>=.5&&D.k.taklaSay>=2))}
 const b=D.hedef*3.2;return D.sure<b?3:D.sure<b*1.7?2:1}
K.F={PARCA,PEN,pist,sonsuzEtap,yolKur,GOSTERI,YIKIM,dunya,adim,dogur,yolYer,arenaYer,donguKonum,yildiz,aci,kis,rasgele};
})(typeof window!='undefined'?window:globalThis);
