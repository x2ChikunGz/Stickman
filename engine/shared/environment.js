// ===== Shared environment + rendering: lighting presets, mood grade, depth of field, materials, rim light =====
// LIGHT presets: key direction (for rim side), rim colour, ambient tint, grade (screen tint), vignette strength.
const LIGHT={
 night_street:{key:-1,rim:'rgba(255,214,150,1)',tint:'rgba(40,30,90,.10)',grade:[255,200,170,.10],vig:.62},
 corridor_fluor:{key:-1,rim:'rgba(200,245,230,1)',tint:'rgba(30,70,60,.06)',grade:[210,255,235,.06],vig:.55},
 night_indoor:{key:1,rim:'rgba(220,255,240,1)',tint:'rgba(20,16,50,.18)',grade:[180,200,255,.08],vig:.7},
 morning_indoor:{key:-1,rim:'rgba(255,220,180,1)',tint:'rgba(255,220,180,.05)',grade:[255,225,190,.10],vig:.45},
 hospital_day:{key:1,rim:'rgba(255,240,215,1)',tint:'rgba(220,255,245,.04)',grade:[255,240,220,.08],vig:.4},
 day_out:{key:1,rim:'rgba(255,240,200,1)',tint:'rgba(255,255,255,0)',grade:[255,235,200,.06],vig:.35}};
// grade after compositing: soft colour wash + light vignette (finish() in core adds grain; keep both subtle)
function grade(name,a=1){const L_=LIGHT[name];if(!L_)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='soft-light';ctx.fillStyle=`rgba(${L_.grade[0]},${L_.grade[1]},${L_.grade[2]},${L_.grade[3]*a})`;ctx.fillRect(0,0,W,H);
 ctx.globalCompositeOperation='source-over';const g=ctx.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,H*1.0);g.addColorStop(0,'rgba(10,6,20,0)');g.addColorStop(1,`rgba(10,6,20,${.25*L_.vig*a})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore()}
// depth of field: blur in px for a layer at depth d (0 = focal plane) under the current zoom; tighter shots = shallower focus
function dof(cam,d){return clamp(Math.abs(d)*(1.5+cam.z*2.2),0,14)}
// ---------- materials (seeded per object so no two surfaces share the same pattern) ----------
function matWood(x,x0,y0,w,h,seed=1,base='#7A4E3A'){x.fillStyle=base;x.fillRect(x0,y0,w,h);const r=rng(seed);x.save();x.beginPath();x.rect(x0,y0,w,h);x.clip();
 for(let i=0;i<Math.floor(w/9);i++){const gx=x0+r()*w,amp=2+r()*5;x.strokeStyle=`rgba(40,20,14,${.06+.08*r()})`;x.lineWidth=1+r()*2;x.beginPath();x.moveTo(gx,y0);for(let yy=y0;yy<y0+h;yy+=24)x.lineTo(gx+Math.sin(yy*.02+i)*amp,yy);x.stroke()}
 if(r()<.7){const kx=x0+w*(.2+.6*r()),ky=y0+h*(.2+.6*r());x.strokeStyle='rgba(40,20,14,.18)';x.lineWidth=2;x.beginPath();x.ellipse(kx,ky,6,14,0,0,7);x.stroke()}
 const g=x.createLinearGradient(x0,0,x0+w,0);g.addColorStop(0,'rgba(255,255,255,.05)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.10)');x.fillStyle=g;x.fillRect(x0,y0,w,h);x.restore()}
function matMetal(x,x0,y0,w,h,base='#8E96A0'){const g=x.createLinearGradient(x0,y0,x0+w,y0+h);g.addColorStop(0,base);g.addColorStop(.45,'#D7DEE6');g.addColorStop(.55,base);g.addColorStop(1,'#5F6670');x.fillStyle=g;x.fillRect(x0,y0,w,h)}
function matPlastic(x,cx,cy,rx,ry,a=.35){const g=x.createRadialGradient(cx-rx*.35,cy-ry*.4,1,cx,cy,Math.max(rx,ry));g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(.35,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.fill()}
function matGlass(x,x0,y0,w,h){x.save();x.beginPath();x.rect(x0,y0,w,h);x.clip();x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=w*.08;x.beginPath();x.moveTo(x0+w*.15,y0+h);x.lineTo(x0+w*.55,y0);x.stroke();x.lineWidth=w*.03;x.beginPath();x.moveTo(x0+w*.32,y0+h);x.lineTo(x0+w*.72,y0);x.stroke();x.restore()}
function matFabricFolds(x,x0,y0,w,h,n,c0,c1){for(let i=0;i<n;i++){const fx=x0+i*w/n,g=x.createLinearGradient(fx,0,fx+w/n,0);g.addColorStop(0,c0);g.addColorStop(.6,c1);g.addColorStop(1,c0);x.fillStyle=g;x.fillRect(fx,y0,w/n+1,h)}}
// wet ground: broken specular streaks under lights (varied lengths, never a uniform pattern)
function matWet(x,y0,y1,lights,seed=3){const r=rng(seed);for(const [lx,col] of lights){for(let i=0;i<9;i++){const w=30+r()*120,yy=y0+r()*(y1-y0),a=.05+.1*r();x.fillStyle=`rgba(${col},${a})`;x.beginPath();x.ellipse(lx+(r()-.5)*260,yy,w,2+r()*3,0,0,7);x.fill()}}}
// tiles with grout and per-tile tone variation
function matTiles(x,x0,y0,x1,y1,cw,seed=4){const r=rng(seed);for(let gx=x0;gx<x1;gx+=cw)for(let gy=y0;gy<y1;gy+=cw*.35){x.fillStyle=`rgba(${r()<.5?255:0},${r()<.5?255:0},${r()<.5?255:0},${.025+.03*r()})`;x.fillRect(gx,gy,cw-3,cw*.35-3)}}

function doorShaft(x,x0,x1,y0,y1,a){x.save();x.globalCompositeOperation='screen';const g=x.createLinearGradient(x1,0,x0,0);g.addColorStop(0,`rgba(220,255,240,${.38*a})`);g.addColorStop(1,'rgba(220,255,240,0)');x.fillStyle=g;x.beginPath();x.moveTo(x1,y0);x.lineTo(x1,y1);x.lineTo(x0,y1+60);x.lineTo(x0+260,y0+120);x.closePath();x.fill();x.restore()}
