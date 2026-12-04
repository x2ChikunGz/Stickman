// ===== Shared poses: full-body states built on the rig's IK (hips, knees, ankles, shoulders), never hands alone =====
// World <-> rig coordinates that respect p.bend (the hip lean), so hands and feet land on world points when the body leans.
function toRig(p,w){let lx=(w[0]-p.x)/p.s,ly=(w[1]-p.y)/p.s;const b=p.bend||0;if(b){const py=TH-14,dx=lx,dy=ly-py,c=Math.cos(-b),sn=Math.sin(-b);lx=dx*c-dy*sn;ly=dx*sn+dy*c+py}return [lx,ly]}
function rig2w(p,r){let lx=r[0],ly=r[1];const b=p.bend||0;if(b){const py=TH-14,dx=lx,dy=ly-py,c=Math.cos(b),sn=Math.sin(b);lx=dx*c-dy*sn;ly=dx*sn+dy*c+py}return [p.x+lx*p.s,p.y+ly*p.s]}
function h2wB(p,k){return rig2w(p,p._h[k])}
function e2wB(p,k){return rig2w(p,p._e[k])}
// arm reach in rig units (upper arm + forearm). Targets further than ~92% of this read as a locked, straight arm.
const REACH=UA+FA,REACH_SOFT=REACH*.92;
const SHOULDER={l:[-TW/2+34,34],r:[TW/2-34,34]};
// pull a hand target back inside the soft reach, so the elbow always keeps a little bend
function soft(k,t){const s=SHOULDER[k],dx=t[0]-s[0],dy=t[1]-s[1],d=Math.hypot(dx,dy);return d<=REACH_SOFT?t:[s[0]+dx/d*REACH_SOFT,s[1]+dy/d*REACH_SOFT]}
function handTo(p,k,w){p.hands=p.hands||{};p.hands[k]=soft(k,toRig(p,w));p.showH=Object.assign({},p.showH||{},{[k]:true});return p}
// lean the torso toward a world point until a hand can reach it (shoulder and hip move, not just the arm)
function leanToReach(p,k,w,max=.6){for(let i=0;i<8;i++){const r=toRig(p,w),s=SHOULDER[k];if(Math.hypot(r[0]-s[0],r[1]-s[1])<=REACH_SOFT)break;p.bend=(p.bend||0)+(p.face||1)*.07;if(Math.abs(p.bend)>max)break}return handTo(p,k,w)}

// ---- standing: contrapposto weight shift so long dialogue never freezes ----
function stance(p,t,amt=1,ph=0){const w=Math.sin(t*.9+ph)*amt;p.x+=w*5*p.s;p.feet=p.feet||{l:[-52,STANDY],r:[44,STANDY]};p.feet.l=[p.feet.l[0]-4*w,p.feet.l[1]];p.bend=(p.bend||0)+w*.025;p.tilt=(p.tilt||0)-w*.03;return p}
// ---- sitting: thighs level and forward, shins to the floor, weight on the seat. Seat top = SEAT_H*s above the floor ----
const SEAT_F=351,SEAT_H=SEAT_F+34-(TH-14);
function sitPose(x,floorY,s,face,o={}){const k=o.knee??0;return Object.assign({act:'sit',x,y:floorY-(SEAT_F+34)*s,s,face,
 feet:{l:[-46+face*(118+k),SEAT_F+(k>0?-6:0)],r:[46+face*(132-k*.5),SEAT_F]}},o)}
// blend standing (0) to sitting (1); the torso leans forward on the way down (anticipation) and settles back
function sitBlend(p,floorY,amt){if(amt>.5)p.act=(p.act?p.act+',':'')+'sit';const st={y:standY(floorY,p.s),feet:{l:[-52,STANDY],r:[44,STANDY]}},si=sitPose(p.x,floorY,p.s,p.face||1),k=ease(amt);
 p.y=lerp(st.y,si.y,k);p.feet={l:[lerp(st.feet.l[0],si.feet.l[0],k),lerp(st.feet.l[1],si.feet.l[1],k)],r:[lerp(st.feet.r[0],si.feet.r[0],k),lerp(st.feet.r[1],si.feet.r[1],k)]};
 p.bend=(p.bend||0)+(p.face||1)*.35*Math.sin(Math.PI*clamp(amt));return p}
