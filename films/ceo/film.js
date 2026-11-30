// "ไม่มีทางลัด" — 30 s wordless rags-to-CEO short.
// Structure: flash-forward hook -> rewind -> struggle x3 (escalating) -> low point -> spark -> montage -> payoff -> mirror ending.
const CEO={skin:'#F8E9CC',cloth:'#2B2F4A',hood:'#1C1F33',hand:'#F8E9CC',face:INK,leg:'#1C1F33',shoe:'#0f0d15',finger:INK,coat:true};
const FONT="Kanit, Sarabun, sans-serif";
const C=[0,90,210,330,450,570,660,750,840,900];

// ---------- screen-space helpers ----------
function txt(str,x,y,size,a,col='#FFF1DC',w=700){if(a<=0)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=clamp(a);ctx.font=`${w} ${size}px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='rgba(10,5,20,.6)';ctx.fillText(str,x+3,y+5);ctx.fillStyle=col;ctx.fillText(str,x,y);ctx.restore()}
function flash(a,col='255,244,226'){if(a<=0)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=`rgba(${col},${clamp(a)})`;ctx.fillRect(0,0,W,H);ctx.restore()}
function tie(x,p){x.save();x.translate(p.x,p.y);x.scale(p.s,p.s);x.fillStyle='#EDE3D2';x.beginPath();x.moveTo(-28,-8);x.lineTo(28,-8);x.lineTo(0,44);x.closePath();x.fill();x.fillStyle='#C8323A';x.beginPath();x.moveTo(0,-2);x.lineTo(12,14);x.lineTo(7,124);x.lineTo(0,138);x.lineTo(-7,124);x.lineTo(-12,14);x.closePath();x.fill();x.restore()}

// ---------- SET: CEO office at night (screen-sized world) ----------
const OFF_FLOOR=980;
const CITY=(()=>{const r=rng(41),b=[];let px=150;while(px<1800){const bw=50+r()*110,bh=120+r()*430,win=[];for(let i=0;i<46;i++)win.push([r(),r(),r(),r()]);b.push({x:px,w:bw,h:bh,win,c:r()<.5?'#1E1A45':'#272056'});px+=bw+r()*14}return b})();
function office(x,t){let g=x.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#17123A');g.addColorStop(1,'#2A2152');x.fillStyle=g;x.fillRect(-800,-600,3500,2400);
 const wx=180,wy=70,ww=1560,wh=700;x.save();x.beginPath();x.rect(wx,wy,ww,wh);x.clip();g=x.createLinearGradient(0,wy,0,wy+wh);g.addColorStop(0,'#0E0C2C');g.addColorStop(.6,'#2C2462');g.addColorStop(1,'#8A4E92');x.fillStyle=g;x.fillRect(wx,wy,ww,wh);
 for(const b of CITY){const top=wy+wh-b.h;x.fillStyle=b.c;x.fillRect(b.x,top,b.w,b.h);for(const [u,v,o,ph] of b.win){if(o<.42)continue;const fl=.8+.2*Math.sin(t*1.1+ph*40);x.fillStyle=`rgba(255,${190+o*40|0},140,${(.45+.45*o)*fl})`;x.fillRect(b.x+6+u*(b.w-16),top+14+v*(b.h-28),5,7)}}
 x.restore();x.strokeStyle='#0C0A20';x.lineWidth=22;x.strokeRect(wx,wy,ww,wh);x.lineWidth=12;for(const lx of [570,960,1350]){x.beginPath();x.moveTo(lx,wy);x.lineTo(lx,wy+wh);x.stroke()}
 g=x.createLinearGradient(0,770,0,1080);g.addColorStop(0,'#2A2152');g.addColorStop(1,'#120E2A');x.fillStyle=g;x.fillRect(-800,776,3500,1400);x.fillStyle='#0C0A20';x.fillRect(-800,766,3500,12);
 g=x.createLinearGradient(0,778,0,1040);g.addColorStop(0,'rgba(255,180,140,.16)');g.addColorStop(1,'rgba(255,180,140,0)');x.fillStyle=g;x.fillRect(wx,778,ww,260)}
function desk(x){x.fillStyle='#3A2440';x.beginPath();x.roundRect(300,700,600,30,8);x.fill();x.fillStyle='#24172E';x.fillRect(320,730,560,300);x.fillStyle='rgba(255,200,140,.14)';x.fillRect(320,730,560,6);
 x.fillStyle='#14101E';x.beginPath();x.moveTo(520,700);x.lineTo(540,640);x.lineTo(720,640);x.lineTo(740,700);x.closePath();x.fill();
 x.fillStyle='#E9B872';x.font=`700 42px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('CEO',630,672)}

