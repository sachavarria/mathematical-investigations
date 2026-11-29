"use strict";
const $=id=>document.getElementById(id);
const chapters=[
 [0,"The same eight cells"],[32,"Half arrives first"],[64,"A memory of parity"],
 [101,"A future that separates"],[139,"All possible endings"],[178,"The price of an answer"]
];
const cues=[
 [0,"Each cell holds a zero or a one. A tick can turn either into the other."],
 [10,"Follow the two threads entering a cell. Its two left neighbors decide whether it flips."],
 [20,"XOR flips the cell when exactly one neighbor is 1. OR flips it when either or both are 1."],
 [32,"Now change how the chain is read. The four even positions arrive first."],
 [43,"The odd positions arrive later. Until then, each early reading has sixteen possible endings."],
 [50,"Count the odd cells that flip in one tick. Add the initial right-edge bit. Answer 1 for an odd total, 0 for an even total."],
 [64,"Under XOR, each initial bit enters this total once. A pair of ones cancels."],
 [74,"Read 1100. The first 1 turns the running answer on. The second turns it off."],
 [84,"Read 0000 instead. It leaves the same running bit. Every ending will treat these two readings alike."],
 [94,"Under XOR, the past can shrink to a single bit."],
 [101,"Try the same two readings under OR. Give each the ending 0000. Their answers agree."],
 [115,"Change just the first late cell. The ending is now 1000."],
 [124,"For 0000 this late 1 causes a flip. For 1100 its neighboring early 1 had already caused that flip."],
 [133,"One possible ending is enough to keep two pasts apart."],
 [139,"Give each early reading every possible ending. A ribbon records all sixteen answers in the same order."],
 [150,"Bring identical ribbons together. Such histories can safely share a memory."],
 [161,"XOR leaves two distinct ribbons. Under OR all sixteen stay distinguishable."],
 [171,"A single shared memory for two different OR ribbons would give a wrong answer somewhere."],
 [178,"Give the first reading more cells. XOR still has two possible memories. Each extra early cell doubles the number OR needs."],
 [193,"Flip only the last, right-edge bit. It reverses the answer under either rule, pairing every zero with a one."],
 [202,"Both answers are equally balanced. How much of the past must survive depends on what the future can still ask."]
];
const duration=210, scrub=$("scrub"), play=$("play"), stage=$("stage");
let t=0, running=false, entered=false, prev=null, frame=0, lastCue=-1;
const clock=s=>Math.floor(s/60)+":"+String(Math.floor(s)%60).padStart(2,"0");
const indexAt=(items,t)=>items.reduce((out,[start],i)=>t>=start?i:out,0);
function render(){
 const ci=indexAt(chapters,t), wi=indexAt(cues,t);
 if(wi!==lastCue){$("words").textContent=cues[wi][1];lastCue=wi}
 $("chapter").textContent=chapters[ci][1]; $("back").disabled=t===0;$("next").disabled=ci===chapters.length-1;
 scrub.value=t;scrub.setAttribute("aria-valuetext",clock(t)+" of 3 minutes 30 seconds");$("time").textContent=clock(t)+" / 3:30";
 play.textContent=t>=duration?"Replay":running?"Pause":"Play";
 drawScore(stage,t);
}
function paint(now){if(!running)return;if(prev!==null)t=Math.min(duration,t+(now-prev)/1000);prev=now;
 if(t===duration)running=false;render();if(running)frame=requestAnimationFrame(paint)}
function setRun(value){cancelAnimationFrame(frame);prev=null;running=value;if(t===duration&&value)t=0;render();if(value)frame=requestAnimationFrame(paint)}
function seek(value){t=Math.min(duration,Math.max(0,value));prev=null;if(t===duration)setRun(false);else render()}
$("begin").onclick=()=>{entered=true;$("cover").hidden=true;$("film").hidden=false;window.scrollTo(0,0);setRun(true);play.focus({preventScroll:true})};
play.onclick=()=>setRun(!running);scrub.oninput=()=>seek(Number(scrub.value));
$("back").onclick=()=>{let i=indexAt(chapters,t);seek(t-chapters[i][0]>2?chapters[i][0]:chapters[Math.max(0,i-1)][0])};
$("next").onclick=()=>seek(chapters[Math.min(chapters.length-1,indexAt(chapters,t)+1)][0]);
document.addEventListener("visibilitychange",()=>{if(document.hidden&&running)setRun(false)});
function coverPrint(){
 const c=$("print"),w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;
 const d=Math.min(window.devicePixelRatio||1,2);c.width=Math.round(w*d);c.height=Math.round(h*d);
 const g=c.getContext("2d");g.setTransform(d,0,0,d,0,0);
 const bit=(x,j)=>(x>>j)&1;
 function response(e,o){let x=bit(o,3);for(let j=0;j<4;j++)x^=bit(e,j)|(j?bit(o,j-1):0);return x}
 // Each sheet is one complete response. Heights at the sixteen knots are exact;
 // the interpolating surface gives the sixteen parallel binary strips a common fold.
 for(let row=0;row<16;row++){
  const e=row^(row>>1),z=row/15,pts=[];
  for(let k=0;k<=240;k++){const u=k/240,p=15*u,a=Math.floor(p),b=Math.min(15,a+1),f=p-a,blend=f*f*(3-2*f);
   const v=response(e,a)*(1-blend)+response(e,b)*blend;
   const x=w*(.055+.79*u+.1*z+.022*Math.sin(u*6+z*2)),y=h*(.23+.42*z+.16*Math.cos(5.0*u-z*2.1)-.125*v+.07*Math.sin(u*9+z));
   pts.push([x,y]);}
  g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));for(let i=pts.length-1;i>=0;i--)g.lineTo(pts[i][0]+w*.002,pts[i][1]+h*.025);g.closePath();
  const grad=g.createLinearGradient(w*.06,0,w*.93,0);grad.addColorStop(0,"#474052");grad.addColorStop(.29,"#b49fc8");grad.addColorStop(.55,"#5e526d");grad.addColorStop(.82,"#ddc8f1");grad.addColorStop(1,"#6c587a");g.fillStyle=grad;g.fill();g.lineWidth=.7;g.strokeStyle="#151716";g.stroke();
  g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle="rgba(232,217,251,.76)";g.stroke();
 }
}
new ResizeObserver(()=>entered?render():coverPrint()).observe($("piece"));window.addEventListener("resize",()=>entered?render():coverPrint());
document.fonts.ready.then(()=>entered?render():coverPrint());coverPrint();
