// The station clock freezes with playback; replaying a machine never executes another trade.
window.drawMachinery=function(ctx,st,i,s,reduced){
  const x=st.x-40,y=st.y-21;
  const block=(a,b,z,w,d,h,color)=>Iso.box(ctx,{x:x+a,y:y+b,z,w,d,h,color});
  const pipe=(a,b,z,r,h,color)=>Iso.cylinder(ctx,{x:x+a,y:y+b,z,r,h,color});
  const ink='#344d52',steel='#708c92',brass='#d99838',paper='#f8e5ac';
  const time=i===s.index?s.sceneTime:i<s.index?Infinity:0;
  const fills=s.result?.fills||[];
  const done=Math.min(fills.length,Math.floor(time/.8));
  const phase=Number.isFinite(time)?(time/.8)%1:1;
  const smooth=t=>t*t*(3-2*t);
  const clamp=t=>Math.min(1,Math.max(0,t));
  const p=reduced?(phase>.5?1:0):phase;
  function belt(a,b,length){
    block(a,b,1,length,10,3,ink);
    const shift=i===s.index&&!reduced && time<Sim.actionDuration()?time*12%5:0;
    for(let k=1;k<length-3;k+=5) block(a+k+shift,b,4,1,10,.4,steel);
    for(const dy of [-1,10]) block(a,b+dy,4,length,1,1.5,brass);
  }
  if(i===1 || i===5){
    belt(0,0,42);
    if(s.index>=i){
      const progress=smooth(clamp(time/1.7));
      block(2+33*progress,2,5,7,6,1.5,paper);
    }
  }
  if(i===2){
    block(8,2,0,6,6,16,ink);
    const lift=s.status==='No buying power'?0:smooth(clamp(time/1.3));
    for(let k=0;k<8;k++) block(10+k*3*(1-lift),3,13+k*3*lift,3.3,3,2,k%2?paper:'#b55543');
  }
  if(i===6){
    // The first visible lot is the one feeding this execution.
    const fill=fills[Math.min(done,fills.length-1)];
    belt(0,0,44);
    for(const a of [0,38]) block(a,-3,0,3,4,24,ink);
    block(-2,-4,24,45,5,3,brass);
    if(fill && s.index>=i){
      const initial=s.openingBook.find(lot=>lot.id===fill.maker);
      const remaining=done<fills.length?initial.qty:initial.qty-fill.qty;
      for(let n=0;n<Math.min(10,Math.ceil(remaining/3));n++) block(0,1,5+n*1.4,8,8,1.4,'#7aabb1');
      const shift=smooth(clamp((p-.24)/.52));
      const position=2+shift*32;
      const z=6+12*Math.min(clamp(p/.24),clamp((1-p)/.24));
      block(position,0,24,5,5,2,steel);
      block(position+2,2,z+2,1,1,Math.max(.5,22-z),ink);
      if(done<fills.length){
        block(position,1,z,7,7,2,paper);
        // Group a large lot into at most six visible pieces during unloading.
        const pieces=Math.min(6,fill.qty);
        for(let k=0;k<pieces;k++){
          const drop=clamp((p-.72-k*.018)/.16);
          const fall=drop*drop;
          const a=position+(k%3)*2+3*fall;
          block(a,2+Math.floor(k/3)*2,z+2+(6-z)*fall,1.6,1.6,1.4,brass);
        }
      }
      for(let n=0;n<Math.min(9,done);n++) block(34,2,5+n,8,7,1,paper);
    }
    if(s.result?.remaining && s.index>=i){
      const leave=s.status.includes('cancel')?clamp((s.cancelClock===undefined?time-fills.length*.8:s.clock-s.cancelClock)/.8):0;
      if(leave<1) block(24+leave*19,14+leave*5,4,7,6,2,'#cc6a50');
    }
  }
  if(i===7 || i===8){
    belt(0,0,41);
    if(done<fills.length && s.index===i) block(4+29*p,2,5,6,6,1,paper);
    if(i===7){
      for(const b of [-1,11]) block(23,b,4,4,3,13,steel);
      block(22,-1,17,6,15,2,brass);
      block(22,2,9+(done<fills.length && s.index===i?4*Math.cos(p*2*Math.PI):4),6,8,3,ink);
      for(let k=0;k<Math.min(12,done);k++) block(36,1,5+k*.8,7,8,.9,paper);
    }else{
      block(-2,-7,6,46,2,25,ink);
      const bars=Market.candles(fills.slice(0,done),s.parameters.timeframe).slice(-8);
      if(bars.length){
        const lo=Math.min(...fills.map(f=>f.price)),hi=Math.max(...fills.map(f=>f.price));
        const height=v=>8+19*(v-lo)/Math.max(1,hi-lo);
        bars.forEach((bar,k)=>{
          const color=bar.close>=bar.open?'#9cdbac':'#f59d78';
          block(1+k*5,-4,height(bar.low),.8,1,Math.max(1,height(bar.high)-height(bar.low)),color);
          block(k*5,-4,height(Math.min(bar.open,bar.close)),3,1,Math.max(1.5,Math.abs(height(bar.close)-height(bar.open))),color);
        });
      }
    }
  }
  if(i===10 || i===11){
    block(-2,0,0,43,12,3,steel);
    if(fills.length && s.index>=i){
      const progress=i===10?0:smooth(clamp(time/2.2));
      pipe(4+34*progress,3,4,2.8,3,brass);
      block(35-32*progress,7,4,6,5,1.5,paper);
    }
  }
};