// ---------- SET: tiny rented room = drawRoom + a laptop on the table ----------
function laptop(x,cx,y){x.fillStyle='#2A2536';x.beginPath();x.roundRect(cx-95,y-12,200,14,5);x.fill();x.save();x.translate(cx+100,y-8);x.rotate(-1.33);x.fillStyle='#3D3A4E';x.beginPath();x.roundRect(0,-9,175,15,5);x.fill();x.fillStyle='#9FD8F0';x.fillRect(8,-11,160,3);x.restore()}
function screenGlow(x,cx,y,a){x.save();x.globalCompositeOperation='screen';const g=x.createLinearGradient(cx+100,0,cx-260,0);g.addColorStop(0,`rgba(140,200,240,${.5*a})`);g.addColorStop(1,'rgba(140,200,240,0)');x.fillStyle=g;x.beginPath();x.moveTo(cx+110,y-180);x.lineTo(cx+110,y-10);x.lineTo(cx-330,y-60);x.lineTo(cx-330,y-420);x.closePath();x.fill();x.restore()}
const SEAT_X=640,SEAT_Y=560,LAP_X=870,LAP_Y=790;
function typist(t,o){const sp=o.speed||22,p={x:SEAT_X,y:SEAT_Y,s:1,face:1,noLegs:true,breath:t*2.2,look:.62,lookY:.25,blink:blinkAt(t,o.blinks||[]),brow:o.brow??.3,sad:o.sad??.4,mouth:o.mouth??-.3,tilt:o.tilt??.04,hands:{},showH:{r:true}};
 p.hands.r=[(LAP_X-80+Math.sin(t*sp)*9-p.x),(LAP_Y-22-Math.abs(Math.sin(t*sp*.73))*9-p.y)];Object.assign(p,o.extra||{});return p}

// ---------- SET: tower seen from the street (for the spark) ----------
function tower(x,lit){x.fillStyle='#2A1E4E';x.fillRect(1160,-760,340,1420);x.fillStyle='#22183F';x.fillRect(1160,-760,26,1420);const r=rng(52);
 for(let j=0;j<16;j++)for(let i=0;i<4;i++){const on=r()<.25,wx=1205+i*72,wy=-700+j*82;x.fillStyle=on?'rgba(255,200,130,.55)':'#1B1336';x.fillRect(wx,wy,44,50)}
 const L_=lit;if(L_>0){x.save();x.globalAlpha=L_;const g=x.createRadialGradient(1330,-80,10,1330,-80,260);g.addColorStop(0,'rgba(255,214,150,.65)');g.addColorStop(1,'rgba(255,190,120,0)');x.fillStyle=g;x.fillRect(1060,-340,540,520);x.fillStyle='#FFD58E';x.fillRect(1205,-110,260,64);x.restore()}}

// ---------- walks ----------
const w2=makeWalk({pts:[[120,GY],[1000,GY]],t0:7.0,t1:9.35,steps:6,s:.66});
const w5=makeWalk({pts:[[-150,GY],[1650,GY]],t0:22.0,t1:25.2,steps:9,s:.66});
const w6=makeWalk({pts:[[330,985],[930,985]],t0:25.05,t1:26.9,steps:5,s:.82});

