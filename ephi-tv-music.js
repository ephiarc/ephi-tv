/* EPhi Clock TV music: browser-native streaming audio. (c) 2026 EPhi Arc LLC. */
(function(G){
"use strict";
var Q=G.EPhiScore, D=document;
var MAX=18, MASTER=.75;
var ctx=null, master=null, playing=false, voices=[], preloads={}, timer=0;
var preset="symphonyD", rate=.5, cycling=true;
var lastMinute=null,lastCycle=null,lastTick=0,lastOffset=0,error="",generation=0,hiddenResume=false;
var wake=null,listeners=[];
function store(k,v){try{G.localStorage.setItem("ephi-tv-music-"+k,String(v));}catch(e){}}
function load(k){try{return G.localStorage.getItem("ephi-tv-music-"+k);}catch(e){return null;}}
function signature(p){var x=Q.DATA.presets[p];rate=x.rate;cycling=x.cycle;}
// Each time the TV clock opens, begin with Synth D at its default speed.
signature(preset);
var autoDone=null,directStart=false;
function finishAuto(result){
 var f=autoDone;autoDone=null;if(f)f(result);
}
function checkAuto(){
 if(autoDone&&playing&&(!ctx||ctx.state==="running")&&voices.some(function(v){return !v.dead&&!v.a.paused&&v.started>0;}))finishAuto("playing");
}
function offset(){return G.__EPHI_TV&&G.__EPHI_TV.state?(G.__EPHI_TV.state.offsetMin||0)*60000:0;}
function now(){return Date.now()+offset();}
function file(s){return Q.DATA.presets[preset].files[s];}
function ensureContext(){
 if(ctx||G.location.protocol==="file:")return;
 var AC=G.AudioContext||G.webkitAudioContext;
 if(!AC)return;
 try{
   ctx=new AC();master=ctx.createGain();master.gain.value=MASTER;
   var limiter=ctx.createDynamicsCompressor();
   limiter.threshold.value=-3;limiter.knee.value=3;limiter.ratio.value=12;
   limiter.attack.value=.003;limiter.release.value=.25;
   master.connect(limiter);limiter.connect(ctx.destination);
 }catch(e){ctx=null;master=null;}
}
function make(s){
 var f=file(s);
 if(preloads[f]){var a=preloads[f];delete preloads[f];return a;}
 return create(f);
}
var blobs=[],MAX_BLOBS=16;
function cachedBlob(f){
 for(var i=0;i<blobs.length;i++)if(blobs[i].file===f){var b=blobs.splice(i,1)[0];blobs.push(b);return b.promise;}
 var pr=G.fetch(f).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.arrayBuffer();}).then(function(buf){
   return G.URL.createObjectURL(new Blob([buf],{type:"audio/mpeg"}));
 });
 var entry={file:f,promise:pr,url:""};blobs.push(entry);
 pr.then(function(u){entry.url=u;},function(){});
 pr.catch(function(){var i=blobs.indexOf(entry);if(i>=0)blobs.splice(i,1);});
 trimBlobs(f);
 return pr;
}
function trimBlobs(keep){
 // Evict only unused compressed files. These are compressed MP3s, not decoded PCM.
 for(var i=0;blobs.length>MAX_BLOBS&&i<blobs.length;){
   var b=blobs[i],used=b.file===keep||Object.prototype.hasOwnProperty.call(preloads,b.file)||voices.some(function(v){return v.file===b.file;});
   if(!used){
     blobs.splice(i,1);
     b.promise.then(function(u){G.URL.revokeObjectURL(u);}).catch(function(){});
   }else i++;
 }
}
function create(f){
 var a=new Audio();a.preload="auto";a.loop=true;
 a.setAttribute("playsinline","");
 a.defaultPlaybackRate=rate;a.playbackRate=rate;
 a.ephiFile=f;
 var cached=null;
 for(var i=0;i<blobs.length;i++)if(blobs[i].file===f&&blobs[i].url)cached=blobs[i];
 if(cached){
   cachedBlob(f);a.src=cached.url;a.load();
 }else if(directStart){
   // The audio has not downloaded yet; start streaming within the user's gesture.
   a.src=f;a.load();
 }else if(G.fetch&&G.URL&&G.URL.createObjectURL&&G.location.protocol!=="file:"){
   a.ephiReady=cachedBlob(f).then(function(u){
     if(a.ephiReleased)return;
     a.src=u;a.load();
   }).catch(function(){
     if(!a.ephiReleased){a.src=f;a.load();}
   });
 }else{a.src=f;a.load();}
 return a;
}
function releaseElement(a){
 try{a.ephiReleased=true;a.pause();a.removeAttribute("src");a.load();}catch(e){}
}
function remove(v){
 var i=voices.indexOf(v);if(i>=0)voices.splice(i,1);
 v.dead=true;clearTimeout(v.endTimer);clearInterval(v.fade);
 releaseElement(v.a);
 try{if(v.src)v.src.disconnect();if(v.gain)v.gain.disconnect();}catch(e){}
}
function clearPreloads(){Object.keys(preloads).forEach(function(f){releaseElement(preloads[f]);});preloads={};}
function clearAll(){generation++;voices.slice().forEach(remove);clearPreloads();}
function setVolume(v,x){
 v.volume=x;
 if(v.gain){v.gain.gain.value=x;}
 else{try{v.a.volume=Math.max(0,Math.min(1,x*MASTER));}catch(e){}}
}
function target(ms){return Q.position(ms,rate,Q.DATA.presets[preset].length);}
function diff(a,b){var L=Q.DATA.presets[preset].length,x=Math.abs(a-b)%L;return Math.min(x,L-x);}
function add(spec){
 while(voices.length>=MAX){
  // AVR-700: at the 18-stem cap, retire the minute voice that ends first, so Year/Date/Hour anchors are never cut.
  var mins=voices.filter(function(x){return x.role==="minute";});
  var pool=mins.length?mins:voices;
  var victim=pool.reduce(function(a,b){return ((b.endsAt||b.created)<(a.endsAt||a.created))?b:a;});
  remove(victim);
 }
 var t=now(),c=Q.cycle(t,rate);
 var v={file:file(spec.sym),sym:spec.sym,role:spec.role,a:make(spec.sym),volume:0,dead:false,started:0,gain:null,src:null};
 var a=v.a;voices.push(v);
 if(ctx){
   try{v.src=ctx.createMediaElementSource(a);v.gain=ctx.createGain();v.src.connect(v.gain);v.gain.connect(master);}
   catch(e){error="Could not connect audio.";}
 }
 a.defaultPlaybackRate=rate;a.playbackRate=rate;
 a.preservesPitch=true;a.webkitPreservesPitch=true;a.mozPreservesPitch=true;
 var vol=spec.volume;
 v.level=vol;
 setVolume(v,0);
 function align(){
   if(v.dead)return;
   try{a.currentTime=target(now());a.playbackRate=rate;}catch(e){}
 }
 if(a.readyState>=1)align();
 else a.addEventListener("loadedmetadata",align,{once:false});
 a.addEventListener("error",function(){if(!v.dead){error="Some music could not load. Pause and play to try again.";emit();}});
 a.addEventListener("playing",function(){
   if(v.dead)return;
   try{
     if(diff(a.currentTime,target(now()))>.5)a.currentTime=target(now());
     a.playbackRate=rate;
   }catch(e){}
   v.started=Date.now();
   checkAuto();
 });
 var p;
 function begin(){
   if(v.dead)return;
   try{p=a.play();}catch(e){fail(e);return;}
   if(p&&p.catch)p.catch(fail);
 }
 function fail(e){
   if(v.dead||!e||e.name==="AbortError")return;
   if(e.name==="NotAllowedError"){
     if(autoDone){var blocked=autoDone;autoDone=null;pause();error="";emit();blocked("blocked");}
     else{error="Press OK or tap Play to start the music.";pause();emit();}
   }
   else{error="Some music could not load. Pause and play to try again.";emit();}
 }
 if(a.ephiReady)a.ephiReady.then(begin);else begin();
 var began=Date.now();v.created=began;
 v.fade=setInterval(function(){
   if(v.dead)return;
   var f=Math.min(1,(Date.now()-began)/220);
   setVolume(v,v.level*f);
   if(f>=1)clearInterval(v.fade);
 },30);
 if(spec.role!=="minute"&&cycling){
   v.endsAt=t+c.remainingInPlay*1000;
 }
 if(spec.role==="minute"){
   // AVR-700: a minute piece plays its whole file once (90 s of audio; Synth A 30 s), which is 90 s of wall
   // clock at 100% and 180 s at 50%, so at 50% about three minute pieces overlap. A celestial that stays in the
   // minute code (e.g. the quarter letter A, :01-:16) keeps playing while it is listed, whichever is longer.
   v.enteredAt=t;
   v.endsAt=Math.max(minuteLeave(spec.sym,t),t+songWallMs());
 }
}
function songWallMs(){return Q.DATA.presets[preset].length/rate*1000;}
function minuteLeave(sym,from){
 var boundary=(Math.floor(from/60000)+1)*60000;
 for(var i=0;i<61;i++){
   var m=Q.resolve(boundary+50).minutes;
   if(!m.some(function(x){return x.sym===sym;}))return boundary;
   boundary+=60000;
 }
 return boundary;
}
function nextMinuteBoundary(t){return (Math.floor(t/60000)+1)*60000;}
function continuingMinute(sym,t){
 // Continuing only if a sounding voice of this celestial lasts through the whole current minute.
 var end=nextMinuteBoundary(t)-100;
 return voices.some(function(v){return v.role==="minute"&&!v.dead&&v.sym===sym&&v.endsAt>=end;});
}
function find(group,s){
 for(var i=0;i<voices.length;i++){var v=voices[i];if(v.sym===s&&((v.role==="minute")===(group==="minute")))return v;}
 return null;
}
function startAnchors(r){r.anchors.forEach(function(s){if(!find("anchor",s.sym))add(s);});}
function startMinutes(r){
 var t=now();
 r.minutes.forEach(function(s){if(!continuingMinute(s.sym,t))add(s);});
}
function fresh(){
 clearAll();
 var t=now(),r=Q.resolve(t),c=Q.cycle(t,rate);
 lastMinute=Q.minuteKey(t);lastCycle=c.index;lastTick=t;lastOffset=offset();
 if(!cycling||!c.breather)startAnchors(r);
 startMinutes(r);
}
function preloadNext(t){
 var next=(Q.minuteKey(t)+1)*60000;
 var wait=next-t;
 // Preload only the next minute's music, shortly before it is needed.
 var r=null;
 if(wait<=8000)r=Q.resolve(next+10);
 if(!r)return;
 var specs=r.minutes.slice();
 var c=Q.cycle(next+10,rate),cur=Q.cycle(t,rate);
 if(c.index!==cur.index||!cycling)specs=specs.concat(r.anchors);
 specs.forEach(function(s){
   if(find(s.role==="minute"?"minute":"anchor",s.sym))return;
   var f=file(s.sym);
   if(!preloads[f]&&Object.keys(preloads).length+voices.length<MAX)preloads[f]=create(f);
 });
}
function tick(){
 if(!playing)return;
 var t=now();
 if(offset()!==lastOffset||t<lastTick-1000||t-lastTick>10000){fresh();emit();schedule();return;}
 lastTick=t;
 var mk=Q.minuteKey(t),c=Q.cycle(t,rate),r=null;
 if(mk!==lastMinute||c.index!==lastCycle){
   r=Q.resolve(t);
   var rr=r;
   var minuteChanged=mk!==lastMinute,cycleChanged=c.index!==lastCycle;
   lastMinute=mk;lastCycle=c.index;
   voices.slice().forEach(function(v){
     // AVR-700: minute voices are not cut when their celestial leaves the minute code; they end at their own endsAt.
     if(v.role==="minute"){if(v.endsAt&&t>=v.endsAt-.5)remove(v);return;}
     var keep=rr.anchors.some(function(s){return s.sym===v.sym;});
     if(cycling){
       if(c.breather||cycleChanged)keep=false;
     }
     if(!keep)remove(v);
   });
   if(cycling){if(cycleChanged&&!c.breather)startAnchors(r);}
   else startAnchors(r);
   if(minuteChanged)startMinutes(r);
   clearPreloads();
   voices.forEach(function(v){
     var list=v.role==="minute"?rr.minutes:rr.anchors;
     list.forEach(function(s){if(s.sym===v.sym){v.level=s.volume;}});
   });
   emit();
 }
 voices.slice().forEach(function(v){
   if(v.endsAt&&t>=v.endsAt-.5){remove(v);return;}
   var a=v.a;
   if(Date.now()-v.created>300&&Math.abs(v.volume-v.level)>.0001)setVolume(v,v.level);
   if(!a.paused&&a.readyState>=2&&!a.seeking&&Date.now()-v.started>1000){
     try{if(diff(a.currentTime,target(t))>.6)a.currentTime=target(t);}catch(e){}
   }
 });
 preloadNext(t);
 schedule();
}
function schedule(){
 clearTimeout(timer);
 if(!playing)return;
 var t=now(),toNext=30000-(t%30000)+2;
 timer=setTimeout(tick,Math.max(10,Math.min(250,toNext)));
}
function lockScreen(){
 try{
   if(G.navigator.wakeLock&&!wake&&!D.hidden){
     G.navigator.wakeLock.request("screen").then(function(w){
       if(!playing){w.release();return;}
       wake=w;w.addEventListener("release",function(){if(wake===w)wake=null;});
     }).catch(function(){});
   }
 }catch(e){}
}
function play(){
 if(playing)return;
 error="";ensureContext();
 if(ctx&&ctx.state!=="running"){try{ctx.resume();}catch(e){}}
 playing=true;fresh();schedule();lockScreen();
 try{
   if(G.navigator.mediaSession&&G.MediaMetadata){
     G.navigator.mediaSession.metadata=new G.MediaMetadata({title:"EPhi Clock",artist:"EPhi Arc",album:Q.DATA.presets[preset].label});
     var h={play:play,pause:function(){pause();},stop:function(){pause();}};
     Object.keys(h).forEach(function(k){try{G.navigator.mediaSession.setActionHandler(k,h[k]);}catch(e){}});
   }
 }catch(e){}
 emit();
}
function pause(){
 playing=false;hiddenResume=false;clearTimeout(timer);clearAll();
 if(wake){try{wake.release();}catch(e){}wake=null;}
 emit();
}
function restart(){if(playing){error="";fresh();schedule();}emit();}
function setPreset(p){
 if(!Q.DATA.presets[p])return;
 unlockFromUser();
 finishAuto("manual");
 preset=p;signature(p);store("preset",p);
 if(!playing)play();else restart();
 emit();
}
function unlockFromUser(){if(ctx&&ctx.state!=="running"){try{ctx.resume();}catch(e){}}}
function setRate(r){unlockFromUser();var next=r===1?1:.5;if(next===rate)return;finishAuto("manual");rate=next;restart();}
function setCycle(on){cycling=!!on;restart();}
function state(){
 var t=now();
 return {playing:playing,preset:preset,label:Q.DATA.presets[preset].label,rate:rate,cycling:cycling,
 breather:cycling&&Q.cycle(t,rate).breather,error:error,decodedRAMBytes:0,maxDecodedRAMBytes:32*1024*1024,maxActiveStems:MAX,
 preloaded:Object.keys(preloads).length,
 voices:voices.map(function(v){return {sym:v.sym,name:Q.DATA.files[v.sym],role:v.role,time:v.a.currentTime,
 expected:target(t),paused:v.a.paused,endsAt:v.endsAt||null,enteredAt:v.enteredAt||null,volume:v.volume,readyState:v.a.readyState,src:v.file};})};
}
function emit(){listeners.forEach(function(f){f(state());});}
D.addEventListener("visibilitychange",function(){
 if(D.hidden){
   if(playing){if(autoDone)autoWaitingVisible=autoDone;autoDone=null;pause();hiddenResume=true;}
 }
 else if(hiddenResume){
   hiddenResume=false;
   if(autoWaitingVisible){autoDone=autoWaitingVisible;autoWaitingVisible=null;}
   if(!nativeResume)play();
 }
});
G.addEventListener("pagehide",function(){if(playing)pause();});
function autoplay(done){
 if(playing)return;
 autoDone=done;
 if(D.hidden){autoDone=null;hiddenResume=true;autoWaitingVisible=done;return;}
 play();
 if(ctx&&ctx.addEventListener)ctx.addEventListener("statechange",checkAuto);
}
var autoWaitingVisible=null;
function userStart(){
 var pending=!!autoDone;
 autoDone=null;autoWaitingVisible=null;
 ensureContext();
 if(ctx&&ctx.state!=="running"){try{ctx.resume();}catch(e){}}
 if(pending&&playing){
   // These voices were created before the browser allowed sound. Start them again in this gesture.
   clearAll();playing=false;clearTimeout(timer);
 }
 if(!playing){
   directStart=G.location.protocol!=="file:";
   try{play();}finally{directStart=false;}
 }else play();
}
function cancelAuto(){
 if(autoDone||autoWaitingVisible){autoDone=null;autoWaitingVisible=null;pause();}
}
var nativeResume=false;
G.EPhiTVMusic={
 autoplay:autoplay,userStart:userStart,cancelAuto:cancelAuto,
 nativePause:function(){
   if(playing||hiddenResume){
     if(autoDone){autoWaitingVisible=autoDone;autoDone=null;}
     pause();nativeResume=true;
   }
 },
 nativeResume:function(){
   if(nativeResume){
     nativeResume=false;
     if(autoWaitingVisible){autoDone=autoWaitingVisible;autoWaitingVisible=null;}
     play();
   }
 },
 play:play,pause:function(){autoDone=null;autoWaitingVisible=null;pause();},
 toggle:function(){if(playing){autoDone=null;autoWaitingVisible=null;pause();}else userStart();},
 setPreset:setPreset,setRate:setRate,setCycle:setCycle,state:state,onChange:function(f){listeners.push(f);}};
})(window);
