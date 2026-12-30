"use strict";
const Lab = (() => {
  function check(value, name, lo=0.001, hi=100000, whole=false){
    if (!Number.isFinite(value) || value<lo || value>hi || (whole&&!Number.isInteger(value)))
      throw Object.assign(RangeError(name+" must be "+(whole?"a whole number ":"")+"between "+lo+" and "+hi+"."),{field:name,lo,hi,whole});
    return value;
  }
  const count=(n,lo=1)=>check(n,"Count",lo,2000,true);
  const clean=v=>Math.abs(v)<1e-12?0:v;
  function cylinder({n,mode,d,p,w}){
    count(n,3);
    if(mode==="pitch") d=check(p,"Pitch")*n/Math.PI;
    else if(mode!=="diameter") throw RangeError("Select pitch or diameter.");
    check(d,"Diameter",0.001,10000); check(w,"Slot width",0);
    p=Math.PI*d/n;
    const chord=d*Math.sin(Math.PI/n);
    return {n,d,p,chord,web:clean(chord-w),angle:360/n,alternate:n%2===0?2*p:null};
  }
  function dial({d,n,len,inset,hub,stroke,width}){
    check(d,"Cylinder pitch diameter",0.001,10000); count(n,3);
    [len,hub,width].forEach((v,i)=>check(v,["Length","Shaft diameter","Tail width"][i]));
    check(stroke,"Stroke",0);check(inset,"Tip offset",-10000,10000);
    const tip=d/2+inset, tail=tip-stroke-len;
    if(tip<=0) throw RangeError("Extended tip must lie outside the axis.");
    return {tip,tail,shaft:clean(tail-hub/2),neighbor:tail>0?clean(2*tail*Math.sin(Math.PI/n)-width):null,angle:360/n};
  }
  function sizing({c,foot,g,rows,ease,repeat,section,options}){
    check(c,"Circumference",1,200);check(foot,"Foot length",1,200);
    check(g,"Stitch gauge",0.1,1000);check(rows,"Row gauge",0.1,1000);
    check(ease,"Negative ease",0,99);count(repeat);check(section,"Straight section",0,1000);
    if(typeof options!=="string"||!/^\s*\d+(\s*,\s*\d+)*\s*$/.test(options)||options.length>180)
      throw RangeError("Use whole counts separated by commas.");
    const target=c*(1-ease/100)*g/10;
    const choices=Array.from(new Set(options.split(",").map(x=>count(Number(x),3))))
      .filter(n=>n%repeat===0).sort((a,b)=>Math.abs(a-target)-Math.abs(b-target)||a-b)
      .map(n=>({n,relaxed:10*n/g,ease:100*(1-10*n/g/c)}));
    return {target,ideal:c*(1-ease/100),choices,rounds:Math.round(section*rows/10),foot};
  }
  function timing({kind,n,rpm,p,speed,windowPct,response,reset,jitter,lead}){
    let hz;
    if(kind==="ring") hz=count(n,3)*check(rpm,"Relative rpm")/60;
    else if(kind==="bed") hz=check(speed,"Carriage speed")/check(p,"Pitch");
    else throw RangeError("Choose a machine.");
    check(windowPct,"Usable window",0.001,100);check(response,"Response");
    check(reset,"Reset",0);check(jitter,"Jitter",0);check(lead,"Lead in pitches",0);
    const period=1000/hz, available=period*windowPct/100;
    return {hz,period,available,margin:available-response-jitter,cycle:period-response-reset-jitter,leadTime:lead*period};
  }
  function drive({a,b,rpm,force,arm,eta,rounds}){
    count(a);count(b);check(rpm,"Input rpm");check(force,"Force",0);check(arm,"Crank radius");
    check(eta,"Efficiency",0.001,100);check(rounds,"Rounds",0,100000,true);
    const ratio=b/a,out=rpm/ratio;
    return {ratio,out,torque:force*arm/1000*ratio*eta/100,minutes:rounds/out};
  }
  function cam({h,draw,length,speed},fraction){
    check(h,"Lift");check(draw,"Draw",0);check(length,"Developed length");check(speed,"Speed",0);
    check(fraction,"Path fraction",0,1);
    const pts=[[0,0],[.1,0],[.4,h],[.5,h],[.85,-draw],[.9,-draw],[1,0]];
    const i=pts.findIndex((p,i)=>i>0&&fraction<=p[0]);
    const [x0,y0]=pts[i-1], [x1,y1]=pts[i],u=(fraction-x0)/(x1-x0);
    const dy=y1-y0,L=(x1-x0)*length;
    return {x:fraction*length,y:y0+dy*u**3*(10-15*u+6*u*u),
      velocity:speed*dy/L*30*u*u*(1-u)**2,
      acc:speed**2*dy/L**2*60*u*(1-u)*(1-2*u),
      phase:["Entry","Advance","Feed window","Draw","Bottom","Recover"][i-1]};
  }
  function pattern({motif,n,passes,shift}){
    count(n,3);check(n,"Sites",3,48,true);check(passes,"Passes",1,20,true);
    check(shift,"Shift",-24,24,true);
    if(typeof motif!=="string"||!/^[KTMH]{1,24}$/i.test(motif))throw RangeError("Enter 1–24 letters using K, T, M or H.");
    const held=Array(n).fill(false), loops=Array(n).fill(1);
    const history=[];
    for(let j=0;j<passes;j++){
      const line=[];
      for(let i=0;i<n;i++){
        const command=motif.toUpperCase()[((i-j*shift)%motif.length+motif.length)%motif.length];
        // H parks until a K explicitly releases and knits. Other masks are suppressed.
        if(command==="H")held[i]=true;
        if(command==="K"){held[i]=false;loops[i]=1;}
        else if(!held[i]&&command==="T")loops[i]++;
        line.push({command,actual:held[i]?"H":command,loops:loops[i]});
      }
      history.push(line);
    }
    return history;
  }
  function slot({slotWidth,needle,slotTol,needleTol}){
    check(slotWidth,"Slot width");check(needle,"Shank thickness");
    check(slotTol,"Slot allowance",0);check(needleTol,"Needle allowance",0);
    if(slotTol>=slotWidth||needleTol>=needle)throw RangeError("Allowances must leave positive part dimensions.");
    const nominal=slotWidth-needle,band=slotTol+needleTol;
    return {nominal,minimum:clean(nominal-band),maximum:clean(nominal+band)};
  }
  function heel({span,turns,step}){
    check(span,"Heel sites",4,48,true);
    check(turns,"Sites parked per edge",1,Math.floor((span-2)/2),true);
    check(step,"Pass",1,4*turns+1,true);
    // Right edge parks first. On widening, restore that edge first.
    const j=step-1,k=Math.min(j,2*turns),restore=Math.max(0,j-2*turns);
    const lo=1+Math.floor(k/2)-Math.floor(restore/2);
    const hi=span-Math.ceil(k/2)+Math.ceil(restore/2);
    return {lo,hi,start:j%2?hi:lo,end:j%2?lo:hi,active:hi-lo+1,total:4*turns+1};
  }
  return {cylinder,dial,sizing,timing,drive,cam,pattern,heel,slot};
})();
if(typeof module!=="undefined")module.exports=Lab;
