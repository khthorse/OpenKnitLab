"use strict";
const byId=id=>document.getElementById(id);
const definitions={
 ring:["circular",[["mode","diameter",["diameter","pitch"]],["n",60],["d",118],["p",4.5],["w",1.4]]],
 fit:["sizing",[["c",23],["foot",25],["g",28],["rows",40],["ease",10],["section",15],["repeat",4],["options","48, 54, 60, 64, 72"]]],
 dial:["circular",[["d",118],["n",30],["len",37],["inset",1],["stroke",8],["hub",16],["width",1.2]]],
 time:["control",[["kind","ring",["ring","bed"]],["n",72],["rpm",10],["p",6.5],["speed",130],["windowPct",45],["response",12],["reset",8],["jitter",3],["lead",2]]],
 drive:["circular",[["a",40],["b",40],["rpm",12],["force",10],["arm",100],["eta",80],["rounds",120]]],
 cam:["cams",[["h",14],["draw",4],["length",100],["speed",80],["phase",35,"range"]]],
 pattern:["knitting",[["motif","KTMKHK"],["n",12],["passes",6],["shift",1]]],
 slot:["needles",[["slotWidth",1.1],["slotTol",0.1],["needle",0.85],["needleTol",0.03]]],
 heel:["knitting",[["span",8],["turns",2],["step",1]]]
};
const language=byId("language"), preference="openknitlab.language";
let tools,labels,ui,pages,needles,query="";
function setLanguage(code){
 const edition=editions[code];
 ({labels,pages,needles}=edition);
 ui=labels.ui;
 language.value=code;
 document.documentElement.lang=code;
 document.title="OpenKnitLab · "+ui.title;
 document.querySelector("nav").setAttribute("aria-label",ui.sections);
 for(const el of document.querySelectorAll("nav a")) el.textContent=ui[el.hash==="#ring"?"work":el.hash.slice(1)];
 document.querySelector(".badge").textContent=ui.offline+" · 0.2";
 document.querySelector("footer span").textContent=ui.footer;
 language.setAttribute("aria-label",ui.language);
 tabs.setAttribute("aria-label",ui.tabs);
 tools={};
 for(const [k,[chapter,inputs]] of Object.entries(definitions)){
  const {tab,title,description,fields,note}=labels.tools[k];
  tools[k]=[tab,title,description,chapter,inputs.map(([id,...args])=>[id,fields[id],...args]),note];
 }
 route();
}
function errorText(e){
 if(!e.field)return labels.errors[e.message]??e.message;
 return (e.whole?labels.whole:labels.range).replace("{field}",labels.fields[e.field])
   .replace("{min}",fmt(e.lo,6)).replace("{max}",fmt(e.hi,6));
}
const decimal=value=>language.value==="nb"?String(value).replace(".",","):String(value);
const fmt=(x,d=2)=>x===null?"—":decimal(Math.abs(x)>1e6||(x!==0&&Math.abs(x)<10**(-d))?x.toExponential(2):Number(x.toFixed(d)));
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
 view.innerHTML=`<div class="eyebrow" style="margin-top:32px">${ui.register} · ${needles.items.length} ${ui.records}</div>
 <h1>${ui.parts}</h1><p>${ui.catalogInfo} <a href="#read/needles">${ui.guide}</a></p>
 <label class="wide">${ui.filter}<input id="query" type="search" value="${esc(query)}" placeholder="${ui.search}"></label>
 <div class="catalog" id="cards"></div>`;
 function draw(){
  query=byId("query").value;
  const q=query.trim().toLowerCase();
  const matches=needles.items.filter((_,i)=>Object.values(editions).some(({needles})=>{
   const r=needles.items[i];
   return [r.model,r.role,r.note].join(" ").toLowerCase().includes(q);
  }));
  byId("cards").innerHTML=matches.map(r=>`<div class="panel card"><div class="eyebrow">${esc(r.role)}</div>
   <h2>${esc(r.model)}</h2><small>${esc(r.basis)} · ${esc(r.quote||ui.quote)}</small>
   <p>${ui.length} ${decimal(r.nominal_mm.length??"—")} mm · ${ui.thickness} ${r.nominal_mm.thickness?.map(decimal).join(" / ")??"—"} mm</p>
   <p>${esc(r.note)}</p>${r.sources.map(k=>`<a href="${esc(needles.source_urls[k])}">${k} ↗</a>`).join("")}</div>`).join("")||ui.empty;
 }
 byId("query").oninput=draw;draw();
}
function renderTool(k){
 const [,name,desc,doc,fields,note]=tools[k];
 const number=String(Object.keys(tools).indexOf(k)+1).padStart(2,"0");
 view.innerHTML=`<div class="eyebrow">${ui.study} ${number} &nbsp; / &nbsp; ${["cam","pattern","heel"].includes(k)?ui.sim:ui.calc}</div><h1>${name}</h1><p class="intro">${desc}</p><div class="workspace"><section class="settings panel"><div class="row"><h2>${ui.inputs}</h2><button id="resetForm">${ui.reset}</button></div>
 ${fields.map(([id,label,initial,type])=>{
 let val=saved[k]?.[id]??initial;
 let wide=type||typeof initial==="string";
 return `<label class="${wide?"wide":""}">${label}${Array.isArray(type)?`<select id="${id}">${type.map(x=>`<option value="${x}" ${val===x?"selected":""}>${ui[x]}</option>`).join("")}</select>`:`<input id="${id}" type="${type||(wide?"text":"number")}" ${type==="range"?'min="0" max="100" step="0.1"':wide?'maxlength="180"':'step="any"'} value="${esc(val)}">`}</label>`;
 }).join("")}
 ${k==="cam"?`<button id="play">${ui.play}</button>`:""}
 ${k==="heel"?`<div class="row"><button id="prev">${ui.back}</button><button id="next">${ui.next}</button></div>`:""}
 <div class="hint"><p>${note}</p><a href="#read/${doc}">${ui.notes}</a></div></section><section class="results panel" aria-label="${ui.results}" id="results"></section></div>`;
 byId("resetForm").onclick=()=>{cancelAnimationFrame(frame);delete saved[k];renderTool(k)};
 if(k==="heel")for(const id of ["prev","next"])byId(id).onclick=()=>{
   byId("step").valueAsNumber+=id==="prev"?-1:1;update();
 };
 for (const [id] of fields)byId(id).oninput=()=>{if(k==="cam"){cancelAnimationFrame(frame);byId("play").textContent=ui.play}update()};
 if(k==="cam")byId("play").onclick=()=>{
 const play=byId("play");
 if(play.textContent===ui.pause){cancelAnimationFrame(frame);play.textContent=ui.play;return}
 const start=performance.now()-byId("phase").valueAsNumber*55;
 play.textContent=ui.pause;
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
function drawing(title,body,sub=ui.schematic,height=330){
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
 catch(e){if(!(e instanceof RangeError))throw e;byId("results").innerHTML=`<div role="alert" class="error warn">${esc(errorText(e))}</div>`}
}
function present(k,x){
 if(k==="heel"){
  const r=Lab.heel(x),pitch=552/x.span,xc=n=>44+(n-.5)*pitch;
  const b=label(320,50,ui.pass+x.step+" / "+r.total,white,22)+
    seq(x.span,i=>{
     const n=i+1,c=n>=r.lo&&n<=r.hi?mint:orange;
     return line(xc(n),151,xc(n),219,c,Math.min(34,pitch*.68))+
       label(xc(n),252,n,c,Math.min(19,pitch*.8));
    })+line(xc(r.start),107,xc(r.end),107,white,3)+
    label(xc(r.end),115,r.start<r.end?"▶":"◀",white,23)+
    label(320,305,ui.legend,white,17);
  return drawing(ui.heelNeedles,b,ui.passOrder)+stats([[ui.start,r.start],[ui.end,r.end],[ui.active,r.active],[ui.parked,x.span-r.active]])+
    message(ui.activeRange+r.lo+"–"+r.hi+". "+(x.step===1?ui.heelStart:x.step===r.total?ui.heelEnd:x.step<=2*x.turns+1?ui.narrow:ui.widen));
 }
 if(k==="slot"){
  const r=Lab.slot(x);
  const scale=316/Math.max(x.slotWidth+x.slotTol,x.needle+x.needleTol);
  const b=seq(3,i=>{
   const change=i-1,sw=(x.slotWidth+change*x.slotTol)*scale,nw=(x.needle-change*x.needleTol)*scale;
   const y=75+i*88,c=nw>=sw?orange:mint;
   return label(26,y+6,[ui.tight,ui.nominal,ui.loose][i],white,19,"start")+
     line(340-sw/2,y-33,340-sw/2,y+33,slate,4)+line(340+sw/2,y-33,340+sw/2,y+33,slate,4)+
     line(340-nw/2,y,340+nw/2,y,c,26)+label(615,y+5,fmt([r.minimum,r.nominal,r.maximum][i],3),c,17,"end");
  });
  return drawing(ui.shank,b,ui.gap)+stats([[ui.nominal,fmt(r.nominal,3)+" mm"],[ui.minimum,fmt(r.minimum,3)+" mm"],[ui.maximum,fmt(r.maximum,3)+" mm"]])+
    message(r.minimum<=0?ui.bind:ui.clear,r.minimum<=0);
 }
 if(k==="ring"){
  const r=Lab.cylinder(x),a=2*Math.PI/r.n;
  let b=circle(320,165,132,mint,1)+circle(320,165,108,slate,1)+seq(Math.min(r.n,500),i=>line(...polar(111,i*a),...polar(143,i*a),i<2?orange:mint,Math.min(6,430/r.n)))+
   line(...polar(132,0),...polar(132,a),orange,3)+line(188,165,452,165,white,1,"5 4")+
   label(320,147,"Ø "+fmt(r.d)+" mm",white,21)+label(320,195,r.n+ui.slots,mint,19)+line(320,31,501,31,orange,1)+label(506,36,ui.chord,orange,16,"start")+
   line(432,215,525,260,mint,1)+label(525,281,ui.pitchCircle,mint);
  if(r.n>500)b=circle(320,165,130,mint)+label(320,164,r.n+ui.slots)+label(320,194,ui.hidden,slate);
  return drawing(ui.plane,b,ui.plan)+stats([[ui.diameter,fmt(r.d)+" mm"],[ui.pitch,fmt(r.p,3)+" mm"],[ui.chord,fmt(r.chord,3)+" mm"],[ui.web,fmt(r.web,3)+" mm"]])+message(r.web<=0?ui.noWeb:ui.angle+fmt(r.angle,3)+"°. "+(r.alternate===null?ui.even:ui.alternate+fmt(r.alternate,3)+ui.effective),r.web<=0);
 }
 if(k==="fit"){
  const r=Lab.sizing(x),best=r.choices[0],mx=Math.max(r.target,...r.choices.map(o=>o.n));
  let b=label(28,35,ui.stitches,white,19,"start")+label(610,35,ui.target+fmt(r.target),orange,19,"end");
  const tx=112+425*r.target/mx;
  b+=seq(Math.min(6,r.choices.length),i=>{const o=r.choices[i],y=72+i*41;
   return label(86,y+6,o.n,white,19,"end")+line(112,y,112+425*o.n/mx,y,i?slate:mint,14)+label(609,y+6,fmt(o.ease,1)+"%",white,15,"end")})+line(tx,48,tx,308,orange,2,"5 4");
  return drawing(ui.closest,b,ui.easeRight)+stats([[ui.goal,fmt(r.target)],[ui.girth,fmt(r.ideal)+" cm"],[ui.count,best?.n??"—"],[ui.rounds,r.rounds]])+message(best?ui.foot+fmt(x.foot)+ui.fitNote:ui.noFit,!best)+
   (best?`<div class="scroll"><table><tr><th>${ui.total}</th><th>${ui.relaxed}</th><th>${ui.ease}</th></tr>`+r.choices.map(o=>`<tr><td>${o.n}</td><td>${fmt(o.relaxed)}</td><td>${fmt(o.ease)}%</td></tr>`).join("")+'</table></div>':"");
 }
 if(k==="dial"){
  const r=Lab.dial(x),scale=140/Math.max(x.d/2,r.tip,x.hub/2,Math.abs(r.tail));
  const bad=r.shaft<=0||r.neighbor===null||r.neighbor<=0;
  let b=circle(320,165,x.d*scale/2,slate)+circle(320,165,x.hub*scale/2,orange,2,"#704637")+
   (x.n<=300?seq(x.n,i=>{let a=2*Math.PI*i/x.n;return line(...polar(r.tail*scale,a),...polar((r.tip-x.stroke)*scale,a),bad?orange:mint,Math.min(6,180/x.n))}):label(320,310,ui.hideNeedles))+
   label(24,58,ui.shaft,orange,18,"start")+label(24,85,ui.cylinder,slate,18,"start")+label(24,112,ui.retracted,bad?orange:mint,18,"start");
  return drawing(ui.limit,b)+stats([[ui.radius,fmt(r.tail)+" mm"],[ui.axleGap,fmt(r.shaft)+" mm"],[ui.tailGap,r.neighbor===null?"—":fmt(r.neighbor)+" mm"],[ui.spacing,fmt(r.angle)+"°"]])+message(bad?ui.collision:ui.planar,bad);
 }

 if(k==="time"){
  const r=Lab.timing(x),bad=Math.min(r.cycle,r.margin)<=0;
  const span=Math.max(r.period,x.response+x.reset+x.jitter);
  const at=t=>52+536*t/span;
  const bar=(name,y,t,c)=>label(52,y-22,name,white,19,"start")+line(52,y,at(t),y,c,18);
  const b=bar(ui.onePitch,75,r.period,slate)+bar(ui.window,158,r.available,mint)+bar(ui.settle,241,x.response+x.jitter,orange)+line(at(x.response+x.jitter),241,at(x.response+x.jitter+x.reset),241,"#e6796d",18)+label(52,290,ui.barKey,white,17,"start")+line(at(r.available),138,at(r.available),269,mint,1,"4 4");
  return drawing(ui.selection,b,ui.time)+stats([[ui.frequency,fmt(r.hz)+" Hz"],[ui.interval,fmt(r.period)+" ms"],[ui.margin,fmt(r.margin)+" ms"],[ui.cycle,fmt(r.cycle)+" ms"]])+message(ui.available+fmt(r.available)+ui.lead+fmt(r.leadTime)+" ms. "+(bad?ui.late:ui.onTime),bad);
 }
 if(k==="drive"){
  const r=Lab.drive(x),a=116*x.a/Math.max(x.a,x.b),b=116*x.b/Math.max(x.a,x.b);
  const wheel=(cx,rad,n,color)=>circle(cx,150,rad,color,3)+circle(cx,150,rad*.14,color,2)+seq(6,i=>line(...polar(rad*.15,i*Math.PI/3,cx,150),...polar(rad,i*Math.PI/3,cx,150),color,2));
  return drawing(ui.circles,wheel(320-a,a,x.a,mint)+wheel(320+b,b,x.b,orange)+label(135,301,ui.inputGear+x.a+ui.teeth,mint,19)+label(502,301,ui.outputGear+x.b+ui.teeth,orange,19),ui.ratio)+stats([[ui.reduction,fmt(r.ratio,3)+" ×"],[ui.output,fmt(r.out)+ui.rpm],[ui.torque,fmt(r.torque,3)+" Nm"],[ui.duration,fmt(r.minutes)+" min"]])+message(ui.driveNote);
 }
 if(k==="cam"){
  const at=t=>Lab.cam(x,t),r=at(x.phase/100),py=y=>57+200*(x.h-y)/(x.h+x.draw);
  let b=line(40,py(0),600,py(0),slate,1,"4 5")+`<polyline points="${seq(201,i=>(40+i*2.8)+","+py(at(i/200).y)+" ")}" fill="none" stroke="${mint}" stroke-width="4"/>`;
  const cx=40+5.6*x.phase,cy=py(r.y);
  b+=line(cx,cy,cx,290,orange,1,"5 4")+circle(cx,cy,9,white,2,orange)+label(320,30,labels.phases[r.phase]+" · "+fmt(x.phase,1)+"%",orange,22)+label(320,312,ui.travel+fmt(r.x)+" / "+decimal(x.length)+" mm",white,19);
  return drawing(ui.center,b,ui.example)+stats([[ui.displacement,fmt(r.y)+" mm"],[ui.velocity,fmt(r.velocity)+" mm/s"],[ui.acceleration,fmt(r.acc)+" mm/s²"]])+message(ui.camNote);
 }
 const rows=Lab.pattern(x),w=558/x.n,H=68+x.passes*32;
 let b=seq(rows.length,j=>label(41,H-49-32*j,(j+1)+(j%2?" ←":" →"),white,15)+seq(x.n,i=>{
  const o=rows[j][i],c={K:mint,T:orange,M:"#91b2c6",H:"#dbbce9"}[o.actual],y=H-70-j*32;
  return `<rect x="${69+i*w}" y="${y}" width="${w-2}" height="29" rx="3" fill="${c}"/>`+
    label(69+i*w+w/2-1,y+20,o.actual,"#102e37",Math.min(18,w*.79));
 }));
 b+=label(320,H-14,ui.origin,white,15);
 const last=rows.at(-1),max=Math.max(...rows.flat().map(o=>o.loops));
 return drawing(ui.states,b,ui.bedView,H)+stats([[ui.finalParked,last.filter(o=>o.actual==="H").length],[ui.peak,max],[ui.knit,last.filter(o=>o.actual==="K").length]])+message(ui.patternKey+last.map(o=>o.loops).join(" ")+". "+(max>2?ui.overload:"")+ui.excluded,max>2);
}
window.addEventListener("hashchange",route);
language.addEventListener("change",()=>{
 try{localStorage.setItem(preference,language.value)}catch{}
 setLanguage(language.value);
});
let initialLanguage="en";
try{if(localStorage.getItem(preference)==="nb")initialLanguage="nb"}catch{}
setLanguage(initialLanguage);
