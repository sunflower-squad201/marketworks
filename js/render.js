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
      cylinder(ctx,{x,y,z:7,r:size,h:size*1.7,color:colors[Math.floor(hash2(x,y,2)*4)],sides:7});
    }});
  }

  for (const [index, station] of World.stations.entries()) {
    const {x,y,color} = station;
    const bx = x-60;
    const by = y-66;
    const height = [25,40,27,22,71,33,52,32,36,44,35,30][index];
    addBox(bx,by,58,42,height,color,3,{cols:5,rows:Math.max(1,Math.floor(height/16)),color:'#293e40'});
    addBox(bx-2,by-2,62,46,3,'#e8dfb4',height+3);
    addBox(bx+10,by+7,31,22,8,Iso.shade(color,0.82),height+6);
    if (index === 4 || index === 6) {
      addBox(bx+18,by+12,16,13,19,color,height+14);
      addBox(bx+24,by+17,3,3,15,'#425d52',height+33);
    }
    if (index === 3 || index === 8) {
      for(let i=0;i<3;i++){
        addBox(bx+4+i*17,by+44,13,9,10,i%2?'#d5ac5e':'#a76a4c');
      }
    }
    if (index === 0) {
      for(let i=0;i<3;i++) addBox(bx+3+i*19,by+44,15,11,8,['#dd9e48','#bb5347','#78a18e'][i]);
    }
    labels.push({index, x:bx+28,y:by+22,z:height+25});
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

  function draw(ctx, camera, showLabels, selected) {
    const {width,height,dpr,scale,offsetX,offsetY} = camera;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.fillStyle='#deded0';
    ctx.fillRect(0,0,width,height);
    ctx.setTransform(dpr*scale,0,0,dpr*scale,dpr*offsetX,dpr*offsetY);
    ground(ctx,21,41,659,600,'#8c9575',-11);
    ground(ctx,21,41,659,600,'#acb798');

    for(let x=30;x<665;x+=20) {
      for(let y=50;y<635;y+=20) {
        const value=hash2(x,y,5);
        ground(ctx,x,y,20,20,value>0.5?'#b4bf9f':'#a8b597',0.05);
      }
    }
    for (const {x,y} of World.stations) {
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
    const van=World.route.at(s.distance);
    const actors=objects.slice();
    World.stations.forEach(({x,y,color}, index) => {
      const stride = s.distance / 13 + index;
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
      box(c,{x:van.x-8,y:van.y-5,w:16,d:10,h:3,color:'#252f2f'});
      box(c,{x:van.x-8,y:van.y-5,w:16,d:10,z:3,h:7,color});
      box(c,{x:van.x+2,y:van.y-4,w:5,d:8,z:10,h:3,color:'#e6e6c6'});
    }});
    actors.sort((a,b)=>a.depth-b.depth).forEach(actor=>actor.draw(ctx));

    ctx.setTransform(dpr,0,0,dpr,0,0);
    camera.targets=[];
    const placed=[];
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
    if(s.order) {
      const p=project(van.x,van.y,18);
      const x=p.x*scale+offsetX,y=p.y*scale+offsetY;
      const caption=s.order.side.toUpperCase()+' '+s.order.qty+' HBR';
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
