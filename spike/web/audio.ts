// Original synthesized percussion. Audio is presentation only.
export class Sound {
 private ctx:AudioContext|null=null;private fx:GainNode|null=null;private bg:GainNode|null=null;private timer:number|null=null;private step=0;private buckets=new Map<string,number[]>();private voices=new Set<OscillatorNode>();private health=1;private breathTimer:number|null=null;private filter:BiquadFilterNode|null=null;private nextBeat=0;enabled=true;music=false;fxVolume=.45;musicVolume=.22;
 async unlock(){if(!this.ctx){this.ctx=new AudioContext();this.fx=this.ctx.createGain();this.bg=this.ctx.createGain();const compressor=this.ctx.createDynamicsCompressor();this.filter=this.ctx.createBiquadFilter();this.filter.type='lowpass';this.filter.frequency.value=18000;this.fx.connect(this.filter);this.filter.connect(compressor);this.bg.connect(compressor);compressor.connect(this.ctx.destination);this.volumes()}if(this.ctx.state!=="running")await this.ctx.resume();if(this.music)this.startMusic()}
 volumes(){if(this.fx)this.fx.gain.value=this.enabled?this.fxVolume*(this.health>.3?1:.5+this.health*1.5):0;if(this.bg)this.bg.gain.value=this.music?this.musicVolume:0}
 private tone(f:number,type:OscillatorType,t:number,d:number,amp:number,out:GainNode,ratio=1){const c=this.ctx!;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(25,f*ratio),t+d*.8);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,amp),t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(out);if(out===this.fx)this.voices.add(o);o.start(t);o.stop(t+d+.02);o.onended=()=>{this.voices.delete(o);o.disconnect();g.disconnect()}}
 cancelTransient(){for(const o of this.voices){try{o.stop()}catch{}}this.voices.clear()}
 setHealth(h:number){this.health=Math.max(0,Math.min(1,h));this.volumes();if(this.ctx&&this.filter)this.filter.frequency.setTargetAtTime(this.health>.3?18000:1800+this.health*30000,this.ctx.currentTime,.12);if(this.health>0&&this.health<=.3){if(this.breathTimer===null)this.breathTimer=window.setInterval(()=>{if(!this.enabled||!this.ctx||!this.fx||this.ctx.state!=='running'||document.hidden)return;const t=this.ctx.currentTime,stress=1-this.health/.3;this.tone(95,'triangle',t,.26,.025+stress*.055,this.fx,.72);this.tone(70,'sine',t+.33,.23,.018+stress*.04,this.fx,.8)},1400)}else if(this.breathTimer!==null){clearInterval(this.breathTimer);this.breathTimer=null}}
 hit(kind:string,index:number,crit=false){if(!this.enabled||!this.ctx||this.ctx.state!=="running"||!this.fx)return;const category=crit||kind==='execute'?'critical':kind==='gear'?'gear':kind==='launch'?'launch':(kind==='reaction'||['Overload','Thermal Shock','Shatter','Steam','Electrocution','Deep Freeze'].includes(kind))?'reaction':kind==='wave'?'wave':'impact';const now=performance.now(),limit=({critical:4,gear:3,launch:5,reaction:3,wave:1,impact:6})[category];const recent=(this.buckets.get(category)||[]).filter(x=>now-x<1000);if(recent.length>=limit)return;recent.push(now);this.buckets.set(category,recent);const t=this.ctx.currentTime+.005;const f=196*Math.pow(2,[0,3,5,7,10,12,15,17][Math.min(index,7)]/12)*(1+(Math.random()-.5)*.035);const out=this.fx;
 if(kind==="gear"){this.tone(620,"triangle",t,.09,.16,out,1.4)}
 else if(kind==="launch"){this.tone(240,"sine",t,.075,.08,out,2)}
 else if(kind==="execute"){this.tone(1600,"triangle",t,.09,.16,out,.22)}
 else if(kind==="wave"){this.tone(110,"triangle",t,.22,.2,out,.75);this.tone(165,"sine",t+.13,.25,.16,out)}
 else if(kind==="Overload"){this.tone(90,"sawtooth",t,.16,.2,out,.35);this.tone(950,"triangle",t,.08,.12,out,.45)}
 else if(kind==="Thermal Shock"){this.tone(280,"triangle",t,.09,.18,out,1.6);this.tone(1350,"triangle",t+.045,.1,.12,out,.4)}
 else if(kind==="Shatter"){for(let i=0;i<3;i++)this.tone(1400+i*470,"sine",t+i*.025,.08,.08,out,.7)}
 else if(kind==="Steam"){this.tone(580,"sawtooth",t,.26,.05,out,.3)}
 else if(kind==="Electrocution"){this.tone(125,"sawtooth",t,.23,.12,out,1.2)}
 else if(kind==="Deep Freeze"){this.tone(170,"triangle",t,.3,.16,out,.5);this.tone(1050,"sine",t,.22,.07,out,.8)}
 else if(kind==="reaction"){this.tone(360,"triangle",t,.15,.18,out,.45);this.tone(900,"sine",t,.09,.1,out,.7)}
 else if(kind==="blocked"){this.tone(780,"triangle",t,.12,.24,out,.72);this.tone(1330,"sine",t,.17,.13,out,.86)}
 else if(kind==="avoided"){this.tone(440,"sine",t,.20,.18,out,.35)}
 else if(kind==="incoming-heavy"){this.tone(82,"triangle",t,.24,.45,out,.38);this.tone(145,"sine",t,.16,.24,out,.52)}
 else if(kind==="incoming"){this.tone(110,"triangle",t,.12,.25,out,.45)}
 else if(kind==="Fire"){this.tone(f,"triangle",t,.19,.28,out,.7);this.tone(f*2.72,"sine",t,.09,.11,out,.85)}
 else if(kind==="Electric"){this.tone(f*2,"sine",t,.16,.23,out);this.tone(f*3.01,"triangle",t,.075,.1,out,1.2)}
 else if(kind==="Ice"){this.tone(f*1.5,"sine",t,.27,.22,out);this.tone(f*3.49,"sine",t,.15,.095,out)}
 else if(kind==="Water"){this.tone(f*.7,"sine",t,.25,.3,out,.52);this.tone(f*1.4,"sine",t,.12,.1,out,.8)}
 else {this.tone(f*.7,"triangle",t,.10,.3,out,.4);this.tone(f*2,"sine",t,.055,.07,out,.7)}
 if(crit){this.tone(65,"triangle",t,.22,.45,out,.48);this.tone(125,"sine",t,.13,.2,out,.5)}}
 setMusic(v:boolean){this.music=v;this.volumes();if(v)this.startMusic();else this.stopMusic()}
 private startMusic(){if(this.timer!==null||!this.ctx||this.ctx.state!=="running"||!this.music)return;this.nextBeat=this.ctx.currentTime+.05;this.timer=window.setInterval(()=>{if(!this.ctx||!this.bg||document.hidden||this.ctx.state!=="running")return;if(this.nextBeat<this.ctx.currentTime)this.nextBeat=this.ctx.currentTime+.03;while(this.nextBeat<this.ctx.currentTime+.12){const notes=[110,0,130.81,0,146.83,0,98,0,110,0,164.81,0,130.81,0,98,0];const f=notes[this.step%notes.length];if(f)this.tone(f,"triangle",this.nextBeat,.24,.13,this.bg);if(this.step%4===0)this.tone(55,"sine",this.nextBeat,.12,.18,this.bg,.65);if(this.step%4===2)this.tone(660,"sine",this.nextBeat,.045,.035,this.bg,.8);this.step++;this.nextBeat+=.25}},40)}
 private stopMusic(){if(this.timer!==null){clearInterval(this.timer);this.timer=null}}
 async suspend(){this.stopMusic();if(this.ctx?.state==="running")await this.ctx.suspend()}
}
