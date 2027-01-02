(()=>{
const BASE=window.PYBASE||"https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
const SETUP=`
import builtins,sys,types,time,json,js
_ans=[];_read=[];_n=[0];_clock=[time.time()];_real=time.sleep;_led=[None,0.0];_lines=[0]
def send(k,v): js.postMessage(js.JSON.parse(json.dumps({"k":k,"v":v})))
class Out:
    def write(s,t):
        _lines[0]+=t.count("\\n")
        if _lines[0]>300: raise SystemExit("Stopped after 300 lines. Check your loop.")
        send("out",t)
    def flush(s): pass
def sleep(t):
    _clock[0]+=t; _real(min(max(t,0),0.5))
time.sleep=sleep; time.time=lambda:_clock[0]
def inp(p=""):
    if not _ans: raise EOFError("Add more lines to the input() answers box.")
    a=_ans.pop(0); print(str(p)+a); return a
builtins.input=inp
class Serial:
    def __init__(s,*a,**k): pass
    def write(s,d):
        t=d.decode()
        if t=="?": return
        if len(t)==1 and t not in "01": send("cmd",t); return
        gap=0.2-(time.monotonic()-_led[1])
        if t!=_led[0]:
            if gap>0: _real(gap)
            _led[0]=t; _led[1]=time.monotonic(); send("led",t)
    def readline(s):
        v=_read[_n[0]%len(_read)] if _read else ""; _n[0]+=1
        return (v+"\\n").encode()
    def close(s): pass
m=types.ModuleType("serial"); m.Serial=Serial; m.SerialException=OSError
tools=types.ModuleType("serial.tools"); lp=types.ModuleType("serial.tools.list_ports")
lp.comports=lambda:[types.SimpleNamespace(device="COM3",description="Practice Arduino")]
tools.list_ports=lp; m.tools=tools
sys.modules.update({"serial":m,"serial.tools":tools,"serial.tools.list_ports":lp})
mb=types.ModuleType("myboard"); _s=Serial()
def _q(): return _s.readline().decode().strip().split(",")
mb.led_on=lambda:_s.write(b"1"); mb.led_off=lambda:_s.write(b"0"); mb.close=lambda:None
mb.button_pressed=lambda:_q()[0]=="1"; mb.light=lambda:int(_q()[1]); sys.modules["myboard"]=mb
def run(code,ans,read):
    _ans[:]=ans.split("\\n") if ans else []; _read[:]=[x for x in read.split("\\n") if x.strip()]
    _n[0]=0; _lines[0]=0; _led[0]=None; sys.stdout=sys.stderr=Out()
    try: exec(code,{"__name__":"__main__"})
    except SystemExit as e: _lines[0]=0; print(e if e.args else "Program ended.")
    except BaseException as e:
        import traceback
        tb=[f for f in traceback.extract_tb(e.__traceback__) if f.filename=="<string>"]
        line=getattr(e,"lineno",None) or (tb[-1].lineno if tb else "?")
        _lines[0]=0; print(f"{type(e).__name__} on line {line}: {getattr(e,'msg',e)}")
`;
const W=`let py;onmessage=async e=>{try{if(!py){importScripts(e.data.base+"pyodide.js");py=await loadPyodide({indexURL:e.data.base});py.runPython(e.data.setup)}postMessage({k:"start"});py.globals.get("run")(e.data.code,e.data.ans,e.data.read);postMessage({k:"done"})}catch(x){postMessage({k:"fail",v:String(x)})}}`;
const n=+((location.pathname.match(/chapter-(\d+)/)||[])[1]||0);
const ANS={1:"Ali\n\n",2:"Ali\n11",4:"on\noff\nstop",5:"8\n2",7:"3",9:"on\nread\noff\nstop",10:"\n",11:"\n",17:"3",18:"Ali"};
const READ={0:"0,800\n0,200\n1,800\n0,900\n0,100\n0,700",6:"0,500",8:"1,300\n0,700",9:"0,512",10:"0,800\n0,200",11:"0,850\n0,350",12:"0\n1",13:"0\n1\n0",14:"24.0,55.0\n25.0,54.0",15:"60\n35\n15",16:"0,800\n0,200\n1,800"};
const box=document.createElement("section");
box.innerHTML=`<h2 id="practise">Practise Python here</h2>
<p>Write code and press Run. The Arduino here is <b>pretend</b>: it helps you test logic, not wiring. The first run needs the internet and may take a while.</p>
<label>Your Python code<textarea id="pc" rows="12" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea></label>
<details><summary>Answers and pretend sensor readings</summary>
<label>Answers for input(), one per line<textarea id="pa" rows="3"></textarea></label>
<label>Arduino replies, one per line (used in turn)<textarea id="pr" rows="3"></textarea></label></details>
<p><button id="prun" type="button">Run</button> <button id="pstop" type="button" disabled>Stop</button> </p>
<div id="sim" role="group" aria-label="Simulated Arduino"><b>Simulated Arduino</b><span id="lamp" aria-hidden="true"></span><span id="pled" aria-live="polite">LED: off</span><span id="dice" aria-hidden="true"></span></div>
<pre id="pout" aria-live="polite">Output appears here.</pre>
<p>Press Tab to indent and Shift+Tab to leave the code box. Do not type personal details.</p>`;
const main=document.querySelector("main"),mark=[...main.querySelectorAll("h2")].find(h=>/Check yourself|Keep going/.test(h.textContent));
const pres=[...main.querySelectorAll("pre")].filter(p=>!/void |#include|flowchart/.test(p.textContent)&&!p.classList.contains("mermaid")&&/print\(|import |def |for |input\(/.test(p.textContent));
main.insertBefore(box,mark&&mark.parentNode===main?mark:null);
const $=i=>document.getElementById(i),code=$("pc"),out=$("pout");
const key="code:"+location.pathname;let saved;try{saved=localStorage.getItem(key)}catch(e){}
code.value=saved||'name = input("What is your name? ")\nprint("Hello,", name)';
$("pa").value=ANS[n]??"Ali\n11";$("pr").value=READ[n]??"0,500";
if(/projects/.test(location.pathname)){$("pr").value="0,700\n0,300\n1,500";ANS[0]="SOS";$("pa").value="SOS"}
const save=()=>{try{localStorage.setItem(key,code.value)}catch(e){}};code.oninput=save;
code.onkeydown=e=>{const s=code.selectionStart;let t=null;if(e.key==="Tab"&&!e.shiftKey)t="    ";if(e.key==="Enter"){const l=code.value.slice(0,s).split("\n").pop();t="\n"+l.match(/^ */)[0]+(/:\s*$/.test(l)?"    ":"")}if(t!==null){e.preventDefault();code.setRangeText(t,s,code.selectionEnd,"end");save()}};
pres.forEach(p=>{const b=document.createElement("button");b.type="button";b.textContent="Practise this code";b.onclick=()=>{code.value=p.textContent;save();$("pa").value=/Seconds on/.test(code.value)?"1\n0.5":ANS[n]??"Ali\n11";box.scrollIntoView();code.focus()};p.after(b)});
const nav=main.querySelector("nav");if(nav){const a=document.createElement("a");a.href="#practise";a.textContent="Practise Python";nav.append(a)}
let w,timer;
const end=msg=>{clearTimeout(timer);$("prun").disabled=false;$("pstop").disabled=true;if(msg)out.textContent+="\n"+msg};
const kill=msg=>{if(w)w.terminate();w=null;end(msg)};
$("prun").onclick=()=>{out.textContent="Loading Python...";$("pled").textContent="LED: off";$("lamp").classList.remove("on");$("dice").textContent="";$("prun").disabled=true;$("pstop").disabled=false;
if(!w){w=new Worker(URL.createObjectURL(new Blob([W],{type:"text/javascript"})));w.onerror=()=>kill("Python could not load. Check the internet connection.")}
w.onmessage=({data:d})=>{if(d.k==="start"){out.textContent="";clearTimeout(timer);timer=setTimeout(()=>kill("Stopped: the program ran too long."),150000)}
else if(d.k==="out")out.textContent+=d.v;else if(d.k==="led"&&($("lamp").classList.toggle("on",d.v.includes("1")),0)){}else if(d.k==="led")$("pled").textContent=d.v.length===1?(d.v==="1"?"LED: ON 🔴":"LED: off"):"Dice LEDs: "+[...d.v].map(c=>c==="1"?"●":"○").join(" ");
else if(d.k==="cmd"){out.textContent+="[Board received "+d.v+"]\n";$("dice").textContent={F:"⬆ forward",R:"↻ turn right",S:"■ stop"}[d.v]||""}else if(d.k==="done")end("--- finished ---");else kill("Python could not load. "+d.v)};
w.postMessage({base:BASE,setup:SETUP,code:code.value,ans:$("pa").value,read:$("pr").value})};
$("pstop").onclick=()=>kill("Stopped.");
})();
