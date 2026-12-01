// ===== Acting + coverage layer for "น้ำเปล่าขวดเดียว" (visual upgrade v2) =====
// Pose helpers: sitting, crouching and lying are built from the rig's own IK (hips, knees, ankles), not by moving hands alone.
// toRig/h2wB understand p.bend (the hip lean), so reaching hands land on a world point even when the body leans.
function toRig(p,w){let lx=(w[0]-p.x)/p.s,ly=(w[1]-p.y)/p.s;const b=p.bend||0;if(b){const py=TH-14,dx=lx,dy=ly-py,c=Math.cos(-b),sn=Math.sin(-b);lx=dx*c-dy*sn;ly=dx*sn+dy*c+py}return [lx,ly]}
function h2wB(p,k){const h=p._h[k];let lx=h[0],ly=h[1];const b=p.bend||0;if(b){const py=TH-14,dx=lx,dy=ly-py,c=Math.cos(b),sn=Math.sin(b);lx=dx*c-dy*sn;ly=dx*sn+dy*c+py}return [p.x+lx*p.s,p.y+ly*p.s]}
// sitting: thighs level and forward, shins down to the floor, weight on the seat. Seat height = SEAT_H*s.
const SEAT_F=351,SEAT_H=SEAT_F+34-(TH-14);
function sitPose(x,floorY,s,face,o={}){const k=o.knee??0;return Object.assign({x,y:floorY-(SEAT_F+34)*s,s,face,
 feet:{l:[-46+face*(118+k),SEAT_F+(k>0?-6:0)],r:[46+face*(132-k*.5),SEAT_F]}},o)}
// crouch beside someone: hips dropped, both knees forward, torso leaning toward `face`. amt 0 = standing, 1 = full crouch.
function crouchPose(p,amt){const F=STANDY-amt*(STANDY-372),dy=(STANDY-F)*p.s;p.y+=dy;p.feet={l:[-46+p.face*amt*70,F],r:[46+p.face*amt*10,F+amt*4]};p.bend=(p.bend||0)+p.face*.5*amt;return p}
// standing weight: contrapposto (weight on one leg) with a slow shift, so a long dialogue never freezes.
function stance(p,t,amt=1,ph=0){const w=Math.sin(t*.9+ph)*amt;p.x+=w*5*p.s;p.feet=p.feet||{l:[-52,STANDY],r:[44,STANDY]};p.feet.l=[p.feet.l[0]-4*w,p.feet.l[1]];p.bend=(p.bend||0)+w*.025;p.tilt=(p.tilt||0)-w*.03;return p}
function seatChair(x,cx,floorY,seatH,face=1,col='#D6413C'){x.save();x.translate(cx,floorY);x.scale(face,1);x.fillStyle=col;const sy=-seatH;
 x.beginPath();x.roundRect(-58,sy-10,120,18,8);x.fill();x.beginPath();x.roundRect(-62,sy-170,22,170,10);x.fill();x.beginPath();x.roundRect(-66,sy-176,30,40,10);x.fill();
 x.beginPath();x.moveTo(-50,sy+6);x.lineTo(-60,0);x.lineTo(-42,0);x.lineTo(-30,sy+6);x.fill();x.beginPath();x.moveTo(48,sy+6);x.lineTo(60,0);x.lineTo(42,0);x.lineTo(30,sy+6);x.fill();
 x.fillStyle='rgba(0,0,0,.18)';x.fillRect(-56,sy+4,116,5);x.restore()}
// foreground shoulders for over-the-shoulder coverage (screen space, blurred)
function otsShoulder(who,side,a=1,helm=true){const o=layer('ots',null);o.setTransform(1,0,0,1,0,0);const sx=side>0?W-170:170,sy=H+40;
 const ch=who==='ton'?TON:who==='yai'?YAI:GUARD;o.globalAlpha=a;o.fillStyle=ch.hood;o.beginPath();o.ellipse(sx,sy,330,250,0,0,7);o.fill();o.fillStyle=ch.cloth;o.beginPath();o.ellipse(sx+side*10,sy+20,300,230,0,0,7);o.fill();
 if(who==='ton'&&helm){o.fillStyle='#F08A24';o.beginPath();o.arc(sx-side*20,sy-290,190,Math.PI,0);o.lineTo(sx-side*20+190,sy-260);o.lineTo(sx-side*20-190,sy-260);o.fill();o.fillStyle='#1A1626';o.fillRect(sx-side*20-196,sy-300,392,22)}
 else{o.fillStyle=ch.skin;o.beginPath();o.arc(sx-side*10,sy-300,170,0,7);o.fill();o.fillStyle=ch.hair||'#2A2222';o.beginPath();o.arc(sx-side*10,sy-310,178,Math.PI*1.0,Math.PI*2.05);o.fill();o.beginPath();o.arc(sx-side*10+side*60,sy-300,150,0,7);o.fill()}
 blit(ctx,L.ots,9)}
