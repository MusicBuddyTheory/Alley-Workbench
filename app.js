const $=s=>document.querySelector(s),S=Store.load(),mat=$('#mat'),X=mat.getContext('2d'),W=$('#window').getContext('2d');
const TOOLS=['Screwdriver','Swab / Brush','Soldering Iron','Parts Tray','Power Test'],ptr=new Map();
const ICONS=['M5 27l12-12M15 13l8-9 5 5-9 8z','M5 28l13-13M15 11l6 6 7-7-6-6zM20 9l4 4','M4 29l5-6M8 21l4 4 12-12-4-4zM22 11l6-7','M4 13l3 15h18l3-15zM3 13h26M12 13v15M20 13v15','M16 3v12M9 8a11 11 0 1 0 14 0'];
let tool=0,view={z:1,x:0,y:0},fit={},drag=null,pinch=null,specks=[],tick=0,lastTap=0,toastT;
if(!S.job)S.job=newJob(S.done);Sound.muted=S.mute;
const job=()=>JOBS.find(j=>j.id===S.job.id),save=()=>Store.save(S);
function phase(){const d=S.job;if(d.on)return'done';if(d.screws.some(v=>v<1))return'open';if(d.g.some(a=>a.some(q=>q[2]>0))||d.s.some(v=>v<1)||d.p.includes(false))return'fix';return d.seat.some(v=>v<1)?'close':'test'}
const HINT={open:'Hold the Screwdriver on each corner screw.',fix:'Clean the grime, solder dull joints, drag in new parts.',close:'Cover’s back on. Seat the four screws.',test:'Pick Power Test, then tap the device.'};
function toast(t,ms=3500){clearTimeout(toastT);$('#toast').textContent=t;if(ms)toastT=setTimeout(()=>$('#toast').textContent='',ms)}
function ui(){const j=job(),d=S.job,ph=phase(),li=(t,ok)=>`<li class="${ok?'ok':''}">${t}</li>`;
 $('#ticket').innerHTML=`<h2>${j.name}</h2><p>${j.who}</p><p><i>${d.on?j.thanks:j.note}</i></p><ul>${li('Open the case',d.screws.every(v=>v>=1))}${j.gl.map((n,i)=>li(n,d.g[i].every(q=>q[2]<=0))).join('')}${d.s.map((v,i)=>li('Cracked joint '+(i+1),v>=1)).join('')}${d.p.map((v,i)=>li('New '+j.p[i][2],v)).join('')}${li('Close up and test',d.on)}</ul>${d.on?'<button id="next">Take next ticket</button>':''}`;
 if(d.on)$('#next').onclick=()=>{S.job=newJob(S.done);view={z:1,x:0,y:0};save();ui();toast(HINT.open)};
 $('#stats').textContent=`$${S.cash}, ${S.done} fixed`;$('#mute').textContent=S.mute?'Sound off':'Sound on';
 $('#beat').textContent=BEATS[Math.min(S.done,BEATS.length-1)];
 [...$('#tools').children].forEach((b,i)=>{b.classList.toggle('on',i===tool);b.setAttribute('aria-pressed',i===tool)});
 $('#shop').innerHTML=UPGRADES.map(([k,n,c,t])=>`<button data-k="${k}" ${S.up[k]||S.cash<c?'disabled':''}><b>${n}</b> ${S.up[k]?'(yours)':'$'+c}<br>${t}</button>`).join('');Sound.mood(S.dim,S.up.radio)}
