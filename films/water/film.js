// "น้ำเปล่าขวดเดียว" (One Bottle of Water): about 3 minutes, Thai dialogue, TH and EN subtitles burned in after render.
// Structure (Thai tear-jerker ad formula): in-medias-res hook -> misunderstanding -> ritual x30 -> the night the order never comes -> reveal -> mirror ending -> fact card.
const FONT="Kanit, Sarabun, sans-serif";
const TON={skin:'#F2D7B0',cloth:'#F08A24',hood:'#C9661A',hand:'#F2D7B0',face:INK,leg:'#26334F',shoe:'#17141F',finger:INK};
const BIRD={skin:'#8A5A3C',cloth:'#2FA35B',hood:'#1F7A43',hand:'#8A5A3C',face:'#FFFFFF',leg:'#2C2A49',shoe:'#17141F',finger:'#5b5468'};
const YAI={skin:'#EAD2B4',cloth:'#9A6FB0',hood:'#6E4A86',hand:'#EAD2B4',face:INK,leg:'#4A3B5C',shoe:'#17141F',finger:INK,hair:'#DCD6E2'};
const GUARD={skin:'#D9B48C',cloth:'#3B4A6B',hood:'#26314A',hand:'#D9B48C',face:INK,leg:'#1E2436',shoe:'#0f0d15',finger:INK};
const C=[0,210,735,915,1740,2220,2790,2940,3390,3630,3990,4560,4740,5040,5340];

// ---------- dialogue helpers (LINES from lines.js) ----------
const LN={};for(const l of LINES)LN[l.id]=l;
function mouthOf(who,t){for(const l of LINES)if(l.who===who&&t>l.t-.05&&t<l.t+l.d)return talk(t,l.t+.05,l.t+l.d-.12,11);return 0}
// ---------- screen-space helpers ----------
function txt(str,x,y,size,a,col='#FFF1DC',w=700,font=FONT){if(a<=0)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=clamp(a);ctx.font=`${w} ${size}px ${font}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='rgba(10,5,20,.6)';ctx.fillText(str,x+3,y+4);ctx.fillStyle=col;ctx.fillText(str,x,y);ctx.restore()}
function flash(a,col='255,244,226'){if(a<=0)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=`rgba(${col},${clamp(a)})`;ctx.fillRect(0,0,W,H);ctx.restore()}
function dark(a){if(a<=0)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=`rgba(8,4,16,${clamp(a)})`;ctx.fillRect(0,0,W,H);ctx.restore()}
function stamp(str,a){if(a<=0)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=clamp(a);ctx.fillStyle='rgba(10,5,20,.55)';ctx.beginPath();ctx.roundRect(70,60,250,84,16);ctx.fill();ctx.fillStyle='#FFD58E';ctx.font=`800 54px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(str,195,104);ctx.restore()}

// ---------- props ----------
function helmet(x,p,col='#F08A24'){const hy=p.y+(-HR-20+(p.headY||0))*p.s,hx=p.x+(p.headX||0)*p.s,f=p.face||1;x.save();x.translate(hx,hy);x.scale(p.s,p.s);x.rotate(p.tilt||0);
 x.fillStyle=col;x.beginPath();x.arc(0,-34,HR+14,Math.PI*1.0,Math.PI*2.0);x.lineTo(HR+14,-30);x.lineTo(-HR-14,-30);x.closePath();x.fill();
 x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.ellipse(-34*f,-96,38,13,-.3*f,0,7);x.fill();x.fillStyle='#1A1626';x.beginPath();x.roundRect(-HR-16,-40,2*HR+32,14,7);x.fill();x.fillStyle='#1A1626';x.fillRect(f*(HR-6),-30,10,60);x.restore()}
function bottle(x,cx,by,s=1,a=1){x.save();x.globalAlpha*=a;x.translate(cx,by);x.scale(s,s);x.fillStyle='rgba(190,225,245,.85)';x.beginPath();x.roundRect(-16,-74,32,74,8);x.fill();x.beginPath();x.moveTo(-16,-66);x.quadraticCurveTo(-14,-92,-6,-96);x.lineTo(6,-96);x.quadraticCurveTo(14,-92,16,-66);x.fill();
 x.fillStyle='#3E8FD0';x.fillRect(-7,-108,14,13);x.fillStyle='#2D6FB0';x.fillRect(-16,-52,32,18);x.fillStyle='rgba(255,255,255,.55)';x.fillRect(-10,-70,5,58);x.restore()}
function stool(x,cx,fy,s=1,col='#D6413C'){x.save();x.translate(cx,fy);x.scale(s,s);x.fillStyle=col;x.beginPath();x.roundRect(-70,-150,140,22,8);x.fill();x.beginPath();x.moveTo(-62,-130);x.lineTo(-74,0);x.lineTo(-54,0);x.lineTo(-40,-130);x.fill();x.beginPath();x.moveTo(62,-130);x.lineTo(74,0);x.lineTo(54,0);x.lineTo(40,-130);x.fill();x.fillStyle='rgba(0,0,0,.18)';x.fillRect(-60,-128,120,8);x.restore()}
// motorbike with a delivery box. cx = centre, fy = floor. face 1 = right.
function bike(x,cx,fy,s=1,face=1,spin=0){x.save();x.translate(cx,fy);x.scale(s*face,s);
 for(const wx of [-180,190]){x.fillStyle='#14111F';x.beginPath();x.arc(wx,-70,70,0,7);x.fill();x.fillStyle='#5D5A70';x.beginPath();x.arc(wx,-70,30,0,7);x.fill();x.strokeStyle='#14111F';x.lineWidth=5;for(let k=0;k<3;k++){const a=spin+k*2.09;x.beginPath();x.moveTo(wx,-70);x.lineTo(wx+Math.cos(a)*28,-70+Math.sin(a)*28);x.stroke()}}
 x.fillStyle='#2C2F45';x.beginPath();x.moveTo(-200,-120);x.lineTo(-60,-150);x.lineTo(110,-150);x.lineTo(200,-90);x.lineTo(150,-70);x.lineTo(-120,-80);x.closePath();x.fill();
 x.fillStyle='#C8323A';x.beginPath();x.moveTo(70,-150);x.lineTo(150,-260);x.lineTo(200,-250);x.lineTo(170,-150);x.closePath();x.fill();x.fillStyle='#1A1626';x.beginPath();x.roundRect(-150,-180,190,34,14);x.fill();
 x.strokeStyle='#1A1626';x.lineWidth=12;x.lineCap='round';x.beginPath();x.moveTo(160,-250);x.lineTo(130,-320);x.lineTo(90,-330);x.stroke();x.fillStyle='#FFE6A8';x.beginPath();x.ellipse(206,-232,14,20,0,0,7);x.fill();
 x.fillStyle='#F08A24';x.beginPath();x.roundRect(-300,-370,170,180,12);x.fill();x.fillStyle='#C9661A';x.fillRect(-300,-300,170,12);x.fillStyle='rgba(255,255,255,.85)';x.font='800 34px Kanit, sans-serif';x.textAlign='center';x.save();x.scale(face,1);x.fillText('ส่ง',(-215)*face,-322);x.restore();x.restore()}
