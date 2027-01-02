(()=>{
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const root=document.documentElement,page=location.pathname.split("/").pop()||"index.html";
const main=document.querySelector("main")||document.body;
const bar=document.createElement("div");bar.className="bar";
[["index.html","Contents"],["teachers.html","Teachers"],["python-basics.html","Python basics"],["projects.html","Projects"],["glossary.html","Glossary"],["python-summary.html","Python summary"],["safety.html","Safety"],["licence.html","Licence"],["about.html","Author"]].forEach(([h,t])=>{const a=document.createElement("a");a.href=h;a.textContent=t;bar.append(a)});
const btn=(t,f)=>{const b=document.createElement("button");b.type="button";b.textContent=t;b.onclick=()=>f(b);bar.append(b)};
let size=+get("size")||100;const zoom=d=>{size=Math.min(160,Math.max(90,size+d));document.body.style.fontSize=(18*size/100)+"px";set("size",size)};
btn("A−",()=>zoom(-10));btn("A+",()=>zoom(10));if(get("size"))zoom(0);
if(get("theme"))root.dataset.theme=get("theme");
btn("Light / dark",()=>{const now=root.dataset.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");root.dataset.theme=now==="dark"?"light":"dark";set("theme",root.dataset.theme)});
if("speechSynthesis" in window)btn("Read aloud",b=>{if(speechSynthesis.speaking){speechSynthesis.cancel();b.textContent="Read aloud";return}
main.querySelectorAll("h1,h2,p,li,td").forEach(e=>{const u=new SpeechSynthesisUtterance(e.innerText);u.lang="en";speechSynthesis.speak(u)});b.textContent="Stop reading"});
addEventListener("pagehide",()=>window.speechSynthesis&&speechSynthesis.cancel());
main.id=main.id||"main";const skip=document.createElement("a");skip.className="skip";skip.href="#"+main.id;skip.textContent="Skip to lesson";
document.body.prepend(skip,bar);
document.querySelectorAll('input[type="checkbox"]').forEach((c,i)=>{const k=page+":"+i;c.checked=get(k)==="1";c.onchange=()=>set(k,c.checked?"1":"0")});
if(/^chapter-/.test(page)){const p=document.createElement("p"),l=document.createElement("label"),c=document.createElement("input");c.type="checkbox";c.checked=get("done:"+page)==="1";c.onchange=()=>set("done:"+page,c.checked?"1":"0");l.append(c," I have completed this chapter");p.append(l);main.append(p)}
document.querySelectorAll('a[href^="chapter-"]').forEach(a=>{if(page==="index.html"&&get("done:"+a.getAttribute("href"))==="1")a.classList.add("done")});
const f=document.createElement("footer");f.innerHTML='Python with Arduino © 2027 T.M. Bhinder. <a href="licence.html">CC BY-NC-SA 4.0, with exceptions</a>';document.body.append(f);
})();
(()=>{
const T=["Welcome to Python","Variables","Loops","If statements","Functions","What is Arduino?","Circuits","Inputs and outputs","Python meets Arduino","Reading sensors","Plant watering","Electronic dice","Alarm system","Weather station","Robot","Combine and create","Debugging","Celebrate and share"];
const n=+((location.pathname.match(/chapter-(\d+)/)||[])[1]||0),tools=document.createElement("div");tools.className="tools";
const sel=document.createElement("select");sel.setAttribute("aria-label","Go to chapter");sel.append(new Option("Go to chapter…",""));T.forEach((t,i)=>sel.append(new Option(`${i+1}. ${t}`,`chapter-${i+1}.html`)));sel.onchange=()=>{if(sel.value)location.href=sel.value};
const pr=document.createElement("progress"),lab=document.createElement("span");pr.max=18;pr.setAttribute("aria-label","Chapters completed");
const upd=()=>{let c=0;for(let i=1;i<=18;i++)try{if(localStorage.getItem(`done:chapter-${i}.html`)==="1")c++}catch(e){}pr.value=c;lab.textContent=c+" of 18 completed"};upd();document.addEventListener("change",upd);
tools.append(sel,pr,lab);document.querySelector(".bar").after(tools);
if(n){const p=document.createElement("nav");p.className="pager";p.setAttribute("aria-label","Previous and next");const nx={3:"skills-numbers-text.html",4:"skills-lists-logic.html"},pv={4:"skills-numbers-text.html",5:"skills-lists-logic.html"};const add=(h,t)=>{const a=document.createElement("a");a.href=h;a.textContent=t;p.append(a)};
add(pv[n]||(n>1?`chapter-${n-1}.html`:"python-basics.html"),n>1?"← Previous":"← Basics");add(nx[n]||(n<18?`chapter-${n+1}.html`:"final-test.html"),n<18?"Next →":"Final test →");document.querySelector("main").append(p)}
})();