// rejection letters slam in at these times
const SLAMS=[11.55,12.55,13.35];
function letters(t){for(let i=0;i<SLAMS.length;i++){const t0=SLAMS[i];if(t<t0)continue;const k=ease(seg(t,t0,t0+.13)),sc=lerp(1.7,1,k),[px,py,ro]=[[1380,520,-.10],[1250,560,.09],[1470,590,-.05]][i];
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=k;ctx.translate(px,py);ctx.rotate(ro);ctx.scale(sc,sc);
  ctx.fillStyle='rgba(10,5,20,.35)';ctx.fillRect(-250,-320,520,680);ctx.fillStyle='#F4EBDD';ctx.fillRect(-260,-340,520,680);ctx.fillStyle='#CFC3B2';for(let l=0;l<9;l++)ctx.fillRect(-210,-250+l*52,l%3==2?260:420,12);
  const st=ease(seg(t,t0+.12,t0+.2));ctx.save();ctx.rotate(-.22);ctx.scale(lerp(1.4,1,st),lerp(1.4,1,st));ctx.globalAlpha=k*st*.92;ctx.strokeStyle='#D2313A';ctx.lineWidth=12;ctx.strokeRect(-200,-10,400,140);ctx.fillStyle='#D2313A';ctx.font=`800 96px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('ไม่ผ่าน',0,64);ctx.restore();ctx.restore()}}
const shake=t=>{let s=0;for(const a of SLAMS)s+=Math.exp(-Math.max(0,t-a)*14)*(t>a?1:0);return s};

FILM={dur:30,cuts:C,fadeIn:.4,fadeOut:.8,
 cam(s,u,t){const sh=shake(t)*14;return [
  {x:lerp(980,1060,ease(u)),y:lerp(560,520,ease(u)),z:lerp(.92,1.12,ease(u))},             // 0 hook: office
  {x:760,y:lerp(520,505,u),z:lerp(1.25,1.38,ease(u))},                                     // 1 night typing
  {x:lerp(700,900,ease(u)),y:600,z:.8},                                                    // 2 rain walk + bus
  {x:860+Math.sin(t*61)*sh,y:470+Math.cos(t*47)*sh,z:lerp(2.2,2.45,u)},                    // 3 rejections
  {x:lerp(1300,1660,easeIO(seg(u,.42,.95))),y:lerp(690,120,easeIO(seg(u,.42,.95))),z:lerp(1.55,.92,easeIO(seg(u,.42,.95)))}, // 4 low point -> look up
  {x:700,y:lerp(500,470,u),z:lerp(1.2,1.65,easeIO(u))},                                    // 5 montage
  {x:w5.at(t).c[0]+180,y:610,z:1.05},                                                      // 6 sunrise walk
  {x:960,y:lerp(560,520,ease(u)),z:lerp(.95,1.18,ease(u))},                                // 7 hall
  {x:1240,y:420,z:lerp(2.0,2.2,u)}][s]},                                                   // 8 mirror ending
 warm(t){return t>=25?.8:t>=22?seg(t,22,25)*.6:0},
 draw(t,cam,s,u){
  if(s===0||s===8){ // ---------- office ----------
   let x=layer('bg',cam,.9);office(x,t);
   const a=layer('act',cam);const p={x:1180,y:standY(OFF_FLOOR,.92),s:.92,face:1,breath:t*1.8,time:t,flut:.05,look:.45,lookY:-.15,blink:blinkAt(t,[1.4,28.9]),brow:.15,sad:.25,mouth:s===8?kf(t,[[28,-.1],[28.7,.85]]):-.15,tilt:-.03};
   if(s===8){const g=layer('ghost',cam);const y={x:1440,y:standY(OFF_FLOOR,.92),s:.92,face:-1,breath:t*2,look:-.5,lookY:-.1,blink:0,brow:.3,sad:.4,mouth:kf(t,[[28.3,-.2],[29.1,.7]]),tilt:.03};drawPerson(g,HERO,y);report('past',y)}
   actor(a,'hero',CEO,p,cam,'rgba(255,190,150,1)',1);tie(a,p);softShadow(a,p.x,OFF_FLOOR,120*.92,14);
   const f=layer('fg',cam);desk(f);
   comp([['bg',s===8?7:1.5]]);if(s===8)blit(ctx,L.ghost,5,.28*seg(t,28.1,28.9));blit(ctx,L.act,0);blit(ctx,L.fg,s===8?8:0);
   if(s===0){txt('เขาไม่ได้เกิดมารวย',W/2,150,78,seg(t,.5,1.1)*(1-seg(t,2.55,2.8)));flash(seg(t,2.6,2.98))}
   else txt('ไม่มีทางลัด… มีแต่ไม่ยอมแพ้',W/2,930,72,seg(t,28.3,28.9));
   return}
  if(s===1||s===3||s===5){ // ---------- rented room ----------
   const night=s===1?true:s===3?false:Math.floor(t*3.4)%2===0;
   const clockT=s===1?9970:s===3?4200:(t-19)*2400;
   let x=layer('bg',cam);drawRoom(x,night,t,clockT);
   const a=layer('act',cam);let p;
   if(s===1)p=typist(t,{blinks:[4.6,6.6],brow:kf(t,[[3,.2],[5.1,.2],[5.3,.7],[6,.3]]),sad:.45,mouth:-.25,extra:{open:kf(t,[[5.0,0],[5.3,.9],[5.9,.9],[6.2,0]]),blink:Math.max(blinkAt(t,[4.6,6.6]),kf(t,[[5.05,0],[5.3,1],[5.85,1],[6.1,0]])),tilt:kf(t,[[5,.04],[5.4,-.12],[6.1,.04]])}});
   else if(s===3){const k=SLAMS.filter(a=>t>a).length;p=typist(t,{speed:0,brow:.4+k*.25,sad:.5+k*.18,mouth:-.3-k*.2,tilt:.04+k*.05,extra:{look:.55,lookY:.3+k*.12,blink:blinkAt(t,[12.7,14.3])}})}
   else p=typist(t,{speed:34,brow:.05,sad:-.15,mouth:.05,blinks:[20.4,21.5],extra:{tilt:-.02}});
   actor(a,'hero',HERO,p,cam);
   const f=layer('fg',cam);drawRoomTable(f,[],[]);laptop(f,LAP_X,LAP_Y);screenGlow(f,LAP_X,LAP_Y,night?1:.35);
   if(s===5){f.fillStyle='#F4EBDD';const n=Math.floor(seg(t,19,22)*9);for(let i=0;i<n;i++){f.fillRect(1180-i*2,780-i*9,190,8)}}
   comp([['bg',s===3?16:s===5?3:2],['act',0],['fg',s===3?6:0]]);
   if(s===1)txt('10 ปีก่อน',W/2,140,84,seg(t,3.25,3.7)*(1-seg(t,5.3,5.8))),flash(1-seg(t,3.0,3.35));
   if(s===3)letters(t);
   if(s===5){const d=Math.round(1+3649*Math.pow(seg(t,19.1,21.9),2.2));txt(`วันที่ ${d.toLocaleString('en-US')}`,W/2,130,92,seg(t,19.1,19.4),'#FFD58E',800)}
   return}
  if(s===2||s===4||s===6){ // ---------- street ----------
   const sun=s===6?ease(seg(t,22,24.8)):0;
   let x=layer('sky',cam,.35);streetSky(x,sun);
   if(s===4){x=layer('tower',cam,.5);tower(x,ease(seg(t,17.2,17.7)))}
   x=layer('bld',cam,.65);streetBuildings(x);
   x=layer('gnd',cam);streetGround(x,sun);if(s!==6)stopPole(x,1414);
   if(s===2){const X=lerp(-500,3500,seg(t,9.0,10.5));drawBus(x,X)}
   const a=layer('act',cam);let p;
   if(s===2){const q=w2.at(t),fl=ease(seg(t,9.55,9.75))*(1-ease(seg(t,10.4,10.9)));p={x:q.c[0],y:standY(q.c[1],q.s),s:q.s,face:1,breath:t*2,look:.4,lookY:.4,brow:.3+fl*.5,sad:.5+fl*.4,mouth:-.3-fl*.4,blink:Math.max(blinkAt(t,[8.1]),fl),bend:-.16*fl,tilt:.06};walkPose(p,q)}
   else if(s===4){const up=ease(seg(t,17.35,18.0));p={x:1300,y:standY(GY,.66),s:.66,face:1,breath:t*1.6,look:lerp(.1,.3,up),lookY:lerp(.85,-.95,up),brow:lerp(.6,.9,up),sad:lerp(.95,.35,up),mouth:lerp(-.6,0,up),open:up*.25*(1-seg(t,18.4,18.9)),tilt:lerp(.2,-.12,up),blink:blinkAt(t,[15.9,16.8])}}
   else{const q=w5.at(t);p={x:q.c[0],y:standY(q.c[1],q.s),s:q.s,face:1,breath:t*2.4,look:.5,lookY:-.1,brow:.1,sad:-.1,mouth:.45,blink:blinkAt(t,[23.3]),tilt:-.05};walkPose(p,q)}
   softShadow(a,p.x,GY,110*p.s,12);actor(a,'hero',HERO,p,cam,s===6?'rgba(255,214,160,1)':'rgba(255,196,150,1)',1);
   const rn=layer('rain',cam);
   if(s!==6){drawRain(rn,t,s===4?.9:.75,1100,cam.x-1200,-300,1500);groundHits(rn,t,KERB+30,GY+20,40)}
   if(s===2){const k=seg(t,9.55,10.05);if(k>0&&k<1){rn.strokeStyle=`rgba(200,220,245,${.85*(1-k)})`;rn.lineCap='round';const r=rng(5);for(let i=0;i<70;i++){const a0=-2.4+r()*1.3,v=500+r()*700,sx=900+r()*260,sy=790,px=sx+Math.cos(a0+Math.PI)*-v*k*.6,py=sy+Math.sin(a0)*v*k+900*k*k;rn.lineWidth=3+r()*4;rn.beginPath();rn.moveTo(px,py);rn.lineTo(px-14,py+18);rn.stroke()}}}
   comp([['sky',s===4?4:2],['tower',2.5],['bld',s===4?4:1.5],['gnd',0],['act',0],['rain',0]]);
   if(s===4)flash(seg(t,17.25,17.45)*(1-seg(t,17.45,18.1))*.25,'255,214,160');
   if(s===6)flash(seg(t,24.75,25.0));
   return}
  if(s===7){ // ---------- hall: the payoff ----------
   let x=layer('bg',cam,.8);drawHall(x);x.fillStyle='#2A1C48';x.fillRect(-600,900,3200,800);x.fillStyle='rgba(255,214,150,.18)';x.fillRect(-600,900,3200,8);
   const pl=ease(seg(t,25.3,26.0));x.save();x.globalAlpha=pl;x.fillStyle='#2E2050';x.beginPath();x.roundRect(760,120,400,130,14);x.fill();x.strokeStyle='#E9B872';x.lineWidth=6;x.strokeRect(776,136,368,98);x.fillStyle='#FFD58E';x.font=`800 84px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('CEO',960,188);x.restore();
   const a=layer('act',cam);const q=w6.at(t),p={x:q.c[0],y:standY(q.c[1],q.s),s:q.s,face:1,breath:t*2,time:t,flut:q.moving?.4:.1,look:kf(t,[[25,.5],[26.9,.5],[27.3,0]]),lookY:-.05,brow:.1,sad:.1,mouth:kf(t,[[25,.3],[27,.3],[27.4,.9]]),blink:blinkAt(t,[26.2,27.6])};walkPose(p,q);
   softShadow(a,p.x,985,120*q.s,14);actor(a,'hero',CEO,p,cam,'rgba(255,214,160,1)',1);tie(a,p);
   const f=layer('fg',cam);f.setTransform(1,0,0,1,0,0);f.fillStyle='#120C22';const r=rng(8);for(let i=0;i<16;i++){const hx=-40+i*132+r()*40,hy=1010+r()*40+Math.abs(Math.sin(t*9+i*1.7))*-14*seg(t,25.4,25.8);f.beginPath();f.arc(hx,hy,46,0,7);f.fill();f.beginPath();f.roundRect(hx-80,hy+30,160,140,50);f.fill()}
   comp([['bg',2],['act',0],['fg',6]]);flash(1-seg(t,25.0,25.4));return}
 },
 plants(){return {walk2:w2.plants(),walk5:w5.plants(),walk6:w6.plants()}}};

// ---------- sound timeline ----------
say(.2,'heart');say(1.2,'heart');say(2.62,'rewind');
say(3.0,'roomin');say(5.1,'yawn');
say(9.0,'bus');say(9.58,'splash');say(10.6,'thunder');
for(const a of SLAMS)say(a,'slam');
say(15.0,'silence');say(15.6,'heart');say(16.5,'heart');say(17.25,'spark');
say(19.0,'montage');say(24.75,'whoosh');say(25.0,'hit');say(25.35,'applause');
say(28.0,'end');
