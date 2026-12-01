// "น้ำเปล่าขวดเดียว" (One Bottle of Water): about 3 minutes, Thai dialogue, TH and EN subtitles burned in after render.
// Structure (Thai tear-jerker ad formula): in-medias-res hook -> misunderstanding -> ritual x30 -> the night the order never comes -> reveal -> mirror ending -> fact card.
const FONT="Kanit, Sarabun, sans-serif";
const TON={skin:'#F2D7B0',cloth:'#F08A24',hood:'#C9661A',hand:'#F2D7B0',face:INK,leg:'#26334F',shoe:'#17141F',finger:INK};
const BIRD={skin:'#8A5A3C',cloth:'#2FA35B',hood:'#1F7A43',hand:'#8A5A3C',face:'#FFFFFF',leg:'#2C2A49',shoe:'#17141F',finger:'#5b5468'};
const YAI={skin:'#EAD2B4',cloth:'#9A6FB0',hood:'#6E4A86',hand:'#EAD2B4',face:INK,leg:'#4A3B5C',shoe:'#17141F',finger:INK,hair:'#DCD6E2'};
const GUARD={skin:'#D9B48C',cloth:'#3B4A6B',hood:'#26314A',hand:'#D9B48C',face:INK,leg:'#1E2436',shoe:'#0f0d15',finger:INK};
// ---- our channel look (engine/shared/style_ink.js). Set false to get the previous flat style back. ----
const INK_STYLE=true;
if(INK_STYLE){
 Object.assign(TON,{style:'ink',skin:'#FBF4E8',cloth:'#F08A24',hood:'#B85E14',hair:'#2A2430',hairStyle:'messy',shoe:'#2A2430',line:'#1c1a2b',collar:true,collarCol:'#F6A24A'});
 Object.assign(BIRD,{style:'ink',skin:'#F3E3CF',cloth:'#2FA35B',hood:'#1F6E40',hair:'#1E1A24',hairStyle:'spiky',shoe:'#2A2430',line:'#1c1a2b',print:'RIDE'});
 Object.assign(YAI,{style:'ink',skin:'#FBF2EA',cloth:'#9A6FB0',hood:'#6E4A86',hair:'#D9D4DE',hairStyle:'bun',shoe:'#5A4A6A',line:'#1c1a2b'});
 Object.assign(GUARD,{style:'ink',skin:'#F6E8D6',cloth:'#3B4A6B',hood:'#26314A',hair:'#26314A',hairStyle:'cap',shoe:'#1E2436',line:'#1c1a2b',collar:true,collarCol:'#56658A'});}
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
function helmet(x,p,col='#F08A24'){if(INK_STYLE){inkHelmetOver(x,p,col);return}const f=p.face||1;x.save();x.translate(p.x,p.y);x.scale(p.s,p.s);if(p.bend){x.translate(0,TH-14);x.rotate(p.bend);x.translate(0,-(TH-14))}x.translate(p.headX||0,-HR-20+(p.headY||0)+Math.sin(p.breath||0)*3);x.rotate(p.tilt||0);
 x.fillStyle=col;x.beginPath();x.arc(0,-34,HR+14,Math.PI*1.0,Math.PI*2.0);x.lineTo(HR+14,-30);x.lineTo(-HR-14,-30);x.closePath();x.fill();
 x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.ellipse(-34*f,-96,38,13,-.3*f,0,7);x.fill();x.fillStyle='#1A1626';x.beginPath();x.roundRect(-HR-16,-40,2*HR+32,14,7);x.fill();x.fillStyle='#1A1626';x.fillRect(f*(HR-6),-30,10,60);x.restore()}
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
function phone(t,variant,clock='02:00'){const x=ctx;x.save();x.setTransform(1,0,0,1,0,0);
 // rainy bokeh background
 let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#120E2A');g.addColorStop(1,'#2A1E44');x.fillStyle=g;x.fillRect(0,0,W,H);const r=rng(3);
 for(let i=0;i<34;i++){const bx=r()*W,by=r()*H,br=30+r()*90,c=['255,190,120','190,240,230','255,120,110','255,226,170'][i%4];g=x.createRadialGradient(bx,by,0,bx,by,br);g.addColorStop(0,`rgba(${c},${.22+.2*r()})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(bx-br,by-br,2*br,2*br)}
 const bob=Math.sin(t*1.7)*6,px=760,py=110+bob,pw=420,ph=860;
 // hand
 x.fillStyle=TON.hand;x.beginPath();x.ellipse(px+pw-10,py+ph-120,120,170,-.3,0,7);x.fill();x.fillStyle=TON.cloth;x.beginPath();x.roundRect(px+pw-60,py+ph+20,260,300,60);x.fill();
 x.fillStyle='#101018';x.beginPath();x.roundRect(px,py,pw,ph,54);x.fill();x.fillStyle='#F4F1EA';x.beginPath();x.roundRect(px+18,py+18,pw-36,ph-36,40);x.fill();
 x.fillStyle='#2A2536';x.font=`700 30px ${FONT}`;x.textAlign='left';x.textBaseline='middle';x.fillText(clock,px+52,py+60);x.textAlign='right';x.fillText('▮▮▮ 12%',px+pw-50,py+60);
 if(variant===3){x.textAlign='center';x.fillStyle='#8A8496';x.font=`700 44px ${FONT}`;x.fillText('ยังไม่มีงานใหม่',px+pw/2,py+360);x.font=`500 30px ${FONT}`;x.fillText('กำลังค้นหาออเดอร์…',px+pw/2,py+420);
  x.strokeStyle='#C9C3D3';x.lineWidth=10;x.lineCap='round';x.beginPath();x.arc(px+pw/2,py+560,54,t*4,t*4+4.4);x.stroke();x.restore();const rn=layer('rain',null);drawRain(rn,t,.4,600,-200,-200,1500);blit(ctx,L.rain,1.2);return}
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

// a Yai pose standing in the doorway (slight stoop, weight on the frame side)
function yaiDoor(t,o={}){return Object.assign({x:1000,y:standY(CF,.56),s:.56,face:1,breath:t*1.6,look:.55,lookY:.05,blink:blinkAt(t,[38.2,44.9,50.8,55.2]),brow:.2,sad:.35,mouth:.25,tilt:.08,headY:6,bend:.08,feet:{l:[-40,STANDY],r:[52,STANDY-2]}},o)}
const wRush=makeWalk({pts:[[1150,RF],[772,RF]],t0:115.45,t1:116.3,steps:3,s:.66,r:.06});
const YX=560,YY=RF-62; // Yai on the floor: pivot of the lying figure
FILM={dur:178,cuts:C,fadeIn:.4,fadeOut:1.2,
 cam(s,u,t){const c=cov(s,t);if(c)return c;return [
  {x:960,y:540,z:1},{x:960,y:600,z:1},                                                            // 0 phone, 1 (cov)
  {x:lerp(600,2600,u),y:620,z:.9},{x:960,y:600,z:1},{x:960,y:600,z:1},{x:960,y:600,z:1},          // 2 ride, 3-5 (cov)
  {x:lerp(400,3400,u),y:620,z:.85},{x:960,y:600,z:1},{x:960,y:600,z:1},{x:960,y:600,z:1},{x:960,y:600,z:1}, // 6 ride fast, 7-10 (cov)
  {x:960,y:540,z:1},{x:960,y:600,z:1},{x:960,y:540,z:1}][s]},
 warm(t){return t>=133&&t<152?.7:t>=158&&t<168?.6:0},
 draw(t,cam,s,u){qaCam(cam);const C_=cov(s,t)||{};
  if(s===0||s===11){phone(t,s===0?1:2);if(s===0)stamp('ตีสอง',seg(t,.4,.9)*(1-seg(t,6.3,6.8)));else stamp('คืนถัดมา',seg(t,152.2,152.7)*(1-seg(t,157.2,157.7)));
   if(s===11)flash(.3*(1-seg(t,152,152.4)),'255,226,180');return}
  if(s===1||s===5){ // ---------- hangout ----------
   if(C_.phone){const mm=Math.floor(kf(t,[[82.3,10],[85.8,16]]));phone(t,3,`02:${String(mm).padStart(2,'0')}`);return}
   hangout(t,cam);const a=layer('act',cam);
   // Bird sits on the stool by the cart, facing Ton: weight on the seat, knees forward
   const x0=L.gnd.getContext("2d");
   const bp=sitPose(1180,SOI_Y,.66,-1,{breath:t*2,look:-.45,lookY:.05,blink:blinkAt(t,[9.4,15.2,20.1,80.3,84.4]),brow:0,sad:-.1,mouth:s===1?.4:.2,open:mouthOf('bird',t),tilt:-.04});
   const lg=t>17.0&&t<18.6;if(lg){bp.laugh=true;bp.bend=.12*Math.sin((t-17)*9)+.1;bp.tilt=.15;bp.hands={l:toRig(bp,[1180-80,SOI_Y-120])};bp.showH={l:true}}
   else bp.hands={l:[-110,195],r:[-15,195]};
   if(s===5&&t>79&&t<82.3){bp.hands={l:[-150,60]};bp.showH={l:true}}
   stool(x0,1186,SOI_Y,.72);softShadow(a,1180,SOI_Y,80,9);actor(a,'bird',BIRD,bp,cam,'rgba(255,214,150,1)',-1);
   let p;const ots=C_.ots==='ton';
   if(s===1){const q=wOut1.at(t);if(t<22.7){p=stance({x:700,y:standY(SOI_Y,.66),s:.66,face:1,breath:t*1.8,look:t<16?.4:.5,lookY:t<13?.4:.05,blink:blinkAt(t,[8.9,12.4,19.5]),brow:.35,sad:.45,mouth:t>17&&t<19?.1:-.25,open:mouthOf('ton',t),tilt:.05,
      hands:{r:[60,-60]},showH:{r:true}},t);if(t>3&&t<13){p.hands={r:[70,40]};p.lookY=.45;p.look=.35}if(t>13.2&&t<16.4){p.hands={r:[70,40],l:[-20,170]};p.lookY=.05}
      if(t>21.2){const k=ease(seg(t,21.2,21.8));p.hands={l:[-30,lerp(150,-210,k)],r:[30,lerp(150,-210,k)]};p.showH={l:true,r:true};p.lookY=lerp(.05,.3,k)}}
     else{p={x:q.c[0],y:standY(q.c[1],q.s),s:q.s,face:1,breath:t*2,look:.5,lookY:0,brow:.3,sad:.3,mouth:-.2};walkPose(p,q)}
     if(!ots){softShadow(a,p.x,SOI_Y,100,12);actor(a,'ton',TON,p,cam,'rgba(255,214,150,1)',1);if(t>21.8)helmet(a,p)}}
   else{const q=wOut2.at(t);const worry=seg(t,82,86);
     if(t<89.4){p=stance({x:760,y:standY(SOI_Y,.66),s:.66,face:1,breath:t*(2.2+worry),look:kf(t,[[74,.3],[79,.3],[80,.6],[83,.6],[84,.3]]),lookY:kf(t,[[74,.45],[79,.45],[80,.05],[82.3,.05],[82.6,.45],[87.5,.45],[88,0]]),blink:blinkAt(t,[76.2,81.3,85.1]),brow:.3+worry*.6,sad:.3+worry*.5,mouth:-.2-worry*.25,open:mouthOf('ton',t),tilt:.05+worry*.06,
       hands:{r:[70,40]},showH:{r:true}},t,1-worry*.6);
       if(t>88.4){const k=ease(seg(t,88.4,88.9)),c=Math.sin(seg(t,88.9,89.4)*Math.PI);p.hands={l:[-30,lerp(150,-210,k)],r:[30,lerp(150,-210,k)]};p.showH={l:true,r:true};crouchPose(p,.22*c)}}
     else{p={x:q.c[0],y:standY(q.c[1],q.s),s:q.s,face:1,breath:t*3,look:.6,lookY:0,brow:.8,sad:.7,mouth:-.4,bend:.12};walkPose(p,q)}
     softShadow(a,p.x,SOI_Y,100,12);actor(a,'ton',TON,p,cam,'rgba(255,214,150,1)',1);if(t>88.9)helmet(a,p)}
   if(p&&!p.walk&&!ots&&!(t>21.2&&s===1)&&!(s===5&&t>88.4)){const hw=h2wB(p,'r');a.fillStyle='#101018';a.beginPath();a.roundRect(hw[0]-6,hw[1]-46,34,60,6);a.fill();a.fillStyle=s===5?'rgba(160,200,230,.9)':'rgba(255,200,140,.9)';a.fillRect(hw[0]-2,hw[1]-42,26,48);contact('phone',hw,hw)}
   const rn=layer('rain',cam);if(s===1)drawRain(rn,t,.55,700,cam.x-1300,-300,1500);groundHits(rn,t,KERB+40,SOI_Y+60,s===1?30:12);
   const fg=layer('fg',cam,1.35);soiFG(fg,t);
   if(INK_STYLE){inkGrit(L.shops.getContext('2d'),cam,5,.9);inkGrit(L.gnd.getContext('2d'),cam,7,.7)}
   comp([['sky',3],['shops',1.5],['gnd',0]]);reflect('act',SOI_Y+8,cam,.16,5);blit(ctx,L.act,0);blit(ctx,L.rain,0);blit(ctx,L.fg,7);
   if(C_.ots)otsShoulder(C_.ots,C_.side);
   if(s===5){const m=Math.floor(kf(t,[[74,59],[76,60],[80.5,67],[84.5,76],[88,79]]));const hh=m>=60?2:1,mm=m%60;stamp(`0${hh}:${String(mm).padStart(2,'0')}`,seg(t,74.3,74.8));}
   return}
  if(s===2||s===6){ // ---------- riding ----------
   const fast=s===6,t0=fast?93:24.5,ox=(t-t0)*(fast?900:520);
   let x=layer('sky',cam,.3);soiSky(x);x=layer('shops',cam,.7);soiShops(x,t);x=layer('gnd',cam);soiGround(x);for(const lx of [400,1600,2800,4000])soiLamp(x,lx,t);
   const bx=(fast?400:600)+ox,a=layer('act',cam),vib=Math.sin(t*22)*1.5;bike(a,bx,SOI_Y+vib*.3,.62,1,t*20);headBeam(a,bx,SOI_Y,.62,1);softShadow(a,bx,SOI_Y+4,190,12);
   // rider seated on the saddle: hips on the seat, feet on the pegs, hands on the bar
   const p={x:bx-40,y:SOI_Y-112-(TH-14)*.62+vib,s:.62,face:1,breath:t*3,look:.6,lookY:0,blink:blinkAt(t,[26.3,95.2]),brow:fast?.8:.3,sad:fast?.6:.35,mouth:fast?-.4:-.15,tilt:fast?.06:-.02,bend:fast?.32:.16};
   p.feet={l:toRig(p,[bx+10,SOI_Y-60]),r:toRig(p,[bx+36,SOI_Y-58])};p.feet.l[1]-=22;p.feet.r[1]-=22;
   p.hands={l:toRig(p,[bx+64,SOI_Y-196]),r:toRig(p,[bx+74,SOI_Y-192])};p.showH={l:true,r:true};tagAct(p,'ride','sit');
   actor(a,'ton',TON,p,cam,'rgba(255,214,150,1)',1);helmet(a,p);contact('bar',h2wB(p,'r'),[bx+74,SOI_Y-192]);
   const rn=layer('rain',cam);drawRain(rn,t,fast?.4:.75,900,cam.x-1300,-300,1500);
   comp([['sky',3],['shops',fast?4:1.5],['gnd',fast?1.5:0]]);reflect('act',SOI_Y+8,cam,.18,6);blit(ctx,L.act,0);blit(ctx,L.rain,0);
   if(s===2){const bk=seg(t,28.6,30.4);if(bk>0){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=bk;ctx.fillStyle='#1E1A30';ctx.fillRect(0,0,W,H);
     // low angle on the old flat: the one lit window is 1204
     const zz=lerp(1,1.12,bk);ctx.translate(W/2,H);ctx.scale(zz,zz);ctx.translate(-W/2,-H);
     ctx.fillStyle='#2A2444';ctx.beginPath();ctx.moveTo(520,1080);ctx.lineTo(640,30);ctx.lineTo(1280,30);ctx.lineTo(1400,1080);ctx.fill();const r=rng(14);for(let j=0;j<12;j++)for(let i=0;i<5;i++){const wy=80+j*80,sh=(1-wy/1080)*60;ctx.fillStyle=r()<.18?'rgba(255,214,150,.8)':'#191530';ctx.fillRect(610+sh+i*(150-sh*.4),wy,90-sh*.3,50)}
     ctx.fillStyle='#FFD58E';ctx.fillRect(610+40+150-16,80+3*80,80,50);ctx.restore();txt('อาคารสุขสวัสดิ์ ชั้น 12',W/2,980,54,bk,'#FFF1DC',700)}}
   return}
  if(s===3||s===4||s===7||s===12){ // ---------- corridor ----------
   const fl=s===7&&t>105&&t<111?(Math.sin(t*41)>.7?.25:1):(Math.sin(t*13)*Math.sin(t*3.1)>.92?.5:1);
   let x=layer('bg',cam);corridor(x,t,fl,0);
   let open=0;
   if(s===3)open=ease(seg(t,35.8,36.7))*(1-ease(seg(t,56.4,57.3)));
   if(s===4||s===12)open=1;
   if(s===7)open=ease(seg(t,111.4,112.4));
   const dl=layer('door',cam);doorLeaf(dl,1000,open);
   const a=layer('act',cam);layer('front',cam);
   const hideTon=C_.ots==='ton',hideYai=C_.ots==='yai';
   if(s===3){
    let p;const q1=wIn.at(t),q2=wAway.at(t);
    if(t<33.7){p={x:q1.c[0],y:standY(CF,.62),s:.62,face:-1,breath:t*2,look:-.5,lookY:.1,brow:.3,sad:.35,mouth:-.2};walkPose(p,q1)}
    else if(t<52.6){
     p=stance({x:1330,y:standY(CF,.62),s:.62,face:-1,breath:t*2,look:-.55,lookY:.05,blink:blinkAt(t,[35.2,41.5,48.4]),brow:.3,sad:.35,mouth:-.2,open:mouthOf('ton',t)},t,t>47&&t<49.6?.4:1);
     // knock: wind-up, strike, settle (anticipation / action / follow-through)
     if(t<35.6){const kn=KNOCK1.reduce((m,k)=>Math.max(m,t>k-.18&&t<k+.15?(t<k?seg(t,k-.18,k):1-seg(t,k,k+.15)):0),0);p.hands={l:[-150+kn*-30,-20+kn*20],r:[-40,150]};p.showH={l:true};p.bend=(p.bend||0)-.04*kn}
     else if(t<40.4){p.hands={l:[-110,120]};p.showH={l:true};p.lookY=.1}
     else if(t<41.6){const k=Math.sin(seg(t,40.4,41.6)*Math.PI);p.hands={l:[lerp(-110,-190,k),lerp(120,70,k)]};p.showH={l:true};p.bend=(p.bend||0)-.08*k}
     else if(t<47){p.lookY=.55;p.look=-.6;p.hands={l:[-40,170],r:[-30,160]};p.tilt=.06}
     else if(t<49.6){const tap=Math.max(0,Math.sin(t*9));p.hands={r:[-70,30]};p.showH={r:true};p.lookY=.5;p.look=-.3;p.brow=.65;p.mouth=-.45;p.tilt=.1;p.feet.r=[44,STANDY-20*tap]}
     else{p.lookY=.05;p.brow=.4;p.hands={l:[-30,170]};p.tilt=-.02}}
    else{p={x:q2.c[0],y:standY(CF,.62),s:.62,face:1,breath:t*2,look:.5,lookY:0,brow:.3,sad:.3,mouth:-.25};walkPose(p,q2)}
    if(!hideTon){softShadow(a,p.x,CF,90,10);actor(a,'ton',TON,p,cam,'rgba(200,245,230,1)',-1);helmet(a,p);
     if(t>33.7&&t<41.0&&p.hands&&p.hands.l){const hw=h2wB(p,'l');bottle(a,hw[0]-4,hw[1]+30,.55);contact('bottle',hw,hw)}
     if(t>47&&t<49.6){const hw=h2wB(p,'r');a.fillStyle='#101018';a.beginPath();a.roundRect(hw[0]-30,hw[1]-40,30,54,6);a.fill();a.fillStyle='rgba(160,200,230,.9)';a.fillRect(hw[0]-27,hw[1]-37,24,46)}}
    if(t>36.0&&t<57&&!hideYai){const yp=yaiDoor(t,{open:mouthOf('yai',t),look:t>52.6?kf(t,[[52.6,.5],[55,.9]]):.55,sad:t>52.6?.6:.35,mouth:t>52.6?-.1:t>49.5?.5:.3,lookY:t>42.6&&t<47?.5:.05});
      if(t>41.6&&t<42.6){yp.hands={l:[lerp(110,40,seg(t,41.6,42.4)),lerp(60,120,seg(t,41.6,42.4))]};yp.showH={l:true}}
      else if(t>=41.0&&t<=41.6){yp.hands={l:[lerp(60,110,seg(t,41,41.6)),70]};yp.showH={l:true}}
      else if(t>42.6&&t<47.2){yp.hands={l:[60,60],r:[110,40+Math.sin(t*6)*4]};yp.showH={l:true,r:true};yp.bend=.14}
      else if(t>49.6&&t<53){yp.hands={l:[40,120],r:[120,-10+Math.sin(t*5)*12]};yp.showH={l:true,r:true}}
      else if(t>53){yp.hands={l:[40,120],r:[-70,40]};yp.showH={l:true};yp.bend=.02}
      else if(t>41){yp.hands={l:[40,120]};yp.showH={l:true}}
      softShadow(dl,yp.x,CF,60,8,.35);actor(dl,'yai',YAI,yp,cam,'rgba(255,190,120,1)',1);if(t>41){const yh=h2wB(yp,'l');bottle(dl,yh[0],yh[1]+28,.5);contact('ybottle',yh,yh)}
      if(t>42.6&&t<47.2){const hw=h2wB(yp,'r');for(let i=0;i<Math.min(3,Math.floor(seg(t,43.2,46.3)*3.2));i++){dl.fillStyle='#E9C46A';dl.beginPath();dl.arc(hw[0]+8,hw[1]-4-i*7,10,0,7);dl.fill();dl.fillStyle='#C9A44A';dl.fillRect(hw[0]+2,hw[1]-6-i*7,12,3)}}}
   }
   if(s===4){ // montage: the ritual softens night by night
    const k=MONT.findIndex((m,i)=>t>=m&&t<MONT[i+1]),night=31+Math.max(0,k);const local=t-MONT[Math.max(0,k)];
    const soft=seg(t,58,66),p=stance({x:1330,y:standY(CF,.62),s:.62,face:-1,breath:t*2,look:-.55,lookY:.05,blink:blinkAt(t,[59.1,61.9,64.9,68.3,71.2]),brow:lerp(.5,.05,soft),sad:lerp(.4,-.1,soft),mouth:t>69?.55:lerp(-.3,.25,soft),open:mouthOf('ton',t),
     hands:{l:[-150,120]},showH:{l:true}},t,1,k);
    if(k===1){p.hands={l:[-190,80]};p.bend=-.06}
    if(t>66){p.hands={l:[-40,170],r:[-30,160]};p.bend=-.05;p.tilt=-.06}
    if(!hideTon){softShadow(a,p.x,CF,90,10);actor(a,'ton',TON,p,cam,'rgba(200,245,230,1)',-1);if(k<4&&t<66)helmet(a,p,k%2?'#2D6FB0':'#F08A24');
     if(t<66){const hw=h2wB(p,'l');bottle(a,hw[0]-4,hw[1]+30,.55)}}
    const yp=yaiDoor(t,{open:mouthOf('yai',t),mouth:t>69.5?.7:.35,sad:t>69.5?-.1:.3,look:.55,lookY:.05,hands:k===1?{r:[130,70]}:{},showH:k===1?{r:true}:{}});
    if(t>69.4){yp.tilt=.12;yp.hands={l:[40,140],r:[50,150]}}
    if(!hideYai){softShadow(dl,yp.x,CF,60,8,.35);actor(dl,'yai',YAI,yp,cam,'rgba(255,190,120,1)',1)}
    if(t<66&&local<.25)flash((.25-local)*1.2,'230,255,245');
    stamp(`คืนที่ ${t<66?night:37}`,1);
   }
   if(s===7){
    let p;const q=wRun.at(t);
    if(t<99.8){p={x:q.c[0],y:standY(CF,.62),s:.62,face:-1,breath:t*3,look:-.5,lookY:0,brow:.8,sad:.6,mouth:-.4,tilt:-.05,bend:-.1};walkPose(p,q)}
    else{p={x:1330,y:standY(CF,.62),s:.62,face:-1,breath:t*3.4,look:-.55,lookY:.05,blink:blinkAt(t,[103.6,109.2]),brow:.9,sad:.8,mouth:-.4,open:mouthOf('ton',t),tilt:.05};
     const kn=KNOCK2.reduce((m,k)=>Math.max(m,t>k-.14&&t<k+.12?(t<k?seg(t,k-.14,k):1-seg(t,k,k+.12)):0),0);
     if(t<103.4||t>104.2&&t<105){p.hands={l:[-150-kn*40,-30+kn*25]};p.showH={l:true};p.bend=-.06*kn}
     if(t>103.4&&t<104.3){p.bend=-.2;p.tilt=.28;p.look=-.2;p.blink=1;p.hands={l:toRig({...p,bend:-.2},[1185,CF-330])};p.showH={l:true}}
     if(t>105&&t<110.9){p.look=t<108?-.9:.4;p.face=t<108?-1:-1;p.hands={l:[-60,140],r:[-40,120]};stance(p,t,.6)}
     if(t>110.9){p.look=-.6;p.bend=-.08;p.hands={l:[-40,160]}}}
    if(!hideTon){softShadow(a,p.x,CF,90,10);actor(a,'ton',TON,p,cam,'rgba(200,245,230,1)',-1);if(t<103.4)helmet(a,p)}
    const g=wGuard.at(t);if(t>104.9){const gp={x:g.c[0],y:standY(CF,.62),s:.62,face:1,breath:t*2,look:.5,lookY:0,brow:.6,sad:.5,mouth:-.2,open:mouthOf('guard',t)};walkPose(gp,g);
     if(t>110.4){gp.hands={r:toRig(gp,[gp.x+110,CF-280])};gp.showH={r:true}}softShadow(a,gp.x,CF,90,10);actor(a,'guard',GUARD,gp,cam,'rgba(200,245,230,1)',1);helmet(a,gp,'#26314A');
     if(t>110.4&&t<111.6){const hw=h2wB(gp,'r');a.strokeStyle='#C9B98A';a.lineWidth=4;a.beginPath();a.arc(hw[0]+10,hw[1],12,0,7);a.stroke();contact('keys',hw,hw)}}
   }
   if(s===12){ // the mirror ending: two red chairs, two bottles, weight on the seats, small living movement
    const tp=sitPose(1235,CF,.62,-1,{breath:t*1.8,look:-.5,lookY:.05,blink:blinkAt(t,[159.6,166.2]),brow:0,sad:-.2,mouth:.5,bend:-.04});
    const yp=sitPose(800,CF,.56,1,{breath:t*1.6,look:.55,lookY:.05,blink:blinkAt(t,[161.3,165.4]),brow:.05,sad:-.2,mouth:.75,tilt:.06,headY:6,bend:.1,knee:10});
    lapHands(tp);lapHands(yp,.9);
    actListen(tp,t,.7);actListen(yp,t,2.1);actSpeak(tp,t,LN.ton10,'l',.6);
    actDrink(tp,t,163.2,165.8,'r');actDrink(yp,t,163.6,166.2,'r');
    // Yai laughs softly after Ton's line: shoulders lift
    const lg=t>162.4&&t<163.4;if(lg){yp.laugh=true;yp.y-=Math.abs(Math.sin(t*14))*3;yp.bend+=.05}
    seatChair(a,tp.x+6,CF,SEAT_H*.62,-1);seatChair(a,yp.x-6,CF,SEAT_H*.56,1);feetShadow(a,tp,CF);feetShadow(a,yp,CF);
    actor(a,'ton',TON,tp,cam,'rgba(255,214,150,1)',-1);actor(a,'yai',YAI,yp,cam,'rgba(255,214,150,1)',1);
    drawHeld(a,tp,'r',propBottle(.48),{grip:'fixed',rot:t>163.2&&t<165.8?-.9*Math.sin(seg(t,163.2,165.8)*Math.PI):0,name:'bottleT'});
    drawHeld(a,yp,'r',propBottle(.44),{grip:'fixed',rot:t>163.6&&t<166.2?.9*Math.sin(seg(t,163.6,166.2)*Math.PI):0,name:'bottleY'});
   }
   if(INK_STYLE){for(const [dx] of DOORS){inkRect(x,dx-128,CF-540,256,540,INK,7);inkRect(dl,dx-110,CF-522,220,522,INK,5)}inkGrit(x,cam,2,.9)}
   const fg=layer('fg',cam,1.3);corridorFG(fg);
   comp([['bg',s===12?2:1],['door',0]]);reflect('door',CF+2,cam,.08,6);reflect('act',CF+2,cam,.1,6);blit(ctx,L.act,0);blit(ctx,L.fg,8);
   if(C_.ots)otsShoulder(C_.ots,C_.side,1,!(s===4&&t>64.4)&&s!==12&&!(s===7&&t>104));
   if(s===3)flash(.3*(1-seg(t,30.5,30.9)),'230,255,245');
   if(s===7&&t>112.3)dark(seg(t,112.3,113));
   if(s===12)flash(.25*(1-seg(t,158,158.6)),'255,226,180');
   return}
  if(s===8||s===9){ // ---------- Yai's room ----------
   const morning=s===9;let x=layer('bg',cam);yaiRoom(x,t,morning?1:0);fridge(x,morning?ease(seg(t,124.4,125.6)):0);if(INK_STYLE){inkRect(x,FX-150,RF-560,300,560,INK,7);inkGrit(x,cam,9,.9)}
   const a=layer('act',cam);
   if(s===8){ // the emergency: surprise -> recognition -> urgency -> action (all through the shared action library)
    x.fillStyle='rgba(8,6,20,.42)';x.fillRect(-900,-300,3800,1600);doorShaft(x,300,1500,RF-420,RF+60,.55);
    const lie=drawLying(a,YAI,YX,RF,.56,{headDir:-1,curl:.15,breath:t*.7});
    a.fillStyle='#5A7FB0';a.beginPath();a.roundRect(YX+330,RF-18,54,18,8);a.fill();a.save();a.translate(YX-250,RF-16);a.rotate(Math.PI/2);bottle(a,0,0,.5);a.restore();report('yai',{x:YX,y:RF-60,s:.56});
    const q=wRush.at(t);
    const P1=t=>{const p={x:1150,y:standY(RF,.66),s:.66,face:-1,breath:t*2,look:-.6,lookY:.45,blink:blinkAt(t,[113.5]),brow:.5,sad:.6,mouth:-.2,tilt:.06};   // freeze, recoil, recognition, anticipation
     actReact(p,t,114.15);const rec=ease(seg(t,114.8,115.25));p.look=lerp(p.look,-.8,rec);p.lookY=lerp(p.lookY,.7,rec);p.bend=(p.bend||0)-.12*rec;
     const go=beat(t,115.45,{ant:.15,dur:.01,ft:0,settle:0});if(go.ant>0)crouchPose(p,.2*go.ant);return p};
    const P2=t=>{const w=wRush.at(Math.max(t,115.45)),p={x:w.c[0],y:standY(w.c[1],w.s),s:w.s,face:-1,breath:t*5,look:-.7,lookY:.6,brow:1,sad:.85,mouth:-.4,open:.35};return actRun(p,w)};
    const P3=t=>{const p={x:772,y:standY(RF,.66),s:.66,face:-1,breath:t*4.2,look:-.75,lookY:.7,blink:blinkAt(t,[118.9]),brow:1,sad:.9,mouth:-.45,open:mouthOf('ton',t),tilt:.14};
     actStop(p,t,116.3);actKneel(p,t,116.3,.5);const kn=ease(seg(t,116.3,116.8));
     const tgt=t<118.6?lie.shoulder:[lie.shoulder[0]-28,lie.shoulder[1]+6];const rest=rig2w(p,[-80,170]);
     actHelp(p,t,[lerp(rest[0],tgt[0],kn),lerp(rest[1],tgt[1],kn)],'l',(t<118.6?1:.35)*kn);    // the lean comes with the knee, not before it
     const ph=ease(seg(t,116.45,116.9));p.hands.r=soft('r',[lerp(-40,-58,ph),lerp(150,-96,ph)]);p.showH.r=true;if(ph>.3)tagAct(p,'phone');return p};
    let p;
    if(t<115.45)p=P1(t);
    else if(t<116.3)p=mixPose(P1(115.44),P2(t),ease(seg(t,115.45,115.62)));
    else p=mixPose(P2(116.29),P3(t),ease(seg(t,116.3,116.52)));
    feetShadow(a,p,RF);actor(a,'ton',TON,p,cam,'rgba(220,255,240,1)',-1);
    if(t>=116.3)drawHeld(a,p,'r',propPhone,{grip:'fixed',rot:0,name:'phone'});
    if(t>=116.8)contact('shoulder',h2wB(p,'l'),t<118.6?lie.shoulder:[lie.shoulder[0]-28,lie.shoulder[1]+6]);
    comp([['bg',2],['act',0]]);grade('night_indoor');
    const sir=seg(t,119.5,121);if(sir>0){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='screen';ctx.fillStyle=Math.sin(t*12)>0?`rgba(255,60,60,${.2*sir})`:`rgba(60,120,255,${.2*sir})`;ctx.fillRect(0,0,W,H);ctx.restore()}
    flash(.15*(1-seg(t,113,113.25)),'230,255,245');return}
   // morning: Ton alone, walks to the fridge, opens it: thirty bottles nobody drank
   const q=wFridge.at(t);let p;
   if(t<123.7){p={x:q.c[0],y:standY(RF,.66),s:.66,face:1,breath:t*1.8,look:.5,lookY:0,blink:blinkAt(t,[122.6]),brow:.4,sad:.6,mouth:-.25};walkPose(p,q)}
   else{const shock=seg(t,125.4,126.2);p={x:1020,y:standY(RF,.66),s:.66,face:1,breath:t*(1.8+shock),look:.6,lookY:.15,blink:blinkAt(t,[129.4]),brow:.4+shock*.5,sad:.6+shock*.3,mouth:-.25,open:shock*.2*(1-seg(t,128,129)),wide:shock,tilt:-.04,bend:-.06*shock,
     hands:{r:t<125.5?soft('r',toRig({x:1020,y:standY(RF,.66),s:.66,bend:0},[FX-130,RF-330])):[90,190]},showH:{r:t<125.5}};
     if(t>127.6&&t<130){p.hands={l:[60,120]};p.showH={l:true};p.lookY=.35;p.look=.4}
     stance(p,t,.4)}
   softShadow(a,p.x,RF,110,12);actor(a,'ton',TON,p,cam,morning?'rgba(255,214,170,1)':'rgba(255,190,120,1)',1);
   if(t>127.6&&t<130){const hw=h2wB(p,'l');bottle(a,hw[0],hw[1]+34,.6);contact('found',hw,hw)}
   if(seg(t,124.4,125.6)>0)for(let i=0;i<8;i++)bottle(a,FX+200+(i%4)*36,RF-(i>=4?80:0),.82);
   // dust in the morning light
   const d=layer('dust',cam);const r=rng(5);for(let i=0;i<40;i++){const px=200+r()*900,py=200+((r()*700+t*12*(.5+r()))%700);d.fillStyle=`rgba(255,240,210,${.15+.2*r()})`;d.beginPath();d.arc(px+Math.sin(t+i)*8,py,2+r()*2,0,7);d.fill()}
   comp([['bg',1]]);reflect('act',RF+2,cam,.06,8);blit(ctx,L.act,0);blit(ctx,L.dust,1);flash(.3*(1-seg(t,121,121.5)),'255,236,210');return}
  if(s===10){ // ---------- hospital ----------
   let x=layer('bg',cam);ward(x,t);bedBack(x);if(INK_STYLE)inkGrit(x,cam,11,.6);const a=layer('act',cam);
   // curtain on its rail (soft fabric folds) frames the left of the bed
   x.fillStyle='#9DB3AE';x.fillRect(-200,60,700,8);for(let i=0;i<7;i++){const g=x.createLinearGradient(-180+i*60,0,-130+i*60,0);g.addColorStop(0,'#C9DDD6');g.addColorStop(1,'#A9C3BB');x.fillStyle=g;x.fillRect(-180+i*60,68,62,820)}
   // hands meet over the blanket: both lean in from the hips and shoulders (no locked arms); after contact a small squeeze, then Ton's other hand covers hers
   const M=[668,566];
   const yp={x:YAI_BX,y:470,s:.56,face:1,breath:t*1.4,noLegs:true,look:kf(t,[[133,.2],[134.6,.6]]),lookY:.1,blink:blinkAt(t,[136.8,143.9,148.4]),brow:.4,sad:.55,mouth:t>146.8?.55:.0,open:mouthOf('yai',t),tilt:.14,headY:8,bend:.04};
   yp.hands={l:soft('l',[60,205]),r:soft('r',[100,205])};yp.behind={l:true};tagAct(yp,'sit');
   if(t>146.6){const sq=t>148.2?Math.sin((t-148.2)*3)*4:0;actReach(yp,t,146.6,[M[0]-4,M[1]+sq],'r',.7)}else{actListen(yp,t);actSpeak(yp,t,LN.yai5,null);actSpeak(yp,t,LN.yai6,null)}
   const tp=sitPose(780,880,.66,-1,{breath:t*1.9,look:-.6,lookY:t>146.4&&t<149.6?.5:.2,blink:blinkAt(t,[134.9,141.5,150.2]),brow:.6,sad:.8,mouth:t>148?.2:-.3,open:mouthOf('ton',t),tilt:t>143.8?.12:.04,bend:-.06});
   lapHands(tp);
   const yh=t>146.6?(()=>{const q=Object.assign({},yp);drawPerson(layer('tmp2',cam),YAI,q);return h2wB(q,'r')})():M;
   if(t>147.0){actReach(tp,t,147.0,[yh[0]+8,yh[1]-4],'l',.75)}else actListen(tp,t,1.3);
   if(t>149.0){const k=ease(seg(t,149.0,149.7));const base=rig2w(tp,[-40,190]);handTo(tp,'r',[lerp(base[0],M[0]+16,k),lerp(base[1],M[1]-14,k)])}
   if(!(C_.ots==='yai'))actor(a,'yai',YAI,yp,cam,'rgba(255,236,200,1)',1);
   const f=layer('fg',cam);bedFront(f);
   const f2=layer('fg2',cam);seatChair(f2,tp.x+6,880,SEAT_H*.66,-1,'#8E96A0');softShadow(f2,tp.x,880,110,12);if(C_.ots!=='ton')actor(f2,'ton',TON,tp,cam,'rgba(255,236,200,1)',-1);
   if(t>147.9)contact('hands',h2wB(tp,'l'),h2wB(yp,'r'));
   comp([['bg',1.5],['act',0],['fg',0],['fg2',0]]);if(C_.ots)otsShoulder(C_.ots,C_.side,.95,false);flash(.25*(1-seg(t,133,133.6)),'255,240,220');return}
  if(s===13){ // ---------- end card ----------
   ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#0E0A18';ctx.fillRect(0,0,W,H);
   const b=layer('tmp',null);b.setTransform(1,0,0,1,0,0);bottle(b,W/2,640,1.6,.9);blit(ctx,L.tmp,0,seg(t,168.3,169.3));
   txt('น้ำเปล่าขวดเดียว',W/2,250,110,seg(t,168.4,169.2)*(1-seg(t,169.8,170.4)),'#FFD58E',800);
   txt('ผู้สูงอายุไทยราว 1 ใน 8 อยู่ลำพัง',W/2,240,76,seg(t,170.4,171.0),'#FFF1DC',800);
   txt('สำนักงานสถิติแห่งชาติ, 2567',W/2,330,36,seg(t,170.8,171.4),'#B8B0C8',500);
   txt('ลองเคาะประตูข้างบ้านดูสักครั้ง',W/2,850,62,seg(t,173.2,173.9),'#FFF1DC',700);
   return}
 },
 plants(){return {wout1:wOut1.plants(),win:wIn.plants(),waway:wAway.plants(),wout2:wOut2.plants(),wrun:wRun.plants(),wguard:wGuard.plants(),wfridge:wFridge.plants(),wrush:wRush.plants()}}};
const YAI_BX=560;
for(const t of SETUPS)say(t,'setup');

// ---------- sound timeline ----------
say(1.0,'ding');say(153.0,'ding');say(154.3,'ding2');
say(22.0,'helmet');say(23.6,'bike');say(88.6,'helmet');say(89.6,'bike');
for(const k of KNOCK1)say(k,'knock');for(const k of KNOCK2)say(k,'knockhard');
say(35.8,'door');say(56.4,'doorclose');say(111.4,'door');say(110.5,'keys');
for(const k of [43.3,44.4,45.6])say(k,'coin');say(41.0,'bottle');
for(const m of MONT.slice(1,6))say(m,'flip');
say(112.4,'thud');say(119.5,'siren');say(124.4,'fridge');say(125.4,'reveal');
say(163.3,'cap');say(168,'card');