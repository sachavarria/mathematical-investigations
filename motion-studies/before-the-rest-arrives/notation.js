/* The score is a sequence of literal readings. Time reveals terms of a computation.
   Digits increase in site order inside each block. The odd edge d has no right-hand partner. */
(() => {
  'use strict';
  const early='1100', empty='0000', probes=['0000','1000','1100','1110'];
  const word=n=>n.toString(2).padStart(4,'0');
  const parity=digits=>[...digits].reduce((a,b)=>a^Number(b),0);
  function read(e,o,op){
    const changes=[...e].map((v,i)=>op==='OR'?Number(v)|Number(i?o[i-1]:0):Number(v)^Number(i?o[i-1]:0)).join('');
    return {changes,answer:parity(changes)^Number(o[3])};
  }
  const signature=(e,op)=>probes.map(o=>read(e,o,op).answer).join('');
  const states=new WeakMap();
  const style=document.createElement('style');
  style.textContent=`
  .argument-notation{width:100%;height:100%;min-height:0;position:relative;container-type:size;color:#f2efdf;font-family:"Space Grotesk",sans-serif;--early:#c1e4c3;--late:#f5bf7b;--faint:#aaaea5;--rule:#535a51}
  .an-field{position:absolute;inset:0;font-size:clamp(14px,5.9cqh,23px);line-height:1;font-weight:450;letter-spacing:-.035em;font-variant-numeric:tabular-nums;overflow:hidden}
  .an-item{position:absolute;box-sizing:border-box;white-space:pre;transform-origin:left center;will-change:transform,opacity}
  .an-item[data-kind=label]{color:var(--faint);font-size:clamp(13px,min(3.85cqw,6.8cqh),22px);letter-spacing:-.012em}
  .an-item[data-kind=big]{font-weight:500;font-size:clamp(36px,min(16.3cqw,28cqh),108px);letter-spacing:-.072em}
  .an-item[data-kind=word]{font-weight:500;font-size:clamp(24px,min(10cqw,16.7cqh),72px);letter-spacing:-.058em}
  .an-item[data-kind=mid]{font-size:clamp(18px,min(7.2cqw,12cqh),54px);letter-spacing:-.055em}
  .an-item[data-kind=small]{font-size:clamp(15px,min(5.2cqw,8.5cqh),36px);letter-spacing:-.035em}
  .an-item[data-kind=line]{height:1px;background:var(--rule)}
  .an-item[data-kind=underline]{height:2px;background:currentColor}
  .an-early{color:var(--early)}.an-late{color:var(--late)}.an-faint{color:var(--faint)}
  .an-item[data-kind=gridword]{font-size:clamp(17px,min(6.5cqw,9.6cqh),46px);letter-spacing:.035em}
  `;
  document.head.append(style);
  const clamp=x=>Math.max(0,Math.min(1,x));
  const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
  const ramp=(p,a,b)=>ease((p-a)/(b-a));
  function frame(stage,cue,progress){
    let s=states.get(stage);
    if(!s){
      const shell=document.createElement('div'),field=document.createElement('div');
      shell.className='argument-notation';field.className='an-field';shell.append(field);stage.replaceChildren(shell);
      s={field,nodes:new Map(),cue:null};states.set(stage,s);
    }
    const p=clamp(progress),active=new Set();
    function glyph(key,value,x,y,kind='word',ink='',opacity=1,scale=1){
      active.add(key);
      let el=s.nodes.get(key);
      if(!el){el=document.createElement('span');s.field.append(el);s.nodes.set(key,el)}
      const content=String(value);
      if(el.textContent!==content)el.textContent=content;
      const cls='an-item'+(ink?' an-'+ink:'');
      if(el.className!==cls)el.className=cls;
      if(el.dataset.kind!==kind)el.dataset.kind=kind;
      el.style.left=x+'%';el.style.top=y+'%';el.style.opacity=String(opacity);
      el.style.transform='translateY(-50%) scale('+scale+')';return el;
    }
    const tag=(k,v,x,y,ink='',a=1)=>glyph(k,v,x,y,'label',ink,a);
    const line=(k,x,y,width,ink='',accent=false)=>{const el=glyph(k,'',x,y,accent?'underline':'line',ink);el.style.width=width+'%'};
    const fade=(a,b)=>ramp(p,a,b);
    const beat=(n,start=0,end=1)=>Math.min(n-1,Math.floor(clamp((p-start)/(end-start))*n));
    function pairRows(heads,rows,at,emphasis){
      const xs=[3,39,80];heads.forEach((v,i)=>tag('col'+i,v,xs[i],11));
      line('line',3,21,92);
      rows.forEach(([e,o,op],i)=>{
        const r=read(e,o,op),y=40+i*32;
        glyph('h'+i,e,xs[0],y,'word','early');
        glyph('f'+i,r.changes,xs[1],y,'word',emphasis?'late':'',at);
        glyph('r'+i,r.answer,xs[2],y,'word','',at);
      });
    }
    if(cue===0||cue===1){
      tag('a','Received',3,14,'early');tag('b','Still to come',57,14,'late');
      line('aLine',3,24,42);line('bLine',57,24,39);
      const disappear=cue===1?fade(.19,.75):0;
      [...early].forEach((v,i)=>{
        const reveal=cue===0?fade(i*.10,i*.10+.16):1;
        glyph('early'+i,v,3+i*9+(19-i*9)*disappear,49-(1-reveal)*9+15*disappear,'big','early',reveal*(1-disappear),1-.4*disappear);
        glyph('odd'+i,'?',57+i*9,49,'big','late',.68);
      });
      if(cue===1){line('savedline',3,78,26,'early',true);tag('stored','One bit to keep',3,90,'early');glyph('memory','?',8,53,'big','early',disappear)}
      else tag('proposal','One reading now. One reading later.',3,82);
    }else if(cue===2){
      tag('tag','Add the ones. Keep only odd or even.',3,12);
      const phase=beat(3,.10,.92),numbers=['0 + 1','1 + 1','0 + 0'],sums=['1','2','0'],out=['1','0','0'];
      glyph('add',numbers[phase],3,39,'word','early');glyph('equal','=',38,39,'mid','faint');glyph('sum',sums[phase],51,39,'word');
      tag('explain',['odd','even','even'][phase],69,39);
      line('line',3,57,93);glyph('parity',numbers[phase].replace('+','⊕'),3,78,'word','early');
      glyph('equal2','=',38,78,'mid','faint');glyph('answer',out[phase],51,78,'word','early');tag('bit','answer bit',69,78);
    }else if(cue===3){
      tag('tag','Eight cells, from left to right',3,9);
      const names='AaBbCcDd', activePair=beat(4,.24,.94), x=i=>5+i*11.8;
      for(let i=0;i<8;i++)glyph('site'+i,names[i],x(i),32,'word',i%2?'late':'early');
      line('base',3,47,93);
      const j=activePair, val='ABCD'[j]+'   '+(j?'abc'[j-1]:'0');
      tag('who','Input pair for '+names[2*j+1],3,61);
      glyph('pair',val,3,83,'word');tag('other',j===0?'0 is the outside cell':'two sites to its left',45,83);
      line('to',x(2*j+1),43,5,'late',true);
    }else if(cue===4){
      tag('tag','Four flip bits, then the right edge d',3,10);
      const factor=fade(.24,.74);
      const finalX=i=>3+12*i;
      function move(k,v,x,y,i,tint){
        const target=finalX(i);
        glyph(k,v,x+(target-x)*factor,y+(51-y)*factor,'mid',tint);
      }
      for(let j=0;j<4;j++){
        const x=3+44*(j%2),y=32+25*Math.floor(j/2);
        glyph('open'+j,'(',x,y,'mid','faint',1-factor);
        move('early'+j,'ABCD'[j],x+4.5,y,j,'early');
        glyph('op'+j,'⊕',x+11.5,y,'small','faint',1-factor);
        if(j)move('late'+j,'abc'[j-1],x+19,y,3+j,'late');
        else glyph('outside','0',x+19,y,'mid','faint',1-factor);
        glyph('close'+j,')',x+25.5,y,'mid','faint',1-factor);
        if(j%2===0)glyph('between'+j,'⊕',x+34,y,'small','faint',1-factor);
      }
      glyph('opBottom','⊕',36,79,'small','faint',1-factor);
      glyph('rowLink','⊕',1,49,'small','faint',1-factor);
      move('edge','d',47,79,7,'late');
      for(let i=0;i<7;i++)glyph('plus'+i,'⊕',finalX(i)+6.9,51,'small','faint',factor);
      tag('rule','XOR: keep the parity of all eight bits.',3,88,'',factor);
    }else if(cue===5){
      tag('tag','Read in order',3,12,'early');tag('carrylabel','Bit in memory',62,12);
      line('line',3,22,93);
      const phase=beat(5,.06,.92),car=[0,1,0,0,0];
      [...early].forEach((v,i)=>glyph('b'+i,v,3+i*9,46,'big','early',i<phase?1:.35));
      if(phase)line('u',3+(phase-1)*9,64,7,'early',true);
      glyph('carry',car[phase],67,46,'big','early');
      glyph('eq',phase?car[phase-1]+' ⊕ '+early[phase-1]+' = '+car[phase]:'Start with 0',3,82,'mid');
    }else if(cue===6){
      tag('tag','Early reading',3,11,'early');tag('carrylabel','Memory',58,11);
      line('line',3,21,92);
      [empty,early].forEach((v,i)=>{
        glyph('e'+i,v,3,40+33*i,'word','early');glyph('to'+i,'→',39,40+33*i,'mid','faint');
        const merge=fade(.53,.89);
        glyph('m'+i,'0',61+8*merge,40+33*i+(i?-16.5:16.5)*merge,'word','early',i?fade(.2,.5):1);
      });
    }else if(cue===7){
      const phase=beat(3,.1,.9), a=[0,1,1][phase],b=[0,0,1][phase];
      tag('tag','Two neighbors',3,12);tag('status','Flip bit',78,12);
      line('line',3,22,93);
      glyph('op0',a+' ⊕ '+b+'   =',3,42,'word','early');glyph('r0',a^b,80,42,'word','early');
      glyph('op1',a+' ∨ '+b+'    =',3,73,'word','late');glyph('r1',a|b,80,73,'word','late');
    }else if(cue===8||cue===10){
      const o=cue===8?empty:probes[1];
      pairRows(['Early','OR flips','Answer'],[[empty,o,'OR'],[early,o,'OR']],.4+.6*fade(.03,.31),cue===10);
      tag('same','Same ending for both: '+o,3,92,'late');
    }else if(cue===9){
      tag('tag','Change one incoming bit',3,12,'late');
      const changed=p>=.31,val=Number(changed);
      glyph('end',changed?'1000':'0000',3,39,'big','late');
      line('u',3,57,7,'late',true);
      tag('desc','Only the second flip uses this bit.',3,72);
      glyph('pair','B ∨ '+val,3,91,'mid','late');
    }else if(cue===11){
      const k=beat(4,.02,.70);
      tag('tag','Early reading 1100',3,11,'early');tag('ans','OR answer',72,11);
      line('line',3,21,93);
      glyph('ending',probes[k],3,40,'word','late');
      glyph('arrow','→',53,40,'mid','faint');glyph('read',read(early,probes[k],'OR').answer,76,40,'word');
      tag('seq',p<.75?'Answers so far':'Response record for 1100',3,66);
      [...signature(early,'OR')].forEach((v,i)=>glyph('probe'+i,i<=k?v:'·',3+i*10,86,'mid',i===k?'late':'',i<=k?1:.5));
    }else if(cue===12){
      const phase=beat(3,.02,.95),mode=['Early readings','Their four XOR answers','Their four OR answers'][phase];
      tag('tag',mode,3,10);line('line',3,18,92);
      for(let n=0;n<16;n++){
        const v=word(n);glyph('v'+n,phase?signature(v,phase===1?'XOR':'OR'):v,3+24*(n%4),30+17*Math.floor(n/4),'gridword',phase===2?'late':'early');
      }
      tag('cnt',['Read left to right','Two distinct records','Sixteen distinct records'][phase],3,94);
    }else if(cue===13){
      const q=4+beat(4,.05,.92);
      tag('tag',q+' early bits',3,10);tag('left','Memories',39,10);tag('right','Bits kept',78,10);
      line('line',3,20,93);
      glyph('a','XOR',3,40,'mid','early');glyph('b','OR',3,69,'mid','late');
      glyph('nx','2',39,40,'word','early');glyph('no',2**q,39,69,'word','late');
      glyph('bx','1',80,40,'word','early');glyph('bo',q,80,69,'word','late');
      tag('general','q early bits give 2 to the power q readings.',3,93);
    }else{
      const edge=beat(4,.04,.8)%2;
      tag('tag','Hold the other seven cells fixed',3,11);
      line('line',3,21,93);
      tag('d','Last bit',3,35,'late');tag('a','Answer',63,35);
      glyph('edge',edge,3,59,'big','late');glyph('op','⊕ 0  =',29,59,'mid','faint');glyph('ans',edge,65,59,'big');
      tag('general','Shown with the other seven cells at zero.',3,90);
    }
    for(const [k,el] of s.nodes)if(!active.has(k)){el.remove();s.nodes.delete(k)}
    s.cue=cue;
  }
  window.renderNotation=frame;
})();
