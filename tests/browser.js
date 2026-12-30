"use strict";
const {chromium}=require("playwright");
const assert=require("node:assert/strict"),path=require("node:path"),{pathToFileURL}=require("node:url");
const start=pathToFileURL(path.resolve(__dirname,"../website/index.html")).href;
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined});
 try{
  const failures=[];
  console.log("Chromium",browser.version());
  for (const width of [1366,390]){
   const page=await browser.newPage({viewport:{width,height:width===390?844:900}});
   page.setDefaultTimeout(5000);
   page.on("pageerror",error=>failures.push(String(error)));
   page.on("requestfailed",r=>failures.push(r.url()));
   const result=()=>page.locator("#results").innerText();
   const layout=async name=>{
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    if(overflow>1)failures.push([name,width,overflow]);
   };
   const shot=async name=>{
    if(process.env.OKL_PREVIEW)await page.screenshot({path:path.join(process.env.OKL_PREVIEW,name+"-"+width+".png"),fullPage:true});
   };
   await page.context().setOffline(true);
   await page.goto(start);
   const selectLanguage=code=>page.selectOption("#language",code);
   assert.equal(await page.getAttribute("html","lang"),"en");
   await page.fill("#d","123.5");
   await selectLanguage("nb");
   assert.equal(await page.getAttribute("html","lang"),"nb");
   assert.equal(await page.innerText("h1"),require("../locales/nb.json").tools.ring.title);
   assert.equal(await page.inputValue("#d"),"123.5");
   assert.match(await result(),/123,5 mm/);
   await page.reload();
   assert.equal(await page.inputValue("#language"),"nb");
   for(const lang of ["en","nb"]){
    const nb=lang==="nb";
    await selectLanguage(lang);
    await page.click("#work");
    await page.waitForSelector("#results");
    const links=await page.locator("#tabs a").evaluateAll(list=>list.map(e=>e.hash));
    assert.equal(links.length,9);
    for(const k of links){
     await page.locator('#tabs a[href="'+k+'"]').click();
     await page.waitForFunction(k=>current===k.slice(1),k);
     assert.equal(await page.locator("#results svg").count(),1,k);
     await layout(k);
     assert.equal(await page.evaluate(()=>{const ids=[...document.querySelectorAll("[id]")].map(el=>el.id);return ids.length-new Set(ids).size}),0);
     assert.doesNotMatch(await page.innerText("body"),/undefined|NaN|\{field\}/);
     if(nb){
      assert.equal(await page.innerText("h1"),await page.evaluate(()=>editions.nb.labels.tools[current].title));
      await selectLanguage("en");
      assert.equal(new URL(page.url()).hash,k);
      assert.equal(await page.innerText("h1"),await page.evaluate(()=>editions.en.labels.tools[current].title));
      await selectLanguage("nb");
     }
     if(["#ring","#pattern","#cam","#slot","#heel"].includes(k))await shot(lang+"-"+k.slice(1));
     switch(k){
      case "#slot":
       await page.fill("#needle","1.05");assert.match(await result(),nb?/kile seg/:/Binding/);break;
      case "#heel":
       await page.click("#next");assert.match(await result(),/1–7/);
       await page.fill("#step","9");assert.equal(await page.isDisabled("#next"),true);
       await page.click("#prev");assert.match(await result(),/2–8/);break;
      case "#ring":
       await page.fill("#n","5");assert.match(await result(),nb?/partall/:/even count/);
       await page.fill("#w","100");assert.match(await result(),nb?/Ingen positiv veggtykkelse/:/No positive web/);
       await page.fill("#n","");assert.equal(await page.locator('[role="alert"]').count(),1);
       if(nb)assert.match(await result(),/Antall må være et heltall mellom 3 og 2000/);
       await page.fill("#n","60");await page.fill("#w","1.4");await page.selectOption("#mode","pitch");
       assert.match(await result(),nb?/85,94/:/85.94/);break;
      case "#fit":
       assert.match(await result(),nb?/57,96/:/57\.96/);
       await page.fill("#c","");
       await page.locator("#c").pressSequentially(nb?"23,5":"23.5");
       assert.match(await result(),nb?/59,22/:/59\.22/);
       await page.fill("#repeat","17");assert.match(await result(),nb?/Ingen av maskeantallene/:/No offered/);
       await page.fill("#options","11,");assert.match(await result(),nb?/komma/:/commas/);break;
      case "#dial":
       await page.fill("#len","60");assert.match(await result(),nb?/Kollisjon/:/Interference/);break;
      case "#time":
       await page.selectOption("#kind","bed");assert.match(await result(),/20 Hz/);
       await page.fill("#reset","100");assert.match(await result(),nb?/null eller negativ/:/Nonpositive/);break;
      case "#drive":
       await page.fill("#a","20");assert.match(await result(),nb?/6 o\/min/:/6 rpm/);break;
      case "#cam":
       await page.click("#play");await page.waitForFunction(()=>document.querySelector("#phase").value!=="35");
       await page.click("#play");assert.equal(await page.innerText("#play"),nb?"Spill av syklus":"Play cycle");break;
      case "#pattern":
       await page.fill("#motif","TTT");assert.match(await result(),nb?/overbelaste/:/overload/);
       await page.fill("#motif","Z");assert.match(await result(),nb?/bokstaver/:/letters/);break;
     }
     await page.click("#resetForm");assert.equal(await page.locator("#results svg").count(),1);
    }
    await page.click('nav a[href="#needles"]');await page.fill("#query","LK150");
    assert.equal(await page.locator(".card").count(),1);await layout("catalogue");
    if(nb){
     await page.fill("#query","sylinder");
     const hits=await page.locator(".card").count();
     assert.ok(hits>0);
     await selectLanguage("en");
     assert.equal(await page.inputValue("#query"),"sylinder");
     assert.equal(await page.locator(".card").count(),hits);
     await selectLanguage("nb");
     await page.fill("#query","xyzzy");
     assert.equal(await page.innerText("#cards"),"Ingen treff.");
     await page.fill("#query","");
     assert.equal(await page.locator(".card").count(),15);
     assert.match(await page.innerText("#cards"),/Tykkelse 0,34 mm/);
    }
    await page.click('nav a[href="#read"]');await page.waitForSelector('aside a');
    const all=await page.locator("aside a").evaluateAll(list=>list.map(e=>e.hash));
    assert.equal(all.length,18);
    for(const hash of all){
     await page.locator('aside a[href="'+hash+'"]').click();
     await page.waitForSelector('aside a.on[href="'+hash+'"]');
     assert.equal(await page.locator("article h1").count(),1,hash);
     await layout(hash);
     assert.doesNotMatch(await page.innerText("article"),/^undefined$/m);
     if(nb){
      const title=await page.innerText("h1");
      const targets=()=>page.locator("article a").evaluateAll(links=>
       links.map(a=>a.getAttribute("href").replace("graphics/nb/","graphics/")).sort());
      const translatedLinks=await targets();
      await selectLanguage("en");
      assert.notEqual(await page.innerText("h1"),title,hash);
      assert.deepEqual(await targets(),translatedLinks,hash);
      await selectLanguage("nb");
      assert.equal(new URL(page.url()).hash,hash);
      assert.equal(await page.innerText("h1"),title);
      assert.equal(await page.locator('article img:not([src^="graphics/nb/"])').count(),0);
     }
     const issues=await page.evaluate(async()=>{
      const bad=[];
      for (const a of document.querySelectorAll("article a")){
        if(a.hash.startsWith("#read/")&&!Object.hasOwn(pages,a.hash.slice(6)))bad.push(a.hash);
        else if(a.getAttribute("href").startsWith("#")&&!a.hash.startsWith("#read/")&&!Object.hasOwn(tools,a.hash.slice(1))&&a.hash!=="#needles")bad.push(a.hash);
      }
      for (const img of document.images){try{await img.decode()}catch{bad.push(img.src)}}
      return bad;
     });failures.push(...issues);
    }
    await page.click("footer a");
    await page.waitForSelector("[data-copy=back]");
    assert.equal(await page.getAttribute("html","lang"),lang);
    assert.equal(await page.innerText("h1"),nb?"Bygg, lær og strikk":"Build, learn and knit");
    await layout("licensing");
    await selectLanguage(nb?"en":"nb");
    await page.click("[data-copy=back]");
    await page.waitForSelector("#results svg");
    assert.equal(await page.inputValue("#language"),nb?"en":"nb");
    await selectLanguage(lang);
    await page.goto(new URL("calculators/index.html",start).href);
    await page.waitForSelector("#results svg");
    assert.equal(await page.inputValue("#language"),lang);
    console.log(width,lang,"9 tools, catalogue, 18 chapters, licensing, legacy entry");
   }
   await page.close();
  }
  assert.deepEqual(failures,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
