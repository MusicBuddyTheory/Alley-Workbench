const R={INK:'#1b1d22',SCREWS:[[160,75],[480,75],[160,305],[480,305]],
 rnd(n){const x=Math.sin(n*91.7)*43758.5;return x-Math.floor(x)},
 line(c,pts,fill,close=true){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));if(close)c.closePath();if(fill){c.fillStyle=fill;c.fill()}
  c.strokeStyle=this.INK;for(let k=0;k<2;k++){c.lineWidth=k?1:2.5;c.beginPath();const n=close?pts.length:pts.length-1;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%pts.length],j=(this.rnd(a[0]+a[1]*3+k)-.5)*7;c.moveTo(...a);c.quadraticCurveTo((a[0]+b[0])/2+j,(a[1]+b[1])/2-j,...b)}c.stroke()}},
 box(c,x,y,w,h,f){this.line(c,[[x+5,y],[x+w-3,y+2],[x+w,y+h-5],[x+w-6,y+h],[x+2,y+h-2],[x,y+6]],f)},
 dot(c,x,y,r,f,stroke=true){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=f;c.fill();if(stroke){c.lineWidth=2;c.strokeStyle=this.INK;c.stroke()}},
 text(c,t,x,y,s=16,col='#1b1d22'){c.fillStyle=col;c.font=`${s}px "Bradley Hand","Segoe Print",cursive`;c.textAlign='center';c.fillText(t,x,y)},
 screw(c,x,y,turn){this.dot(c,x,y,13,'#b9b4a6');const a=turn*12;this.line(c,[[x-8*Math.cos(a),y-8*Math.sin(a)],[x+8*Math.cos(a),y+8*Math.sin(a)]],null,false)},
 part(c,x,y,t){if(t==='cap'){this.box(c,x-13,y-20,26,40,'#4f6f8f');this.box(c,x-13,y-20,26,9,'#c9c4b6')}else if(t==='fuse'){this.box(c,x-28,y-9,56,18,'#d8d2bd');this.box(c,x-28,y-9,12,18,'#b98f45');this.box(c,x+16,y-9,12,18,'#b98f45')}else if(t==='belt'){c.lineWidth=7;c.strokeStyle=this.INK;c.beginPath();c.ellipse(x,y,42,18,0,0,7);c.stroke()}else{this.box(c,x-35,y-12,70,24,'#c98b45');for(let i=-25;i<30;i+=10)this.line(c,[[x+i,y-9],[x+i,y+9]],null,false)}this.text(c,t,x,y+34,13)},
 mat(c,up){const g=c.createRadialGradient(320,170,40,320,190,up.lamp?480:370);g.addColorStop(0,up.lamp?'#b9a66c':'#8fa085');g.addColorStop(1,'#343b54');c.fillStyle=g;c.fillRect(-900,-600,2500,1700);
  c.strokeStyle='#f2eadc22';c.lineWidth=1;for(let x=0;x<=640;x+=40){c.beginPath();c.moveTo(x,0);c.lineTo(x+2,440);c.stroke()}
  c.strokeStyle='#6b492855';c.lineWidth=5;c.beginPath();c.arc(575,335,36,.4,5.9);c.stroke();
  for(let i=0;i<700;i++)this.dot(c,this.rnd(i)*640,this.rnd(i+999)*440,this.rnd(i+5)*1.3,i%2?'#fff2':'#0002',false);
  for(let i=0;i<14;i++)this.line(c,[[10+i*9,435],[45+i*9,400]],null,false)},
 device(c,j,d){const lit=d.on,t=performance.now();this.box(c,135,50,370,280,'#1b1d2255');this.box(c,125,40,390,295,j.color);this.box(c,150,65,340,245,'#587765');
  for(let i=0;i<9;i++)this.line(c,[[165+i*35,75],[165+i*35,90+this.rnd(i)*40],[185+i*33,115+this.rnd(i+2)*40]],null,false);
  this.box(c,180,110,130,85,lit?'#e9d58a':'#77877a');
  if(j.id==='walk'){this.dot(c,215,240,28,'#d8d2bd');this.dot(c,390,240,28,'#d8d2bd');this.box(c,275,195,50,35,'#b9b4a6')}
  if(j.id==='calc')for(let i=0;i<12;i++)this.box(c,200+(i%4)*55,205+(i/4|0)*30,40,22,'#d8d2bd');
  if(lit){if(j.id==='walk')for(let i=0;i<7;i++)this.box(c,190+i*16,180-35-30*Math.sin(t/150+i),10,35+30*Math.sin(t/150+i),'#d99a3d');else this.text(c,j.id==='calc'?'1,984':j.id==='brick'?'HI 09120':'⚾ 3–2',245,160+Math.sin(t/300)*3,24);this.dot(c,465,90,9,'#e8773d')}
  d.s.forEach((v,i)=>{const[x,y]=j.s[i];if(v>0&&v<1){const g=c.createRadialGradient(x,y,2,x,y,35);g.addColorStop(0,'#ffb347cc');g.addColorStop(1,'#ffb34700');c.fillStyle=g;c.fillRect(x-35,y-35,70,70);for(let k=0;k<4;k++){const q=(t/900+k/4)%1;this.dot(c,x+Math.sin(q*8+k)*7,y-q*55,3+q*6,`rgba(230,225,215,${.5-q*.5})`,false)}}
   this.dot(c,x,y,14,v>=1?'#dfe5e4':'#8b7b62');if(v<1)this.line(c,[[x-11,y-5],[x,y+2],[x-2,y+4],[x+11,y+8]],null,false);else this.dot(c,x-4,y-4,4,'#fff',false)});
  d.p.forEach((v,i)=>{const[x,y,n]=j.p[i];if(v)this.part(c,x,y,n);else{c.setLineDash([5,5]);this.box(c,x-32,y-24,64,48,'#40282888');c.setLineDash([]);this.text(c,'bad '+n,x,y+5,14,'#f2eadc')}});
  d.g.forEach(a=>a.forEach(([x,y,v],i)=>{if(v>0){c.globalAlpha=v*.9;this.dot(c,x+this.rnd(i)*4,y+this.rnd(i+9)*4,8,i%3?'#56766a':'#6a5137',false);c.globalAlpha=1}}))},
 cover(c,j){this.box(c,125,40,390,295,j.color);this.box(c,185,100,190,120,'#77877a');this.dot(c,440,230,28,'#d8d2bd');this.text(c,j.name,320,280,22,'#f2eadc')},
 window(c,t,S){const w=200,h=130;c.fillStyle='#232c48';c.fillRect(0,0,w,h);c.fillStyle='#343b54';c.fillRect(15,30,70,100);
  const lamp=S.done>2?'#f0b857':'#a8874f';this.line(c,[[160,130],[158,35],[140,32]],null,false);this.dot(c,140,38,8,lamp);
  this.line(c,[[0,0],[200,0],[195,24],[160,18],[120,27],[80,18],[40,27],[0,19]],'#a8503f');
  this.box(c,32,55,30,36,S.done>4?'#d99a3d':'#1d2438');
  if(S.done){this.box(c,151,70,20,16,'#f2eadc')}
  if(S.done>1){this.dot(c,105,112,14,'#1b1d22');this.dot(c,118,98,9,'#1b1d22');this.line(c,[[111,92],[113,82],[118,91],[125,83],[125,95]],'#1b1d22')}
  if(S.up.bulbs)for(let i=0;i<8;i++)this.dot(c,12+i*25,30+(i%2)*5,4,'#ffd27a');
  if(S.up.fern){for(let i=0;i<7;i++)this.line(c,[[28,115],[8+i*7,85+Math.abs(i-3)*5]],null,false);this.box(c,18,112,24,18,'#9a6248')}
  if(S.up.radio)this.box(c,55,108,32,18,'#7d9b84');
  c.strokeStyle='#cdd8e877';c.lineWidth=1;for(let i=0;i<38;i++){const x=this.rnd(i)*220,y=(this.rnd(i+50)*130+t/5)%140;c.beginPath();c.moveTo(x,y);c.lineTo(x-3,y+10);c.stroke()}}};
