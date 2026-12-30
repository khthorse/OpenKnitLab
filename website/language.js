"use strict";
// Local files may have separate storage. Pass the selected language between pages.
function bindLanguage(render){
 const picker=document.getElementById("language");
 const key="openknitlab.language";
 const incoming=/^#lang=(en|nb)$/.exec(location.hash);
 let code="en";
 try{if(localStorage.getItem(key)==="nb")code="nb"}catch{}
 if(incoming){
  code=incoming[1];
  history.replaceState(null,"",location.href.split("#")[0]);
 }
 function apply(value,save){
  if(save){try{localStorage.setItem(key,value)}catch{}}
  document.documentElement.lang=value;
  picker.value=value;
  picker.setAttribute("aria-label",editions[value].labels.ui.language);
  render(value);
 }
 picker.addEventListener("change",()=>apply(picker.value,true));
 apply(code,Boolean(incoming));
}