// ---- crouch: hips dropped, both knees forward, torso toward `face`. amt 0 stand .. 1 full ----
function crouchPose(p,amt){if(amt>.3)p.act=(p.act?p.act+',':'')+'crouch';const F=STANDY-amt*(STANDY-372),dy=(STANDY-F)*p.s;p.y+=dy;p.feet={l:[-46+p.face*amt*70,F],r:[46+p.face*amt*10,F+amt*4]};p.bend=(p.bend||0)+p.face*.5*amt;return p}
// ---- kneel on one knee: back knee on the floor (shin flat behind), front foot planted ahead. amt 0..1 ----
function kneelPose(p,amt){if(amt>.2)p.act=(p.act?p.act+',':'')+'kneel';const f=p.face||1,drop=amt*(THIGH*.95)*p.s;p.y+=drop;const fl=STANDY+22-amt*THIGH*.95;
 // front leg: foot ahead on the floor, knee up.  back leg: knee down to the floor, foot trailing behind
 p.feet={l:[lerp(-52,f*120,amt),lerp(STANDY,fl-22,amt)],r:[lerp(44,-f*175,amt),lerp(STANDY,fl-22,amt)]};
 p.kneeDir={l:f<0?1:-1,r:f<0?-1:1};p.bend=(p.bend||0)+f*.28*amt;return p}

// ---- lying on the floor (fallen): the body is drawn rotated about its hip; floor contact + soft shadow ----
// head toward `headDir` (-1 left / 1 right); curl 0 straight .. 1 knees drawn up. Returns screen-agnostic world hints.
function drawLying(x,ch,cx,floorY,s,o={}){const hd=o.headDir??-1,curl=o.curl??0,th=(TW/2)*s;
 x.fillStyle='rgba(10,6,16,.5)';x.beginPath();x.ellipse(cx-hd*200*s,floorY+4,540*s,16*s/.56,0,0,7);x.fill();
 x.save();x.translate(cx,floorY-th);if(hd>0)x.scale(-1,1);x.rotate(-Math.PI/2);
 const p=Object.assign({x:0,y:0,s,face:1,breath:o.breath||0,look:.35,lookY:.5,blink:o.blink??1,brow:.45,sad:.6,mouth:-.1,open:.06,tilt:-.28,
  hands:{r:[30,-250],l:[110,150]},showH:{r:true,l:true},feet:{l:[10+curl*80,450-curl*70],r:[-30+curl*40,478-curl*30]}},o.pose||{});
 drawPerson(x,ch,p);x.restore();
 // world hints: head centre, top of the near shoulder, top of the chest
 return {head:[cx+hd*116*s,floorY-th],shoulder:[cx-hd*34*s,floorY-th-73*s],chest:[cx-hd*100*s,floorY-2*th]}}
// ---- contact shadows from the actual feet (two pads + body blob), not one fixed ellipse ----
function feetShadow(x,p,floorY,a=.42){const fw=p._w||null;softShadow(x,p.x,floorY,95*p.s/.66,11,a*.7);
 if(p.feet){for(const k of ['l','r']){const f=p.feet[k],wx=p.x+f[0]*p.s,wy=p.y+(f[1]+34)*p.s,lift=Math.max(0,floorY-wy);if(lift>40*p.s)continue;const k2=1-lift/(40*p.s);x.fillStyle=`rgba(10,6,18,${a*k2})`;x.beginPath();x.ellipse(wx,floorY+2,40*p.s/.66,7,0,0,7);x.fill()}}}

// mixPose(a,b,k): blend pose b into pose a by k (0..1): position, lean, head, hands, feet. Use across an action switch (0.15-0.25 s).
function mixPose(a,b,k){if(k<=0)return a;if(k>=1)return b;const L2=(u,v)=>u&&v?[lerp(u[0],v[0],k),lerp(u[1],v[1],k)]:(k<.5?u:v);const o=Object.assign({},k<.5?a:b);
 for(const f of ['x','y','bend','tilt','look','lookY','headX','headY','brow','sad','mouth','open'])if(a[f]!==undefined||b[f]!==undefined)o[f]=lerp(a[f]||0,b[f]||0,k);
 o.hands={l:L2(a.hands&&a.hands.l,b.hands&&b.hands.l),r:L2(a.hands&&a.hands.r,b.hands&&b.hands.r)};
 if(a.feet&&b.feet)o.feet={l:L2(a.feet.l,b.feet.l),r:L2(a.feet.r,b.feet.r)};return o}
// rest the hands on the thighs of a seated pose (arms come down from the shoulders, never into the shirt)
function lapHands(p,spread=1){const f=p.face||1;   // both hands rest on the knees, out in front of the shirt (both arms stay visible)
 p.hands=Object.assign(p.hands||{},{l:soft('l',[f*126*spread,206]),r:soft('r',[f*112*spread,214])});if(p.behind){delete p.behind.l;delete p.behind.r}return p}
