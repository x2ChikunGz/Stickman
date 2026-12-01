// ===== "Ink" character style (our channel look): big pale head with a hand-inked outline, clothed torso, stick limbs =====
// Same rig as drawPerson (same IK, hands, feet, bend, behind, kneeDir, turn), so every pose/action/camera works unchanged.
// Opt-in per character: give the colour object style:'ink' and a hair preset. Other characters keep the old look.
//   {style:'ink', skin, cloth, hood (shadow side of the cloth), hair:'#..', hairStyle:'messy'|'side'|'bob'|'bun'|'spiky'|'cap',
//    collar:true, print:'text', line:'#1c1a2b'}
// pose extras: p.tired (eye bags 0..1), p.sweat, p.marks:'anx'|'shock'|'joy' (comic marks), p.blush
const INK_W=13,LIMB_W=15,HEAD_K=1.22;           // outline weight, stick limb weight (rig units), head size vs the old rig
function wob(i,a=1.6){return Math.sin(i*12.9898)*a}  // tiny fixed wobble so lines look hand-inked, identical every frame
function inkPath(x,col,fill,w=INK_W){x.lineJoin='round';x.lineCap='round';if(fill){x.fillStyle=fill;x.fill()}x.strokeStyle=col;x.lineWidth=w;x.stroke()}
function inkLimb(x,a,b,c,ch,w=LIMB_W){x.strokeStyle=ch.line||INK;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.lineTo(c[0],c[1]);x.stroke()}
function inkHair(x,ch,R,face,p){const H_=ch.hair||'#2A2430',L_=ch.line||INK,st=ch.hairStyle||'messy';x.save();
 if(st==='cap'){x.beginPath();x.moveTo(-R*1.02,-R*.18);x.quadraticCurveTo(-R*1.0,-R*1.18,0,-R*1.15);x.quadraticCurveTo(R*1.0,-R*1.18,R*1.02,-R*.18);x.closePath();inkPath(x,L_,H_);
  x.beginPath();x.moveTo(face*R*.2,-R*.22);x.lineTo(face*R*1.45,-R*.12);x.lineTo(face*R*1.4,-R*.02);x.lineTo(face*R*.1,-R*.06);x.closePath();inkPath(x,L_,H_,INK_W*.8);x.restore();return}
 x.beginPath();
 if(st==='bun'||st==='bob'){x.moveTo(-R*1.08,R*.35);x.quadraticCurveTo(-R*1.2,-R*1.15,0,-R*1.12);x.quadraticCurveTo(R*1.2,-R*1.15,R*1.08,R*.35);x.quadraticCurveTo(R*.9,-R*.35,R*.2,-R*.55);x.quadraticCurveTo(-R*.5,-R*.4,-R*.9,-R*.1);x.closePath()}
 else if(st==='spiky'){x.moveTo(-R*1.0,-R*.1);for(let i=0;i<=8;i++){const a=Math.PI*(1+i/8),r=R*(i%2?1.3:1.02);x.lineTo(Math.cos(a)*r,Math.sin(a)*r-R*.05)}x.lineTo(R*1.0,-R*.1);x.quadraticCurveTo(0,-R*.5,-R*1.0,-R*.1);x.closePath()}
 else{ // messy / side: a fringe that falls over the forehead on the facing side
  x.moveTo(-R*1.06,R*.15);x.quadraticCurveTo(-R*1.18,-R*1.18,R*.05,-R*1.12);x.quadraticCurveTo(R*1.22,-R*1.05,R*1.06,R*.12);
  for(let i=0;i<7;i++){const u=i/6,xx=lerp(R*1.02,-R*1.02,u),w=face>0?u:1-u,yy=-R*(.36+.2*w)+(i%2?R*.1:0);x.lineTo(xx+wob(i,3),yy)}x.closePath()}
 inkPath(x,L_,H_);
 // strand lines
 x.strokeStyle='rgba(255,255,255,.10)';x.lineWidth=4;for(let i=0;i<3;i++){x.beginPath();x.moveTo((-.35+i*.3)*R*face,-R*1.0);x.quadraticCurveTo((-.25+i*.3)*R*face,-R*.8,(-.3+i*.3)*R*face,-R*.62);x.stroke()}
 if(st==='bun'){x.beginPath();x.arc(-face*R*.55,-R*1.12,R*.36,0,7);inkPath(x,L_,H_)}
 x.restore()}