// light shaft from a door onto a floor
function doorShaft(x,x0,x1,y0,y1,a){x.save();x.globalCompositeOperation='screen';const g=x.createLinearGradient(x1,0,x0,0);g.addColorStop(0,`rgba(220,255,240,${.38*a})`);g.addColorStop(1,'rgba(220,255,240,0)');x.fillStyle=g;x.beginPath();x.moveTo(x1,y0);x.lineTo(x1,y1);x.lineTo(x0,y1+60);x.lineTo(x0+260,y0+120);x.closePath();x.fill();x.restore()}
// foreground set dressing with its own parallax (blurred in comp)
function corridorFG(x){x.fillStyle='#22302F';x.fillRect(-520,60,120,1200);x.fillStyle='#2F4644';x.fillRect(-400,60,26,1200);
 x.fillStyle='#3A2A22';x.beginPath();x.roundRect(2280,980,170,160,20);x.fill();x.fillStyle='#2F7A4A';for(let i=0;i<7;i++){x.beginPath();x.ellipse(2365+Math.cos(i*.9)*90,900-Math.abs(Math.sin(i*1.3))*120,40,110,i*.6-1.8,0,7);x.fill()}}
function soiFG(x,t){x.fillStyle='#120E22';x.fillRect(-380,120,60,1100);x.fillRect(2420,40,70,1200);x.fillStyle='#1C3A2C';for(let i=0;i<6;i++){x.beginPath();x.ellipse(-300+i*40,1080-i%2*30,60,140,i*.4-1,0,7);x.fill()}}

