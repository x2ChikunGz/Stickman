// ===== Richer per-frame character report for the character director (engine/shared/director.py) =====
// Adds the pose fields the director needs to rebuild every joint: feet, bend, head tilt, gaze, blink, kneeDir, flags.
// Load after the vendored core.js. Films that do not load it still work (the director then checks less).
(function(){const base=report;report=function(id,p,extra={}){return base(id,p,Object.assign({
 feet:p.feet||null,hands_t:p.hands||null,bend:p.bend||0,tilt:p.tilt||0,look:p.look||0,lookY:p.lookY||0,blink:p.blink||0,
 noLegs:!!p.noLegs,kneeDir:p.kneeDir||null,behind:p.behind||null,laugh:!!p.laugh,open:p.open||0,headX:p.headX||0,headY:p.headY||0,
 ink:!!(p._ink),act:p.act||null},extra))}})();
// films tag what a character is doing so rules know when an unusual pose is intended (lying, kneel, sit, drink, phone, run...)
function tagAct(p,...acts){p.act=(p.act?p.act+',':'')+acts.join(',');return p}
