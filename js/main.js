(function () {
  const {get}=UI;
  const canvas=get('city');
  const ctx=canvas.getContext('2d');
  const camera={zoom:1,offsetX:0,offsetY:0,width:0,height:0,targets:[]};
  let drag;
  let panX=0,panY=0;
  let previous=performance.now();

  function zoom(factor) {
    camera.zoom=Math.max(.65,Math.min(3.5,camera.zoom*factor));
  }

  function overview() {
    camera.zoom=1;
    panX=0;
    panY=0;
    get('follow').checked=false;
  }

  get('zoom-in').onclick=()=>zoom(1.25);
  get('zoom-out').onclick=()=>zoom(.8);
  get('overview').onclick=overview;
  canvas.addEventListener('dblclick',overview);
  canvas.addEventListener('wheel',event=>{
    event.preventDefault();
    zoom(Math.exp(-event.deltaY/550));
  },{passive:false});
  canvas.addEventListener('pointerdown',event=>{
    if(drag) return;
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,panX,panY,moved:false};
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove',event=>{
    if(event.pointerId!==drag?.id) return;
    const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
    if(Math.hypot(dx,dy)>5) drag.moved=true;
    if(!drag.moved) return;
    if(get('follow').checked){
      const bounds=camera.free;
      if(bounds){
        camera.zoom=camera.scale/bounds.fit;
        drag.panX=camera.offsetX-bounds.x+bounds.center.x*camera.scale;
        drag.panY=camera.offsetY-bounds.y+bounds.center.y*camera.scale;
      }
      get('follow').checked=false;
    }
    panX=drag.panX+dx;
    panY=drag.panY+dy;
  });
  canvas.addEventListener('pointerup',event=>{
    if(event.pointerId!==drag?.id) return;
    if(!drag.moved){
      const hit=camera.targets.find(r=>event.clientX>=r.x&&event.clientX<=r.x+r.w&&event.clientY>=r.y&&event.clientY<=r.y+r.h);
      if(hit?.lot){
        document.querySelector('.queue button[data-lot="'+hit.lot+'"]')?.click();
      }else if(hit){ UI.inspect(hit.index); get('panel').open=true; }
    }
    drag=null;
  });
  canvas.addEventListener('pointercancel',()=>{drag=null;});

  function frame(now) {
    requestAnimationFrame(frame);
    const dt=Math.min(.064,(now-previous)/1000);
    previous=now;
    Sim.tick(dt*Number(get('speed').value));
    UI.update();
    const width=canvas.clientWidth,height=canvas.clientHeight,dpr=devicePixelRatio;
    if(canvas.width!==Math.round(width*dpr)||canvas.height!==Math.round(height*dpr)){
      canvas.width=Math.round(width*dpr);
      canvas.height=Math.round(height*dpr);
    }
    const narrow=width<=740&&height>540;
    const panel=get('panel').getBoundingClientRect();
    const drawWidth=narrow||!get('panel').open?width:Math.max(250,panel.left-8);
    const top=get('map-tools').getBoundingClientRect().bottom+12;
    const bottom=narrow?Math.max(top+100,panel.top-8):height-72;
    const following=get('follow').checked;
    const fit=Math.min(drawWidth/39500,(bottom-top)/20500);
    const scale=(following?Math.max(.069,fit*3.9):fit)*camera.zoom;
    const center=Iso.project(350,338,0);
    camera.free={fit,x:drawWidth/2,y:(top+bottom)/2,center};
    const car=World.route.at(Sim.state.distance);
    const station=World.stations[UI.selected];
    const location=UI.browsing && station ? station : car;
    // Frame the ticket and its destination together as the learner enters the harbor.
    const lead = !UI.browsing && Sim.state.index < 0 ? (1 - Sim.state.distance / World.route.cum[1]) : 0;
    const focus=following?Iso.project(location.x-14+lead*(narrow?35:58),location.y-30+lead*8,6):center;
    const targetX=drawWidth/2-focus.x*scale+(following?0:panX);
    const targetY=(top+bottom)/2-focus.y*scale+(following?0:panY);
    const reduced=get('reduced').checked;
    const ease=!reduced && following && camera.width?1-Math.pow(.004,dt):1;
    camera.offsetX+=(targetX-camera.offsetX)*ease;
    camera.offsetY+=(targetY-camera.offsetY)*ease;
    Object.assign(camera,{width,height,dpr,scale,reduced});
    Render.draw(ctx,camera,get('labels').checked,UI.selected);
  }
  requestAnimationFrame(frame);
})();