// ---------- shot coverage: each scene shot is cut into deliberate set-ups by time ----------
// returns {x,y,z,ots:'ton'|'yai'|null,side}
function cov(s,t){
 if(s===1){ // hangout: wide -> Ton MCU -> Bird MCU (over Ton) -> wide exit
  if(t<12.8)return {x:lerp(900,1000,ease(seg(t,7,12.8))),y:600,z:lerp(1.0,1.08,seg(t,7,12.8))};
  if(t<16.5)return {x:760,y:lerp(560,550,seg(t,12.8,16.5)),z:lerp(2.0,2.12,seg(t,12.8,16.5)),ots:null};
  if(t<22.4)return {x:1210,y:600,z:lerp(1.9,2.05,seg(t,16.5,22.4)),ots:'ton',side:-1};
  return {x:lerp(1000,1150,seg(t,22.4,24.5)),y:600,z:1.0}}
 if(s===3){ // corridor, first delivery
  if(t<36.6)return {x:lerp(1500,1220,ease(seg(t,30.5,36.6))),y:600,z:1.05};
  if(t<40.2)return {x:1015,y:575,z:lerp(2.05,2.15,seg(t,36.6,40.2)),ots:'ton',side:1};
  if(t<42.6)return {x:1300,y:565,z:2.1,ots:'yai',side:-1};
  if(t<47.0)return {x:lerp(1045,1060,seg(t,42.6,47)),y:650,z:lerp(3.1,3.3,seg(t,42.6,47))};
  if(t<49.5)return {x:1320,y:590,z:lerp(1.8,1.95,seg(t,47,49.5))};
  if(t<53.0)return {x:1010,y:590,z:lerp(2.4,2.55,seg(t,49.5,53)),ots:'ton',side:1};
  return {x:lerp(1300,1100,ease(seg(t,53,58))),y:600,z:lerp(1.0,1.45,ease(seg(t,54.5,58)))}}
 if(s===4){ // montage: a different set-up every night
  if(t<66){const k=Math.floor((t-58)/1.6),d=((t-58)%1.6)/1.6;return [{x:1160,y:600,z:1.2+d*.08},{x:1150,y:660,z:2.7+d*.1},{x:1015,y:580,z:2.1,ots:'ton',side:1},{x:1310,y:570,z:2.1,ots:'yai',side:-1},{x:1160,y:580,z:1.5+d*.1}][k%5]}
  if(t<69.4)return {x:1305,y:570,z:lerp(2.0,2.1,seg(t,66,69.4)),ots:'yai',side:-1};
  return {x:1010,y:575,z:lerp(2.3,2.6,ease(seg(t,69.4,74))),ots:'ton',side:1}}
 if(s===5){ // the night with no order
  if(t<79)return {x:lerp(1000,940,seg(t,74,79)),y:600,z:1.05};
  if(t<82.3)return {x:1210,y:600,z:1.95,ots:'ton',side:-1};
  if(t<85.8)return {x:960,y:540,z:1,phone:true};
  if(t<88.4)return {x:790,y:lerp(540,525,seg(t,85.8,88.4)),z:lerp(2.5,2.75,seg(t,85.8,88.4))};
  return {x:lerp(900,1200,seg(t,88.4,93)),y:600,z:1.0}}
 if(s===7){ // no answer
  if(t<103.4)return {x:lerp(1360,1200,ease(seg(t,98,101.5))),y:600,z:lerp(1.1,1.25,seg(t,100,103.4))};
  if(t<105)return {x:1230,y:560,z:2.6};
  if(t<110.9)return {x:lerp(900,1050,seg(t,105,110.9)),y:600,z:1.0};
  return {x:1000,y:lerp(640,610,seg(t,110.9,113)),z:lerp(1.45,1.7,seg(t,110.9,113)),ots:'ton',side:1}}
 if(s===8){ // the floor
  if(t<114.4)return {x:lerp(820,760,seg(t,113,114.4)),y:690,z:lerp(1.2,1.3,seg(t,113,114.4))};
  if(t<115.3)return {x:1150,y:560,z:2.8};
  if(t<116.6)return {x:lerp(980,820,seg(t,115.3,116.6)),y:700,z:1.35};
  return {x:lerp(690,700,seg(t,116.6,121)),y:lerp(790,770,seg(t,116.6,121)),z:lerp(2.1,2.3,ease(seg(t,116.6,121)))}}
 if(s===9){ // the fridge (kept: wide walk-in, then the slow push)
  if(t<124.4)return {x:lerp(700,1150,ease(seg(t,121,124))),y:600,z:1.0};
  if(t<127.6)return {x:1300,y:lerp(600,575,seg(t,124.4,127.6)),z:lerp(1.05,1.3,ease(seg(t,124.4,127.6)))};
  if(t<130)return {x:1060,y:520,z:2.7};
  return {x:1340,y:lerp(560,540,seg(t,130,133)),z:lerp(1.6,1.8,seg(t,130,133))}}
 if(s===10){ // hospital: two-shot, Yai CU, Ton CU, hands insert, two-shot
  if(t<137.6)return {x:lerp(760,730,seg(t,133,137.6)),y:600,z:lerp(1.35,1.45,seg(t,133,137.6))};
  if(t<143.9)return {x:580,y:lerp(440,430,seg(t,137.6,143.9)),z:lerp(2.5,2.7,seg(t,137.6,143.9)),ots:'ton',side:1};
  if(t<146.4)return {x:840,y:580,z:2.6};
  if(t<149.6)return {x:700,y:545,z:lerp(2.6,2.75,seg(t,146.4,149.6))};
  return {x:lerp(720,760,seg(t,149.6,152)),y:600,z:lerp(1.6,1.35,ease(seg(t,149.6,152)))}}
 if(s===12){ // ending: medium two-shot, then the long pull-out
  if(t<162.6)return {x:lerp(1040,1020,seg(t,158,162.6)),y:640,z:lerp(1.6,1.5,seg(t,158,162.6))};
  return {x:lerp(1020,1000,seg(t,162.6,168)),y:lerp(640,600,seg(t,162.6,168)),z:lerp(1.5,.9,ease(seg(t,162.6,168)))}}
 return null}
// internal set-up changes (for the sound mix accents and the audit report)
const SETUPS=[12.8,16.5,22.4,36.6,40.2,42.6,47.0,49.5,53.0,66,69.4,79,82.3,85.8,88.4,103.4,105,110.9,114.4,115.3,116.6,124.4,127.6,130,137.6,143.9,146.4,149.6,162.6];
