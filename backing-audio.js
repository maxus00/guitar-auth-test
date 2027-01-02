/* Original generic Web Audio practice accompaniment. Only simple chord tones,
   root/fifth bass and metrical drum-like pulses; no songs, samples or network. */
(function(root){'use strict';
const STYLES=Object.freeze({
 jazz:{hat:.025,kick:.06,snare:.035,bass:.10,chord:.24,wave:'triangle',shape:'soft',strum:.005},
 blues:{hat:.025,kick:.075,snare:.05,bass:.11,chord:.26,wave:'triangle',shape:'pluck',strum:.010},
 pop:{hat:.03,kick:.09,snare:.06,bass:.11,chord:.26,wave:'triangle',shape:'soft',strum:.011},
 rock:{hat:.035,kick:.11,snare:.07,bass:.12,chord:.28,wave:'triangle',shape:'pluck',strum:.009},
 hardrock:{hat:.036,kick:.115,snare:.075,bass:.12,chord:.28,wave:'sawtooth',shape:'pluck',strum:.006},
 metal:{hat:.035,kick:.12,snare:.07,bass:.12,chord:.27,wave:'sawtooth',shape:'pluck',strum:.005},
 alternative:{hat:.027,kick:.08,snare:.055,bass:.10,chord:.27,wave:'triangle',shape:'soft',strum:.012}
});
const instruments=new Set(['Gitara akustyczna','Gitara elektryczna clean','Gitara klasyczna','Fortepian']);
// Original procedural instrument models. No samples, recording or external requests.
// Render at bounded 24 kHz; browser AudioBuffer resampling preserves note frequency.
const MODEL_RATE=24000,MODEL_DURATION=1.41;
const MODELS=Object.freeze({
 steel:Object.freeze({weight:.13,decay:1.55,pluck:.16,excite:.78,body1:195,body2:385,bodyMix:.28}),
 nylon:Object.freeze({weight:.34,decay:1.22,pluck:.33,excite:.34,body1:165,body2:295,bodyMix:.42}),
 clean:Object.freeze({weight:.065,decay:2.20,pluck:.13,excite:.86,pickup:.21,bodyMix:0}),
 keys:Object.freeze({recorded:true,source:'VCSL Kawai CC0'})
});
function seededNoise(seed){let state=seed>>>0||1;return()=>{state^=state<<13;state^=state>>>17;state^=state<<5;return ((state>>>0)/4294967296)*2-1;};}
function bandpass(input,hz,q,rate){
 const out=new Float32Array(input.length),w=2*Math.PI*hz/rate,a=Math.sin(w)/(2*q),a0=1+a,b0=a/a0,b2=-b0,a1=-2*Math.cos(w)/a0,a2=(1-a)/a0;
 let x1=0,x2=0,y1=0,y2=0;
 for(let i=0;i<input.length;i++){const x=input[i],v=b0*x+b2*x2-a1*y1-a2*y2;out[i]=v;x2=x1;x1=x;y2=y1;y1=v;}
 return out;
}
function stringModel(kind,hz,rate,length,noise){
 const m=MODELS[kind],period=rate/hz,w=m.weight*Math.min(1,(220/hz)**2),delay=period-w,N=Math.floor(delay),frac=delay-N,history=N+3,raw=new Float32Array(length+history);
 // Initial triangular displacement of a plucked string plus small, colour-specific excitation noise.
 // The fractional-delay recurrence then propagates the string's vibration.
 let smoothed=0,mean=0;for(let i=0;i<history;i++){const phase=i/(history-1),triangle=phase<m.pluck?phase/m.pluck:(1-phase)/(1-m.pluck);smoothed+=(noise()-smoothed)*m.excite;raw[i]=triangle+(kind==='steel'?.11:kind==='clean'?.075:.035)*smoothed;mean+=raw[i];}
 mean/=history;for(let i=0;i<history;i++)raw[i]-=mean;
 let last=raw[history-N-1]||0,previousInput=last,previousOutput=last;const damp=Math.exp(-1/(hz*m.decay)),allpass=(1-frac)/(1+frac);
 // First-order all-pass fractional delay avoids excessive interpolation loss on high frets.
 for(let k=history;k<raw.length;k++){const input=raw[k-N],tap=frac<.00001?input:allpass*input+previousInput-allpass*previousOutput;previousInput=input;previousOutput=tap;raw[k]=damp*((1-w)*tap+w*last);last=tap;}
 const x=raw.subarray(history),out=new Float32Array(length);
 if(kind==='clean'){
  // Magnetic pickup colour: position-dependent comb; no acoustic body resonance.
  const shift=Math.max(1,Math.round(period*m.pickup));for(let i=0;i<length;i++){const a=x[i],b=i>=shift?x[i-shift]:0;out[i]=a-.80*b;}
 }else{
  const a=bandpass(x,m.body1,1.35,rate),b=bandpass(x,m.body2,1.05,rate);
  for(let i=0;i<length;i++){const time=i/rate,transient=(kind==='steel'?.035:.014)*noise()*Math.exp(-time*(kind==='steel'?90:135));out[i]=(1-m.bodyMix)*x[i]+m.bodyMix*(.64*a[i]+.36*b[i])+transient;}
 }
 return out;
}
// Real isolated Kawai key recordings (VCSL, CC0) from an immutable verified public bank.
const PIANO_BANK_HASH='3e9dadd51d628fbb3ad878593824db80a287575a4132e109f4b30924234d3351';
const PIANO_BANK_FILE='piano-bank-kawai-v1.bin?v=guitar-31.0.12-piano-cc0-TEST';
const PIANO_FRAMES=43200,PIANO_ANCHORS=Object.freeze([[48,130.8124482196708],[52,164.3477830524836],[54,184.76890574693712],[58,233.03786666147894],[60,261.3998265506608],[64,329.89634481408876],[66,370.2276622908261],[70,466.2996568781674],[72,523.2933349199194],[75,622.3370364503832],[78,740.7959841426326],[81,879.8135260161946],[84,1046.4486478598988]].map(x=>Object.freeze(x))),PIANO_BYTES=PIANO_FRAMES*2*PIANO_ANCHORS.length;
const verifiedPianos=new WeakMap();
async function loadPianoBank({signal}={}){
 const here=new URL(root.location.href),url=new URL(PIANO_BANK_FILE,here);
 if(here.origin!=='https://guitar-auth-test.maxus00labs.pl'||here.pathname!=='/'||url.origin!==here.origin||!root.crypto?.subtle||typeof root.fetch!=='function')throw Error('Brak bezpiecznej obsługi lokalnych próbek fortepianu.');
 const response=await root.fetch(url.href,{method:'GET',credentials:'omit',redirect:'error',signal});
 if(!response.ok)throw Error('Brak banku próbek fortepianu.');
 const bytes=await response.arrayBuffer();if(bytes.byteLength!==PIANO_BYTES)throw Error('Niekompletny bank próbek fortepianu.');
 const hash=Array.from(new Uint8Array(await root.crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
 if(hash!==PIANO_BANK_HASH)throw Error('Bank próbek fortepianu nie przeszedł kontroli integralności.');
 if(signal?.aborted)throw Error('Anulowano przygotowanie fortepianu.');
 const handle=Object.freeze({notes:PIANO_ANCHORS.length,source:'VCSL Kawai CC0'});verifiedPianos.set(handle,new DataView(bytes));return handle;
}
function pianoAnchor(hz){
 const midi=69+12*Math.log2(hz/440);if(midi<47.9||midi>83.1)throw Error('Dźwięk poza zakresem banku fortepianu.');
 let n=0;for(let i=1;i<PIANO_ANCHORS.length;i++)if(Math.abs(PIANO_ANCHORS[i][0]-midi)<Math.abs(PIANO_ANCHORS[n][0]-midi))n=i;
 const [anchor,frequency]=PIANO_ANCHORS[n];if(Math.abs(anchor-midi)>2.01)throw Error('Brak odpowiedniego klawisza fortepianu.');return{index:n,midi:anchor,frequency,ratio:hz/frequency};
}
function recordedPiano(bank,hz,rate,length){
 const view=verifiedPianos.get(bank);if(!view)throw Error('Brak zweryfikowanego banku nagrań fortepianu.');
 const {index,ratio}=pianoAnchor(hz),step=ratio*MODEL_RATE/rate,offset=index*PIANO_FRAMES*2,out=new Float32Array(length);
 const maxPos=(length-1)*step;if(maxPos>=PIANO_FRAMES-1)throw Error('Próbka fortepianu jest za krótka.');
 let peak=0;for(let i=0;i<length;i++){const pos=i*step,left=Math.floor(pos),frac=pos-left,a=view.getInt16(offset+left*2,true)/32768,b=view.getInt16(offset+(left+1)*2,true)/32768;
  // Mild linear tail compensation, preserves the real hammer transient and avoids clipping.
  const t=i/rate,x=(a+(b-a)*frac)*(1+.55*(1-Math.exp(-t/.12)));out[i]=x;peak=Math.max(peak,Math.abs(x));}
 if(peak>.94){const gain=.94/peak;for(let i=0;i<length;i++)out[i]*=gain;}
 return out;
}
function renderNote(kind,hz,rate=MODEL_RATE,seconds=MODEL_DURATION,pianoBank=null){
 if(!Object.hasOwn(MODELS,kind)||!Number.isFinite(hz)||hz<80||hz>1200||!Number.isInteger(rate)||rate<12000||rate>32000||!Number.isFinite(seconds)||seconds<=0||seconds>MODEL_DURATION)throw Error('Nieprawidłowy model instrumentu.');
 const length=Math.max(1,Math.ceil(rate*seconds));if(kind==='keys')return recordedPiano(pianoBank,hz,rate,length);
 const noise=seededNoise((Math.round(hz*100)*2654435761)^(kind==='steel'?0x12824:kind==='nylon'?0x65819:kind==='clean'?0x2257b:0x172b1));
 const out=stringModel(kind,hz,rate,length,noise);
 let peak=0;for(const v of out){if(!Number.isFinite(v))throw Error('Nieprawidłowy sygnał modelu.');peak=Math.max(peak,Math.abs(v));}
 if(peak<.00001)throw Error('Model instrumentu jest niesłyszalny.');
 // Stable per-note peak, with a tiny fade-in to remove discontinuity.
 const gain=1.35/peak,ceiling=.94/Math.tanh(1.35);for(let i=0;i<out.length;i++)out[i]=ceiling*Math.tanh(gain*out[i])*Math.min(1,i/(rate*.0025));
 return out;
}
const midiHz=n=>440*Math.pow(2,(n-69)/12);
function plan(raw){
 if(!raw||!Object.hasOwn(STYLES,raw.style)||!instruments.has(raw.instrument)||!Number.isInteger(raw.bpm)||raw.bpm<40||raw.bpm>220||![2,3,4].includes(raw.beats)||![1,2,3,4].includes(raw.sub)||!Array.isArray(raw.chords)||!raw.chords.length||raw.chords.length>16)throw Error('Nieprawidłowy plan podkładu.');
 const steps=raw.beats*raw.sub,strokes=raw.strokes;if(!Array.isArray(strokes)||strokes.length!==steps||strokes.some(s=>typeof s!=='string')||!Array.isArray(raw.accents)||raw.accents.some(a=>!Number.isInteger(a)||a<0||a>=steps))throw Error('Nieprawidłowy rytm podkładu.');
 const chords=raw.chords.map(c=>{if(!c||!Number.isInteger(c.root)||c.root<0||c.root>11||!Array.isArray(c.offsets)||c.offsets.length<2||c.offsets.length>7||c.offsets.some(x=>!Number.isInteger(x)||x<0||x>24))throw Error('Nieprawidłowa harmonia.');return Object.freeze({root:c.root,offsets:Object.freeze(c.offsets.slice(0,4))});});
 return Object.freeze({style:raw.style,instrument:raw.instrument,bpm:raw.bpm,beats:raw.beats,sub:raw.sub,steps,dt:60/raw.bpm/raw.sub,strokes:Object.freeze([...strokes]),accents:Object.freeze([...raw.accents]),chords:Object.freeze(chords)});
}
function chordHit(p,i){
 const sub=i%p.sub,hit=p.strokes[i]!=='–'&&p.strokes[i]!=='-'&&p.strokes[i]!=='';
 return i===0||(hit&&(p.sub<=2||sub===0||p.accents.includes(i)));
}
function events(p,index){
 const i=index%p.steps,bar=Math.floor(index/p.steps)%p.chords.length,beat=Math.floor(i/p.sub),sub=i%p.sub,c=p.chords[bar],s=STYLES[p.style],out=[];const root=36+c.root;
 // Purely metrical drills: no melodic line, no borrowed fills or recognizable phrases.
 if(sub===0||p.sub>1&&sub===p.sub-1)out.push({kind:'hat',gain:s.hat*(p.accents.includes(i)?1.15:1)});
 if(sub===0){if(beat===0||p.beats===4&&beat===2)out.push({kind:'kick',gain:s.kick});if(beat===p.beats-1||p.beats===4&&beat===1)out.push({kind:'snare',gain:s.snare});out.push({kind:'bass',hz:midiHz(root+(beat%2&&p.beats!==3?7:0)),gain:s.bass,duration:Math.min(.24,p.dt*p.sub*.8),wave:'triangle'});}
 if(chordHit(p,i)){
  // Release ends just before the next permitted harmonic attack, including the next bar.
  // This preserves the entire selected chord, with a much longer audible sustain on sparse rhythms.
  let stepsToNext=1;while(stepsToNext<p.steps&&!chordHit(p,(i+stepsToNext)%p.steps))stepsToNext++;
  const span=Math.min(1.40,stepsToNext*p.dt*.96);
  const wave=p.instrument==='Fortepian'?'sine':'triangle';
  const timbre={'Gitara akustyczna':'steel','Gitara elektryczna clean':'clean','Gitara klasyczna':'nylon','Fortepian':'keys'}[p.instrument];
  const shape=p.instrument==='Fortepian'?'soft':s.shape;
  // A subtle spread, never a tune. Last note retains at least 75% of a harmonic span.
  const spread=Math.min(s.strum,span*.24/Math.max(1,c.offsets.length-1));
  for(let n=0;n<c.offsets.length;n++){const delay=n*spread;out.push({kind:'chord',hz:midiHz(48+c.root+c.offsets[n]),gain:s.chord/c.offsets.length,duration:span-delay,wave,shape,timbre,delay});}
 }
 return out;
}
// Shared bounded ADSR-like envelope; explicit numerical points make levels testable.
function envelope(ev,duration){
 if(ev.kind==='chord'&&ev.timbre==='keys'){const attack=Math.min(.004,duration*.20),release=Math.min(.13,duration*.32);return {attack,decayEnd:attack,sustain:ev.gain,releaseStart:duration-release};}
 const shaped=ev.kind==='chord';
 const attack=shaped?Math.min(duration*.20,ev.shape==='soft'?.024:.009):.004;
 const release=Math.min(duration*.32,ev.kind==='chord'?(ev.shape==='soft'?.19:.13):.080);
 const decayEnd=Math.min(duration-release,attack+Math.min(.065,duration*.20));
 return shaped?{attack,decayEnd,sustain:ev.gain*(ev.shape==='soft'?.70:.62),releaseStart:duration-release}:{attack,decayEnd:attack,sustain:ev.gain,releaseStart:attack};
}
function create(ctx,destination,raw,{pianoBank=null,onError=()=>{},isAllowed=()=>true,setTimer=root.setInterval.bind(root),clearTimer=root.clearInterval.bind(root)}={}){
 const p=plan(raw),bus=ctx.createGain(),nodes=new Set(),noteBuffers=new Map();bus.gain.value=.55;bus.connect(destination);let running=false,started=false,timer=null,next=0,index=0,startTime=null;let seed=0x5bc117;
 const noise=ctx.createBuffer(1,Math.max(1,Math.floor(ctx.sampleRate*.16)),ctx.sampleRate),samples=noise.getChannelData(0);for(let i=0;i<samples.length;i++){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;samples[i]=((seed>>>0)/4294967296)*2-1;}
 const stop=()=>{running=false;if(timer!==null){clearTimer(timer);timer=null;}try{bus.gain.cancelScheduledValues(ctx.currentTime);bus.gain.setValueAtTime(0,ctx.currentTime);bus.disconnect();}catch{}for(const v of [...nodes]){try{v.source.stop(ctx.currentTime);}catch{}try{v.source.disconnect();v.gain.disconnect();v.filter?.disconnect();}catch{}}nodes.clear();noteBuffers.clear();};
 const abort=message=>{stop();onError(message);};
 function voice(ev,when){
  const gain=ctx.createGain();let source,filter,duration=ev.duration||.10;
  if(ev.kind==='hat'||ev.kind==='snare'){source=ctx.createBufferSource();source.buffer=noise;filter=ctx.createBiquadFilter();filter.type='highpass';filter.frequency.value=ev.kind==='hat'?5000:1200;duration=ev.kind==='hat'?.045:.13;source.connect(filter);filter.connect(gain);}
  else if(ev.kind==='chord'){
   source=ctx.createBufferSource();const key=ev.timbre+':'+ev.hz;let note=noteBuffers.get(key);if(!note)throw Error('Brak przygotowanego modelu akordu.');source.buffer=note;source.connect(gain);
  }
  else{source=ctx.createOscillator();source.type=ev.kind==='kick'?'sine':ev.wave||'triangle';
   source.frequency.setValueAtTime(ev.kind==='kick'?110:ev.hz,when);if(ev.kind==='kick'){duration=.13;source.frequency.exponentialRampToValueAtTime(43,when+.10);}source.connect(gain);}
  const env=envelope(ev,duration);gain.gain.setValueAtTime(.0001,when);gain.gain.linearRampToValueAtTime(ev.gain,when+env.attack);
  if(env.releaseStart>env.attack){gain.gain.linearRampToValueAtTime(env.sustain,when+env.decayEnd);gain.gain.setValueAtTime(env.sustain,when+env.releaseStart);}
  gain.gain.exponentialRampToValueAtTime(.0001,when+duration);gain.connect(bus);
  const node={source,gain,filter};nodes.add(node);source.onended=()=>{try{source.disconnect();gain.disconnect();filter?.disconnect();}catch{}nodes.delete(node);};source.start(when);source.stop(when+duration+.01);
 }
 function schedule(){if(!running)return;if(ctx.state!=='running'||!isAllowed()){abort('Odsłuch zatrzymany — zmiana stanu przeglądarki lub programu.');return;}const now=ctx.currentTime;if(!Number.isFinite(now)||next<now-.10){abort('Odsłuch zatrzymany — utracono synchronizację czasu. Uruchom ponownie.');return;}try{let steps=0;while(next<now+.10&&steps++<24){for(const ev of events(p,index))voice(ev,next+(ev.delay||0));index++;next=startTime+index*p.dt;}if(steps>=24||nodes.size>192)throw Error('Zbyt wiele zdarzeń audio.');}catch{abort('Nie udało się bezpiecznie odtworzyć podkładu.');}}
 function start(){if(started)throw Error('Odsłuch można uruchomić tylko raz.');started=true;if(ctx.state!=='running'||!isAllowed()){stop();throw Error('Dźwięk jest zablokowany.');}// Prepare only the bounded unique pitches from the selected chords, after explicit start.
  try{for(let i=0;i<p.steps*p.chords.length;i++)for(const ev of events(p,i))if(ev.kind==='chord'){const key=ev.timbre+':'+ev.hz;if(noteBuffers.has(key))continue;if(noteBuffers.size>=36)throw Error('Za dużo dźwięków modelu.');const wave=renderNote(ev.timbre,ev.hz,MODEL_RATE,MODEL_DURATION,pianoBank),buffer=ctx.createBuffer(1,wave.length,MODEL_RATE);buffer.getChannelData(0).set(wave);noteBuffers.set(key,buffer);}}catch(error){stop();throw error;}
  running=true;startTime=ctx.currentTime+.075;next=startTime;schedule();if(running)timer=setTimer(schedule,25);return running;}
 function position(){if(!running||startTime===null)return null;const t=Math.max(0,ctx.currentTime-startTime),step=Math.floor(t/p.dt),i=step%p.steps;return {bar:Math.floor(step/p.steps)%p.chords.length,beat:Math.floor(i/p.sub)+1};}
 return Object.freeze({start,stop,position,get running(){return running},get activeNodes(){return nodes.size},get modelBuffers(){return noteBuffers.size}});
}
root.GuitarBackingEngine=Object.freeze({plan,events,envelope,create,renderNote,loadPianoBank,pianoAnchor,modelRate:MODEL_RATE,models:MODELS});
})(typeof window!=='undefined'?window:globalThis);
