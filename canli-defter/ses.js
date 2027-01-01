// Küçük sesler kodla üretilir; sahne müzikleri ses/ klasöründe (yayin/muzik.py yapar). Dans edince müzik açılır, sonra kısılır.
const SES=(()=>{let c=null,ana,acik=true,mz=0;try{acik=localStorage.canliDefterSes!=='0'}catch{}
const ac=()=>{if(!c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return false;c=new A;ana=c.createGain();ana.gain.value=.5;ana.connect(c.destination)}if(c.state!=='running')c.resume().catch(()=>{});return acik};
addEventListener('pointerup',()=>ac(),{passive:true});
function nota(f,t,s,{tip='triangle',g=.3,f2}={}){const o=c.createOscillator(),v=c.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+s);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+s);o.connect(v).connect(ana);o.start(t);o.stop(t+s+.02)}
const cal=f=>(...a)=>{if(ac())f(c.currentTime+.01,...a)};
// ---- sahne müziği: her sahneye uyan parça, kesintisiz döner
const PAR={'buz-balosu':[126,30.47619],'kar-senligi':[148,25.94595],'kahraman-kralice':[112,34.28571]},SAH={buz:'buz-balosu',balo:'buz-balosu',deniz:'buz-balosu',orman:'kar-senligi',oz:'kar-senligi',sato:'kahraman-kralice',uzay:'kahraman-kralice'},KIS=.3;
let par=null,kay=null,mg=null,t0=0,son=null,dansta=false,no=0;
const seviye=()=>{if(mg)mg.gain.setTargetAtTime(acik?(dansta?.95:KIS):0,c.currentTime,.12)};
function kes(){no++;par=null;if(kay){try{kay.stop()}catch{}kay.disconnect();kay=null}}
async function muzik(sahne){const ad=SAH[sahne];if(ad===par)return;kes();dansta=false;if(!ad)return;par=ad;const k=no;ac();if(!c)return;
  try{if(!son||son.ad!==ad){const a=await fetch('ses/'+ad+'.mp3').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}),b=await new Promise((r,x)=>c.decodeAudioData(a,r,x));if(k!==no)return;son={ad,b}}
    if(!mg){mg=c.createGain();mg.gain.value=0;mg.connect(c.destination)}kay=c.createBufferSource();kay.buffer=son.b;kay.loop=true;kay.loopStart=.2;kay.loopEnd=.2+PAR[ad][1];kay.connect(mg);t0=c.currentTime+.05;kay.start(t0,.2);seviye()}catch{if(k===no)par=null}}
document.addEventListener('visibilitychange',()=>{if(c)(document.hidden?c.suspend():c.resume()).catch(()=>{})});
return{muzik,dur(){this.sus();kes()},vurus:()=>kay&&c.state==='running'?Math.max(0,(c.currentTime-t0)*PAR[par][0]/60):null,get calan(){return kay?par:null},get acik(){return acik},degis(){acik=!acik;try{localStorage.canliDefterSes=acik?'1':'0'}catch{}if(!acik)clearInterval(mz);seviye();return acik},
 pop:cal(t=>nota(420,t,.12,{f2:880})),tik:cal(t=>nota(700,t,.05,{g:.12})),zip:cal(t=>nota(260,t,.3,{f2:720,tip:'sine',g:.4})),kon:cal(t=>nota(190,t,.16,{f2:80,tip:'sine',g:.45})),
 gul:cal(t=>{for(let i=0;i<5;i++)nota(620+(i%2)*130-i*18,t+i*.09,.08,{tip:'sine',g:.3})}),
 parla:cal(t=>[784,988,1175,1568].forEach((f,i)=>nota(f,t+i*.07,.35,{tip:'sine',g:.2}))),vin:cal(t=>nota(300,t,.7,{f2:1100,tip:'sine',g:.25})),
 canlan:cal(t=>[392,523,659,784,1047].forEach((f,i)=>nota(f,t+i*.1,.45,{g:.25}))),
 gevele:cal((t,n=7)=>{for(let i=0;i<n;i++)nota(360+Math.random()*260,t+i*.13,.1,{tip:'square',g:.07,f2:300+Math.random()*300})}),
 dans(){dansta=true;seviye();if(!ac()||kay||par)return;clearInterval(mz);let b=0,t=c.currentTime+.05;const d=60/(8.4/Math.PI*60)/1,bas=[131,131,175,196],ez=[523,0,659,784,0,659,587,0,698,0,880,784,698,0,587,0];
  const kur=()=>{while(t<c.currentTime+.4){const k=b%4,o=Math.floor(b/8)%4;if(!k)nota(120,t,.16,{f2:45,tip:'sine',g:.7});if(k===2)nota(1900,t,.05,{tip:'square',g:.05});if(!(b%2))nota(bas[o],t,d*.45,{tip:'triangle',g:.28});const e=ez[b%16];if(e)nota(e,t,d*.5,{tip:'square',g:.06});b++;t+=d/2}};kur();mz=setInterval(kur,150)},
 sus(){dansta=false;seviye();clearInterval(mz);mz=0}}})();
