// ===== Shared props + interactions: objects anchored to the hand along the forearm, drawn in the right order =====
// holdFrame(p,k): world position of the palm and the forearm angle (elbow -> hand), after the rig has drawn p.
function holdFrame(p,k){const h=h2wB(p,k),e=e2wB(p,k);return {pos:h,ang:Math.atan2(h[1]-e[1],h[0]-e[0])}}
// drawHeld: draw a prop in the hand's frame. drawFn(x) draws the prop with its grip point at (0,0), "up" = -y.
// grip 'upright' keeps the prop vertical (a bottle carried), 'along' aligns with the forearm (a phone at the ear), angle fixed in degrees otherwise.
function drawHeld(x,p,k,drawFn,o={}){const f=holdFrame(p,k);x.save();x.translate(f.pos[0]+(o.dx||0)*p.s,f.pos[1]+(o.dy||0)*p.s);
 const a=o.grip==='along'?f.ang+(o.rot||0):o.grip==='fixed'?(o.rot||0):(o.rot||0);x.rotate(a);x.scale(o.scale||1,o.scale||1);drawFn(x);x.restore();
 if(typeof contact==='function')contact(o.name||'held',f.pos,f.pos);return f}
// ready-made props drawn around their grip point
function propPhone(x,lit='rgba(160,200,230,.95)'){x.fillStyle='#101018';x.beginPath();x.roundRect(-16,-34,32,60,6);x.fill();x.fillStyle=lit;x.fillRect(-12,-30,24,50)}
function propBottle(s=.55){return x=>{x.save();x.translate(0,34*s/.55);bottle(x,0,0,s);x.restore()}}
function propCoins(n){return x=>{for(let i=0;i<n;i++){x.fillStyle='#E9C46A';x.beginPath();x.ellipse(4,-4-i*6,10,6,0,0,7);x.fill();x.fillStyle='#C9A44A';x.fillRect(-5,-5-i*6,18,2)}}}
// a prop on its own that rests on a surface (contact shadow under it)
function restOn(x,cx,y,drawFn,sh=18){x.fillStyle='rgba(10,6,16,.35)';x.beginPath();x.ellipse(cx,y+2,sh,4,0,0,7);x.fill();x.save();x.translate(cx,y);drawFn(x);x.restore()}

// plastic water bottle (grip point = base)
function bottle(x,cx,by,s=1,a=1){x.save();x.globalAlpha*=a;x.translate(cx,by);x.scale(s,s);x.fillStyle='rgba(190,225,245,.85)';x.beginPath();x.roundRect(-16,-74,32,74,8);x.fill();x.beginPath();x.moveTo(-16,-66);x.quadraticCurveTo(-14,-92,-6,-96);x.lineTo(6,-96);x.quadraticCurveTo(14,-92,16,-66);x.fill();
 x.fillStyle='#3E8FD0';x.fillRect(-7,-108,14,13);x.fillStyle='#2D6FB0';x.fillRect(-16,-52,32,18);x.fillStyle='rgba(255,255,255,.55)';x.fillRect(-10,-70,5,58);x.restore()}

function seatChair(x,cx,floorY,seatH,face=1,col='#D6413C'){x.save();x.translate(cx,floorY);x.scale(face,1);x.fillStyle=col;const sy=-seatH;
 x.beginPath();x.roundRect(-58,sy-10,120,18,8);x.fill();x.beginPath();x.roundRect(-62,sy-170,22,170,10);x.fill();x.beginPath();x.roundRect(-66,sy-176,30,40,10);x.fill();
 x.beginPath();x.moveTo(-50,sy+6);x.lineTo(-60,0);x.lineTo(-42,0);x.lineTo(-30,sy+6);x.fill();x.beginPath();x.moveTo(48,sy+6);x.lineTo(60,0);x.lineTo(42,0);x.lineTo(30,sy+6);x.fill();
 x.fillStyle='rgba(0,0,0,.18)';x.fillRect(-56,sy+4,116,5);x.restore()}
