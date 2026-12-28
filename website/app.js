"use strict";
const byId=id=>document.getElementById(id);
const tools={
 ring:["Cylinder","Cylinder geometry","Compare arc pitch, center spacing and the material left between neighboring slots.","circular",
 [["mode","Known dimension","diameter",["diameter","pitch"]],["n","Slots",60],["d","Pitch diameter · mm",118],["p","Arc pitch · mm",4.5],["w","Slot width · mm",1.4]],
 "Arc = πD/N. Chord = D sin(π/N). The web estimate subtracts slot width from chord at this radius. Check the root, not just this section. The starting diameter is a probe circle from the mesh study."],
 fit:["Sock fit","Sock sizing","Compare active counts using a washed swatch. Check the actual ease after rounding.","sizing",
 [["c","Foot circumference · cm",23],["foot","Foot length · cm",25],["g","Stitches / 10 cm",28],["rows","Rows / 10 cm",40],["ease","Negative ease · %",10],["section","Straight section · cm",15],["repeat","Stitch repeat",4],["options","Available active counts","48, 54, 60, 64, 72"]],
 "Each count must be a multiple of the repeat. A fit comparison assumes the same gauge for all options. Foot length is a reference only. Enter a separate straight section after fitting the heel and toe."],
 dial:["Ribber","Dial clearance","Screen a radial needle arrangement for two possible clashes at full retraction.","circular",
 [["d","Cylinder pitch Ø · mm",118],["n","Dial needles",30],["len","Tip to tail · mm",37],["inset","Extended tip beyond radius · mm",1],["stroke","Inward travel · mm",8],["hub","Shaft Ø · mm",16],["width","Tail width · mm",1.2]],
 "The tip offset can be negative. Tail radius = D/2 + offset − travel − length. Deduct shaft radius for clearance. Check neighboring tails by chord. This ignores latch, cam, butt and support sweeps."],
 time:["Timing","Selector timing","Check the contact window and the full response and reset cycle separately.","control",
 [["kind","Machine","ring",["ring","bed"]],["n","Cylinder slots",72],["rpm","Relative rpm",10],["p","Pitch · mm",6.5],["speed","Carriage · mm/s",130],["windowPct","Usable window · %",45],["response","Settle time · ms",12],["reset","Release time · ms",8],["jitter","Uncertainty · ms",3],["lead","Lead · pitches",2]],
 "Use worst-case speed and measured delays. The contact window covers settling and jitter. Release may use the rest of a pitch. Lead time is separate, assuming an upstream latch can keep the decision."],
 drive:["Drive","Crank and gear pair","Estimate constant-speed output and knitting time for a single gear pair.","circular",
 [["a","Driving teeth",40],["b","Driven teeth",40],["rpm","Input rpm",12],["force","Tangential force · N",10],["arm","Crank radius · mm",100],["eta","Efficiency · %",80],["rounds","Full rounds",120]],
 "One feed and one continuous course per output turn. No reversals, stops or acceleration. Magnitudes only. Efficiency is an assumption. Actual peak torque and safe speed require tests."],
 cam:["Cam path","Follow a needle butt","Move along a smooth illustrative cam and inspect stroke, velocity and acceleration.","cams",
 [["h","Lift · mm",14],["draw","Draw below rest · mm",4],["length","Developed run · mm",100],["speed","Relative speed · mm/s",80],["phase","Progress · %",35,"range"]],
 "The center path uses fifth-order smooth steps. Vary length at constant stroke to see the acceleration cost. The drawing auto-scales vertically. No contact forces or stitch success are predicted."],
 pattern:["Selection","Needle selection","Repeat a selection mask over a bed. Shift it by a chosen number of sites each pass.","knitting",
 [["motif","Motif · K T M H","KTMKHK"],["n","Needle sites",12],["passes","Passes",6],["shift","Shift per pass",1]],
 "K replaces all held loops with one. T adds yarn. M misses this pass. H parks until the next K on that site. A park suppresses T and M. This teaching convention is not Knitout or a machine program."],
 slot:["Slot fit","Needle slot fit","Compare total side play at nominal dimensions and at both tolerance extremes.","needles",
 [["slotWidth","Slot width · mm",1.1],["slotTol","Slot ± mm",.1],["needle","Shank thickness · mm",.85],["needleTol","Shank ± mm",.03]],
 "Enter symmetric absolute allowances, including measurement uncertainty. Worst-case total side play equals slot minus shank, less both allowances. Example values only. Check tilt and friction independently."],
 heel:["Heel","Short-row heel","Step through one edge change per pass. The instep stays parked outside the displayed heel span.","knitting",
 [["span","Heel sites",8],["turns","Sites parked per edge",2],["step","Pass number",1]],
 "Right edge parks first. Return the right edge first on widening. This occupancy sketch omits wraps, latch handling, feeder motion and the transition to full rounds. Do not use it as a knitting recipe."],
};
const fmt=(x,d=2)=>x===null?"—":Math.abs(x)>1e6||(x!==0&&Math.abs(x)<10**(-d))?x.toExponential(2):Number(x.toFixed(d)).toString();
const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const view=byId("view"),tabs=byId("tabs");
let current="",frame=0;
const saved={};
function route(){
 cancelAnimationFrame(frame);
 let [key,id]=location.hash.slice(1).split("/");
 if(!Object.hasOwn(tools,key)&&key!=="read"&&key!=="needles")key="ring";
 current=key;
 for(const a of document.querySelectorAll("nav a"))a.classList.toggle("on",a.id==="work"?Object.hasOwn(tools,key):a.hash==="#"+key);
 tabs.innerHTML=Object.keys(tools).map(k=>`<a href="#${k}" class="${key===k?"on":""}">${tools[k][0]}</a>`).join("");
 tabs.hidden=!Object.hasOwn(tools,key);
 if(key==="read")showPage(id);
 else if(key==="needles")catalog();
 else renderTool(key);
 window.scrollTo(0,0);
}
function showPage(id){
 if(!Object.hasOwn(pages,id))id="README";
 view.innerHTML=`<div class="docs" style="margin-top:28px"><aside>${Object.entries(pages).map(([k,v])=>`<a href="#read/${k}" class="${k===id?"on":""}">${v[0]}</a>`).join("")}</aside><article class="panel">${pages[id][1]}</article></div>`;
}
function catalog(){
 view.innerHTML=`<div class="eyebrow" style="margin-top:32px">Parts register · ${needles.items.length} records</div><h1>Needles and system parts</h1><p>Nominal catalogue values only. No OpenKnitLab compatibility approvals. <a href="#read/needles">Measurement guide</a></p><label class="wide">Filter by model, part or use<input id="query" type="search" placeholder="Try LK150, transfer or cylinder"></label><div class="catalog" id="cards"></div>`;
 function draw(){
 const q=byId("query").value.toLowerCase();
 byId("cards").innerHTML=needles.items.filter(r=>(r.model+" "+r.role+" "+r.note).toLowerCase().includes(q)).map(r=>`<div class="panel card"><div class="eyebrow">${esc(r.role)}</div><h2>${esc(r.model)}</h2><small>${esc(r.basis)} · ${esc(r.quote||"No verified quote")}</small><p>Length ${r.nominal_mm.length??"—"} mm · Thickness ${r.nominal_mm.thickness?.join(" / ")??"—"} mm</p><p>${esc(r.note)}</p>${r.sources.map(k=>`<a href="${esc(needles.source_urls[k])}">${k} ↗</a>`).join("")}</div>`).join("")||"No matching records.";
 }
 byId("query").oninput=draw;draw();
}
function renderTool(k){
 const [,name,desc,doc,fields,note]=tools[k];
 const number=String(Object.keys(tools).indexOf(k)+1).padStart(2,"0");
 view.innerHTML=`<div class="eyebrow">Study ${number} &nbsp; / &nbsp; ${["cam","pattern"].includes(k)?"Simulator":"Calculator"}</div><h1>${name}</h1><p class="intro">${desc}</p><div class="workspace"><section class="settings panel"><div class="row"><h2>Inputs</h2><button id="resetForm">Reset</button></div>
 ${fields.map(([id,label,initial,type])=>{
 let val=saved[k]?.[id]??initial;
 let wide=type||typeof initial==="string";
 return `<label class="${wide?"wide":""}">${label}${Array.isArray(type)?`<select id="${id}">${type.map(x=>`<option value="${x}" ${val===x?"selected":""}>${({ring:"Circular",bed:"Flatbed",diameter:"Pitch diameter",pitch:"Arc pitch"})[x]}</option>`).join("")}</select>`:`<input id="${id}" type="${type||(wide?"text":"number")}" ${type==="range"?'min="0" max="100" step="0.1"':wide?'maxlength="180"':'step="any"'} value="${esc(val)}">`}</label>`;
 }).join("")}
 ${k==="cam"?'<button id="play">Play cycle</button>':""}
 ${k==="heel"?'<div class="row"><button id="prev">← Back</button><button id="next">Next pass →</button></div>':""}
 <div class="hint"><p>${note}</p><a href="#read/${doc}">Engineering notes →</a></div></section><section class="results panel" aria-label="Results" id="results"></section></div>`;
 byId("resetForm").onclick=()=>{cancelAnimationFrame(frame);delete saved[k];renderTool(k)};
 if(k==="heel")for(const id of ["prev","next"])byId(id).onclick=()=>{
   byId("step").valueAsNumber+=id==="prev"?-1:1;update();
 };
 for (const [id] of fields)byId(id).oninput=()=>{if(k==="cam"){cancelAnimationFrame(frame);byId("play").textContent="Play cycle"}update()};
 if(k==="cam")byId("play").onclick=()=>{
 const play=byId("play");
 if(play.textContent==="Pause"){cancelAnimationFrame(frame);play.textContent="Play cycle";return}
 const start=performance.now()-byId("phase").valueAsNumber*55;
 play.textContent="Pause";
 function tick(now){byId("phase").value=(((now-start)/55)%100+100)%100;update();frame=requestAnimationFrame(tick)}
 frame=requestAnimationFrame(tick);
 };
 update();
}
const mint="#77dcc5",orange="#ffab70",white="#f6f6ed",slate="#86adbd";
const line=(x,y,a,b,c=slate,w=2,dash="")=>`<path d="M${x} ${y}L${a} ${b}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
const circle=(x,y,r,c,w=2,fill="none")=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="${w}" fill="${fill}"/>`;
const label=(x,y,s,c=white,sz=16,anchor="middle")=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${sz}" fill="${c}" font-family="Consolas,monospace">${s}</text>`;
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
const polar=(r,a,x=320,y=165)=>[x+r*Math.sin(a),y-r*Math.cos(a)];
function drawing(title,body,sub="SCHEMATIC",height=330){
 return `<figure><figcaption>${title}<span>${sub}</span></figcaption><svg viewBox="0 0 640 ${height}" role="img" aria-label="${title}"><defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#36525f" opacity=".44"/></pattern></defs><rect width="640" height="${height}" fill="url(#grid)"/>${body}</svg></figure>`;
}
function stats(values){return '<div class="metrics">'+values.map(([k,v])=>`<div class="metric"><small>${k}</small><b>${v}</b></div>`).join("")+'</div>'}
function message(s,bad=false){return `<div class="note ${bad?"warn":""}">${s}</div>`}
function update(){
 const x={},raw={};
 for(const [id] of tools[current][4]){
   const el=byId(id);raw[id]=el.value;
   x[id]=["number","range"].includes(el.type)?el.valueAsNumber:el.value;
 }
 saved[current]=raw;
 if(current==="heel"){
   byId("prev").disabled=!(x.step>1);
   byId("next").disabled=!(x.step<4*x.turns+1);
 }
 if(current==="ring"){byId("d").parentElement.hidden=x.mode!=="diameter";byId("p").parentElement.hidden=x.mode!=="pitch"}
 if(current==="time")for(const id of ["n","rpm","p","speed"])byId(id).parentElement.hidden=(x.kind==="ring")!==["n","rpm"].includes(id);
 try{byId("results").innerHTML=present(current,x)}
 catch(e){if(!(e instanceof RangeError))throw e;byId("results").innerHTML=`<div role="alert" class="error warn">${esc(e.message)}</div>`}
}
function present(k,x){
 if(k==="heel"){
  const r=Lab.heel(x),pitch=552/x.span,xc=n=>44+(n-.5)*pitch;
  const b=label(320,50,"Pass "+x.step+" / "+r.total,white,22)+
    seq(x.span,i=>{
     const n=i+1,c=n>=r.lo&&n<=r.hi?mint:orange;
     return line(xc(n),151,xc(n),219,c,Math.min(34,pitch*.68))+
       label(xc(n),252,n,c,Math.min(19,pitch*.8));
    })+line(xc(r.start),107,xc(r.end),107,white,3)+
    label(xc(r.end),115,r.start<r.end?"▶":"◀",white,23)+
    label(320,305,"Green · knit     Orange · parked",white,17);
  return drawing("HEEL NEEDLES",b,"PASS ORDER")+stats([["Start",r.start],["End",r.end],["Active",r.active],["Parked",x.span-r.active]])+
    message("Active range "+r.lo+"–"+r.hi+". "+(x.step===1?"Start across the full heel.":x.step===r.total?"Full heel restored. Check all loops before leaving the exercise.":x.step<=2*x.turns+1?"Narrowing one edge at a time.":"Returning one site per pass."));
 }
 if(k==="slot"){
  const r=Lab.slot(x);
  const scale=316/Math.max(x.slotWidth+x.slotTol,x.needle+x.needleTol);
  const b=seq(3,i=>{
   const change=i-1,sw=(x.slotWidth+change*x.slotTol)*scale,nw=(x.needle-change*x.needleTol)*scale;
   const y=75+i*88,c=nw>=sw?orange:mint;
   return label(26,y+6,["Tight","Nominal","Loose"][i],white,19,"start")+
     line(340-sw/2,y-33,340-sw/2,y+33,slate,4)+line(340+sw/2,y-33,340+sw/2,y+33,slate,4)+
     line(340-nw/2,y,340+nw/2,y,c,26)+label(615,y+5,fmt([r.minimum,r.nominal,r.maximum][i],3),c,17,"end");
  });
  return drawing("SHANK AND SLOT WALLS",b,"TOTAL GAP · MM")+stats([["Nominal",fmt(r.nominal,3)+" mm"],["Minimum",fmt(r.minimum,3)+" mm"],["Maximum",fmt(r.maximum,3)+" mm"]])+
    message(r.minimum<=0?"Binding or zero gap is possible. Check coupon dimensions.":"Geometrically positive. A centered shank would have half the total gap on each side. Check the loose case against butt capture.",r.minimum<=0);
 }
 if(k==="ring"){
  const r=Lab.cylinder(x),a=2*Math.PI/r.n;
  let b=circle(320,165,132,mint,1)+circle(320,165,108,slate,1)+seq(Math.min(r.n,500),i=>line(...polar(111,i*a),...polar(143,i*a),i<2?orange:mint,Math.min(6,430/r.n)))+
   line(...polar(132,0),...polar(132,a),orange,3)+line(188,165,452,165,white,1,"5 4")+
   label(320,147,"Ø "+fmt(r.d)+" mm",white,21)+label(320,195,r.n+" slots",mint,19)+line(320,31,501,31,orange,1)+label(506,36,"Chord",orange,16,"start")+
   line(432,215,525,260,mint,1)+label(525,281,"Pitch circle",mint);
  if(r.n>500)b=circle(320,165,130,mint)+label(320,164,r.n+" slots")+label(320,194,"Detail suppressed above 500",slate);
  return drawing("NEEDLE PLANE",b,"PLAN VIEW")+stats([["Pitch diameter",fmt(r.d)+" mm"],["Arc pitch",fmt(r.p,3)+" mm"],["Chord",fmt(r.chord,3)+" mm"],["Web estimate",fmt(r.web,3)+" mm"]])+message(r.web<=0?"No positive web at the probe radius. Revise the slot layout.":"Angular pitch "+fmt(r.angle,3)+"°. "+(r.alternate===null?"Uniform alternating occupation requires an even count.":"Every other slot gives "+fmt(r.alternate,3)+" mm effective arc pitch."),r.web<=0);
 }
 if(k==="fit"){
  const r=Lab.sizing(x),best=r.choices[0],mx=Math.max(r.target,...r.choices.map(o=>o.n));
  let b=label(28,35,"Active stitches",white,19,"start")+label(610,35,"Target "+fmt(r.target),orange,19,"end");
  const tx=112+425*r.target/mx;
  b+=seq(Math.min(6,r.choices.length),i=>{const o=r.choices[i],y=72+i*41;
   return label(86,y+6,o.n,white,19,"end")+line(112,y,112+425*o.n/mx,y,i?slate:mint,14)+label(609,y+6,fmt(o.ease,1)+"%",white,15,"end")})+line(tx,48,tx,308,orange,2,"5 4");
  return drawing("CLOSEST COUNTS",b,"EASE AT RIGHT")+stats([["Target stitches",fmt(r.target)],["Target girth",fmt(r.ideal)+" cm"],["Closest count",best?.n??"—"],["Straight rounds",r.rounds]])+message(best?"Foot length "+fmt(x.foot)+" cm recorded for comparison. Positive ease column values mean a smaller sock. Re-swatch after changing setup.":"No offered count fits the repeat.",!best)+
   (best?'<div class="scroll"><table><tr><th>Count</th><th>Relaxed cm</th><th>Negative ease</th></tr>'+r.choices.map(o=>`<tr><td>${o.n}</td><td>${fmt(o.relaxed)}</td><td>${fmt(o.ease)}%</td></tr>`).join("")+'</table></div>':"");
 }
 if(k==="dial"){
  const r=Lab.dial(x),scale=140/Math.max(x.d/2,r.tip,x.hub/2,Math.abs(r.tail));
  const bad=r.shaft<=0||r.neighbor===null||r.neighbor<=0;
  let b=circle(320,165,x.d*scale/2,slate)+circle(320,165,x.hub*scale/2,orange,2,"#704637")+
   (x.n<=300?seq(x.n,i=>{let a=2*Math.PI*i/x.n;return line(...polar(r.tail*scale,a),...polar((r.tip-x.stroke)*scale,a),bad?orange:mint,Math.min(6,180/x.n))}):label(320,310,"Needles hidden above 300"))+
   label(24,58,"Shaft",orange,18,"start")+label(24,85,"Cylinder",slate,18,"start")+label(24,112,"Retracted",bad?orange:mint,18,"start");
  return drawing("DIAL AT LIMIT",b)+stats([["Tail radius",fmt(r.tail)+" mm"],["Shaft clearance",fmt(r.shaft)+" mm"],["Tail gap",r.neighbor===null?"—":fmt(r.neighbor)+" mm"],["Spacing",fmt(r.angle)+"°"]])+message(bad?"Interference or zero margin in this simplified screen.":"Positive planar margins only. Check every swept volume before assembly.",bad);
 }

 if(k==="time"){
  const r=Lab.timing(x),bad=Math.min(r.cycle,r.margin)<=0;
  const span=Math.max(r.period,x.response+x.reset+x.jitter);
  const at=t=>52+536*t/span;
  const bar=(name,y,t,c)=>label(52,y-22,name,white,19,"start")+line(52,y,at(t),y,c,18);
  const b=bar("One pitch",75,r.period,slate)+bar("Contact window",158,r.available,mint)+bar("Settle + jitter",241,x.response+x.jitter,orange)+line(at(x.response+x.jitter),241,at(x.response+x.jitter+x.reset),241,"#e6796d",18)+label(52,290,"Orange = settle + jitter     Red = release",white,17,"start")+line(at(r.available),138,at(r.available),269,mint,1,"4 4");
  return drawing("ONE SELECTION",b,"TIME →")+stats([["Site frequency",fmt(r.hz)+" Hz"],["Pitch interval",fmt(r.period)+" ms"],["Window margin",fmt(r.margin)+" ms"],["Cycle margin",fmt(r.cycle)+" ms"]])+message("Available "+fmt(r.available)+" ms. Lead "+fmt(r.leadTime)+" ms. "+(bad?"Nonpositive time margin. Reduce demand or revise the selector.":"Both time budgets are positive. Verify actual position and heat under load."),bad);
 }
 if(k==="drive"){
  const r=Lab.drive(x),a=116*x.a/Math.max(x.a,x.b),b=116*x.b/Math.max(x.a,x.b);
  const wheel=(cx,rad,n,color)=>circle(cx,150,rad,color,3)+circle(cx,150,rad*.14,color,2)+seq(6,i=>line(...polar(rad*.15,i*Math.PI/3,cx,150),...polar(rad,i*Math.PI/3,cx,150),color,2));
  return drawing("PITCH CIRCLES",wheel(320-a,a,x.a,mint)+wheel(320+b,b,x.b,orange)+label(135,301,"Input · "+x.a+" teeth",mint,19)+label(502,301,"Output · "+x.b+" teeth",orange,19),"RATIO ONLY")+stats([["Reduction",fmt(r.ratio,3)+" ×"],["Output",fmt(r.out)+" rpm"],["Output torque",fmt(r.torque,3)+" Nm"],["Running time",fmt(r.minutes)+" min"]])+message("Check mesh type, actual efficiency and measured peak load. This diagram represents a ratio, not tooth or shaft geometry.");
 }
 if(k==="cam"){
  const at=t=>Lab.cam(x,t),r=at(x.phase/100),py=y=>57+200*(x.h-y)/(x.h+x.draw);
  let b=line(40,py(0),600,py(0),slate,1,"4 5")+`<polyline points="${seq(201,i=>(40+i*2.8)+","+py(at(i/200).y)+" ")}" fill="none" stroke="${mint}" stroke-width="4"/>`;
  const cx=40+5.6*x.phase,cy=py(r.y);
  b+=line(cx,cy,cx,290,orange,1,"5 4")+circle(cx,cy,9,white,2,orange)+label(320,30,r.phase+" · "+fmt(x.phase,1)+"%",orange,22)+label(320,312,"Travel  "+fmt(r.x)+" / "+x.length+" mm",white,19);
  return drawing("BUTT CENTER",b,"ILLUSTRATIVE")+stats([["Displacement",fmt(r.y)+" mm"],["Velocity",fmt(r.velocity)+" mm/s"],["Acceleration",fmt(r.acc)+" mm/s²"]])+message("Travel increases to the right. A real cam needs a follower envelope, entry clearance and a separate reverse path check.");
 }
 const rows=Lab.pattern(x),w=558/x.n,H=68+x.passes*32;
 let b=seq(rows.length,j=>label(41,H-49-32*j,(j+1)+(j%2?" ←":" →"),white,15)+seq(x.n,i=>{
  const o=rows[j][i],c={K:mint,T:orange,M:"#91b2c6",H:"#dbbce9"}[o.actual],y=H-70-j*32;
  return `<rect x="${69+i*w}" y="${y}" width="${w-2}" height="29" rx="3" fill="${c}"/>`+
    label(69+i*w+w/2-1,y+20,o.actual,"#102e37",Math.min(18,w*.79));
 }));
 b+=label(320,H-14,"Needle 1 at left  ·  first pass at bottom",white,15);
 const last=rows.at(-1),max=Math.max(...rows.flat().map(o=>o.loops));
 return drawing("EFFECTIVE STATES",b,"BED VIEW",H)+stats([["Final parked",last.filter(o=>o.actual==="H").length],["Peak loop stack",max],["Final pass knit",last.filter(o=>o.actual==="K").length]])+message("K knit · T tuck · M miss · H hold. Final loop counts from left: "+last.map(o=>o.loops).join(" ")+". "+(max>2?"Stacking yarn may overload the hook. ":"")+"Floats, carrier routing and transfers are outside this model.",max>2);
}
window.addEventListener("hashchange",route);
route();
