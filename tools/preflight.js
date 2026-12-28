"use strict";
// Intentionally small teaching subset. No GPIO, motor or serial output.
const fs=require("node:fs"),path=require("node:path");
const profiles=require("../data/machine-profiles.json").profiles;
function preflight(source,profile=profiles[0]){
 if(profile.mode!=="prompt"||profile.machine!=="flat"||!profile.sites?.length)throw Error("No supported adapter");
 const lines=source.trim().split(/\r?\n/);
 if(lines.shift()!==";!knitout-2"||lines.shift()!==";;Carriers: "+profile.carrier)throw Error("Header or carrier mismatch");
 let dir="+",i=0,pass=1;const actions=[];
 for(const raw of lines){
   if(raw.trim().startsWith(";;"))throw Error("Unsupported header");
   const line=raw.split(";")[0].trim();if(!line)continue;
   const word=line.split(/\s+/);
   const site=profile.sites[dir==="+"?i:profile.sites.length-1-i];
   if(word.length!==4||word[0]!=="knit"||!profile.operations.includes(word[0])||
     !profile.beds.includes("f")||word[1]!==dir||word[2]!=="f"+site||word[3]!==profile.carrier)
     throw Error("Unsupported instruction or order at "+line);
   if(!i)actions.push("Pass "+pass+" · knit all listed sites "+profile.sites.join(", ")+" moving "+(dir==="+"?"right":"left")+" with carrier "+profile.carrier+". Confirm after clearing.");
   if(++i===profile.sites.length){i=0;dir=dir==="+"?"-":"+";pass++}
 }
 if(i||!actions.length)throw Error("Empty job or partial pass");
 return [profile.initial,...actions];
}
if(require.main===module)console.log(preflight(fs.readFileSync(path.join(__dirname,"../data/sample.k"),"utf8")).join("\n"));
module.exports={preflight};
