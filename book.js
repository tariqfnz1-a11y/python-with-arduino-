(()=>{
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const root=document.documentElement,page=location.pathname.split("/").pop()||"index.html";
const main=document.querySelector("main")||document.body;
const bar=document.createElement("div");bar.className="bar";
[["index.html","Contents"],["teachers.html","Teachers"],["glossary.html","Glossary"],["safety.html","Safety"],["licence.html","Licence"],["about.html","Author"]].forEach(([h,t])=>{const a=document.createElement("a");a.href=h;a.textContent=t;bar.append(a)});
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
