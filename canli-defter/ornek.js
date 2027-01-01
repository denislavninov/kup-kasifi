// Albümde hazır duran örnek: kodla çizilmiş, bize özel bir kış prensesi (Lila).
const ORNEK=()=>{const ci=KAGIT.yeni(KW,KH),bo=KAGIT.yeni(KW,KH),c=ci.x,b=bo.x,I='#22313f';c.lineCap=c.lineJoin='round';c.strokeStyle=I;
const yol=(d,r,k=9)=>{const p=new Path2D(d);if(r){b.fillStyle=r;b.fill(p)}if(k){c.lineWidth=k;c.stroke(p)}};
yol('M742 1040 L738 1108 Q700 1112 690 1134 L772 1134 L778 1040 M858 1040 L862 1108 Q900 1112 910 1134 L828 1134 L822 1040','#8f6ae0');
// saç arkası
yol('M800 138 C650 120 610 250 640 340 C590 400 600 500 660 540 C690 520 700 470 704 430 L896 430 C900 470 910 520 940 540 C1000 500 1010 400 960 340 C990 250 950 120 800 138Z','#ff8a4c');
// kollar
for(const s of[1,-1]){b.save();b.translate(800,0);b.scale(s,1);b.fillStyle='#ffd9c2';b.fill(new Path2D('M-70 490 C-160 520 -240 560 -312 634 L-280 670 C-210 610 -150 590 -70 580Z'));b.restore()}yol('M716 500 C640 524 560 560 490 634 M520 668 C590 610 650 590 716 578');yol('M884 500 C960 524 1040 560 1110 634 M1080 668 C1010 610 950 590 884 578');
yol('M490 634 C466 612 434 640 448 672 C462 702 506 702 520 668','#ffd9c2');yol('M1110 634 C1134 612 1166 640 1152 672 C1138 702 1094 702 1080 668','#ffd9c2');
// elbise
yol('M712 478 Q800 520 888 478 Q900 570 872 640 C940 760 1040 900 1076 1030 Q1030 1068 985 1036 Q940 1078 892 1042 Q846 1082 800 1044 Q754 1082 708 1042 Q660 1078 615 1036 Q570 1068 524 1030 C560 900 660 760 728 640 Q700 570 712 478Z','#3fb8d8');
yol('M728 640 Q800 668 872 640 L880 676 Q800 704 720 676Z','#ffd15c',7);
b.fillStyle='#8fe0f2';for(const[x,y,s]of[[800,800,26],[690,900,20],[910,900,20],[800,960,18],[620,980,14],[980,980,14]]){b.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?s*.35:s;b.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}b.fill()}
yol('M760 690 C740 820 720 930 708 1036 M840 690 C860 820 880 930 892 1036',0,5);
// boyun, yüz
b.fillStyle='#ffd9c2';b.fillRect(704,420,192,76);b.fill(new Path2D('M712 478 Q800 530 888 478Z'));yol('M766 428 C764 462 740 468 716 476 M834 428 C836 462 860 468 884 476',0,7);yol('M800 176 C706 176 684 250 690 318 C696 396 750 438 800 438 C850 438 904 396 910 318 C916 250 894 176 800 176Z','#ffe3d1');
// kâkül, taç
yol('M690 310 C690 210 760 190 800 232 C850 184 920 220 910 312 C900 262 860 250 806 268 C750 248 704 262 690 310Z','#ff8a4c',7);
yol('M716 180 L700 92 L756 136 L800 62 L844 136 L900 92 L884 180 Q800 156 716 180Z','#ffd15c',8);b.fillStyle='#ff4f7b';for(const[x,y]of[[800,128],[745,152],[855,152]]){b.beginPath();b.arc(x,y,10,0,7);b.fill()}
b.fillStyle='#ffb3b8';for(const x of[728,872]){b.beginPath();b.ellipse(x,368,22,14,0,0,7);b.fill()}
c.lineWidth=5;c.beginPath();c.moveTo(796,352);c.quadraticCurveTo(806,358,800,364);c.stroke();
return{ci,bo,yuz:[{tur:'goz',x:760,y:324,b:25},{tur:'goz',x:840,y:324,b:25},{tur:'agiz',x:800,y:394,b:27}]}};
