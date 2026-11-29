/* The response to a completed eight-cell reading. Digits run from left to right. */
(() => {
  'use strict';
  const clay='#e8e3d9', dim='#adb2aa', ink='#101312', mint='#a8efcf', lilac='#d2b2ff', muted='#48514c';
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  const lerp=(a,b,p)=>a+(b-a)*p;
  function smooth(a,b,t){const p=clamp((t-a)/(b-a));return p*p*(3-2*p);}
  function bits(number,n=4){return Array.from({length:n},(_,i)=>(number>>(n-1-i))&1);}
  function parity(a){return a.reduce((x,y)=>x^y,0);}
  function answer(e,o,or){
    let x=o[o.length-1];
    for(let i=0;i<e.length;i++){const left=i?o[i-1]:0;x^=or?(e[i]|left):(e[i]^left);}
    return x;
  }
  const suffixes=Array.from({length:16},(_,j)=>bits(j^(j>>1)));
  const sets=[false,true].map(or=>Array.from({length:16},(_,e)=>suffixes.map(o=>answer(bits(e),o,or))));
  function score(canvas,time){
    const W=canvas.clientWidth,H=canvas.clientHeight;
    if(!W||!H)return;
    const dpr=Math.min(window.devicePixelRatio||1,2);
    if(canvas.width!==Math.round(W*dpr)||canvas.height!==Math.round(H*dpr)){
      canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
    }
    const ctx=canvas.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,W,H);
    const f=Math.min(W/740,H/380), lab=clamp(f*19,13,21), num=clamp(f*28,17,37);
    const x0=W*.083,x1=W*.917,cx=W/2;
    const X=u=>x0+(x1-x0)*u;
    const C=(x,y)=>({x,y});
    function alpha(a,fn){ctx.save();ctx.globalAlpha*=clamp(a);fn();ctx.restore();}
    function path(pts,color,width=1,dash=[]){
      if(!pts.length)return;
      ctx.save();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);
      for(let j=1;j<pts.length;j++)ctx.lineTo(pts[j].x,pts[j].y);
      ctx.stroke();ctx.restore();
    }
    function text(value,x,y,size=lab,color=clay,align='center',weight=450){
      ctx.save();ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle';ctx.font=weight+' '+size+'px "Space Grotesk", sans-serif';ctx.fillText(value,x,y);ctx.restore();
    }
    function dot(x,y,r,color,filled=true){
      ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);
      if(filled){ctx.fillStyle=color;ctx.fill();}
      else{ctx.strokeStyle=color;ctx.lineWidth=1.3;ctx.stroke();}
    }
    function halo(x,y,r,color,a=1){alpha(a,()=>dot(x,y,r,color,false));}
    function chip(x,y,b,color,r=clamp(f*21,11,25),shown=true){
      ctx.save();ctx.fillStyle=shown&&b?color:ink;ctx.strokeStyle=color;ctx.lineWidth=1.25;
      ctx.beginPath();ctx.roundRect(x-r,y-r,r*2,r*2,r*.24);ctx.fill();ctx.stroke();
      text(shown?String(b):'·',x,y+.6,r*1.3,shown&&b?ink:color);ctx.restore();
    }
    function header(a,b){text(a,x0,H*.075,lab,clay,'left');text(b,x1,H*.075,lab,dim,'right');}
    function line(xa,ya,xb,yb,color=muted,width=1){path([C(xa,ya),C(xb,yb)],color,width);}
    function curve(p,q,height){const out=[];for(let k=0;k<=46;k++){let u=k/46;out.push(C(lerp(p.x,q.x,u),lerp(p.y,q.y,u)-height*Math.sin(Math.PI*u)));}return out;}
    // Parallel ruled fibers join corresponding material positions of two surfaces.
    function textile(edgeA,edgeB,color,count=39){
      const a=edgeA,b=edgeB;
      ctx.beginPath();ctx.moveTo(a[0].x,a[0].y);
      for(const v of a)ctx.lineTo(v.x,v.y);
      for(let j=b.length-1;j>=0;j--)ctx.lineTo(b[j].x,b[j].y);
      ctx.closePath();ctx.fillStyle=color;alpha(.055,()=>ctx.fill());
      for(let j=0;j<count;j++){
        const p=j/(count-1),points=a.map((v,k)=>C(lerp(v.x,b[k].x,p),lerp(v.y,b[k].y,p)));
        alpha(j===0||j===count-1?.68:.105,()=>path(points,color,j===0||j===count-1?1.1:.7));
      }
    }
    function local(t){
      header('Eight cells','one simultaneous tick');
      const opened=smooth(0,11,t), audit=smooth(10,16,t);
      const cell=[1,1,0,1,1,0,0,1];
      const target=5; // odd site 5 has previous bits x4 = x3 = 1
      const fire=smooth(18,22,t);
      for(let side=0;side<2;side++){
        const color=side?lilac:mint, yline=H*(.48+(side?1:-1)*(.035+.145*opened));
        const perspective=(s)=>Math.sin(s*Math.PI)*H*.09*(side?1:-1);
        const axis=u=>C(X(.12+.88*u),yline+perspective(u));
        const A=[],B=[];
        for(let j=0;j<=96;j++){
          let u=j/96,v=axis(u),wave=Math.sin(2*Math.PI*u);
          let thick=H*(.047+.05*Math.sin(Math.PI*u))*(.68+.32*Math.cos(2*Math.PI*u));
          A.push(C(v.x+wave*W*.013,v.y-thick)); B.push(C(v.x-wave*W*.013,v.y+thick));
        }
        textile(A,B,color,27);
        text(side?'OR':'XOR',x0,yline,lab,color,'left',600);
        for(let i=0;i<8;i++){
          let p=axis(i/7), active=audit&&(i===3||i===4||i===5);
          if(i===target){
            for(let delta=1;delta<=2;delta++){
              let route=curve(axis((i-delta)/7),p,H*(side?-.065:.065)*delta);
              alpha(audit*.9,()=>path(route,color,1.4));
              const u=clamp((t-(13+(delta-1)*1.3))/5);
              if(u>0&&u<1){const at=route[Math.floor(u*46)];dot(at.x,at.y,3.5,color);}
            }
          }
          alpha(active?1:.97-.45*audit,()=>chip(p.x,p.y,cell[i]^(i===target&&side&&fire>.55?1:0),color,clamp(f*15,9,20)));
          if(i===target&&t>18)halo(p.x,p.y,clamp(f*20,13,23)+H*.03*fire,color,(1-fire*.55));
        }
      }
      if(t<12)text('x₀   x₁   x₂   x₃   x₄   x₅   x₆   x₇',cx,H*.87,Math.min(num,W/21),clay);
      else text(t<21?'1  ⊕  1  =  0':'1  ∨  1  =  1',cx,H*.89,num,t<21?mint:lilac);
    }
    function ordering(t){
      header('Order of arrival','one observation');
      const even=[1,1,0,0],odd=[1,0,0,0], split=smooth(32,45,t),hide=smooth(44,50,t);
      const row=H*.46;
      for(let i=0;i<8;i++){
        const oddsite=i%2,j=i>>1,from=X(i/7),to=X(.16+.66*j/3);
        const x=lerp(from,to,split),y=row+(oddsite?1:-1)*H*.16*split;
        const color=oddsite?lilac:mint,b=oddsite?odd[j]:even[j];
        alpha(.18+.54*split,()=>path(curve(C(from,row),C(x,y),W*.018*(oddsite?1:-1)),color,.8));
        chip(x,y,b,color,clamp(f*22,12,27),!(oddsite&&hide>.5));
      }
      if(split>.65){
        alpha(split,()=>{text('even',x0,H*.30,lab,mint,'left');text('odd',x0,H*.62,lab,lilac,'left');});
      }
      const formula=t<48?'0   1   2   3   4   5   6   7':'answer  =  edge  ⊕  parity of odd flips';
      text(formula,cx,H*.87,t<48?lab:Math.min(num,W/23),clay);
    }
    function folding(t){
      header('XOR','four even cells');
      const e=[1,1,0,0], local=t-64;
      const sink=C(X(.83),H*.52);
      const pos=j=>C(X(.03+j*.16),H*.525-H*.16*Math.sin((j+1)/5*Math.PI));
      const foldStart=4,dt=4.4;
      const k=clamp(Math.floor((local-foldStart)/dt),0,4);
      const current=e.slice(0,k).reduce((a,b)=>a^b,0);
      for(let i=0;i<4;i++){
        const p=pos(i),phase=smooth(foldStart+i*dt,foldStart+(i+1)*dt,local);
        const route=curve(p,sink,H*(.13+i*.02));
        alpha(.33,()=>path(route,mint,1));
        alpha(.75,()=>chip(p.x,p.y,e[i],mint,clamp(f*19,11,24)));
        if(phase>0&&phase<1){
          const q=route[Math.floor(phase*(route.length-1))];chip(q.x,q.y,e[i],mint,clamp(f*16,10,19));
        }
      }
      const r=clamp(f*34,18,43);
      for(let i=0;i<9;i++)halo(sink.x,sink.y,r+H*i*.009,mint,.09+i*.016);
      dot(sink.x,sink.y,r,mint);text(String(current),sink.x,sink.y,num*1.45,ink);
      if(local<23)text(k<4?current+'   ⊕   '+e[k]+'   =   '+(current^e[k]):'parity  =  0',cx,H*.79,num,mint);
      // Show the two complete prefixes converging on the same stored parity.
      if(local>=23){
        text('1100',X(.15),H*.79,num,clay);
        text('0000',X(.15),H*.91,num,clay);
        let p=smooth(87,96,t);
        for(let j=0;j<2;j++){
          const a=C(X(.28),H*(.79+j*.12)),b=C(X(.71),H*.85);
          const v=curve(a,b,(j?1:-1)*H*.03);path(v.slice(0,Math.max(2,Math.round(v.length*p))),mint,1.4);
        }
        alpha(p,()=>text('0',X(.78),H*.85,num,mint));
      }
    }
    function witness(t){
      header('OR','one ending for both');
      const d=t-101, apply=smooth(11,15,d), inspect=smooth(20,25,d);
      const probe=d>=14?1:0, o=[probe,0,0,0], readings=[[0,0,0,0],[1,1,0,0]];
      const left=X(.29),right=X(.83), yTop=H*.31, yBottom=H*.70;
      text('earlier',x0,H*.18,lab,dim,'left');
      for(let j=0;j<2;j++){
        const y=j?yBottom:yTop,e=readings[j];
        text(e.join(''),x0,y,num,clay,'left');
        const a=C(left,y), b=C(right,y);
        const base=curve(a,b,H*(j?-.06:.06));
        const second=base.map((p,k)=>C(p.x,p.y+(j?1:-1)*H*.066*Math.sin(k/(base.length-1)*Math.PI)));
        textile(base,second,lilac,15);
        const u=clamp((d-14)/5);
        if(u>0&&u<1){let p=base[Math.floor(46*u)];dot(p.x,p.y,4,lilac);}
        const value=answer(e,o,true);
        chip(right,y,value,lilac,clamp(f*26,14,30));
      }
      // Probe at o0 enters the OR gate containing e1.
      const mid=H*.50;
      text('ending',x0,mid,lab,dim,'left');
      for(let j=0;j<4;j++){
        let x=X(.30+.10*j);
        chip(x,mid,o[j],j?clay:lilac,clamp(f*14,9,17));
        if(!j&&apply>0)halo(x,mid,clamp(f*18,13,21),lilac,apply);
      }
      const caption=d>29?'Q(0000) ≠ Q(1100)':inspect>.5?'0 ∨ 1 = 1       1 ∨ 1 = 1':probe?'Only the first odd bit changed.':d>5?'0 ∨ 0 = 0       1 ∨ 0 = 1':'Both readings give zero.';
      text(caption,cx,H*.88,inspect>.5?Math.min(num,W/18):lab,inspect>.5?lilac:clay);
    }
    function ribbons(t){
      header('Every possible ending','four unread cells');
      const d=t-139,collapse=smooth(11,22,d), trace=smooth(0,10,d);
      const cols=[{u:.0,v:.455,col:mint},{u:.545,v:1,col:lilac}];
      cols.forEach(({u,v,col},or)=>{
        const low=H*.27,high=H*.81, pitch=(high-low)/15;
        const xx=k=>X(lerp(u,v,k/15));
        text(or?'OR':'XOR',X(u),H*.18,lab,col,'left',600);
        const groupYs=or?Array.from({length:16},(_,i)=>lerp(low,high,i/15)):[H*.40,H*.67];
        for(let e=0;e<16;e++){
          const sig=sets[or][e], dest=groupYs[or?e:parity(bits(e))];
          const home=lerp(low,high,e/15),y=lerp(home,dest,collapse);
          const amp=or?pitch*.32:lerp(pitch*.32,H*.042,collapse);
          const pts=sig.map((bit,k)=>C(xx(k),y+(bit?-1:1)*amp));
          const a=or?.62:lerp(.62,.28,collapse);
          alpha(a,()=>path(pts.slice(0,Math.max(2,Math.round(1+trace*15))),col,or?1:1.25));
          if(trace>0&&trace<1){
            const p=pts[Math.min(15,Math.floor(trace*15))];alpha(.7,()=>dot(p.x,p.y,1.65,col));
          }
        }
        
        if(collapse>.9)text(or?'16 signatures':'2 signatures',X((u+v)/2),H*.90,lab,col);
      });
    }
    function scale(t){
      const d=t-178;
      if(d<15){
        const q=Math.min(10,2+Math.floor(d/1.75));
        header('Memory after the even cells',q+' even cells');
        const baseline=H*.49,lo=X(.06),hi=X(.94);
        text('XOR',lo,H*.25,lab,mint,'left');
        text('OR',hi,H*.25,lab,lilac,'right');
        text('2',lo,baseline,clamp(f*108,53,120),mint,'left');
        const value=String(2**q);
        text(value,hi,baseline,clamp(f*95,43,110),lilac,'right');
        text('states',lo,H*.68,lab,dim,'left');text('states',hi,H*.68,lab,dim,'right');
        const equation=q<5?Array(q).fill('2').join(' × '):'2 × 2 × ⋯ × 2';
        const baseSize=Math.min(num,W/18);
        ctx.font='450 '+baseSize+'px "Space Grotesk", sans-serif';
        const prefix=equation+' = 2', width=ctx.measureText(prefix).width, x=cx-width*.5;
        text(prefix,x,H*.875,baseSize,clay,'left');
        text(String(q),x+width+1,H*.85,baseSize*.65,lilac,'left');
      }else{
        header('The final bit','other cells zero');
        const edge=Math.min(1,Math.floor((d-15)/3)%2);
        const left=X(.14),right=X(.85);
        for(let j=0;j<2;j++){
          const y=H*(.35+.30*j), col=j?lilac:mint;
          text(j?'OR':'XOR',x0,y,lab,col,'left');
          chip(left+W*.085,y,edge,col,clamp(f*20,11,25));
          chip(right,y,edge,col,clamp(f*20,11,25));
          let a=C(left+W*.14,y), b=C(right-W*.055,y), arch=curve(a,b,H*(j?-.065:.065));
          textile(arch,curve(a,b,H*(j?-.015:.015)),col,12);
        }
        text('right edge',left+W*.085,H*.82,lab,dim);text('answer',right,H*.82,lab,dim);
      }
    }
    if(time<32)local(time);
    else if(time<64)ordering(time);
    else if(time<101)folding(time);
    else if(time<139)witness(time);
    else if(time<178)ribbons(time);
    else scale(Math.min(time,210));
  }
  window.drawScore=score;
})();
