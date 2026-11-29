"use strict";
// The stage and the written score share one clock. Each interval has an entry,
// a worked operation and a reading hold. Scrubbing reconstructs the same state.
const passages=[
 [0,"Arrival","The first four digits are yours.", "The reader receives 1100. Four more digits will arrive when this first message has already vanished.", "The answer will be one bit. Could the reader keep just one bit now?"],
 [14,"The cut","Leave something behind.", "Imagine sending a note to the reader’s future self. Once the digits disappear, that note is all that can cross the gap.", "A good note must work for every ending that could still arrive."],
 [29,"The question","Count the changes.", "Eight cells form a line. A flip changes 0 to 1 or 1 to 0. Count the flips at positions 1, 3, 5 and 7 (starting from 0), then add the original bit at position 7.", "Answer 0 if the total is even, 1 if it is odd. The symbol ⊕ keeps exactly this odd-or-even count."],
 [50,"One tick","Each flip reads two neighbors.", "The first delivery gives alternate cells A, B, C, D. The late cells a, b, c, d fit between and after them. The four odd cells each consult their two neighbors to the left.", "At the left edge the missing neighbor is 0. Read the four pairs shown. The late bit d is the right-edge bit added to the total."],
 [76,"First rule · XOR","Exactly one makes a flip.", "For XOR, a pair makes a flip if exactly one member is 1. Thus 1 ⊕ 1 gives 0. Count the four flip bits and d using that same operation.", "Follow each letter into the sum. Every message digit appears once. The reader can count early ones now and finish counting later."],
 [99,"The note","Carry one bit through 1100.", "Start at 0. Reading a 1 switches the note. Reading a 0 leaves it alone.", "After the second 1, the note is back at 0. The two zeros leave it there. The beginning can disappear."],
 [116,"A second beginning","What if the first message had been 0000?", "Both beginnings leave 0 on the note. Add the very same ending to each.", "Under XOR they agree for every ending: both beginnings contribute an even number of ones."],
 [133,"Second rule · OR","Change one instruction.", "Keep the wiring and the question. Change how a pair causes a flip. Under OR, written ∨, at least one 1 is enough.", "Two ones now cause one flip. We still combine the four flip bits and the final bit by parity."],
 [151,"First trial","Try the note again.", "Send 0000 as the ending for both beginnings. Read the four flip bits. Zero flips and two flips both give an even total.", "The note gives the right answer on this trial. Can it survive a different ending?"],
 [168,"A prediction","Change one late cell.", "Keep both beginnings. Change the ending from 0000 to 1000. Only the second pair sees the changed cell.", "For one beginning that pair contained a 1 already. For the other it was empty."],
 [187,"The separation","One answer is odd. The other is even.", "After 0000, the second pair gains a flip. After 1100, it was already flipping. The totals have different parity.", "One shared note and one shared ending could produce only one answer. Here the correct answers are 1 and 0."],
 [203,"Reading backward","How much of 1100 can the endings expose?", "Begin with the all-zero ending. Then turn on the first three late bits, one at a time. Read down the four answers.", "An answer changes exactly when its new 1 meets an early 0. If the answer changes, the early neighbor was 0. If it holds, the neighbor was 1. This reveals B, C and D. Their parity and the first answer give A."],
 [227,"All beginnings","Every beginning leaves a different signature.", "The same four endings can interrogate any beginning. Each list of four OR answers identifies the beginning that produced it.", "Sixteen beginnings therefore need sixteen possible notes. Under XOR they share just two notes: odd and even."],
 [244,"The cost","One bit of answer. How many bits of memory?", "With q early cells there are two to the power q possible beginnings. The same sequence of tests can recover all q early digits under OR.", "XOR needs one memory bit. OR needs q. This is the exact cost at the instant between the two deliveries."],
 [258,"Return","Before the rest arrives.", "Toggle only the last late bit, d. It changes the final answer in both systems. Each 0 is paired with a 1.", "Both answers are equally likely across all messages. The difference lies in which beginnings the future can tell apart."]
];
const D=270,$=id=>document.getElementById(id),timeText=s=>Math.floor(s/60)+":"+String(Math.floor(s)%60).padStart(2,"0");
let time=0,playing=false,active=false,last=null,raf=0,prevIndex=-1,lastLine="",guess="";
const passageAt=x=>passages.reduce((n,c,i)=>c[0]<=x?i:n,0);
function render(){
 const i=passageAt(time),c=passages[i],t=(time-c[0])/((passages[i+1]?.[0]??D)-c[0]);
 if(i!==prevIndex){$("part").textContent=c[1];$("heading").textContent=c[2];$("predict").hidden=i!==9;prevIndex=i;}
 const line=(i===10&&t<.52&&guess?(guess==="yes"?"The answers split. ":"The answers split, as predicted. "):"")+c[t<.52?3:4];if(line!==lastLine){$("line").textContent=line;lastLine=line}
 $("prev").disabled=time<=0;$("next").disabled=i===passages.length-1;$("play").textContent=time>=D?"Replay":playing?"Pause":"Play";
 $("clock").textContent=timeText(time)+" / 4:30";$("seek").value=time;$("seek").setAttribute("aria-valuetext",timeText(time)+" of four minutes thirty seconds");
 window.renderNotation($("notation"),i,t);
}
function tick(ts){if(!playing)return;if(last!==null)time=Math.min(D,time+(ts-last)/1000);last=ts;if(time>=D)playing=false;render();if(playing)raf=requestAnimationFrame(tick)}
function run(value){cancelAnimationFrame(raf);playing=value;last=null;if(playing&&time>=D){time=0;clearGuess()}render();if(playing)raf=requestAnimationFrame(tick)}
function jump(s){time=Math.min(D,Math.max(0,s));last=null;if(time>=D)run(false);else render()}
function clearGuess(){guess="";$("feedback").textContent="";document.querySelectorAll("[data-guess]").forEach(b=>b.setAttribute("aria-pressed","false"))}
$("begin").onclick=()=>{active=true;$("opening").hidden=true;$("screen").hidden=false;window.scrollTo(0,0);run(true);$("play").focus({preventScroll:true})};
$("play").onclick=()=>run(!playing);$("seek").oninput=e=>jump(+e.target.value);$("prev").onclick=()=>{let i=passageAt(time);jump(time-passages[i][0]>2?passages[i][0]:passages[Math.max(0,i-1)][0])};$("next").onclick=()=>jump(passages[Math.min(passages.length-1,passageAt(time)+1)][0]);
document.querySelectorAll("[data-guess]").forEach(b=>b.onclick=()=>{guess=b.dataset.guess;document.querySelectorAll("[data-guess]").forEach(v=>v.setAttribute("aria-pressed",String(v===b)));$("feedback").textContent=guess==="yes"?"Prediction: same answer.":"Prediction: different answers.";});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&playing)run(false)});
window.addEventListener("resize",()=>{if(active)render()});document.fonts.ready.then(()=>{if(active)render()});
