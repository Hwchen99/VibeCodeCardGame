// Original synthesized percussion. Audio is presentation only.
export class Sound {
 private ctx:AudioContext|null=null;private fx:GainNode|null=null;private bg:GainNode|null=null;private timer:number|null=null;private step=0;private nextBeat=0;enabled=true;music=false;fxVolume=.45;musicVolume=.22;
 async unlock(){if(!this.ctx){this.ctx=new AudioContext();this.fx=this.ctx.createGain();this.bg=this.ctx.createGain();const compressor=this.ctx.createDynamicsCompressor();this.fx.connect(compressor);this.bg.connect(compressor);compressor.connect(this.ctx.destination);this.volumes()}if(this.ctx.state!=="running")await this.ctx.resume();if(this.music)this.startMusic()}
 volumes(){if(this.fx)this.fx.gain.value=this.enabled?this.fxVolume:0;if(this.bg)this.bg.gain.value=this.music?this.musicVolume:0}
 private tone(f:number,type:OscillatorType,t:number,d:number,amp:number,out:GainNode,ratio=1){const c=this.ctx!;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(25,f*ratio),t+d*.8);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,amp),t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02);o.onended=()=>{o.disconnect();g.disconnect()}}
 hit(kind:string,index:number,crit=false){if(!this.enabled||!this.ctx||this.ctx.state!=="running"||!this.fx)return;const t=this.ctx.currentTime+.005;const f=196*Math.pow(2,[0,3,5,7,10,12,15,17][Math.min(index,7)]/12);const out=this.fx;
 if(kind==="blocked"){this.tone(780,"triangle",t,.12,.24,out,.72);this.tone(1330,"sine",t,.17,.13,out,.86)}
 else if(kind==="avoided"){this.tone(440,"sine",t,.20,.18,out,.35)}
 else if(kind==="incoming-heavy"){this.tone(82,"triangle",t,.24,.45,out,.38);this.tone(145,"sine",t,.16,.24,out,.52)}
 else if(kind==="incoming"){this.tone(110,"triangle",t,.12,.25,out,.45)}
 else if(kind==="Fire"){this.tone(f,"triangle",t,.19,.28,out,.7);this.tone(f*2.72,"sine",t,.09,.11,out,.85)}
 else if(kind==="Electric"){this.tone(f*2,"sine",t,.16,.23,out);this.tone(f*3.01,"triangle",t,.075,.1,out,1.2)}
 else if(kind==="Ice"){this.tone(f*1.5,"sine",t,.27,.22,out);this.tone(f*3.49,"sine",t,.15,.095,out)}
 else if(kind==="Water"){this.tone(f*.7,"sine",t,.25,.3,out,.52);this.tone(f*1.4,"sine",t,.12,.1,out,.8)}
 else {this.tone(f*.7,"triangle",t,.10,.3,out,.4);this.tone(f*2,"sine",t,.055,.07,out,.7)}
 if(crit)this.tone(f*4,"sine",t,.18,.11,out)}
 setMusic(v:boolean){this.music=v;this.volumes();if(v)this.startMusic();else this.stopMusic()}
 private startMusic(){if(this.timer!==null||!this.ctx||this.ctx.state!=="running"||!this.music)return;this.nextBeat=this.ctx.currentTime+.05;this.timer=window.setInterval(()=>{if(!this.ctx||!this.bg||document.hidden||this.ctx.state!=="running")return;if(this.nextBeat<this.ctx.currentTime)this.nextBeat=this.ctx.currentTime+.03;while(this.nextBeat<this.ctx.currentTime+.12){const notes=[110,0,130.81,0,146.83,0,98,0,110,0,164.81,0,130.81,0,98,0];const f=notes[this.step%notes.length];if(f)this.tone(f,"triangle",this.nextBeat,.24,.13,this.bg);if(this.step%4===0)this.tone(55,"sine",this.nextBeat,.12,.18,this.bg,.65);if(this.step%4===2)this.tone(660,"sine",this.nextBeat,.045,.035,this.bg,.8);this.step++;this.nextBeat+=.25}},40)}
 private stopMusic(){if(this.timer!==null){clearInterval(this.timer);this.timer=null}}
 async suspend(){this.stopMusic();if(this.ctx?.state==="running")await this.ctx.suspend()}
}