function headBeam(x,cx,fy,s,face,a=1){x.save();x.globalCompositeOperation='screen';const hx=cx+206*s*face,hy=fy-232*s;const g=x.createLinearGradient(hx,0,hx+900*face,0);g.addColorStop(0,`rgba(255,236,190,${.45*a})`);g.addColorStop(1,'rgba(255,236,190,0)');x.fillStyle=g;x.beginPath();x.moveTo(hx,hy-10);x.lineTo(hx+900*face,hy-160);x.lineTo(hx+900*face,fy+40);x.lineTo(hx,hy+14);x.closePath();x.fill();x.restore()}

// ---------- SET: Bangkok soi at 2 a.m. (rider hangout + riding) ----------
const SOI_Y=930;
const SHOPS=(()=>{const r=rng(61),a=[];let px=-1400;while(px<5200){const w=300+r()*160;a.push({x:px,w,h:420+r()*260,c:['#2B2346','#33284F','#2A2F4C'][Math.floor(r()*3)],sign:r(),lit:r()});px+=w+6}return a})();
function soiSky(x){const g=x.createLinearGradient(0,-400,0,700);g.addColorStop(0,'#0C0A22');g.addColorStop(1,'#2A2150');x.fillStyle=g;x.fillRect(-1600,-600,7400,1500);x.fillStyle='rgba(255,170,120,.10)';x.beginPath();x.ellipse(1800,640,2600,260,0,0,7);x.fill();
 const r=rng(4);for(let i=0;i<40;i++){x.fillStyle=`rgba(255,240,220,${.2+.4*r()})`;x.fillRect(-1400+r()*7000,-300+r()*500,3,3)}
 x.fillStyle='#17132E';for(let i=0;i<14;i++){const bx=-1500+i*520,bh=500+((i*137)%5)*120;x.fillRect(bx,640-bh,300,bh)}x.fillStyle='rgba(255,200,130,.35)';const r2=rng(8);for(let i=0;i<160;i++)x.fillRect(-1500+r2()*7300,140+r2()*480,5,8)}
