/* Original generic Web Audio practice accompaniment. Only simple chord tones,
   root/fifth bass and metrical drum-like pulses; no songs, samples or network. */
(function(root){'use strict';
const STYLES=Object.freeze({
 jazz:{hat:.025,kick:.06,snare:.035,bass:.10,chord:.045,wave:'triangle'},blues:{hat:.025,kick:.075,snare:.05,bass:.11,chord:.055,wave:'triangle'},pop:{hat:.03,kick:.09,snare:.06,bass:.11,chord:.055,wave:'triangle'},rock:{hat:.035,kick:.11,snare:.07,bass:.12,chord:.055,wave:'triangle'},hardrock:{hat:.036,kick:.115,snare:.075,bass:.12,chord:.06,wave:'sawtooth'},metal:{hat:.035,kick:.12,snare:.07,bass:.12,chord:.06,wave:'sawtooth'},alternative:{hat:.027,kick:.08,snare:.055,bass:.10,chord:.05,wave:'triangle'}
});
const instruments=new Set(['Gitara akustyczna','Gitara elektryczna clean','Gitara klasyczna','Fortepian']);
const midiHz=n=>440*Math.pow(2,(n-69)/12);
function plan(raw){
 if(!raw||!Object.hasOwn(STYLES,raw.style)||!instruments.has(raw.instrument)||!Number.isInteger(raw.bpm)||raw.bpm<40||raw.bpm>220||![2,3,4].includes(raw.beats)||![1,2,3,4].includes(raw.sub)||!Array.isArray(raw.chords)||!raw.chords.length||raw.chords.length>16)throw Error('Nieprawidłowy plan podkładu.');
 const steps=raw.beats*raw.sub,strokes=raw.strokes;if(!Array.isArray(strokes)||strokes.length!==steps||strokes.some(s=>typeof s!=='string')||!Array.isArray(raw.accents)||raw.accents.some(a=>!Number.isInteger(a)||a<0||a>=steps))throw Error('Nieprawidłowy rytm podkładu.');
 const chords=raw.chords.map(c=>{if(!c||!Number.isInteger(c.root)||c.root<0||c.root>11||!Array.isArray(c.offsets)||c.offsets.length<2||c.offsets.length>7||c.offsets.some(x=>!Number.isInteger(x)||x<0||x>24))throw Error('Nieprawidłowa harmonia.');return Object.freeze({root:c.root,offsets:Object.freeze(c.offsets.slice(0,4))});});
 return Object.freeze({style:raw.style,instrument:raw.instrument,bpm:raw.bpm,beats:raw.beats,sub:raw.sub,steps,dt:60/raw.bpm/raw.sub,strokes:Object.freeze([...strokes]),accents:Object.freeze([...raw.accents]),chords:Object.freeze(chords)});
}
function events(p,index){
 const i=index%p.steps,bar=Math.floor(index/p.steps)%p.chords.length,beat=Math.floor(i/p.sub),sub=i%p.sub,c=p.chords[bar],s=STYLES[p.style],out=[];const root=36+c.root,hit=p.strokes[i]!=='–'&&p.strokes[i]!=='-'&&p.strokes[i]!=='';
 // Purely metrical drills: no melodic line, no borrowed fills or recognizable phrases.
 if(sub===0||p.sub>1&&sub===p.sub-1)out.push({kind:'hat',gain:s.hat*(p.accents.includes(i)?1.15:1)});
 if(sub===0){if(beat===0||p.beats===4&&beat===2)out.push({kind:'kick',gain:s.kick});if(beat===p.beats-1||p.beats===4&&beat===1)out.push({kind:'snare',gain:s.snare});out.push({kind:'bass',hz:midiHz(root+(beat%2&&p.beats!==3?7:0)),gain:s.bass,duration:Math.min(.24,p.dt*p.sub*.8),wave:'triangle'});}
 if((hit||i===0)&&(p.sub<=2||sub===0||p.accents.includes(i))){const wave=p.instrument==='Gitara elektryczna clean'?'triangle':p.instrument==='Fortepian'?'sine':s.wave;const duration=Math.min(.22,p.dt*(p.sub===1?.7:.95));for(const off of c.offsets)out.push({kind:'chord',hz:midiHz(48+c.root+off),gain:s.chord/c.offsets.length,duration,wave});}
 return out;
}
function create(ctx,destination,raw,{onError=()=>{},isAllowed=()=>true,setTimer=root.setInterval.bind(root),clearTimer=root.clearInterval.bind(root)}={}){
 const p=plan(raw),bus=ctx.createGain(),nodes=new Set();bus.gain.value=.55;bus.connect(destination);let running=false,started=false,timer=null,next=0,index=0,startTime=null;let seed=0x5bc117;
 const noise=ctx.createBuffer(1,Math.max(1,Math.floor(ctx.sampleRate*.16)),ctx.sampleRate),samples=noise.getChannelData(0);for(let i=0;i<samples.length;i++){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;samples[i]=((seed>>>0)/4294967296)*2-1;}
 const stop=()=>{running=false;if(timer!==null){clearTimer(timer);timer=null;}try{bus.gain.cancelScheduledValues(ctx.currentTime);bus.gain.setValueAtTime(0,ctx.currentTime);bus.disconnect();}catch{}for(const v of [...nodes]){try{v.source.stop(ctx.currentTime);}catch{}try{v.source.disconnect();v.gain.disconnect();v.filter?.disconnect();}catch{}}nodes.clear();};
 const abort=message=>{stop();onError(message);};
 function voice(ev,when){
  const gain=ctx.createGain();let source,filter,duration=ev.duration||.10;
  if(ev.kind==='hat'||ev.kind==='snare'){source=ctx.createBufferSource();source.buffer=noise;filter=ctx.createBiquadFilter();filter.type='highpass';filter.frequency.value=ev.kind==='hat'?5000:1200;duration=ev.kind==='hat'?.045:.13;source.connect(filter);filter.connect(gain);}
  else{source=ctx.createOscillator();source.type=ev.kind==='kick'?'sine':ev.wave||'triangle';source.frequency.setValueAtTime(ev.kind==='kick'?110:ev.hz,when);if(ev.kind==='kick'){duration=.13;source.frequency.exponentialRampToValueAtTime(43,when+.10);}source.connect(gain);}
  gain.gain.setValueAtTime(.0001,when);gain.gain.linearRampToValueAtTime(ev.gain,when+.004);gain.gain.exponentialRampToValueAtTime(.0001,when+duration);gain.connect(bus);
  const node={source,gain,filter};nodes.add(node);source.onended=()=>{try{source.disconnect();gain.disconnect();filter?.disconnect();}catch{}nodes.delete(node);};source.start(when);source.stop(when+duration+.01);
 }
 function schedule(){if(!running)return;if(ctx.state!=='running'||!isAllowed()){abort('Odsłuch zatrzymany — zmiana stanu przeglądarki lub programu.');return;}const now=ctx.currentTime;if(!Number.isFinite(now)||next<now-.10){abort('Odsłuch zatrzymany — utracono synchronizację czasu. Uruchom ponownie.');return;}try{let steps=0;while(next<now+.10&&steps++<24){for(const ev of events(p,index))voice(ev,next);index++;next=startTime+index*p.dt;}if(steps>=24||nodes.size>192)throw Error('Zbyt wiele zdarzeń audio.');}catch{abort('Nie udało się bezpiecznie odtworzyć podkładu.');}}
 function start(){if(started)throw Error('Odsłuch można uruchomić tylko raz.');started=true;if(ctx.state!=='running'||!isAllowed()){stop();throw Error('Dźwięk jest zablokowany.');}running=true;startTime=ctx.currentTime+.075;next=startTime;schedule();if(running)timer=setTimer(schedule,25);return running;}
 function position(){if(!running||startTime===null)return null;const t=Math.max(0,ctx.currentTime-startTime),step=Math.floor(t/p.dt),i=step%p.steps;return {bar:Math.floor(step/p.steps)%p.chords.length,beat:Math.floor(i/p.sub)+1};}
 return Object.freeze({start,stop,position,get running(){return running},get activeNodes(){return nodes.size}});
}
root.GuitarBackingEngine=Object.freeze({plan,events,create});
})(typeof window!=='undefined'?window:globalThis);