TOOLS.forEach((n,i)=>{const b=document.createElement('button');b.innerHTML=`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${ICONS[i]}"/></svg><span>${n}</span>`;b.onclick=()=>{tool=i;ui();toast(HINT[phase()]||job().thanks)};$('#tools').append(b)});
$('#shop').onclick=e=>{const b=e.target.closest('button');if(!b)return;const u=UPGRADES.find(u=>u[0]===b.dataset.k);if(S.cash>=u[2]&&!S.up[u[0]]){S.cash-=u[2];S.up[u[0]]=true;Sound.chime();save();ui()}};
$('#shopBtn').onclick=()=>$('#shop').hidden=!$('#shop').hidden;
$('#mute').onclick=()=>{S.mute=!S.mute;Sound.mute(S.mute);save();ui()};
$('#lamp').onclick=()=>{S.dim=!S.dim;save();ui()};
addEventListener('pointerdown',()=>{Sound.start();Sound.mood(S.dim,S.up.radio)});
// screen -> device coordinates
function at(e){const r=mat.getBoundingClientRect();return{sx:e.clientX-r.left,sy:e.clientY-r.top,x:(e.clientX-r.left-fit.x)/fit.s,y:(e.clientY-r.top-fit.y)/fit.s}}
const near=(p,x,y,r)=>Math.hypot(p.x-x,p.y-y)<r;
mat.onpointerdown=e=>{mat.setPointerCapture(e.pointerId);const p=at(e);ptr.set(e.pointerId,p);
 if(ptr.size===2){const[a,b]=[...ptr.values()];pinch={d:Math.hypot(a.sx-b.sx,a.sy-b.sy)||1,z:view.z,mx:(a.sx+b.sx)/2,my:(a.sy+b.sy)/2,x:view.x,y:view.y};drag=null;return}
 const ph=phase(),d=S.job,j=job();
 if(tool===3&&ph==='fix'){const i=d.p.findIndex((v,i)=>!v&&near(p,230+i*110,390,50));if(i>=0)drag={i,x:p.x,y:p.y}}
 if(tool===4&&near(p,320,190,220)){if(ph==='test'){d.on=true;S.done++;S.cash+=j.pay;S.log.push({id:j.id,at:Date.now()});Sound.chime();toast(j.thanks,6000);save();ui()}else toast(HINT[ph]||'Already running.')}
 const now=Date.now(),busy=d.screws.some((v,i)=>near(p,...R.SCREWS[i],35));
 if(now-lastTap<300&&!busy&&!drag){view=view.z>1?{z:1,x:0,y:0}:{z:1.8,x:(320-p.x)*fit.s*1.8/view.z,y:(220-p.y)*fit.s*1.8/view.z}}lastTap=now};
mat.onpointermove=e=>{if(!ptr.has(e.pointerId))return;const p=at(e),old=ptr.get(e.pointerId);ptr.set(e.pointerId,p);
 if(pinch&&ptr.size===2){const[a,b]=[...ptr.values()];view.z=Math.max(1,Math.min(2.6,pinch.z*Math.hypot(a.sx-b.sx,a.sy-b.sy)/pinch.d));view.x=clamp(pinch.x+(a.sx+b.sx)/2-pinch.mx);view.y=clamp(pinch.y+(a.sy+b.sy)/2-pinch.my);return}
 if(drag){drag.x=p.x;drag.y=p.y}else if(view.z>1&&tool>2){view.x=clamp(view.x+p.sx-old.sx);view.y=clamp(view.y+p.sy-old.sy)}};
const clamp=v=>Math.max(-500,Math.min(500,v));
mat.onpointerup=mat.onpointercancel=e=>{ptr.delete(e.pointerId);pinch=null;
 if(drag){const[x,y,n]=job().p[drag.i];if(near(drag,x,y,55)){S.job.p[drag.i]=true;Sound.click();toast(n+' snapped in.')}drag=null}save();ui()};