function soiShops(x,t){for(const s of SHOPS){const top=KERB-s.h;x.fillStyle=s.c;x.fillRect(s.x,top,s.w,s.h);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(s.x,top,s.w,16);
  for(let j=0;j<2;j++){x.fillStyle=s.lit>.4&&j===0?'rgba(255,200,130,.55)':'#1B1633';x.fillRect(s.x+40,top+50+j*110,s.w-80,70)}
  x.fillStyle='#1B1633';x.fillRect(s.x+20,KERB-260,s.w-40,260);x.strokeStyle='rgba(255,255,255,.06)';x.lineWidth=3;for(let k=0;k<12;k++){x.beginPath();x.moveTo(s.x+20,KERB-250+k*21);x.lineTo(s.x+s.w-20,KERB-250+k*21);x.stroke()}
  if(s.sign>.55){const sg=['#C8323A','#2D6FB0','#E9B872'][Math.floor(s.sign*30)%3];x.fillStyle=sg;x.beginPath();x.roundRect(s.x+30,KERB-330,s.w-60,56,8);x.fill();x.fillStyle='rgba(255,250,235,.9)';x.font='700 34px Kanit, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(['ร้านข้าวต้ม','ซ่อมรถ','ร้านยา','เสริมสวย','โชห่วย'][Math.floor(s.sign*97)%5],s.x+s.w/2,KERB-301)}}
 // convenience store glow (no brand)
 const cx=2350;x.fillStyle='#F4F1E8';x.fillRect(cx,KERB-300,520,300);x.fillStyle='#BFE6E0';x.fillRect(cx+20,KERB-260,480,240);x.fillStyle='#2FA35B';x.fillRect(cx,KERB-340,520,46);x.fillStyle='#fff';x.font='800 32px Kanit, sans-serif';x.textAlign='center';x.fillText('ร้านสะดวกซื้อ 24 ชม.',cx+260,KERB-317);
 x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(cx+260,KERB-120,40,cx+260,KERB-120,700);g.addColorStop(0,'rgba(190,240,230,.35)');g.addColorStop(1,'rgba(190,240,230,0)');x.fillStyle=g;x.fillRect(cx-700,KERB-800,1900,1400);x.restore();
 // wires
 x.strokeStyle='rgba(10,8,20,.8)';x.lineWidth=3;for(let k=0;k<4;k++){x.beginPath();x.moveTo(-1500,200+k*14);for(let px=-1500;px<5300;px+=700)x.quadraticCurveTo(px+350,260+k*14,px+700,200+k*14);x.stroke()}
 for(const px of [-600,800,2200,3600]){x.fillStyle='#1A1626';x.fillRect(px-8,180,16,600)}}
function soiLamp(x,lx,t){x.fillStyle='#1A1626';x.fillRect(lx-7,300,14,SOI_Y-300);x.fillRect(lx-7,300,120,10);const fl=.92+.08*Math.sin(t*37)*Math.sin(t*5.3);x.fillStyle=`rgba(255,226,170,${fl})`;x.beginPath();x.ellipse(lx+110,318,34,12,0,0,7);x.fill();
 x.save();x.globalCompositeOperation='screen';const g=x.createLinearGradient(0,320,0,SOI_Y+60);g.addColorStop(0,`rgba(255,214,150,${.34*fl})`);g.addColorStop(1,'rgba(255,214,150,0)');x.fillStyle=g;x.beginPath();x.moveTo(lx+80,320);x.lineTo(lx+140,320);x.lineTo(lx+420,SOI_Y+60);x.lineTo(lx-200,SOI_Y+60);x.closePath();x.fill();x.restore()}
function soiGround(x,ox=0){let g=x.createLinearGradient(0,KERB,0,1200);g.addColorStop(0,'#2E2748');g.addColorStop(1,'#15112A');x.fillStyle=g;x.fillRect(-1600,KERB,7400,800);x.fillStyle='#3A3158';x.fillRect(-1600,KERB,7400,22);
 x.fillStyle='rgba(255,230,170,.35)';for(let i=-12;i<40;i++)x.fillRect(i*240-ox%240,1010,120,8);
 g=x.createLinearGradient(0,KERB+30,0,1150);g.addColorStop(0,'rgba(255,190,130,.10)');g.addColorStop(1,'rgba(255,190,130,0)');x.fillStyle=g;x.fillRect(-1600,KERB+30,7400,400)}
// food cart with a hanging bulb and steam
function cart(x,cx,t){x.fillStyle='#8A3B4E';x.beginPath();x.roundRect(cx-170,SOI_Y-330,340,40,8);x.fill();x.fillStyle='#C7C3CF';x.fillRect(cx-150,SOI_Y-290,300,180);x.fillStyle='#9F9AAB';x.fillRect(cx-150,SOI_Y-150,300,12);
 x.fillStyle='#14111F';for(const w of [cx-110,cx+110]){x.beginPath();x.arc(w,SOI_Y-40,40,0,7);x.fill()}x.fillStyle='#5D5A70';x.fillRect(cx-140,SOI_Y-110,280,40);
 x.fillStyle='#2A1838';x.fillRect(cx-150,SOI_Y-560,8,230);x.fillRect(cx+142,SOI_Y-560,8,230);x.fillStyle='#C8323A';x.beginPath();x.moveTo(cx-210,SOI_Y-560);x.lineTo(cx+210,SOI_Y-560);x.lineTo(cx+180,SOI_Y-610);x.lineTo(cx-180,SOI_Y-610);x.closePath();x.fill();
 const sw=Math.sin(t*1.3)*6;x.strokeStyle='#1A1626';x.lineWidth=3;x.beginPath();x.moveTo(cx,SOI_Y-560);x.lineTo(cx+sw,SOI_Y-470);x.stroke();x.fillStyle='#FFE6A8';x.beginPath();x.arc(cx+sw,SOI_Y-458,16,0,7);x.fill();
 x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(cx+sw,SOI_Y-458,10,cx+sw,SOI_Y-458,460);g.addColorStop(0,'rgba(255,214,150,.55)');g.addColorStop(1,'rgba(255,214,150,0)');x.fillStyle=g;x.fillRect(cx-500,SOI_Y-900,1000,1000);x.restore();
 x.fillStyle='rgba(240,235,250,.10)';for(let k=0;k<5;k++){const ph=(t*.35+k/5)%1;x.beginPath();x.ellipse(cx-60+k*28+Math.sin(t+k)*14,SOI_Y-300-ph*220,24+ph*30,16+ph*18,0,0,7);x.fill()}}
function hangout(t,cam,night2){let x=layer('sky',cam,.3);soiSky(x);x=layer('shops',cam,.7);soiShops(x,t);x=layer('gnd',cam);soiGround(x);soiLamp(x,360,t);cart(x,1500,t);
 stool(x,1180,SOI_Y,.9);stool(x,1830,SOI_Y,.9,'#2D6FB0');bike(x,-120,SOI_Y,.62,1);bike(x,2250,SOI_Y,.62,-1)}

// ---------- SET: old flat corridor, 12th floor ----------
const CF=900,DOORS=[[240,'1202'],[1000,'1204'],[1760,'1206']];
function corridor(x,t,fl=1,dawn=0){let g=x.createLinearGradient(0,120,0,CF);g.addColorStop(0,'#3E5A58');g.addColorStop(1,'#56746B');x.fillStyle=g;x.fillRect(-900,100,3800,CF-100);
 x.fillStyle='#2F4644';x.fillRect(-900,CF-60,3800,60);x.fillStyle='#22302F';x.fillRect(-900,40,3800,80);
 x.fillStyle='rgba(30,40,40,.25)';for(let i=0;i<9;i++)x.fillRect(-700+i*470,520+((i*7)%3)*40,140,16);// water stains
 g=x.createLinearGradient(0,CF,0,1200);g.addColorStop(0,'#8C8576');g.addColorStop(1,'#4F4A44');x.fillStyle=g;x.fillRect(-900,CF,3800,400);x.strokeStyle='rgba(40,34,30,.35)';x.lineWidth=3;for(let i=-6;i<20;i++){x.beginPath();x.moveTo(i*190,CF);x.lineTo(i*260-480,1200);x.stroke()}
 for(const [dx,num] of DOORS){x.fillStyle='#2A2222';x.fillRect(dx-128,CF-540,256,540);x.fillStyle='#7A4E3A';x.fillRect(dx-110,CF-522,220,522);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(dx-90,CF-500,80,220);x.fillRect(dx+10,CF-500,80,220);x.fillRect(dx-90,CF-250,180,220);
  x.fillStyle='#E9E2CF';x.beginPath();x.roundRect(dx-46,CF-600,92,40,6);x.fill();x.fillStyle='#2A2222';x.font='800 30px Kanit, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(num,dx,CF-579);
  x.fillStyle='#C9B98A';x.beginPath();x.arc(dx+80,CF-270,9,0,7);x.fill();
  // shoes outside, and a shoe rack
  x.fillStyle='#3A3550';x.fillRect(dx+150,CF-120,120,120);x.fillStyle='#24203A';x.fillRect(dx+150,CF-62,120,8);x.fillStyle='#B8455A';x.beginPath();x.roundRect(dx+160,CF-100,46,18,8);x.fill();x.fillStyle='#4A6FA0';x.beginPath();x.roundRect(dx+212,CF-40,50,18,8);x.fill()}
 // fluorescent tube (flicker driven by fl)
 for(const lx of [620,1380]){x.fillStyle='#22302F';x.fillRect(lx-120,118,240,12);x.fillStyle=`rgba(230,255,245,${.35+.65*fl})`;x.fillRect(lx-110,130,220,14);
  x.save();x.globalCompositeOperation='screen';const gg=x.createRadialGradient(lx,140,10,lx,300,700);gg.addColorStop(0,`rgba(200,245,230,${.30*fl})`);gg.addColorStop(1,'rgba(200,245,230,0)');x.fillStyle=gg;x.fillRect(lx-900,100,1800,1100);x.restore()}
 if(dawn>0){x.fillStyle=`rgba(255,200,150,${.15*dawn})`;x.fillRect(-900,100,3800,1100)}}
// door 1204 open amount 0..1, drawn over the room behind it. inside(x) paints the doorway interior (dark room) before the leaf.
function doorLeaf(x,dx,open){x.fillStyle='#120E16';x.fillRect(dx-110,CF-522,220,522);const g=x.createLinearGradient(dx-110,0,dx+110,0);g.addColorStop(0,'rgba(255,190,120,.12)');g.addColorStop(1,'rgba(255,190,120,0)');x.fillStyle=g;x.fillRect(dx-110,CF-522,220,522);
 const w=220*(1-open*.82),hx=dx+110;x.fillStyle='#7A4E3A';x.beginPath();x.moveTo(hx-w,CF-522-open*18);x.lineTo(hx,CF-522);x.lineTo(hx,CF);x.lineTo(hx-w,CF+open*18);x.closePath();x.fill();x.fillStyle='rgba(0,0,0,.25)';x.fillRect(hx-w,CF-522,10,522);
 x.fillStyle='#C9B98A';x.beginPath();x.arc(hx-w+20,CF-270,8,0,7);x.fill()}
// red plastic chairs outside the door (ending)
function plasticChair(x,cx,s=1,face=1){x.save();x.translate(cx,CF);x.scale(s*face,s);x.fillStyle='#D6413C';x.beginPath();x.roundRect(-80,-200,160,26,10);x.fill();x.beginPath();x.roundRect(-82,-420,30,240,12);x.fill();x.beginPath();x.roundRect(-82,-420,40,40,12);x.fill();
 x.beginPath();x.moveTo(-70,-180);x.lineTo(-86,0);x.lineTo(-62,0);x.lineTo(-44,-180);x.fill();x.beginPath();x.moveTo(70,-180);x.lineTo(86,0);x.lineTo(62,0);x.lineTo(44,-180);x.fill();x.restore()}

// ---------- SET: Yai's room (one room, a fridge, an altar shelf) ----------
const RF=930;
function yaiRoom(x,t,morning=0){let g=x.createLinearGradient(0,0,0,RF);g.addColorStop(0,morning?'#55608A':'#2A2A48');g.addColorStop(1,morning?'#7C7EA2':'#3A3658');x.fillStyle=g;x.fillRect(-900,-300,3800,RF+300);
 const wx=200,wy=170,ww=420,wh=380;x.save();x.beginPath();x.rect(wx,wy,ww,wh);x.clip();g=x.createLinearGradient(0,wy,0,wy+wh);if(morning){g.addColorStop(0,'#8FA7D8');g.addColorStop(1,'#F6C7A0')}else{g.addColorStop(0,'#0E0C2C');g.addColorStop(1,'#2C2462')}x.fillStyle=g;x.fillRect(wx,wy,ww,wh);
 x.fillStyle=morning?'#6E7BA8':'#141030';const r=rng(12);let px=wx;while(px<wx+ww){const bw=40+r()*60,bh=60+r()*180;x.fillRect(px,wy+wh-bh,bw,bh);px+=bw}x.restore();x.strokeStyle='#1E1A30';x.lineWidth=16;x.strokeRect(wx,wy,ww,wh);x.lineWidth=8;x.beginPath();x.moveTo(wx+ww/2,wy);x.lineTo(wx+ww/2,wy+wh);x.stroke();
 if(morning){x.save();x.globalCompositeOperation='screen';const gg=x.createLinearGradient(wx,wy,wx+900,RF+100);gg.addColorStop(0,'rgba(255,214,170,.38)');gg.addColorStop(1,'rgba(255,214,170,0)');x.fillStyle=gg;x.beginPath();x.moveTo(wx,wy);x.lineTo(wx+ww,wy);x.lineTo(wx+ww+700,RF+80);x.lineTo(wx+300,RF+80);x.closePath();x.fill();x.restore()}
 // altar shelf with a small Buddha image and marigolds, and a framed old photo
 x.fillStyle='#5A3A2A';x.fillRect(760,330,260,18);x.fillStyle='#E9B872';x.beginPath();x.arc(890,270,26,0,7);x.fill();x.beginPath();x.moveTo(860,330);x.quadraticCurveTo(890,250,920,330);x.fill();x.fillStyle='#F2A33A';for(const fx of [790,990]){x.beginPath();x.arc(fx,316,14,0,7);x.fill()}
 x.fillStyle='#3A2A22';x.fillRect(1060,190,150,190);x.fillStyle='#C9B99A';x.fillRect(1072,202,126,166);x.fillStyle='#8A7A66';x.beginPath();x.arc(1110,270,22,0,7);x.fill();x.beginPath();x.arc(1160,276,20,0,7);x.fill();x.fillRect(1090,292,40,60);x.fillRect(1142,296,36,56);
 // calendar
 x.fillStyle='#F4EBDD';x.fillRect(1640,220,170,220);x.fillStyle='#C8323A';x.fillRect(1640,220,170,46);x.fillStyle='#8A8090';for(let i=0;i<5;i++)for(let j=0;j<5;j++)x.fillRect(1656+i*30,282+j*30,18,16);
 g=x.createLinearGradient(0,RF,0,1300);g.addColorStop(0,'#6A5648');g.addColorStop(1,'#3A2E28');x.fillStyle=g;x.fillRect(-900,RF,3800,500);x.fillStyle='#4A3B32';x.fillRect(-900,RF-12,3800,14);
 // mat and low table
 x.fillStyle='#8E6E9A';x.beginPath();x.ellipse(620,RF+40,380,46,0,0,7);x.fill();x.fillStyle='#5A3A2A';x.fillRect(200,RF-90,300,24);x.fillRect(220,RF-66,20,66);x.fillRect(460,RF-66,20,66)}
const FX=1360; // fridge centre
function fridge(x,open,full=1){const x0=FX-150,y0=RF-560;x.fillStyle='#E7E2D6';x.beginPath();x.roundRect(x0,y0,300,560,18);x.fill();x.fillStyle='rgba(0,0,0,.12)';x.fillRect(x0,y0+170,300,8);
 if(open>0){x.fillStyle='#F8F4EA';x.fillRect(x0+14,y0+14,272,532);
  x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(FX,y0+200,20,FX,y0+260,560);g.addColorStop(0,`rgba(230,245,255,${.7*open})`);g.addColorStop(1,'rgba(230,245,255,0)');x.fillStyle=g;x.fillRect(FX-700,y0-300,1400,1200);x.restore();
  x.fillStyle='#CFD6DA';for(const sy of [y0+160,y0+330,y0+500])x.fillRect(x0+14,sy,272,8);
  let n=0;for(const sy of [y0+160,y0+330,y0+500])for(let i=0;i<7;i++){n++;if(n>30*full)continue;bottle(x,x0+40+i*37,sy,.82)}
  // the door, swung toward camera-left
  const w=300*open;x.fillStyle='#DCD6C8';x.beginPath();x.moveTo(x0,y0);x.lineTo(x0-w*.9,y0-30*open);x.lineTo(x0-w*.9,y0+590*open+560*(1-open));x.lineTo(x0,y0+560);x.closePath();x.fill();
  if(open>.6){for(let i=0;i<3;i++)bottle(x,x0-w*.9+60+i*70,y0+520,.7)}}
 else{x.fillStyle='#BDB7A8';x.fillRect(x0+250,y0+40,14,110);x.fillRect(x0+250,y0+200,14,150)}
 x.fillStyle='rgba(30,20,30,.35)';x.beginPath();x.ellipse(FX,RF+6,180,14,0,0,7);x.fill()}

// ---------- SET: hospital ward, morning ----------
function ward(x,t){let g=x.createLinearGradient(0,0,0,900);g.addColorStop(0,'#A9C9C4');g.addColorStop(1,'#D6E6DA');x.fillStyle=g;x.fillRect(-900,-300,3800,1600);
 x.fillStyle='#F7E2C2';x.fillRect(1260,140,520,420);x.save();x.globalCompositeOperation='screen';const gg=x.createLinearGradient(1260,140,600,1000);gg.addColorStop(0,'rgba(255,236,200,.6)');gg.addColorStop(1,'rgba(255,236,200,0)');x.fillStyle=gg;x.beginPath();x.moveTo(1260,140);x.lineTo(1780,140);x.lineTo(1100,1080);x.lineTo(300,1080);x.closePath();x.fill();x.restore();
 x.strokeStyle='#9DB3AE';x.lineWidth=14;x.strokeRect(1260,140,520,420);x.lineWidth=7;x.beginPath();x.moveTo(1520,140);x.lineTo(1520,560);x.stroke();
 x.fillStyle='#8FB0A8';x.fillRect(-900,880,3800,400);x.fillStyle='#7A9C94';x.fillRect(-900,876,3800,10);
 // IV stand
 x.fillStyle='#8E96A0';x.fillRect(250,250,10,630);x.fillRect(200,872,110,10);x.fillStyle='rgba(220,240,250,.85)';x.beginPath();x.roundRect(220,230,70,100,14);x.fill();x.strokeStyle='rgba(200,220,230,.9)';x.lineWidth=3;x.beginPath();x.moveTo(255,330);x.quadraticCurveTo(300,600,470,640);x.stroke()}
function bedBack(x){x.fillStyle='#E9EEF0';x.beginPath();x.roundRect(380,480,140,330,20);x.fill();x.fillStyle='#FFFFFF';x.beginPath();x.roundRect(410,560,240,120,40);x.fill()}
function bedFront(x){x.fillStyle='#7FA7C9';x.beginPath();x.roundRect(380,700,900,120,30);x.fill();x.fillStyle='#6A92B5';x.fillRect(380,760,900,10);x.fillStyle='#C9D2DA';x.fillRect(380,820,900,30);x.fillStyle='#8E96A0';x.fillRect(420,850,16,40);x.fillRect(1220,850,16,40)}

// ---------- phone UI (screen space) ----------
function phone(t,variant){const x=ctx;x.save();x.setTransform(1,0,0,1,0,0);
 // rainy bokeh background
 let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#120E2A');g.addColorStop(1,'#2A1E44');x.fillStyle=g;x.fillRect(0,0,W,H);const r=rng(3);
 for(let i=0;i<34;i++){const bx=r()*W,by=r()*H,br=30+r()*90,c=['255,190,120','190,240,230','255,120,110','255,226,170'][i%4];g=x.createRadialGradient(bx,by,0,bx,by,br);g.addColorStop(0,`rgba(${c},${.22+.2*r()})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(bx-br,by-br,2*br,2*br)}
 const bob=Math.sin(t*1.7)*6,px=760,py=110+bob,pw=420,ph=860;
 // hand
 x.fillStyle=TON.hand;x.beginPath();x.ellipse(px+pw-10,py+ph-120,120,170,-.3,0,7);x.fill();x.fillStyle=TON.cloth;x.beginPath();x.roundRect(px+pw-60,py+ph+20,260,300,60);x.fill();
 x.fillStyle='#101018';x.beginPath();x.roundRect(px,py,pw,ph,54);x.fill();x.fillStyle='#F4F1EA';x.beginPath();x.roundRect(px+18,py+18,pw-36,ph-36,40);x.fill();
 x.fillStyle='#2A2536';x.font=`700 30px ${FONT}`;x.textAlign='left';x.textBaseline='middle';x.fillText('02:00',px+52,py+60);x.textAlign='right';x.fillText('▮▮▮ 12%',px+pw-50,py+60);
 const k=ease(seg(t,variant===1?1.0:153.0,variant===1?1.35:153.35));x.globalAlpha=k;const cy=py+150+(1-k)*60;
 x.fillStyle='#F08A24';x.beginPath();x.roundRect(px+40,cy,pw-80,90,22);x.fill();x.fillStyle='#fff';x.textAlign='center';x.font=`800 42px ${FONT}`;x.fillText('ออเดอร์ใหม่!',px+pw/2,cy+46);
 x.fillStyle='#2A2536';x.font=`800 64px ${FONT}`;x.fillText('ห้อง 1204',px+pw/2,cy+170);
 x.font=`600 36px ${FONT}`;x.fillStyle='#5A5468';x.fillText('อาคารสุขสวัสดิ์ ชั้น 12',px+pw/2,cy+230);
 x.fillStyle='#E9F2F8';x.beginPath();x.roundRect(px+40,cy+280,pw-80,110,20);x.fill();bottle(x,px+90,cy+372,.7);x.fillStyle='#2A2536';x.textAlign='left';x.font=`700 38px ${FONT}`;x.fillText('น้ำเปล่า 1 ขวด',px+130,cy+318);x.font=`600 32px ${FONT}`;x.fillStyle='#5A5468';x.fillText('฿7',px+130,cy+360);
 x.textAlign='left';x.fillStyle='#5A5468';x.font=`600 34px ${FONT}`;x.fillText('ค่าส่ง',px+50,cy+440);x.textAlign='right';x.fillStyle='#C8323A';x.font=`800 40px ${FONT}`;x.fillText('฿25',px+pw-50,cy+440);
 if(variant===2){const nk=ease(seg(t,154.3,154.8));x.globalAlpha=k*nk;x.fillStyle='#FFF3D6';x.beginPath();x.roundRect(px+40,cy+480,pw-80,120,20);x.fill();x.strokeStyle='#E9B872';x.lineWidth=3;x.stroke();x.fillStyle='#8A5A20';x.textAlign='center';x.font=`600 30px ${FONT}`;x.fillText('หมายเหตุจากลูกค้า',px+pw/2,cy+515);x.font=`800 38px ${FONT}`;x.fillText('"ไม่ต้องรีบนะลูก"',px+pw/2,cy+565);x.globalAlpha=k}
 if(variant===1){x.fillStyle='#2FA35B';x.beginPath();x.roundRect(px+40,py+ph-150,pw-80,90,45);x.fill();x.fillStyle='#fff';x.textAlign='center';x.font=`800 40px ${FONT}`;x.fillText('รับงาน',px+pw/2,py+ph-104)}
 x.restore();
 // rain on the lens
 const rn=layer('rain',null);drawRain(rn,t,.5,700,-200,-200,1500);blit(ctx,L.rain,1.2)}

// ---------- walks ----------
const wOut1=makeWalk({pts:[[700,SOI_Y],[1700,SOI_Y]],t0:22.7,t1:24.6,steps:4,s:.66});
const wIn=makeWalk({pts:[[2150,CF],[1330,CF]],t0:30.6,t1:33.7,steps:6,s:.62});
const wAway=makeWalk({pts:[[1330,CF],[2250,CF]],t0:52.6,t1:56.0,steps:6,s:.62});
const wOut2=makeWalk({pts:[[760,SOI_Y],[1900,SOI_Y]],t0:89.4,t1:91.2,steps:4,s:.66,r:.08});
const wRun=makeWalk({pts:[[2250,CF],[1330,CF]],t0:98.1,t1:99.8,steps:5,s:.62,r:.08});
const wGuard=makeWalk({pts:[[-350,CF],[640,CF]],t0:104.9,t1:107.5,steps:6,s:.62});
const wFridge=makeWalk({pts:[[300,RF],[1020,RF]],t0:121.4,t1:123.7,steps:5,s:.66});
const KNOCK1=[34.0,34.35,34.7],KNOCK2=[100.3,100.62,100.94,104.4,104.7],MONT=[58,59.6,61.2,62.8,64.4,66.0,74];

// a Yai pose standing in the doorway
function yaiDoor(t,o={}){return Object.assign({x:1000,y:standY(CF,.56),s:.56,face:1,breath:t*1.6,look:.55,lookY:.05,blink:blinkAt(t,[38.2,44.9,50.8,55.2]),brow:.2,sad:.35,mouth:.25,tilt:.08,headY:6,bend:.06},o)}

FILM={dur:178,cuts:C,fadeIn:.4,fadeOut:1.2,
 cam(s,u,t){return [
  {x:960,y:540,z:1},                                                                              // 0 phone (screen space)
  {x:lerp(900,1020,ease(u)),y:lerp(600,580,u),z:lerp(1.0,1.08,ease(u))},                          // 1 hangout
  {x:lerp(600,2600,u),y:620,z:.9},                                                                // 2 ride
  {x:t<36.6?lerp(1500,1220,ease(seg(t,30.5,36.6))):t<52?lerp(1220,1160,seg(t,36.6,52)):lerp(1160,1350,ease(seg(t,52,58))),y:600,z:t<36.6?1.05:lerp(1.12,1.32,ease(seg(t,36.6,51)))}, // 3 corridor
  {x:1150,y:590,z:1.25+.05*((t-58)%1.6)/1.6},                                                     // 4 montage
  {x:lerp(1000,900,ease(u)),y:600,z:lerp(1.08,1.3,ease(seg(t,74,88.5)))},                          // 5 hangout, no order
  {x:lerp(400,3400,u),y:620,z:.85},                                                               // 6 ride fast
  {x:lerp(1360,1150,ease(seg(t,98,101.5))),y:600,z:t<110.9?lerp(1.1,1.22,seg(t,101,110.9)):1.0},  // 7 corridor, no answer
  {x:900,y:lerp(700,680,u),z:lerp(1.25,1.4,ease(u))},                                             // 8 the floor
  {x:t<124.4?lerp(700,1150,ease(seg(t,121,124))):1300,y:t<124.4?600:lerp(600,560,ease(seg(t,124.4,132))),z:t<124.4?1.0:lerp(1.05,1.6,ease(seg(t,124.4,132.5)))}, // 9 fridge
  {x:lerp(860,820,u),y:560,z:lerp(1.12,1.32,ease(u))},                                            // 10 ward
  {x:960,y:540,z:1},                                                                              // 11 phone 2
  {x:lerp(1060,1010,u),y:lerp(640,600,u),z:lerp(1.3,.92,ease(seg(t,162.5,168)))},                 // 12 two chairs
  {x:960,y:540,z:1}][s]},                                                                         // 13 end card
 warm(t){return t>=133&&t<152?.7:t>=158&&t<168?.6:0},
 draw(t,cam,s,u){
  if(s===0||s===11){phone(t,s===0?1:2);if(s===0)stamp('ตีสอง',seg(t,.4,.9)*(1-seg(t,6.3,6.8)));else stamp('คืนถัดมา',seg(t,152.2,152.7)*(1-seg(t,157.2,157.7)));
   if(s===11)flash(1-seg(t,152,152.4),'255,226,180');return}
  if(s===1||s===5){ // ---------- hangout ----------
   hangout(t,cam);const a=layer('act',cam);
   // Bird on the stool by the cart
   const bp={x:1180,y:standY(SOI_Y,.66)+70,s:.66,face:1,breath:t*2,look:s===1?-.4:-.5,lookY:.05,blink:blinkAt(t,[9.4,15.2,20.1,80.3,84.4]),brow:0,sad:-.1,mouth:s===1?.4:.2,open:mouthOf('bird',t),tilt:-.04,
    laugh:t>17.0&&t<18.4,feet:{l:[-140,STANDY-40],r:[-40,STANDY-40]},noLegs:false};
   softShadow(a,bp.x,SOI_Y,90,10);actor(a,'bird',BIRD,bp,cam,'rgba(255,214,150,1)',-1);
   let p;
   if(s===1){const q=wOut1.at(t);if(t<22.7){p={x:700,y:standY(SOI_Y,.66),s:.66,face:1,breath:t*1.8,look:t<16?.4:.5,lookY:t<13?.4:.05,blink:blinkAt(t,[8.9,12.4,19.5]),brow:.35,sad:.45,mouth:-.25,open:mouthOf('ton',t),tilt:.05,
      hands:{r:[60,-60]},showH:{r:true}};if(t>3&&t<13){p.hands={r:[70,40]};p.lookY=.45;p.look=.35}}
     else{p={x:q.c[0],y:standY(q.c[1],q.s),s:q.s,face:1,breath:t*2,look:.5,lookY:0,brow:.3,sad:.3,mouth:-.2};walkPose(p,q)}
     softShadow(a,p.x,SOI_Y,100,12);actor(a,'ton',TON,p,cam,'rgba(255,214,150,1)',1);if(t>21.6)helmet(a,p)}
   else{const q=wOut2.at(t);const worry=seg(t,82,86);
     if(t<89.4){const up=t>88.5;p={x:760,y:standY(SOI_Y,.66),s:.66,face:1,breath:t*2.2,look:kf(t,[[74,.3],[79,.3],[80,.6],[83,.6],[84,.3]]),lookY:kf(t,[[74,.45],[79,.45],[80,.05],[83,.05],[84,.45],[87.5,.45],[88,0]]),blink:blinkAt(t,[76.2,81.3,85.1]),brow:.3+worry*.5,sad:.3+worry*.5,mouth:-.2-worry*.25,open:mouthOf('ton',t),tilt:.05,
       hands:{r:[70,40]},showH:{r:true}};if(up)p.hands={r:[60,-60]}}
     else{p={x:q.c[0],y:standY(q.c[1],q.s),s:q.s,face:1,breath:t*3,look:.6,lookY:0,brow:.8,sad:.7,mouth:-.4};walkPose(p,q)}
     softShadow(a,p.x,SOI_Y,100,12);actor(a,'ton',TON,p,cam,'rgba(255,214,150,1)',1);if(t>88.7)helmet(a,p)}
   // phone in Ton's hand (glow)
   if(p&&!p.walk){const hw=h2w(p,'r');a.fillStyle='#101018';a.beginPath();a.roundRect(hw[0]-6,hw[1]-46,34,60,6);a.fill();a.fillStyle=s===5?'rgba(160,200,230,.9)':'rgba(255,200,140,.9)';a.fillRect(hw[0]-2,hw[1]-42,26,48);contact('phone',hw,hw)}
   const rn=layer('rain',cam);if(s===1)drawRain(rn,t,.55,700,cam.x-1300,-300,1500);
   comp([['sky',3],['shops',1.5],['gnd',0],['act',0],['rain',0]]);
   if(s===5){const m=Math.floor(kf(t,[[74,59],[76,60],[80.5,67],[84.5,76],[88,79]]));const hh=m>=60?2:1,mm=m%60;stamp(`0${hh}:${String(mm).padStart(2,'0')}`,seg(t,74.3,74.8));}
   return}
  if(s===2||s===6){ // ---------- riding ----------
   const fast=s===6,t0=fast?93:24.5,ox=(t-t0)*(fast?900:520);
   let x=layer('sky',cam,.3);soiSky(x);x=layer('shops',cam,.7);soiShops(x,t);x=layer('gnd',cam);soiGround(x);for(const lx of [400,1600,2800,4000])soiLamp(x,lx,t);
   const bx=(fast?400:600)+ox,a=layer('act',cam);bike(a,bx,SOI_Y,.62,1,t*20);headBeam(a,bx,SOI_Y,.62,1);
   const p={x:bx-30,y:standY(SOI_Y,.62)-60+Math.sin(t*22)*2,s:.62,face:1,breath:t*3,look:.6,lookY:0,blink:blinkAt(t,[26.3,95.2]),brow:fast?.8:.3,sad:fast?.6:.35,mouth:fast?-.4:-.15,tilt:-.08,bend:-.28,
    feet:{l:[40,STANDY-90],r:[80,STANDY-90]},hands:{l:[200,40],r:[220,40]},showH:{l:true,r:true}};
   actor(a,'ton',TON,p,cam,'rgba(255,214,150,1)',1);helmet(a,p);
   const rn=layer('rain',cam);drawRain(rn,t,fast?.4:.75,900,cam.x-1300,-300,1500);
   comp([['sky',3],['shops',fast?4:1.5],['gnd',fast?1.5:0],['act',0],['rain',0]]);
   if(s===2){const bk=seg(t,28.6,30.4);if(bk>0){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=bk;ctx.fillStyle='#1E1A30';ctx.fillRect(0,0,W,H);
     ctx.fillStyle='#2A2444';ctx.fillRect(560,40,800,1040);const r=rng(14);for(let j=0;j<12;j++)for(let i=0;i<5;i++){ctx.fillStyle=r()<.18?'rgba(255,214,150,.8)':'#191530';ctx.fillRect(610+i*150,80+j*80,90,50)}
     ctx.fillStyle='#FFD58E';ctx.fillRect(610+150,80+3*80,90,50);ctx.restore();txt('อาคารสุขสวัสดิ์ ชั้น 12',W/2,980,54,bk,'#FFF1DC',700)}}
   return}
  if(s===3||s===4||s===7||s===12){ // ---------- corridor ----------
   const fl=s===7&&t>105&&t<111?(Math.sin(t*41)>.7?.25:1):(Math.sin(t*13)*Math.sin(t*3.1)>.92?.5:1);
   let x=layer('bg',cam);corridor(x,t,fl,s===12?0:0);
   // door 1204: open amount over time
   let open=0;
   if(s===3)open=ease(seg(t,35.8,36.7))*(1-ease(seg(t,56.4,57.3)));
   if(s===4)open=1;
   if(s===7)open=ease(seg(t,111.4,112.4));
   if(s===12)open=1;
   const dl=layer('door',cam);doorLeaf(dl,1000,open);
   const a=layer('act',cam);const front=layer('front',cam);
   if(s===3){
    let p;const q1=wIn.at(t),q2=wAway.at(t);
    if(t<33.7){p={x:q1.c[0],y:standY(CF,.62),s:.62,face:-1,breath:t*2,look:-.5,lookY:.1,brow:.3,sad:.35,mouth:-.2};walkPose(p,q1)}
    else if(t<52.6){const knock=KNOCK1.some(k=>t>k-.08&&t<k+.12);p={x:1330,y:standY(CF,.62),s:.62,face:-1,breath:t*2,look:-.55,lookY:t>43&&t<46.8?.55:.05,blink:blinkAt(t,[35.2,41.5,48.4]),brow:t>46.5?.6:.3,sad:.35,mouth:t>46.5&&t<49.5?-.45:-.2,open:mouthOf('ton',t),tilt:t>46.8&&t<49.3?.1:0,
      hands:{l:[-170,knock?-40:-10]},showH:{l:t<35.5}};
     if(t>35.5){p.hands={l:[-150,120],r:[-80,140]};p.showH={l:true,r:false}}
     if(t>39.8)p.hands={l:[-150,120],r:[-40,180]};}
    else{p={x:q2.c[0],y:standY(CF,.62),s:.62,face:1,breath:t*2,look:.5,lookY:0,brow:.3,sad:.3,mouth:-.25};walkPose(p,q2)}
    softShadow(a,p.x,CF,90,10);actor(a,'ton',TON,p,cam,'rgba(200,245,230,1)',-1);helmet(a,p);
    if(t>36.0&&t<57){const yp=yaiDoor(t,{open:mouthOf('yai',t),look:t>52.6?kf(t,[[52.6,.5],[55,.9]]):.55,sad:t>52.6?.6:.35,mouth:t>52.6?-.1:.3,
      hands:t>42.6&&t<47.2?{l:[60,60],r:[110,40]}:t>41?{l:[40,120]}:{},showH:t>42.6&&t<47.2?{l:true,r:true}:t>41?{l:true}:{}});
     actor(dl,'yai',YAI,yp,cam,'rgba(255,190,120,1)',1);if(t>41){const yh=h2w(yp,'l');bottle(dl,yh[0],yh[1]+28,.5);contact('ybottle',yh,yh)}
     if(t>42.6&&t<47.2){const hw=h2w(yp,'r');for(let i=0;i<Math.min(3,Math.floor(seg(t,43.2,46.3)*3.2));i++){dl.fillStyle='#E9C46A';dl.beginPath();dl.arc(hw[0]+8,hw[1]-4-i*7,10,0,7);dl.fill()}}}
    if(t>33.7&&t<41.0&&p.hands&&p.hands.l){const hw=h2w(p,'l');bottle(a,hw[0]-4,hw[1]+30,.55);contact('bottle',hw,hw)}
   }
   if(s===4){ // montage: night counter, alternating rain capes, the ritual softening
    const k=MONT.findIndex((m,i)=>t>=m&&t<MONT[i+1]),night=31+Math.max(0,k);const local=t-MONT[Math.max(0,k)];
    const soft=seg(t,58,66),p={x:1330,y:standY(CF,.62),s:.62,face:-1,breath:t*2,look:-.55,lookY:.05,blink:blinkAt(t,[59.1,61.9,64.9,68.3,71.2]),brow:lerp(.5,.05,soft),sad:lerp(.4,-.1,soft),mouth:t>69?.55:lerp(-.3,.25,soft),open:mouthOf('ton',t),
     hands:{l:[-150,120]},showH:{l:true}};
    softShadow(a,p.x,CF,90,10);actor(a,'ton',TON,p,cam,'rgba(200,245,230,1)',-1);if(k%2===0||t>66)helmet(a,p);else helmet(a,p,'#2D6FB0');
    const yp=yaiDoor(t,{open:mouthOf('yai',t),mouth:t>69.5?.7:.35,sad:t>69.5?-.1:.3,look:.55,lookY:.05});actor(dl,'yai',YAI,yp,cam,'rgba(255,190,120,1)',1);
    if(t<66&&local<.25)flash((.25-local)*1.2,'230,255,245');
    stamp(`คืนที่ ${t<66?night:37}`,1);
   }
   if(s===7){
    let p;const q=wRun.at(t);
    if(t<99.8){p={x:q.c[0],y:standY(CF,.62),s:.62,face:-1,breath:t*3,look:-.5,lookY:0,brow:.8,sad:.6,mouth:-.4,tilt:-.05};walkPose(p,q)}
    else{const knock=KNOCK2.some(k=>t>k-.08&&t<k+.12);p={x:1330,y:standY(CF,.62),s:.62,face:-1,breath:t*3,look:t>105&&t<110?-.9:-.55,lookY:.05,blink:blinkAt(t,[103.6,109.2]),brow:.9,sad:.8,mouth:-.4,open:mouthOf('ton',t),tilt:.05,
      hands:{l:[-170,knock?-40:-10]},showH:{l:true}};if(t>110.9)p.look=-.6}
    softShadow(a,p.x,CF,90,10);actor(a,'ton',TON,p,cam,'rgba(200,245,230,1)',-1);if(t<104)helmet(a,p);
    const g=wGuard.at(t);if(t>104.9){const gp={x:g.c[0],y:standY(CF,.62),s:.62,face:1,breath:t*2,look:.5,lookY:0,brow:.6,sad:.5,mouth:-.2,open:mouthOf('guard',t)};walkPose(gp,g);
     if(t>110.4){gp.hands={r:[200,60]};gp.showH={r:true}}softShadow(a,gp.x,CF,90,10);actor(a,'guard',GUARD,gp,cam,'rgba(200,245,230,1)',1);helmet(a,gp,'#26314A');
     if(t>110.4&&t<111.6){const hw=h2w(gp,'r');a.strokeStyle='#C9B98A';a.lineWidth=4;a.beginPath();a.arc(hw[0]+10,hw[1],12,0,7);a.stroke();contact('keys',hw,hw)}}
   }
   if(s===12){ // the mirror ending: two red chairs, two bottles
    plasticChair(a,1260,.62,-1);plasticChair(a,770,.62,1);
    const drink=t>163.2&&t<165.8;
    const tp={x:1260,y:CF-200*.62-(TH-14)*.62,s:.62,face:-1,breath:t*1.8,look:-.5,lookY:.05,blink:blinkAt(t,[159.6,166.2]),brow:0,sad:-.2,mouth:.5,open:mouthOf('ton',t),feet:{l:[-100,STANDY-30],r:[-60,STANDY-30]},
     hands:{r:drink?[-30,-90]:[-60,120]},showH:{r:true}};
    const yp={x:770,y:CF-200*.62-(TH-14)*.56-10,s:.56,face:1,breath:t*1.6,look:.55,lookY:.05,blink:blinkAt(t,[161.3,165.4]),brow:.05,sad:-.2,mouth:.75,tilt:.06,headY:6,feet:{l:[100,STANDY-10],r:[140,STANDY-10]},
     hands:{l:drink?[30,-90]:[60,120]},showH:{l:true}};
    actor(a,'ton',TON,tp,cam,'rgba(255,214,150,1)',-1);actor(a,'yai',YAI,yp,cam,'rgba(255,214,150,1)',1);
    const th=h2w(tp,'r'),yh=h2w(yp,'l');bottle(a,th[0],th[1]+40,.5);bottle(a,yh[0],yh[1]+40,.5);contact('bottleT',th,th);contact('bottleY',yh,yh);
   }
   comp([['bg',s===12?2:1],['door',0],['act',0],['front',0]]);
   if(s===3)flash(1-seg(t,30.5,30.9),'230,255,245');
   if(s===7&&t>112.3)dark(seg(t,112.3,113));
   if(s===12)flash(1-seg(t,158,158.6),'255,226,180');
   return}
  if(s===8||s===9){ // ---------- Yai's room ----------
   const morning=s===9;let x=layer('bg',cam);yaiRoom(x,t,morning?1:0);fridge(x,morning?ease(seg(t,124.4,125.6)):0);
   const a=layer('act',cam);
   if(s===8){ // Yai on the floor, Ton on the phone over her
    a.save();a.translate(700,RF-40);a.rotate(-Math.PI/2*.98);drawPerson(a,YAI,{x:0,y:-120,s:.56,face:1,breath:t*.8,blink:1,brow:.4,sad:.5,mouth:-.2,tilt:.1,hands:{l:[-60,200],r:[80,230]}});a.restore();report('yai',{x:700,y:RF-40,s:.56});
    const p={x:980,y:standY(RF,.66)+40,s:.66,face:-1,breath:t*3.2,look:-.7,lookY:.6,blink:blinkAt(t,[116.4]),brow:1,sad:.9,mouth:-.5,open:mouthOf('ton',t),bend:.35,tilt:.12,
     hands:{r:[-40,-120],l:[-170,150]},showH:{r:true,l:true}};
    softShadow(a,p.x,RF,110,12);actor(a,'ton',TON,p,cam,'rgba(255,190,120,1)',-1);const hw=h2w(p,'r');a.fillStyle='#101018';a.beginPath();a.roundRect(hw[0]-16,hw[1]-30,32,58,6);a.fill();contact('phone',hw,hw);
    comp([['bg',2],['act',0]]);
    const sir=seg(t,118.5,121);if(sir>0){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='screen';ctx.fillStyle=Math.sin(t*12)>0?`rgba(255,60,60,${.22*sir})`:`rgba(60,120,255,${.22*sir})`;ctx.fillRect(0,0,W,H);ctx.restore()}
    flash(1-seg(t,113,113.3),'230,255,245');return}
   // morning: Ton alone, walks to the fridge, opens it: thirty bottles nobody drank
   const q=wFridge.at(t);let p;
   if(t<123.7){p={x:q.c[0],y:standY(RF,.66),s:.66,face:1,breath:t*1.8,look:.5,lookY:0,blink:blinkAt(t,[122.6]),brow:.4,sad:.6,mouth:-.25};walkPose(p,q)}
   else{const shock=seg(t,125.4,126.2);p={x:1020,y:standY(RF,.66),s:.66,face:1,breath:t*(1.8+shock),look:.6,lookY:.15,blink:blinkAt(t,[129.4]),brow:.4+shock*.5,sad:.6+shock*.3,mouth:-.25,open:shock*.2*(1-seg(t,128,129)),wide:shock,tilt:-.04,
     hands:{r:t<125.5?[200,lerp(40,30,seg(t,123.7,124.4))]:[90,190]},showH:{r:t<125.5}}}
   softShadow(a,p.x,RF,110,12);actor(a,'ton',TON,p,cam,morning?'rgba(255,214,170,1)':'rgba(255,190,120,1)',1);
   // more bottles stacked on the floor beside the fridge
   if(seg(t,124.4,125.6)>0)for(let i=0;i<8;i++)bottle(a,FX+200+(i%4)*36,RF-(i>=4?80:0),.82);
   comp([['bg',1],['act',0]]);flash(1-seg(t,121,121.5),'255,236,210');return}
  if(s===10){ // ---------- hospital ----------
   let x=layer('bg',cam);ward(x,t);bedBack(x);const a=layer('act',cam);
   const yp={x:560,y:470,s:.56,face:1,breath:t*1.4,noLegs:true,look:kf(t,[[133,.2],[134.6,.6]]),lookY:.1,blink:blinkAt(t,[136.8,143.9,148.4]),brow:.4,sad:.55,mouth:t>146.8?.55:.0,open:mouthOf('yai',t),tilt:.14,headY:8,
    hands:t>147?{r:[300,180]}:{},showH:t>147?{r:true}:{}};
   actor(a,'yai',YAI,yp,cam,'rgba(255,236,200,1)',1);
   const tp={x:1120,y:560,s:.66,face:-1,breath:t*1.9,noLegs:true,look:-.6,lookY:.2,blink:blinkAt(t,[134.9,141.5,150.2]),brow:.6,sad:.8,mouth:t>148?.2:-.3,open:mouthOf('ton',t),tilt:t>143.8?.1:.04,
    hands:t>147?{l:[-260,200]}:{},showH:{l:t>147}};
   actor(a,'ton',TON,tp,cam,'rgba(255,236,200,1)',-1);
   const f=layer('fg',cam);bedFront(f);
   comp([['bg',1.5],['act',0],['fg',0]]);flash(1-seg(t,133,133.6),'255,240,220');return}
  if(s===13){ // ---------- end card ----------
   ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#0E0A18';ctx.fillRect(0,0,W,H);
   const b=layer('tmp',null);b.setTransform(1,0,0,1,0,0);bottle(b,W/2,640,1.6,.9);blit(ctx,L.tmp,0,seg(t,168.3,169.3));
   txt('น้ำเปล่าขวดเดียว',W/2,250,110,seg(t,168.4,169.2)*(1-seg(t,169.8,170.4)),'#FFD58E',800);
   txt('ผู้สูงอายุไทยราว 1 ใน 8 อยู่ลำพัง',W/2,240,76,seg(t,170.4,171.0),'#FFF1DC',800);
   txt('สำนักงานสถิติแห่งชาติ, 2567',W/2,330,36,seg(t,170.8,171.4),'#B8B0C8',500);
   txt('ลองเคาะประตูข้างบ้านดูสักครั้ง',W/2,850,62,seg(t,173.2,173.9),'#FFF1DC',700);
   return}
 },
 plants(){return {wout1:wOut1.plants(),win:wIn.plants(),waway:wAway.plants(),wout2:wOut2.plants(),wrun:wRun.plants(),wguard:wGuard.plants(),wfridge:wFridge.plants()}}};

// ---------- sound timeline ----------
say(1.0,'ding');say(153.0,'ding');say(154.3,'ding2');
say(22.0,'helmet');say(23.6,'bike');say(88.6,'helmet');say(89.6,'bike');
for(const k of KNOCK1)say(k,'knock');for(const k of KNOCK2)say(k,'knockhard');
say(35.8,'door');say(56.4,'doorclose');say(111.4,'door');say(110.5,'keys');
for(const k of [43.3,44.4,45.6])say(k,'coin');say(41.0,'bottle');
for(const m of MONT.slice(1,6))say(m,'flip');
say(112.4,'thud');say(118.5,'siren');say(124.4,'fridge');say(125.4,'reveal');
say(163.3,'cap');say(168,'card');