function inkHelmet(x,ch,R,face,col){const L_=ch.line||INK;x.beginPath();x.arc(0,-R*.22,R*1.1,Math.PI*1.0,Math.PI*2.0);x.lineTo(R*1.1,-R*.12);x.lineTo(-R*1.1,-R*.12);x.closePath();inkPath(x,L_,col);
 x.fillStyle='rgba(255,255,255,.3)';x.beginPath();x.ellipse(-face*R*.35,-R*.85,R*.32,R*.11,-.3*face,0,7);x.fill();x.beginPath();x.roundRect(-R*1.16,-R*.22,R*2.32,R*.16,8);inkPath(x,L_,'#1A1626',INK_W*.6)}
function inkMarks(x,R,kind,t=0){x.save();x.strokeStyle='#E4493F';x.lineWidth=9;x.lineCap='round';
 if(kind==='anx'){for(let k=0;k<3;k++){const ox=R*(.9+k*.28),oy=-R*(1.2-k*.15);x.beginPath();x.moveTo(ox,oy);x.lineTo(ox+18,oy+30);x.lineTo(ox-4,oy+36);x.lineTo(ox+16,oy+70);x.stroke()}}
 if(kind==='shock'){for(let k=0;k<5;k++){const a=-Math.PI*(.15+k*.17);x.beginPath();x.moveTo(Math.cos(a)*R*1.35,Math.sin(a)*R*1.35);x.lineTo(Math.cos(a)*R*1.7,Math.sin(a)*R*1.7);x.stroke()}}
 if(kind==='joy'){x.strokeStyle='#F2A33A';for(let k=0;k<3;k++){const a=-Math.PI*(.2+k*.3);x.beginPath();x.arc(Math.cos(a)*R*1.5,Math.sin(a)*R*1.5,8,0,7);x.stroke()}}
 x.restore()}
