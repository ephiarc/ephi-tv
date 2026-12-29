/* EPhi Clock TV remote controls. (c) 2026 EPhi Arc LLC. */
(function(){
"use strict";
var D=document,M=window.EPhiTVMusic,root=D.getElementById("scene");
var web=window.EPHI_TV_PLATFORM==="web";
var mode="start",focus=0,items=[],toastTimer=0;
function make(tag,cls,text,parent){var e=D.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;if(parent)parent.appendChild(e);return e;}
var layer=make("div","em-layer","",root);
var toast=make("div","em-toast","",root);toast.setAttribute("role","status");
function fullscreen(){
 if(!web)return;
 var e=D.documentElement,f=e.requestFullscreen||e.webkitRequestFullscreen;
 try{if(!D.fullscreenElement&&!D.webkitFullscreenElement&&f){var p=f.call(e);if(p&&p.catch)p.catch(function(){});}}catch(err){}
}
function state(){return window.__EPHI_TV.state;}
function close(){
 mode="";layer.innerHTML="";layer.style.display="none";items=[];
 var s=state();if(s&&window.__EPHI_TV.key){/* keep the clock as it is */}
}
function button(parent,text,fn,selected){
 var b=make("button","em-btn"+(selected?" em-selected":""),text,parent);b.type="button";
 var i=items.length;b.setAttribute("data-i",String(i));
 b.onclick=function(e){e.stopPropagation();focus=i;fn();};
 items.push({node:b,fn:fn});return b;
}
function paintFocus(){items.forEach(function(it,i){it.node.classList.toggle("em-focus",i===focus);});}
function start(){autoInitial=false;close();M.userStart();fullscreen();}
var autoInitial=true,isAndroid=window.location.hostname==="appassets.androidplatform.net";
function startAutomatically(){
 autoInitial=false;
 M.autoplay(function(result){
   if(result==="playing"){
     if(mode==="start"||(!web&&mode==="")){if(mode==="start")close();}
   }else if(result==="blocked"){
     if(!mode){open("start");focus=0;render();}
   }
 });
 if(!web)close();
}
function open(which){mode=which;focus=0;render();}
function render(){
 var keep=focus;
 layer.innerHTML="";items=[];
 if(!mode){layer.style.display="none";return;}
 layer.style.display="flex";
 var box=make("div","em-box", "",layer);box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");
 var s=M.state();
 if(mode==="start"){
   box.className+=" em-start";
   make("div","em-kicker","EPhi Clock",box);
   make("h1","em-title","Watch and listen",box);
   make("p","em-text",s.label+" · The clock and music play together",box);
   var row=make("div","em-row", "",box);
   button(row,web?"▶  Play fullscreen":"▶  Play music",start,true);
   button(row,"Watch without music",function(){autoInitial=false;M.cancelAuto();close();fullscreen();},false);
   make("p","em-help","Press OK on your remote or tap Play.",box);
 }else if(mode==="music"){
   make("div","em-kicker","EPhi Clock",box);
   make("h1","em-title","Music",box);
   var r1=make("div","em-row em-presets","",box);
   Object.keys(window.EPhiScore.DATA.presets).forEach(function(id){
     button(r1,window.EPhiScore.DATA.presets[id].label,function(){M.setPreset(id);render();},s.preset===id);
   });
   make("p","em-text",s.playing?(s.breather?"Playing · minute solo":"Playing · "+s.label):"Music paused",box);
   var r2=make("div","em-row","",box);
   button(r2,s.playing?"❚❚  Pause":"▶  Play",function(){M.toggle();render();});
   [0.5,1].forEach(function(speed){
     var b=button(r2,speed===.5?"50%":"100%",function(){M.setRate(speed);render();},s.rate===speed);
     b.setAttribute("aria-label","Speed "+(speed===.5?"50%":"100%"));
     b.setAttribute("aria-pressed",s.rate===speed?"true":"false");
   });
   button(r2,s.cycling?"A · Cycle":"B · Continuous",function(){M.setCycle(!s.cycling);render();});
   var r3=make("div","em-row","",box);
   button(r3,"Done",close);
   if(web)button(r3,"Fullscreen",fullscreen);
   make("p","em-help","Arrows move · OK chooses · Back closes",box);
 }else if(mode==="share"){
   make("div","em-kicker","EPhi Clock",box);
   make("h1","em-title","Share EPhi Clock",box);
   var sh=make("div","em-share","",box);
   var img=make("img","em-qr","",sh);img.src="images/qr-tv.png";img.alt="QR code for the EPhi Clock TV page";
   var tx=make("div","em-share-text","",sh);
   make("p","em-text","Scan to open the TV clock.",tx);
   make("p","em-url","ephiarc.com/app?tv=1",tx);
   make("p","em-help","Open it in a TV browser, or cast or mirror this page from a phone or computer.",tx);
   var r=make("div","em-row","",box);
   if(web&&navigator.share){
     button(r,"Share",function(){
       try{navigator.share({title:"EPhi Clock",text:"Watch and listen to EPhi Clock",url:"https://www.ephiarc.com/app?tv=1"}).catch(function(){});}catch(e){}
     });
   }
   if(web){
     var a=make("a","em-btn em-link","Visit ephiarc.com",r);a.href="https://www.ephiarc.com";a.target="_blank";a.rel="noopener";
     items.push({node:a,fn:function(){a.click();}});
   }
   button(r,"Done",close);
   focus=items.length-1;keep=focus;
 }
 focus=Math.max(0,Math.min(keep,items.length-1));paintFocus();
}
function keyName(e){
 var k=e.key,c=e.keyCode;
 if(k==="Escape"||k==="Backspace"||k==="BrowserBack"||k==="GoBack"||k==="XF86Back"||c===461||c===10009||c===8||c===27)return "back";
 if(k==="ArrowLeft"||c===37)return "left";if(k==="ArrowRight"||c===39)return "right";
 if(k==="ArrowUp"||c===38)return "up";if(k==="ArrowDown"||c===40)return "down";
 if(k==="Enter"||c===13||c===23||k===" ")return "OK";
 if(k==="MediaPlayPause"||k==="MediaPlay"||k==="MediaPause"||c===179||c===415||c===85||c===126||c===127)return "play";
 if(k==="m"||k==="M")return "music";
 return "";
}
function handle(k,e){
 if(k==="play"){
   if(mode==="start"){start();return true;}
   if(e&&e.key==="MediaPlay")M.play();
   else if(e&&e.key==="MediaPause")M.pause();
   else M.toggle();
   if(mode)render();
   var s=M.state();show(s.playing?"Playing "+s.label:"Music paused");
   return true;
 }
 if(k==="music"){if(mode==="music")close();else open("music");return true;}
 if(!mode)return false;
 if(k==="back"){if(mode==="start"){autoInitial=false;M.cancelAuto();}close();return true;}
 if(k==="OK"){if(items[focus])items[focus].fn();return true;}
 if(k==="left"||k==="right"){
   focus=(focus+(k==="right"?1:-1)+items.length)%items.length;paintFocus();return true;
 }
 if(k==="up"||k==="down"){
   var cur=items[focus];if(!cur)return true;
   var a=cur.node.getBoundingClientRect(),best=-1,score=1e9;
   items.forEach(function(it,i){
     var b=it.node.getBoundingClientRect(),dy=(b.top+b.height/2)-(a.top+a.height/2);
     if((k==="up"&&dy< -5)||(k==="down"&&dy>5)){
       var dx=Math.abs((b.left+b.width/2)-(a.left+a.width/2)),v=Math.abs(dy)*3+dx;
       if(v<score){score=v;best=i;}
     }
   });
   if(best>=0)focus=best;paintFocus();return true;
 }
 return true;
}
window.addEventListener("keydown",function(e){
 var k=keyName(e);if(!k)return;
 if(e.repeat&&(k==="OK"||k==="play")&&(mode||k==="play")){e.preventDefault();e.stopImmediatePropagation();return;}
 if(handle(k,e)){e.preventDefault();e.stopImmediatePropagation();}
},true);
var oldBack=window.__EPHI_TV_BACK;
window.__EPHI_TV_BACK=function(){if(mode){close();return true;}return oldBack();};
function show(t){toast.textContent=t;toast.style.display="block";clearTimeout(toastTimer);toastTimer=setTimeout(function(){toast.style.display="none";},2400);}
var lastError="";
M.onChange(function(s){if(s.error&&s.error!==lastError)show(s.error);lastError=s.error;});
if(web)D.documentElement.classList.add("em-web");
window.EPhiTVUI={
 open:open,close:close,mode:function(){return mode;},
 nativeStart:function(){if(autoInitial&&state().mode!=="saver")startAutomatically();}
};
if(state().mode==="saver")close();
else{
 render();
 if(!isAndroid)startAutomatically();
}
})();
