// ===== Shared action library: every action = anticipation -> action -> follow-through -> settle, on the whole body =====
// All functions are pure in t: they take a pose p and mutate it for time t. Compose them in a film's pose function.
// beat(): the four phases around a key time t0 (the moment of contact / the peak of the action).
function beat(t,t0,o={}){const A=o.ant??.18,D=o.dur??.25,F=o.ft??.22,S=o.settle??.35,u=t-(t0-D);
 const ant=(t>t0-D-A&&t<t0-D)?Math.sin(seg(t,t0-D-A,t0-D)*Math.PI):0;   // a small move the other way first
 const k=ease(seg(t,t0-D,t0));                                             // the action itself
 const ft=(t>t0&&t<t0+F)?Math.sin(seg(t,t0,t0+F)*Math.PI):0;              // overshoot past the pose
 const st=seg(t,t0+F,t0+F+S);return {ant,k,ft,st,on:t>t0-D-A&&t<t0+F+S}}

// ---------- idle / listen / speak ----------
function actIdle(p,t,amt=1,ph=0){p.breath=(p.breath??t*2);return stance(p,t,amt,ph)}
function actListen(p,t,ph=0){p.tilt=(p.tilt||0)+Math.sin(t*1.3+ph)*.04;p.lookY=(p.lookY||0)+Math.max(0,Math.sin(t*2.1+ph))*.06;p.brow=(p.brow||0)+.1;return p}
// speaking: head bobs on the syllables, the torso follows a little, one hand gestures on stresses
function actSpeak(p,t,line,hand='r',size=1){if(!line||t<line.t||t>line.t+line.d)return p;const u=t-line.t,e=Math.sin(Math.min(1,u/.2)*Math.PI/2)*Math.min(1,(line.t+line.d-t)/.25);
 p.open=Math.max(p.open||0,talk(t,line.t+.05,line.t+line.d-.12,11));p.tilt=(p.tilt||0)+Math.sin(u*5.3)*.035*e*size;p.headY=(p.headY||0)+Math.abs(Math.sin(u*6.1))*3*e;p.bend=(p.bend||0)+(p.face||1)*.03*e*size;
 if(hand){const f=p.face||1,g=Math.sin(u*2.7)*.5+.5;p.hands=Object.assign(p.hands||{},{[hand]:soft(hand,[f*(60+40*g*size),lerp(150,70,g*size*e)])});p.showH=Object.assign(p.showH||{},{[hand]:true})}return p}

// ---------- look / turn / react ----------
function actLook(p,t,t0,look,lookY=0,dur=.25){const k=ease(seg(t,t0,t0+dur));p.look=lerp(p.look||0,look,k);p.lookY=lerp(p.lookY||0,lookY,k);p.tilt=(p.tilt||0)+Math.sin(k*Math.PI)*.05;return p}
// turn around: three-quarter in-between (p.turn) and the face flips at the middle; a dip on the way through
function actTurn(p,t,t0,from,to,dur=.35){const u=seg(t,t0,t0+dur);p.face=u<.5?from:to;p.turn=(u>0&&u<1)?(u<.5?from*-u*2:to*(1-u)*2)*.8:0;p.y+=Math.sin(u*Math.PI)*6*p.s;return p}
// surprise: freeze (hold breath), recoil away, hands come up, eyes go wide, then settle forward again
function actReact(p,t,t0,o={}){const b=beat(t,t0,{ant:.12,dur:.18,ft:.3,settle:.6}),f=p.face||1,r=b.k*(1-b.st*.6);
 p.wide=Math.max(p.wide||0,b.k);p.brow=Math.max(p.brow||0,b.k);p.open=Math.max(p.open||0,b.k*.55*(1-b.st*.5));p.blink=b.ant>.5?1:0;
 p.bend=(p.bend||0)-f*(.18*r+.06*b.ft)+f*.05*b.ant;p.y-=6*p.s*b.ft;p.tilt=(p.tilt||0)-f*.06*r;
 if(o.hands!==false){p.hands=Object.assign(p.hands||{},{l:soft('l',[f*lerp(-30,60,r)-40,lerp(150,-20,r)]),r:soft('r',[f*lerp(20,90,r)+40,lerp(160,10,r)])});p.showH={l:r>.3,r:r>.3}}
 p.breath=t*(2+6*r);return p}

// ---------- knock / give / receive / pick up ----------
// knocks at the given times on a world point (door): wind-up, strike, rebound; the shoulder and hip go with it
function actKnock(p,t,times,w,hand='l'){let kn=0,wind=0;for(const k of times){if(t>k-.2&&t<k)wind=Math.max(wind,Math.sin(seg(t,k-.2,k)*Math.PI));if(t>=k&&t<k+.14)kn=Math.max(kn,1-seg(t,k,k+.14))}
 const f=p.face||1;handTo(p,hand,[w[0]-f*(40*wind-6*kn),w[1]+18*wind]);p.bend=(p.bend||0)+f*(.05*kn-.04*wind);return p}
