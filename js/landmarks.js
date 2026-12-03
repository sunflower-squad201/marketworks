// Each station is assembled in local coordinates, back to front.
window.drawLandmark = function (ctx, station, i, state) {
  const x = station.x - 62, y = station.y - 78;
  const stone = '#e2d8b9', slate = '#416272', copper = '#bb684c', glass = '#80b7bd';
  const block = (a,b,w,d,h,color,z=0,windows) =>
    Iso.box(ctx,{x:x+a,y:y+b,w,d,h,z,color,windows});
  const drum = (a,b,r,h,color,z=0) =>
    Iso.cylinder(ctx,{x:x+a,y:y+b,r,h,z,color,ring:.65});
  const roof = (a,b,w,d,z,h,color) =>
    Iso.gableRoof(ctx,{x:x+a,y:y+b,w,d,z,h,color});
  const windows = {cols:6,rows:2,color:'#1e4858',dark:'#9dd1d0'};
  block(-5,-5,82,64,2,'#d4c9af');
  // Stone joints, drainage grates and dock markings give the pads a common scale.
  for(let k=0;k<7;k++) block(2+k*10,45,.55,12,.15,'#a8a593',2);
  for(let k=0;k<6;k++) block(60+k*2,49,.9,6,.4,'#747b77',2.2);
  switch(i) {
    case 0: // Open stalls, striped awnings, produce and share certificates
      for(const [a,b,c] of [[0,0,'#247575'],[35,0,'#d57142'],[8,30,'#c4493b']]){
        for(const dx of [0,24]) for(const dy of [0,14]) block(a+dx,b+dy,2,2,20,slate);
        for(let k=0;k<6;k++) roof(a-2+k*5,b-2,5,20,19,6,k%2?stone:c);
        block(a,b+16,27,7,7,'#9d6744');
        for(let k=0;k<4;k++) block(a+2+k*6,b+17,4,4,4,k%2?'#edaf39':'#ab5039',7);
      }
      break;
    case 1: case 9: // Stepped offices and glazed galleries
      block(0,0,46,31,45,station.color,2,windows);
      block(4,3,36,24,20,glass,47,windows);
      block(6,5,30,20,3,slate,67);
      block(22,28,42,23,20,stone,2,windows);
      roof(20,26,46,26,22,8,slate);
      break;
    case 2: case 5: // Inspection gates and dispatch gantry
      block(2,4,25,27,25,stone,2,windows);
      roof(0,2,29,31,27,8,copper);
      for(const b of [8,42]) block(48,b,5,5,34,slate);
      block(47,7,8,43,5,'#e6a943',34);
      block(44,42,11,4,6,state.index>=i?'#4f9a70':'#ca6145',23);
      break;
    case 3: { // Stock stacks shrink as their resting lots are consumed
      const book=state.book||[];
      for(let k=0;k<8;k++){
        const lot=book[k];
        const count=lot?Math.ceil(lot.qty/3):2;
        const a=(k%4)*18,b=Math.floor(k/4)*23;
        block(a,b,16,18,2,'#785e48');
        for(let n=0;n<Math.min(9,count);n++) block(a,b,15,17,4,k%2?copper:glass,2+n*4.4);
      }
      break;
    }
    case 4:
      for(let k=0;k<4;k++) block(k*4,k*3,48-k*8,37-k*6,17,k%2?glass:slate,2+k*17,windows);
      drum(23,18,5,22,copper,70);
      break;
    case 6: case 10: // Colonnaded exchange and clearing hall
      block(0,0,65,30,33,stone,3,windows);
      for(let k=0;k<5;k++) block(4+k*12,30,9,1,15,'#576969',5);
      for(let k=0;k<6;k++){drum(5+k*11,40,3,28,stone,6);drum(5+k*11,40,4,3,slate,3);}
      for(let k=0;k<6;k++) drum(5+k*11,40,4,2,stone,32);
      block(-2,-2,69,49,4,stone,34);
      const tile=i===6?'#487e78':slate;
      roof(-3,-3,71,51,38,15,tile);
      for(let seam=1;seam<9;seam++) roof(-3+seam*8,-3,.8,51,38.4,15,Iso.shade(tile,1.12));
      block(0,20,65,2,1.8,'#96a99b',53);
      for(let k=0;k<3;k++) block(0,46+k*3,65,4,6-k*2,stone);
      break;
    case 7: case 8:
      block(0,0,61,37,23,'#ba795c',2,windows);
      for(let k=0;k<3;k++) roof(k*20,0,20,37,25,13,'#6c8b93');
      for(let k=0;k<2;k++){drum(57,8+k*16,4,46,copper,3);drum(57,8+k*16,5,4,stone,47);}
      for(let k=0;k<3;k++) block(2+k*19,37,15,2,14,slate,2);
      block(-1,36,63,8,2,'#71969a',17);
      for(let k=0;k<3;k++) block(3+k*27,42,2,2,15,slate,2);
      break;
    case 11:
      block(0,0,57,42,29,slate,2,windows);
      block(-2,-2,61,46,4,stone,31);
      block(20,42,19,4,23,'#183b4c',2);
      block(22,46,15,2,19,'#acaa92',3);
      drum(24,19,13,8,'#a5c3bd',35);
      break;
  }
};
