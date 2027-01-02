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
// Small additive harmonics approximate different instrument colours, not recordings.
const COLOURS=Object.freeze({
 steel:Object.freeze([0,1,.46,.32,.23,.17,.12,.08,.05]),
 nylon:Object.freeze([0,1,.25,.13,.06,.035,.02]),
 clean:Object.freeze([0,1,.08,.30,.03,.12,.015,.05]),
 keys:Object.freeze([0,1,.63,.24,.14,.08,.035])
});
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
 const shaped=ev.kind==='chord';
 const attack=shaped?Math.min(duration*.20,ev.shape==='soft'?.024:.009):.004;
 const release=Math.min(duration*.32,ev.kind==='chord'?(ev.shape==='soft'?.19:.13):.080);
 const decayEnd=Math.min(duration-release,attack+Math.min(.065,duration*.20));
 return shaped?{attack,decayEnd,sustain:ev.gain*(ev.shape==='soft'?.70:.62),releaseStart:duration-release}:{attack,decayEnd:attack,sustain:ev.gain,releaseStart:attack};
}
function create(ctx,destination,raw,{onError=()=>{},isAllowed=()=>true,setTimer=root.setInterval.bind(root),clearTimer=root.clearInterval.bind(root)}={}){
 const p=plan(raw),bus=ctx.createGain(),nodes=new Set(),waves=new Map();bus.gain.value=.55;bus.connect(destination);let running=false,started=false,timer=null,next=0,index=0,startTime=null;let seed=0x5bc117;
 const noise=ctx.createBuffer(1,Math.max(1,Math.floor(ctx.sampleRate*.16)),ctx.sampleRate),samples=noise.getChannelData(0);for(let i=0;i<samples.length;i++){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;samples[i]=((seed>>>0)/4294967296)*2-1;}
 const stop=()=>{running=false;if(timer!==null){clearTimer(timer);timer=null;}try{bus.gain.cancelScheduledValues(ctx.currentTime);bus.gain.setValueAtTime(0,ctx.currentTime);bus.disconnect();}catch{}for(const v of [...nodes]){try{v.source.stop(ctx.currentTime);}catch{}try{v.source.disconnect();v.gain.disconnect();v.filter?.disconnect();}catch{}}nodes.clear();};
 const abort=message=>{stop();onError(message);};
 function voice(ev,when){
  const gain=ctx.createGain();let source,filter,duration=ev.duration||.10;
  if(ev.kind==='hat'||ev.kind==='snare'){source=ctx.createBufferSource();source.buffer=noise;filter=ctx.createBiquadFilter();filter.type='highpass';filter.frequency.value=ev.kind==='hat'?5000:1200;duration=ev.kind==='hat'?.045:.13;source.connect(filter);filter.connect(gain);}
  else{source=ctx.createOscillator();source.type=ev.kind==='kick'?'sine':ev.wave||'triangle';
   if(ev.kind==='chord'&&COLOURS[ev.timbre]&&typeof ctx.createPeriodicWave==='function'&&typeof source.setPeriodicWave==='function'){
    let colour=waves.get(ev.timbre);if(!colour){const h=COLOURS[ev.timbre];colour=ctx.createPeriodicWave(new Float32Array(h.length),Float32Array.from(h),{disableNormalization:false});waves.set(ev.timbre,colour);}source.setPeriodicWave(colour);
   }
   source.frequency.setValueAtTime(ev.kind==='kick'?110:ev.hz,when);if(ev.kind==='kick'){duration=.13;source.frequency.exponentialRampToValueAtTime(43,when+.10);}source.connect(gain);}
  const env=envelope(ev,duration);gain.gain.setValueAtTime(.0001,when);gain.gain.linearRampToValueAtTime(ev.gain,when+env.attack);
  if(env.releaseStart>env.attack){gain.gain.linearRampToValueAtTime(env.sustain,when+env.decayEnd);gain.gain.setValueAtTime(env.sustain,when+env.releaseStart);}
  gain.gain.exponentialRampToValueAtTime(.0001,when+duration);gain.connect(bus);
  const node={source,gain,filter};nodes.add(node);source.onended=()=>{try{source.disconnect();gain.disconnect();filter?.disconnect();}catch{}nodes.delete(node);};source.start(when);source.stop(when+duration+.01);
 }
 function schedule(){if(!running)return;if(ctx.state!=='running'||!isAllowed()){abort('Odsłuch zatrzymany — zmiana stanu przeglądarki lub programu.');return;}const now=ctx.currentTime;if(!Number.isFinite(now)||next<now-.10){abort('Odsłuch zatrzymany — utracono synchronizację czasu. Uruchom ponownie.');return;}try{let steps=0;while(next<now+.10&&steps++<24){for(const ev of events(p,index))voice(ev,next+(ev.delay||0));index++;next=startTime+index*p.dt;}if(steps>=24||nodes.size>192)throw Error('Zbyt wiele zdarzeń audio.');}catch{abort('Nie udało się bezpiecznie odtworzyć podkładu.');}}
 function start(){if(started)throw Error('Odsłuch można uruchomić tylko raz.');started=true;if(ctx.state!=='running'||!isAllowed()){stop();throw Error('Dźwięk jest zablokowany.');}running=true;startTime=ctx.currentTime+.075;next=startTime;schedule();if(running)timer=setTimer(schedule,25);return running;}
 function position(){if(!running||startTime===null)return null;const t=Math.max(0,ctx.currentTime-startTime),step=Math.floor(t/p.dt),i=step%p.steps;return {bar:Math.floor(step/p.steps)%p.chords.length,beat:Math.floor(i/p.sub)+1};}
 return Object.freeze({start,stop,position,get running(){return running},get activeNodes(){return nodes.size}});
}
root.GuitarBackingEngine=Object.freeze({plan,events,envelope,create,colours:COLOURS});
})(typeof window!=='undefined'?window:globalThis);