// pass an object from one hand to another between t0 and t1; returns {pos:[x,y],owner:'from'|'to'} for the prop
function actGive(giver,getter,t,t0,t1,gk='l',rk='l'){const mid=(t0+t1)/2,a=rig2w(giver,[(giver.face||1)*150,90]),b=rig2w(getter,[(getter.face||1)*150,90]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];
 const out=Math.sin(seg(t,t0,t1)*Math.PI),gv=seg(t,t0,mid),rv=seg(t,mid-.15,t1);
 if(t>t0&&t<t1){leanToReach(giver,gk,[lerp(a[0],m[0],ease(gv)),lerp(a[1],m[1],ease(gv))],.3);leanToReach(getter,rk,[lerp(b[0],m[0],ease(Math.sin(rv*Math.PI))),lerp(b[1],m[1],ease(Math.sin(rv*Math.PI)))],.3)}
 return {owner:t<mid?'from':'to',out}}
function actPickUp(p,t,t0,w,hand='r'){const b=beat(t,t0,{ant:.15,dur:.45,ft:.15,settle:.45}),down=b.k*(1-b.st);crouchPose(p,.75*down);if(down>.2)leanToReach(p,hand,[lerp(rig2w(p,[60,200])[0],w[0],down),lerp(rig2w(p,[60,200])[1],w[1],down)]);return p}

// ---------- sit / stand / crouch / kneel ----------
function actSit(p,t,t0,floorY,dur=.7){return sitBlend(p,floorY,seg(t,t0,t0+dur))}
function actStand(p,t,t0,floorY,dur=.6){return sitBlend(p,floorY,1-seg(t,t0,t0+dur))}
function actCrouch(p,t,t0,dur=.45,amt=1){const b=beat(t,t0+dur,{ant:.12,dur,ft:.18,settle:.3});return crouchPose(p,amt*(b.k-.06*b.ft))}
function actKneel(p,t,t0,dur=.55){const b=beat(t,t0+dur,{ant:.1,dur,ft:.2,settle:.3});return kneelPose(p,b.k-.05*b.ft)}

// ---------- fall / recover / help ----------
// falling: knees buckle, the body tips about the feet; drawFallen draws it. amt 0 standing .. 1 on the floor
function fallAngle(t,t0,dur=.55){const u=seg(t,t0,t0+dur);return Math.PI/2*u*u}
// helping someone on the floor: crouched, one hand on the shoulder with a gentle shake, the other free (phone)
function actHelp(p,t,shoulderW,hand='l',shake=1){const w=[shoulderW[0]+Math.sin(t*9)*4*shake,shoulderW[1]+Math.abs(Math.sin(t*9))*3*shake];return leanToReach(p,hand,w,.7)}

// ---------- reach / hold / drink ----------
function actReach(p,t,t0,w,hand='l',dur=.6){const b=beat(t,t0+dur,{ant:.15,dur,ft:.2,settle:.4}),rest=rig2w(p,[(p.face||1)*70,190]),k=b.k+.04*b.ft;
 p.bend=(p.bend||0)-(p.face||1)*.05*b.ant;return leanToReach(p,hand,[lerp(rest[0],w[0],k),lerp(rest[1],w[1],k)],.4)}
function actDrink(p,t,t0,t1,hand='r'){if(t>t0&&t<t1)p.act=(p.act?p.act+',':'')+'drink';const up=ease(seg(t,t0,t0+.45))*(1-ease(seg(t,t1-.45,t1))),f=p.face||1;
 // bottle up to the lips: the hand stays well in front of the face (open elbow), the head tips back to meet it
 p.hands=Object.assign(p.hands||{},{[hand]:soft(hand,[lerp(f*70,f*92,up),lerp(200,-48,up)])});p.showH=Object.assign(p.showH||{},{[hand]:true});p.tilt=(p.tilt||0)-f*.22*up;p.bend=(p.bend||0)-f*.06*up;p.headY=(p.headY||0)-3*up;return p}

// ---------- walk / run / stop ----------
// run: a makeWalk with more lean and bounce; stop: the body keeps going for a beat after the feet stop (follow-through)
function actRun(p,q){p.bend=(p.bend||0)+(p.face||1)*.16;p.y-=Math.abs(Math.sin(q.U*Math.PI*8))*6*p.s;return walkPose(p,q)}
function actStop(p,t,tStop){const b=beat(t,tStop,{ant:0,dur:.01,ft:.35,settle:.4});p.bend=(p.bend||0)+(p.face||1)*.12*b.ft;p.headY=(p.headY||0)+4*b.ft;return p}
