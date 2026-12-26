const Sound={c:null,muted:false,
 start(){if(this.c){this.c.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=this.c=new A();
  this.out=c.createGain();this.out.gain.value=this.muted?0:1;this.out.connect(c.destination);
  this.buf=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=this.buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  this.rain=this.noise(1400,.05,true);this.radio=c.createGain();this.radio.gain.value=0;this.radio.connect(this.out);
  [110,165,220.7].forEach(f=>{const o=c.createOscillator();o.frequency.value=f;o.connect(this.radio);o.start()})},
 noise(f,v,loop,len=.08){if(!this.c)return;const c=this.c,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=this.buf;s.loop=!!loop;b.type=loop?'lowpass':'bandpass';b.frequency.value=f;g.gain.value=v;s.connect(b).connect(g).connect(this.out);s.start(0,Math.random());if(!loop){g.gain.exponentialRampToValueAtTime(.001,c.currentTime+len);s.stop(c.currentTime+len)}return g},
 tone(f,delay,len,v=.1){if(!this.c)return;const t=this.c.currentTime+delay,o=this.c.createOscillator(),g=this.c.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(this.out);o.start(t);o.stop(t+len)},
 click(){this.tone(1800,0,.05);this.noise(3000,.2)},scrub(){this.noise(900,.15)},sizzle(){this.noise(6000,.12,false,.15)},
 chime(){[392,494,587,784].forEach((f,i)=>this.tone(f,i*.13,.9))},
 mute(m){this.muted=m;if(this.out)this.out.gain.value=m?0:1},
 mood(dim,radio){if(this.rain)this.rain.gain.value=dim?.025:.05;if(this.radio)this.radio.gain.value=radio?.006:0}};