function drawInkPerson(x,ch,p){const L_=ch.line||INK;x.save();x.translate(p.x,p.y);x.scale(p.s,p.s);const br=Math.sin(p.breath||0)*3,face=p.face||1;
 const ft=p.feet||{l:[-48,STANDY],r:[48,STANDY]};
 // legs: single inked sticks (hip -> knee -> ankle) + small shoes
 if(!p.noLegs)for(const k of (face<0?['r','l']:['l','r'])){const hip=[k=='l'?-34:34,TH-14],f=ft[k],r=ik(hip,f,THIGH,SHIN,(p.kneeDir&&p.kneeDir[k])||(face<0?1:-1));inkLimb(x,hip,r.e,r.h,ch);
  x.beginPath();x.roundRect(r.h[0]-(face<0?44:10),r.h[1]+4,54,22,11);inkPath(x,L_,ch.shoe||'#2A2430',INK_W*.7)}
 if(p.bend){x.translate(0,TH-14);x.rotate(p.bend);x.translate(0,-(TH-14))}
 const sh={l:[-TW/2+44,40+br],r:[TW/2-44,40+br]},hd=p.hands||{};p._h={};p._over={};p._e={};
 const ARM=k=>{const s=sh[k],tgt=hd[k]||[s[0]+(k=='l'?-20:20),s[1]+UA+FA-14],side=k=='l'?1:-1,dir=(p.tuck&&p.tuck[k])?-side:(p.walk?(face>0?1:-1):side),r=ik(s,tgt,UA,FA,dir);
  inkLimb(x,s,r.e,r.h,ch);x.beginPath();x.arc(r.h[0],r.h[1],13,0,7);inkPath(x,L_,ch.skin,INK_W*.6);p._h[k]=r.h;p._over[k]=r.over;p._e[k]=r.e};
 for(const k of ['l','r'])if(p.behind&&p.behind[k])ARM(k);
 // torso: a shirt with an inked outline, a shadow side and a collar
 const tw=TW*.86;x.beginPath();x.moveTo(-tw/2+10,TH-6);x.lineTo(-tw/2,64);x.quadraticCurveTo(-tw/2,4+br,-tw/2+56,0+br);x.lineTo(tw/2-56,0+br);x.quadraticCurveTo(tw/2,4+br,tw/2,64);x.lineTo(tw/2-10,TH-6);x.quadraticCurveTo(0,TH+8,-tw/2+10,TH-6);x.closePath();inkPath(x,L_,ch.cloth);
 x.save();x.clip();x.fillStyle=ch.hood||'rgba(0,0,0,.18)';x.globalAlpha=.55;x.fillRect(-face*tw*.5-(face<0?0:tw*.18),0,tw*.22,TH+20);x.restore();
 if(ch.collar){x.beginPath();x.moveTo(-34,2+br);x.lineTo(0,34+br);x.lineTo(34,2+br);x.lineTo(16,-4+br);x.lineTo(0,14+br);x.lineTo(-16,-4+br);x.closePath();inkPath(x,L_,ch.collarCol||ch.cloth,INK_W*.6);
  x.fillStyle=L_;for(let i=0;i<2;i++){x.beginPath();x.arc(0,54+i*30+br,5,0,7);x.fill()}}
 if(ch.print){x.fillStyle='rgba(255,255,255,.78)';x.font='900 38px Kanit, sans-serif';x.textAlign='center';x.fillText(ch.print,0,120+br)}
 for(const k of ['l','r'])if(!(p.behind&&p.behind[k]))ARM(k);
 // head: big pale disc, inked outline, hair, simple face
 const R=HR*HEAD_K;x.save();x.translate((p.headX||0)+(p.turn||0)*22,-R-10+br+(p.headY||0));x.rotate(p.tilt||0);
 x.beginPath();for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,rr=R+wob(i,1.2);x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}x.closePath();inkPath(x,L_,ch.skin);
 if(p.helmet)inkHelmet(x,ch,R,face,p.helmet);else inkHair(x,ch,R,face,p);
 if(!p.noFace){const lk=clamp((p.look||0)+(p.turn||0)*.45,-1,1),ly=p.lookY||0,fx=lk*R*.42,fy=ly*16+R*.12,bl=p.blink||0;x.fillStyle=L_;x.strokeStyle=L_;x.lineCap='round';
  if(p.tired){x.fillStyle=`rgba(60,50,70,${.35*p.tired})`;for(const e of [-1,1]){x.beginPath();x.ellipse(e*R*.32+fx,fy+20,26,18,0,0,7);x.fill()}x.fillStyle=L_}
  for(const e of [-1,1]){const ex=e*R*.32+fx*(e>0?1.08:.92),eh=(13+(p.wide||0)*6)*(1-bl);if(bl>.6||p.laugh){x.lineWidth=7;x.beginPath();p.laugh?x.arc(ex,fy+4,12,Math.PI*1.1,Math.PI*1.9):(x.moveTo(ex-12,fy),x.lineTo(ex+12,fy));x.stroke()}
   else{x.beginPath();x.ellipse(ex,fy,9+(p.wide||0)*3,eh,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(ex+3,fy-eh*.35,2.6,0,7);x.fill();x.fillStyle=L_}
   const by=fy-30-(p.brow||0)*7,sl=(p.sad||0)*7*(e>0?-1:1);x.lineWidth=6;x.beginPath();x.moveTo(ex-15,by+sl);x.lineTo(ex+15,by-sl);x.stroke()}
  x.lineWidth=5;x.beginPath();x.moveTo(fx*1.05+face*4,fy+24);x.lineTo(fx*1.05+face*10,fy+36);x.lineTo(fx*1.05,fy+38);x.stroke();  // nose tick
  const m=p.mouth||0,my=fy+58,mx=fx;x.lineWidth=6;x.beginPath();if((p.open||0)>.03){x.ellipse(mx,my+4,10+p.open*6,4+p.open*14,0,0,7);x.fill()}else{x.moveTo(mx-16,my-m*4);x.quadraticCurveTo(mx,my+m*16,mx+16,my-m*4);x.stroke()}
  if(p.blush){x.fillStyle=`rgba(240,120,110,${.35*p.blush})`;for(const e of [-1,1]){x.beginPath();x.ellipse(e*R*.55+fx,fy+34,18,9,0,0,7);x.fill()}}
  if(p.sweat){x.fillStyle='#8FD3F0';x.strokeStyle=L_;x.lineWidth=4;x.beginPath();x.moveTo(-face*R*.85,-R*.2);x.quadraticCurveTo(-face*R*.98,-R*.02,-face*R*.85,R*.05);x.quadraticCurveTo(-face*R*.72,-R*.02,-face*R*.85,-R*.2);x.fill();x.stroke()}}
 if(p.marks)inkMarks(x,R,p.marks);
 x.restore();x.restore()}
