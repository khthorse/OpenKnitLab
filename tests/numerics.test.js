"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),L=require("../website/math");
const {preflight}=require("../tools/preflight"),profiles=require("../data/machine-profiles.json").profiles;
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,a+" differs from "+b);
test("bounded slot fit and zero clearance",()=>{
 const x={slotWidth:1.1,needle:.85,slotTol:.1,needleTol:.03};
 const r=L.slot(x);near(r.nominal,.25);near(r.minimum,.12);near(r.maximum,.38);
 assert.equal(L.slot({...x,needle:1,needleTol:0}).minimum,0);
 assert.throws(()=>L.slot({...x,slotTol:1.1}));assert.throws(()=>L.slot({...x,needleTol:-.1}));
});
test("eight-site heel trace matches worked example",()=>{
 const trace=Array.from({length:9},(_,i)=>L.heel({span:8,turns:2,step:i+1}));
 assert.deepEqual(trace.map(r=>[r.start,r.end]),[[1,8],[7,1],[2,7],[6,2],[3,6],[7,3],[2,7],[8,2],[1,8]]);
 assert.throws(()=>L.heel({span:8,turns:4,step:1}));assert.throws(()=>L.heel({span:8,turns:2,step:10}));
});
test("odd and even heel spans retain at least two sites and restore all",()=>{
 for(let span=4;span<=48;span++){
  const turns=Math.floor((span-2)/2);
  for(let step=1;step<=4*turns+1;step++){
   const r=L.heel({span,turns,step});
   assert.equal(r.active,span-Math.min(step-1,r.total-step));
   assert.ok(r.lo>=1&&r.hi<=span&&r.active>=2);
  }
 }
});
const cylinder={mode:"diameter",n:6,d:10,w:1};
test("regular hexagon side equals radius",()=>{
 const v=L.cylinder(cylinder);
 assert.equal(L.cylinder({...cylinder,w:5}).web,0);
 near(v.chord,5);near(v.web,4);near(v.angle,60);near(v.p,5.23598775598);near(v.alternate,10.47197551197);
});
test("odd polygon has no uniform alternate ring",()=>{
 let v=L.cylinder({...cylinder,n:3,d:2});near(v.chord,Math.sqrt(3));assert.equal(v.alternate,null);
});
test("inverse diameter and negative web",()=>{
 const v=L.cylinder({n:60,p:4.5,w:5,mode:"pitch"});
 near(v.d,85.94366926962);assert.ok(v.web<0);
});
test("ring input limits",()=>{
 for(const x of [{n:2},{n:7.5},{n:2001},{d:null},{d:NaN},{w:-.1},{mode:"bad"},{mode:"pitch",p:Infinity}])
  assert.throws(()=>L.cylinder({...cylinder,...x}),RangeError);
});
const fit={c:23,g:28,rows:40,ease:10,foot:24,section:15,repeat:4,options:"54,60,64,60"};
test("0.1 sizing case, repeat and duplicates",()=>{
 const r=L.sizing(fit);near(r.target,57.96);near(r.ideal,20.7);assert.equal(r.rounds,60);
 assert.deepEqual(r.choices.map(c=>c.n),[60,64]);near(r.choices[0].relaxed,21.4285714286);
 near(r.choices[0].ease,6.83229813665);
});
test("fractional values, zero section and incompatible repeat",()=>{
 const r=L.sizing({...fit,c:20.5,g:30.5,section:0,ease:0,repeat:17});near(r.target,62.525);
 assert.equal(r.rounds,0);assert.equal(r.choices.length,0);
 assert.equal(L.sizing({...fit,foot:10}).rounds,60);
});
test("integer tie, oversize and rounding half a round",()=>{
 const r=L.sizing({...fit,c:20,g:30,ease:0,options:"64,56",section:0.125});
 assert.equal(r.choices[0].n,56);assert.ok(r.choices[1].ease<0);assert.equal(r.rounds,1);
});
test("malformed counts and gauges rejected",()=>{
 for(const x of [{g:0},{rows:-1},{ease:100},{foot:NaN},{repeat:0},{options:"3.3,60"},{options:""},{options:"12,"},{options:"-24"},{options:"0"}])
  assert.throws(()=>L.sizing({...fit,...x}),RangeError);
});
const dial={n:6,d:100,len:30,inset:2,stroke:10,hub:20,width:2};
test("dial hexagon, signed clearance and negative offset",()=>{
 const r=L.dial(dial);near(r.tail,12);near(r.shaft,2);near(r.neighbor,10);
 assert.equal(L.dial({...dial,width:12}).neighbor,0);
 near(L.dial({...dial,inset:-1}).shaft,-1);
});
test("dial crosses axis, tangent and invalid stroke",()=>{
 assert.equal(L.dial({...dial,len:42}).neighbor,null);near(L.dial({...dial,len:32}).shaft,0);
 for(const x of [{stroke:-1},{inset:-50},{n:1},{width:0}])assert.throws(()=>L.dial({...dial,...x}));
});
const timing={kind:"ring",n:72,rpm:10,windowPct:45,response:12,reset:8,jitter:3,lead:2};
test("72 sites at ten rpm",()=>{
 const r=L.timing(timing);near(r.hz,12);near(r.period,83.3333333333);near(r.available,37.5);
 near(r.margin,22.5);near(r.cycle,60.3333333333);near(r.leadTime,166.6666666667);
});
test("bed timing and contact vs reset failure",()=>{
 const r=L.timing({...timing,kind:"bed",speed:130,p:6.5,reset:40});near(r.hz,20);near(r.period,50);
 near(r.margin,7.5);near(r.cycle,-5);
});
test("invalid timing",()=>{
 for(const x of [{rpm:0},{windowPct:101},{reset:-1},{kind:"bed",speed:1,p:0},{kind:"tube"}])
  assert.throws(()=>L.timing({...timing,...x}));
});
const drive={a:20,b:60,arm:100,force:10,eta:80,rpm:90,rounds:150};
test("3 to 1 reduction, millimetres to metres",()=>{
 const r=L.drive(drive);near(r.ratio,3);near(r.out,30);near(r.torque,2.4);near(r.minutes,5);
 near(L.drive({...drive,force:0}).torque,0);
 for(const x of [{a:0},{b:1.1},{eta:101},{rpm:0}])assert.throws(()=>L.drive({...drive,...x}));
});
const cam={h:12,draw:2,length:100,speed:60};
test("rest, dwell, draw and smooth joins",()=>{
 for(const [x,y] of [[0,0],[.1,0],[.4,12],[.5,12],[.85,-2],[.9,-2],[1,0]]){
  const r=L.cam(cam,x);near(r.y,y);near(r.velocity,0);near(r.acc,0);
 }
});
test("mid-rise speed and finite differences",()=>{
 const r=L.cam(cam,.25);near(r.velocity,45);near(r.y,6);near(r.acc,0);
 const dt=1e-5,dx=dt*.6;
 near((L.cam(cam,.2+dx).velocity-L.cam(cam,.2-dx).velocity)/(2*dt),L.cam(cam,.2).acc,1e-4);
 near(L.cam({...cam,speed:120},.2).acc,4*L.cam(cam,.2).acc);
 assert.throws(()=>L.cam(cam,1.01));assert.throws(()=>L.cam({...cam,length:0},0));
});
test("tuck accumulates, miss retains, hold persists until explicit knit",()=>{
 const rows=L.pattern({n:4,passes:4,shift:1,motif:"HTKM"});
 assert.equal(rows[1][0].actual,"H");assert.equal(rows[2][0].actual,"K");
 assert.equal(rows[1][1].loops,2);
 const still=L.pattern({n:3,passes:3,shift:0,motif:"tMK"});
 assert.deepEqual(still[2].map(x=>x.loops),[4,1,1]);
});
test("bad pattern, empty sequence and unsupported operations",()=>{
 for(const motif of ["","X","K T","K".repeat(25)])assert.throws(()=>L.pattern({n:6,passes:2,shift:0,motif}));
});
const fragment=require("node:fs").readFileSync(require.resolve("../data/sample.k"),"utf8");
test("strict prompt-only preflight",()=>{
 const r=preflight(fragment);assert.equal(r.length,3);assert.match(r[1],/right/);assert.match(r[2],/left/);
 for(const x of ["xfer f1 b1","knit + b1 1","knit + f1 2","tuck + f1 1","knit - f1 1","knit + f2 1","knit + f1 1 extra",";;New: X"])
  assert.throws(()=>preflight(fragment.replace("knit + f1 1",x)));
 assert.throws(()=>preflight(fragment,profiles[1]));assert.throws(()=>preflight(fragment.trim().split("\n").slice(0,-1).join("\n")));
});