function work(dt){if(ptr.size!==1||pinch)return;const p=[...ptr.values()][0],d=S.job,j=job(),ph=phase();let changed=false,finished=false;
 if(tool===0&&(ph==='open'||ph==='close')){const a=ph==='open'?d.screws:d.seat;R.SCREWS.forEach(([x,y],i)=>{if(a[i]<1&&near(p,x,y,32)){a[i]=Math.min(1,a[i]+dt*1.4);changed=true;if(a[i]===1){finished=true;Sound.click()}}})}
 if(tool===1&&ph==='fix'){const r=S.up.brush?38:22;d.g.forEach(a=>{let hit=false;a.forEach(q=>{if(q[2]>0&&near(p,q[0],q[1],r)){q[2]=Math.max(0,q[2]-dt*(S.up.brush?5:2.6));hit=changed=true;if(Math.random()<.08)specks.push([q[0],q[1],1])}});if(hit&&a.every(q=>q[2]<=0))finished=true});if(changed&&tick%6===0)Sound.scrub()}
 if(tool===2&&ph==='fix')d.s.forEach((v,i)=>{if(v<1&&near(p,...j.s[i],30)){d.s[i]=Math.min(1,v+dt*(S.up.pen?1.1:.55));changed=true;if(tick%8===0)Sound.sizzle();if(d.s[i]===1)finished=true}});
 if(finished||(changed&&tick%15===0))save();if(finished){ui();if(phase()!==ph)toast(HINT[phase()])}}
let last=0;
function frame(t){const dt=Math.min(.05,(t-last)/1000);last=t;tick++;work(dt);
 const r=mat.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,2);if(mat.width!==Math.round(r.width*q)||mat.height!==Math.round(r.height*q)){mat.width=Math.round(r.width*q);mat.height=Math.round(r.height*q)}
 const s=Math.min(r.width/640,r.height/440)*view.z;fit={s,x:(r.width-640*s)/2+view.x,y:(r.height-440*s)/2+view.y};
 X.setTransform(q*s,0,0,q*s,q*fit.x,q*fit.y);R.mat(X,S.up);
 const d=S.job,j=job(),ph=phase();
 if(ph==='fix'||ph==='done')R.device(X,j,d);else R.cover(X,j);
 if(ph==='open'||ph==='close'){const a=ph==='open'?d.screws:d.seat;R.SCREWS.forEach(([x,y],i)=>{if(ph==='open'&&a[i]>=1)return;R.screw(X,x,y,a[i]);X.beginPath();X.arc(x,y,20,-1.57,-1.57+6.283*a[i]);X.lineWidth=5;X.strokeStyle='#f2eadc';X.stroke()})}
 if(ph!=='close'&&ph!=='done'&&ph!=='test'){R.box(X,30,30,70,120,'#9a7b55');d.screws.forEach((v,i)=>{if(v>=1)R.screw(X,52+(i%2)*26,60+(i/2|0)*45,1)})}
 if(ph==='fix')d.p.forEach((v,i)=>{if(!v){const g=drag&&drag.i===i;R.box(X,185+i*110,355,90,75,'#9a7b55');R.part(X,g?drag.x:230+i*110,g?drag.y:385,j.p[i][2])}});
 specks=specks.filter(k=>k[2]>0);specks.forEach(k=>{k[2]-=dt*2;R.dot(X,k[0]+(1-k[2])*18,k[1]-(1-k[2])*22,2,'#1b1d22',false)});
 if(S.up.lamp&&ptr.size){const p=[...ptr.values()][0];X.beginPath();X.arc(p.x,p.y,45,0,7);X.strokeStyle='#b98f45';X.lineWidth=4;X.stroke()}
 if(S.dim){X.setTransform(1,0,0,1,0,0);X.fillStyle='#1d243855';X.fillRect(0,0,mat.width,mat.height)}
 R.window(W,t,S);requestAnimationFrame(frame)}
const iOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
$('#ios').hidden=!(iOS&&!navigator.standalone&&!S.ios);$('#ios button').onclick=()=>{S.ios=true;$('#ios').hidden=true;save()};
addEventListener('pagehide',save);document.addEventListener('visibilitychange',save);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
ui();toast(HINT[phase()]||job().thanks);requestAnimationFrame(frame);