// route: characters with style:'ink' use the ink renderer; everyone else keeps drawPerson
const _drawPersonBase=drawPerson;
drawPerson=function(x,ch,p){if(ch&&ch.style==='ink'){if(p.turn&&!p._tA){p._tA=1}return drawInkPerson(x,ch,p)}return _drawPersonBase(x,ch,p)};
// ---------- painted-and-inked backgrounds: grit texture, ink edges, practical light pools ----------
const GRIT=(()=>{const c=mk(512,512),g=c.getContext('2d'),r=rng(91);for(let i=0;i<900;i++){g.fillStyle=`rgba(${r()<.5?0:255},${r()<.5?0:255},${r()<.5?0:255},${.02+.04*r()})`;g.beginPath();g.ellipse(r()*512,r()*512,1+r()*14,1+r()*5,r()*3,0,7);g.fill()}
 g.strokeStyle='rgba(0,0,0,.07)';for(let i=0;i<60;i++){g.lineWidth=.5+r()*1.5;g.beginPath();const x0=r()*512,y0=r()*512;g.moveTo(x0,y0);g.lineTo(x0+(r()-.5)*90,y0+(r()-.5)*20);g.stroke()}return c})();
// grit over a layer, scaled with the camera so it sticks to the world (no swimming texture); seeded offset per set
function inkGrit(x,cam,seed=0,a=1){x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=a;x.globalCompositeOperation='multiply';const pat=x.createPattern(GRIT,'repeat'),z=cam?cam.z:1,ox=cam?-(cam.x*z)%512:0,oy=cam?-(cam.y*z)%512:0;
 const m=new DOMMatrix([z,0,0,z,ox+seed*97,oy+seed*53]);pat.setTransform(m);x.fillStyle=pat;x.fillRect(0,0,W,H);x.restore()}
// a stronger, moodier vignette + a light pool from a practical lamp (screen space)
function inkMood(cam,lamp,a=1){ctx.save();ctx.setTransform(1,0,0,1,0,0);if(lamp){const s=w2s(cam,lamp),g=ctx.createRadialGradient(s[0],s[1],10,s[0],s[1],700*cam.z/1.2);g.addColorStop(0,`rgba(255,200,120,${.22*a})`);g.addColorStop(1,'rgba(255,200,120,0)');ctx.globalCompositeOperation='screen';ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
 ctx.globalCompositeOperation='source-over';const v=ctx.createRadialGradient(W/2,H*.46,H*.32,W/2,H/2,H*.95);v.addColorStop(0,'rgba(8,6,16,0)');v.addColorStop(1,`rgba(8,6,16,${.55*a})`);ctx.fillStyle=v;ctx.fillRect(0,0,W,H);ctx.restore()}
// ink outline for set pieces drawn as rects
function inkRect(x,x0,y0,w,h,col=INK,lw=6){x.save();x.strokeStyle=col;x.lineWidth=lw;x.lineJoin='round';x.beginPath();x.moveTo(x0+wob(x0,2),y0);x.lineTo(x0+w,y0+wob(y0,2));x.lineTo(x0+w+wob(w,2),y0+h);x.lineTo(x0,y0+h+wob(h,2));x.closePath();x.stroke();x.restore()}

// helmet drawn over an already-drawn ink head (films that call helmet() after actor())
function inkHelmetOver(x,p,col,ch={}){const R=HR*HEAD_K,br=Math.sin(p.breath||0)*3,face=p.face||1;x.save();x.translate(p.x,p.y);x.scale(p.s,p.s);
 if(p.bend){x.translate(0,TH-14);x.rotate(p.bend);x.translate(0,-(TH-14))}x.translate((p.headX||0)+(p.turn||0)*22,-R-10+br+(p.headY||0));x.rotate(p.tilt||0);inkHelmet(x,ch,R,face,col);x.restore()}

// over-the-shoulder foreground for ink characters (shirt + head + hair, inked, blurred by the caller's blit)
function otsShoulderInk(ch,side,a=1,helm=null){const o=layer('ots',null);o.setTransform(1,0,0,1,0,0);o.globalAlpha=a;const sx=side>0?W-150:150,sy=H+60,L_=ch.line||INK;
 o.beginPath();o.ellipse(sx,sy,320,240,0,0,7);inkPath(o,L_,ch.cloth,16);o.beginPath();o.arc(sx-side*20,sy-310,200,0,7);inkPath(o,L_,ch.skin,16);
 o.beginPath();if(helm){o.arc(sx-side*20,sy-330,212,Math.PI,0);o.closePath();inkPath(o,L_,helm,16)}else{o.arc(sx-side*20,sy-340,206,Math.PI*1.0,Math.PI*2.0);o.closePath();inkPath(o,L_,ch.hair||'#2A2430',16)}
 blit(ctx,L.ots,7)}
