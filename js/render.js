(function () {
  const {box, ribbon, project, poly, hash2, cylinder} = Iso;
  const objects = [];
  const labels = [];
  const colors = ['#829765','#879e77','#79927a','#6c906e'];

  function ground(ctx, x, y, w, d, color, z = 0) {
    ctx.fillStyle = color;
    poly(ctx, [project(x,y,z), project(x+w,y,z), project(x+w,y+d,z), project(x,y+d,z)]);
  }

  function addBox(x, y, w, d, h, color, z = 0, windows) {
    objects.push({depth:x+y+(w+d)/2, draw:ctx => box(ctx,{x,y,w,d,h,color,z,windows})});
  }

  function tree(x,y,size) {
    objects.push({depth:x+y, draw(ctx) {
      box(ctx,{x:x-1.5,y:y-1.5,w:3,d:3,h:9,color:'#766243'});
      const leaf=colors[Math.floor(hash2(x,y,2)*4)];
      for(const [dx,dy,z,k] of [[-2,-1,10,.85],[2,2,8,.8],[0,0,16,.72]]){
        const center=project(x+dx,y+dy,z+size*.55);
        const r=size*k*28;
        ctx.fillStyle=Iso.shade(leaf,z===16?1.08:.9);
        ctx.beginPath();ctx.ellipse(center.x,center.y,r,r*.85,0,0,Math.PI*2);ctx.fill();
      }
    }});
  }

  for (const [index, station] of World.stations.entries()) {
    const {x,y,color} = station;
    const bx = x-60;
    const by = y-66;
    const height = [25,40,27,22,71,33,52,32,36,44,35,30][index];
    objects.push({depth:x+y-75,draw:ctx=>drawLandmark(ctx,station,index,Sim.state)});
    labels.push({index, x:bx+28,y:by+22,z:height+25});
    // Pavement furniture and lamps repeat across districts to keep their scale consistent.
    addBox(x-40,y+18,27,5,2,'#a4a594');
    addBox(x-34,y+18,2,2,16,'#57665e');
    addBox(x-36,y+16,5,5,3,'#ece1bb',16);
    tree(x+23,y-32,8);
    tree(x+43,y-43,10);
    tree(x-18,y+37,8);
    tree(x+19,y+38,6);
    addBox(x+32,y+31,10,4,4,'#9e7954');
  }
  for(let i=0;i<32;i++){
    const x=50+hash2(i,1,8)*610;
    const y=i%2?67:603;
    tree(x,y,5+hash2(i,2,4)*8);
  }

  // Timber piers, moored boats and cargo cranes along the harbor edge.
  for(const x of [98,295,490]){
    addBox(x,10,30,39,4,'#aa805a');
    for(let j=0;j<5;j++) addBox(x,10+j*7,30,1,1,'#785e4e',4);
    addBox(x+36,3,45,16,5,'#294956');
    addBox(x+38,5,40,12,2,'#ddd0a6',5);
    addBox(x+40,7,12,8,8,'#e8dfca',7);
    addBox(x+53,7,20,8,5,'#bd7056',7);
    addBox(x+10,44,6,6,39,'#c9903d');
    addBox(x+9,20,7,34,4,'#e7ac45',39);
  }
  function draw(ctx, camera, showLabels, selected) {
    const {width,height,dpr,scale,offsetX,offsetY} = camera;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.fillStyle='#73afbd';
    ctx.fillRect(0,0,width,height);
    ctx.setTransform(dpr*scale,0,0,dpr*scale,dpr*offsetX,dpr*offsetY);
    for(let i=0;i<190;i++) {
      const x=-520+hash2(i,7,1)*1600,y=-520+hash2(i,5,1)*1600;
      ground(ctx,x,y,11+hash2(i,4,3)*28,.8,'#9ac8ce',-11);
    }
    ground(ctx,15,36,674,614,'#518a96',-16);
    ground(ctx,18,38,667,606,'#bc9e78',-8);
    ground(ctx,21,41,659,600,'#acb798');

    for(let x=30;x<665;x+=20) {
      for(let y=50;y<635;y+=20) {
        const value=hash2(x,y,5);
        ground(ctx,x,y,20,20,value>0.5?'#aab992':'#a6b68e',0.05);
      }
    }
    for (const {x,y} of World.stations) {
      ctx.fillStyle='#91a084';
      poly(ctx,[[x-64,y-74],[x+11,y-73],[x+24,y-47],[x+29,y-8],[x-44,y-8]].map(([a,b])=>project(a,b,0)));
      ground(ctx,x-55,y-69,79,61,'#899881',.18);
      ground(ctx,x-63,y-69,65,60,'#d8d5b7',.22);
      ground(ctx,x-16,y-21,28,17,'#e4dfc1',.24);
    }
    const route=World.route.pts;
    for (let i=1;i<route.length;i++){
      const a=route[i-1];
      const b=route[i];
      for(const [w,z,color] of [[34,.4,'#d9d8b9'],[23,.5,'#364946'],[2,.6,'#a6ad96']]){
        ctx.fillStyle=color;
        ribbon(ctx,a.x,a.y,b.x,b.y,w,z);
      }
    }
    const s=Sim.state;
    const van=Iso.smoothAt(World.route,s.distance,3);
    const actors=objects.slice();
    for(const [i,st] of World.stations.entries()){
      actors.push({depth:st.x+st.y-35,draw:c=>drawMachinery(c,st,i,s,camera.reduced)});
    }
    // Painted crossings and curbs identify each loading point.
    for(const st of World.stations) {
      for(let stripe=0;stripe<5;stripe++) ground(ctx,st.x-16,st.y-11+stripe*4.5,5,2.1,'#dbcda5',.8);
    }
    const stop=World.stations[selected<0?0:selected];
    ground(ctx,stop.x-66,stop.y-84,86,68,'#e9bd66',.24);
    World.stations.forEach(({x,y,color}, index) => {
      const stride = (camera.reduced?0:s.clock*.48) + index;
      const walkX = x - 15 + Math.sin(stride) * 9;
      const walkY = y - 27;
      actors.push({depth:walkX+walkY,draw(c) {
        box(c,{x:walkX,y:walkY,w:3,d:3,h:5,color:'#384d58'});
        box(c,{x:walkX-.5,y:walkY-.5,w:4,d:4,z:5,h:5,color});
        box(c,{x:walkX+.25,y:walkY+.25,w:2.5,d:2.5,z:10,h:3,color:'#e0b88c'});
      }});
    });
    actors.push({depth:van.x+van.y,draw(c) {
      const color=s.order?.side==='sell'?'#b75249':'#eab050';
      const chassis=(along,len,wid,z,h,paint)=>Iso.orientedBox(c,{
        x:van.x+along*van.dx,y:van.y+along*van.dy,hx:van.dx,hy:van.dy,
        len,wid,z,h,color:paint
      });
      chassis(0,21,12,1,3,'#263438');
      chassis(0,21,12,4,5,color);
      chassis(6,7,10,9,6,'#54848c');
      chassis(6,8,11,15,1.5,'#e6c17f');
      if(s.order){
        const received=s.index===6?Math.floor(s.sceneTime/.8):s.result?.fills.length;
        const pages=s.result?Math.min(received,s.result.fills.length,8):1;
        for(let i=0;i<pages;i++) chassis(-4,10,9,9+i*1.5,1.2,i%2?'#d4e3d6':'#fff2c9');
      }
    }});
    // At the exchange and vault, place both parties alongside the courier.
    const fill=s.result?.fills[Workbench.fillIndex];
    const showMatch=fill && selected===s.index && [6,11].includes(selected) && s.distance===World.route.cum[selected+1];
    const traders=[];
    const exampleTrade = Study.registerTrade;
    if (exampleTrade && selected <= 0 && UI.guideView === 'lesson') {
      const square = World.stations[0];
      const investor = {x:square.x + 8, y:square.y - 9};
      const recipient = exampleTrade.fresh ?
        {x:square.x - 43, y:square.y - 53} : {x:square.x - 42, y:square.y - 23};
      const elapsed = camera.reduced ? 1 : Math.min(1, (performance.now() - exampleTrade.started) / 1050);
      const t = elapsed * elapsed * (3 - 2 * elapsed);
      for (const [from,to,paint,lane] of [[investor,recipient,'#e6a23f',0],[recipient,investor,'#f4efd7',5]]) {
        const x = from.x + (to.x - from.x) * t;
        const y = from.y + (to.y - from.y) * t + lane;
        actors.push({depth:x+y+1,draw:c=>box(c,{x,y,w:6,d:4,h:2,z:7,color:paint})});
      }
      traders.push({...investor,label:'New investor',color:'#21655a'},
        {...recipient,label:exampleTrade.fresh?'Harbor treasury':'Selling owner',color:'#855437'});
    }
    if(showMatch){
      for(const [role,offset,color] of [['Buyer',-1,'#19665a'],['Seller',1,'#af5239']]){
        const x=van.x+offset*19,y=van.y-offset*19;
        const own=(role==='Buyer')===(s.order.side==='buy');
        traders.push({x,y,label:role+' · '+(own?'You':'#'+fill.maker),color});
        actors.push({depth:x+y+1,draw(c){
          box(c,{x:x-2,y:y-2,w:4,d:4,h:6,color:'#233c45'});
          box(c,{x:x-3,y:y-3,w:6,d:6,h:7,z:6,color});
          box(c,{x:x-2,y:y-2,w:4,d:4,h:4,z:13,color:'#d7a885'});
        }});
      }
    }
    const lots=[];
    if(selected===5 && s.index===5 && Workbench.practice){
      const station=World.stations[5];
      const book=Market.quotes(s.book);
      let allocated=Workbench.practice.target-Workbench.practice.remaining;
      (s.order.side==='buy'?book.asks:book.bids).slice(0,3).forEach((lot,k)=>{
        const x=station.x-42+k*24,y=station.y+23-k*7;
        const used=k<Workbench.practice.next;
        const taken=Math.min(allocated,lot.qty);
        allocated-=taken;
        const visible=Math.min(9,Math.ceil((lot.qty-taken)/3));
        actors.push({depth:x+y,draw(c){
          box(c,{x,y,w:16,d:12,h:2,color:'#906f49'});
          for(let j=0;j<visible;j++) box(c,{x,y,w:14,d:10,z:2+j*2.4,h:2,color:k%2?'#a7c7bd':'#c6ac79'});
        }});
        lots.push({lot,x:x+7,y:y+5,z:7+visible*2.4,used});
      });
    }
    actors.sort((a,b)=>a.depth-b.depth).forEach(actor=>actor.draw(ctx));

    ctx.setTransform(dpr,0,0,dpr,0,0);
    camera.targets=[];
    const placed=[];
    for(const {lot,x,y,z,used} of lots){
      const p=project(x,y,z);
      const sx=p.x*scale+offsetX,sy=p.y*scale+offsetY;
      const label='Lot '+lot.id;
      ctx.font='bold 11px system-ui';ctx.textAlign='center';
      const w=ctx.measureText(label).width+12;
      const rect={x:sx-w/2,y:sy-19,w,h:19,lot:lot.id};
      ctx.fillStyle=used?'#828f87':'#285956';
      ctx.fillRect(rect.x,rect.y,w,rect.h);
      ctx.fillStyle='#fff';ctx.fillText(label,sx,sy-6);
      placed.push(rect);camera.targets.push(rect);
    }
    const ordered=[...labels].sort((a,b)=>(b.index===selected)-(a.index===selected));
    for(const label of ordered){
      const st=World.stations[label.index];
      const p=project(label.x,label.y,label.z);
      const x=p.x*scale+offsetX, y=p.y*scale+offsetY;
      if(!showLabels) {
        camera.targets.push({x:x-16,y:y-6,w:32,h:40,index:label.index});
        continue;
      }
      const active=label.index===selected;
      ctx.font=active?'bold 12px system-ui':'11px system-ui';
      const text=st.name;
      const w=ctx.measureText(text).width+16;
      const rect={x:x-w/2,y:y-12,w,h:21,index:label.index};
      if(x<0||x>width||y<0||y>height||placed.some(r=>rect.x<r.x+r.w&&rect.x+w>r.x&&rect.y<r.y+r.h&&rect.y+rect.h>r.y)) continue;
      placed.push(rect);
      camera.targets.push(rect);
      ctx.fillStyle=active?'#254c3e':'#f8f7ef';
      ctx.beginPath();
      ctx.roundRect(rect.x,rect.y,w,21,4);
      ctx.fill();
      ctx.fillStyle=active?'#fff':'#23342c';
      ctx.textAlign='center';
      ctx.fillText(text,x,y+2);
    }
    for(const {x,y,label,color} of traders){
      const point=project(x,y,18);
      const sx=point.x*scale+offsetX,sy=point.y*scale+offsetY;
      ctx.font='bold 11px system-ui';
      const w=ctx.measureText(label).width+12;
      ctx.fillStyle=color;
      ctx.fillRect(sx-w/2,sy-17,w,17);
      ctx.fillStyle='#fff';
      ctx.textAlign='center';
      ctx.fillText(label,sx,sy-5);
    }
    for(const [index,st] of World.stations.entries()){
      const pt=project(st.x-32,st.y-53,14);
      camera.targets.push({index,x:pt.x*scale+offsetX-900*scale,y:pt.y*scale+offsetY-510*scale,w:1800*scale,h:1020*scale});
    }
    if(s.order) {
      const p=project(van.x,van.y,18);
      const x=p.x*scale+offsetX,y=p.y*scale+offsetY;
      const count=s.index===6?s.result.fills.slice(0,Math.floor(s.sceneTime/.8)).reduce((total,f)=>total+f.qty,0):
        s.result?s.order.qty-s.result.remaining:s.order.qty;
      const caption=s.finished?'SETTLED  '+s.account.units+' HBR':
        s.result?'FILLED  '+count+' / '+s.order.qty:
        s.order.side.toUpperCase()+'  '+count+' HBR';
      ctx.textAlign='center';
      ctx.font='bold 10px system-ui';
      const w=ctx.measureText(caption).width+10;
      ctx.fillStyle='#23342c';
      ctx.fillRect(x-w/2,y-12,w,15);
      ctx.fillStyle='#fff';
      ctx.fillText(caption,x,y-1);
    }
  }

  window.Render={draw};
})();
