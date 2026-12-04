// ===== Shared camera: shot sizes framed on a subject, angles, OTS, tracking, push/pull, and a per-shot schedule =====
// A subject is {x, y (floor), s (rig scale), head?:[x,y]} or a pose p. Frame sizes are defined by how much of the figure fills the frame.
const FIG=STANDY+22+HR*2+20;                 // full figure height in rig units (feet to top of head)
const SIZES={EWS:.15,WS:.7,MS:1.8,MCU:2.6,CU:4.2,ECU:7.0};    // on-screen figure height / frame height
function subj(o){if(o.floor!==undefined)return o;const s=o.s||.66,floor=o.floorY??(o.y+(STANDY+22)*s),top=floor-FIG*s;return {x:o.x,floor,s,top,head:[o.x+(o.headX||0)*s,o.y+(-HR-20)*s]}}
// shot(size, subject, {angle:'eye'|'high'|'low', side:-1|1 lead room, dz:zoom tweak})
function shot(size,o,opt={}){const S=subj(o),figH=FIG*S.s,z=SIZES[size]*H/figH,fh=H/z;
 let cy;if(size==='EWS'||size==='WS')cy=S.floor-figH*.5-fh*.04;
 else{const head=S.head||[S.x,S.top+HR*S.s],headroom={MS:.16,MCU:.2,CU:.33,ECU:.5}[size];cy=head[1]-HR*S.s+fh*(.5-headroom)}
 const ang=opt.angle||'eye';if(ang==='high')cy-=fh*.12;if(ang==='low')cy+=fh*.14;   // high: subject sits low in a frame looking down; low: the reverse
 const lead=(opt.side||0)*W/z*.12;return {x:S.x+lead,y:cy,z:z*(1+(opt.dz||0)),angle:ang,size}}
function camLerp(a,b,k){return {x:lerp(a.x,b.x,k),y:lerp(a.y,b.y,k),z:lerp(a.z,b.z,k)}}
// push-in / pull-out between two shot sizes over the shot's own clock
function pushIn(a,b,t,t0,t1){return Object.assign(camLerp(a,b,easeIO(seg(t,t0,t1))),{size:b.size})}
// tracking: follow a moving subject with a slight lag (pure in t: samples the subject a little in the past)
function track(fn,t,size,opt={}){const lag=opt.lag??.25,a=fn(t-lag),b=fn(t);return shot(size,{x:lerp(a.x,b.x,.35),y:b.y,s:b.s},opt)}
// over-the-shoulder: frame the listener with lead room; the speaker's shoulder is painted in the foreground by the film
function ots(size,listener,shoulderSide,opt={}){const c=shot(size,listener,Object.assign({side:-shoulderSide*.6},opt));c.ots=opt.who;c.side=shoulderSide;return c}
// schedule: [{t:start, cam:fn(t)|{x,y,z}, ...meta}] -> the set-up active at t (hard cuts at each start)
function schedule(t,list){let cur=list[0];for(const s of list)if(t>=s.t)cur=s;const c=typeof cur.cam==='function'?cur.cam(t):cur.cam;return Object.assign({},c,{ots:cur.ots??c.ots,side:cur.side??c.side,meta:cur})}
// QA: remember the camera for the frame report (screen-space checks in qa.py)
function qaCam(c){if(typeof REPORT!=='undefined'&&REPORT)REPORT.cam={x:c.x,y:c.y,z:c.z}}
const w2s=(c,w)=>[(w[0]-c.x)*c.z+W/2,(w[1]-c.y)*c.z+H/2];

function otsShoulder(who,side,a=1,helm=true){const CH=who==='ton'?TON:who==='yai'?YAI:GUARD;if(CH.style==='ink'&&typeof otsShoulderInk==='function')return otsShoulderInk(CH,side,a,who==='ton'&&helm?'#F08A24':null);const o=layer('ots',null);o.setTransform(1,0,0,1,0,0);const sx=side>0?W-170:170,sy=H+40;
 const ch=who==='ton'?TON:who==='yai'?YAI:GUARD;o.globalAlpha=a;o.fillStyle=ch.hood;o.beginPath();o.ellipse(sx,sy,330,250,0,0,7);o.fill();o.fillStyle=ch.cloth;o.beginPath();o.ellipse(sx+side*10,sy+20,300,230,0,0,7);o.fill();
 if(who==='ton'&&helm){o.fillStyle='#F08A24';o.beginPath();o.arc(sx-side*20,sy-290,190,Math.PI,0);o.lineTo(sx-side*20+190,sy-260);o.lineTo(sx-side*20-190,sy-260);o.fill();o.fillStyle='#1A1626';o.fillRect(sx-side*20-196,sy-300,392,22)}
 else{o.fillStyle=ch.skin;o.beginPath();o.arc(sx-side*10,sy-300,170,0,7);o.fill();o.fillStyle=ch.hair||'#2A2222';o.beginPath();o.arc(sx-side*10,sy-310,178,Math.PI*1.0,Math.PI*2.05);o.fill();o.beginPath();o.arc(sx-side*10+side*60,sy-300,150,0,7);o.fill()}
 blit(ctx,L.ots,9)}
