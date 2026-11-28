/* Page logic and event artwork. Content lives in data.js. */
var LS=["en","hi","mr"],L=0;
try{var sv=localStorage.getItem("lang");if(sv)L=+sv;else{var nl=(navigator.language||"").slice(0,2);L=nl=="hi"?1:nl=="mr"?2:0}}catch(e){}
function g(s){return s.split("|")[L]}
function G(a,b,c){return '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset=".55" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient></defs><rect width="400" height="240" fill="url(#g)"/>'}
function pet(x,y,r,n,rx,ry,f,o){var s="";for(var i=0;i<n;i++)s+='<ellipse cx="'+x+'" cy="'+(y-r)+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" opacity="'+o+'" transform="rotate('+(360/n*i)+' '+x+' '+y+')"/>';return s}
function cc(x,y,r,f,o){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" opacity="'+(o||1)+'"/>'}
function fl(x,y,r,a,b){return pet(x,y,r*.55,10,r*.2,r*.42,a,.95)+cc(x,y,r*.2,b)}
function uri(b){return "data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">'+b+'</svg>')}
var br="#7a3b1d",gl="#ffe08a",ARCH=[[90,170],[98,125],[125,85],[165,58],[200,50],[235,58],[275,85],[302,125],[310,170]],BULB=[[0,30],[50,48],[100,55],[150,48],[200,30],[250,12],[300,5],[350,12],[400,30]],fx=function(x,r){return '<g transform="rotate('+r+' '+x+' 170)"><path d="M'+(x-15)+' 90h30l-5 80q-10 10-20 0z" fill="#fff" opacity=".3" stroke="#fff" stroke-width="2"/><path d="M'+x+' 178v36M'+(x-15)+' 214h30" stroke="#fff" stroke-width="3"/></g>'};
var ART={
mehendi:uri(G("#c8f7d4","#34d3a5","#ff9a62")+pet(300,92,44,14,11,30,br,.5)+pet(300,92,24,10,7,17,br,.65)+cc(300,92,8,br,.8)+pet(70,185,34,12,9,24,br,.45)+pet(70,185,18,8,6,13,br,.6)+'<path d="M150 40c30-10 50 20 30 45s-45 10-30-15" fill="none" stroke="'+br+'" stroke-width="3" opacity=".6"/>'+cc(190,170,5,br,.6)+cc(215,185,4,br,.6)+cc(160,200,4,br,.6)),
sangeet:uri(G("#2a0f5e","#b02a8f","#ff6a4d")+'<polygon points="90,0 130,0 230,240 10,240" fill="#fff" opacity=".13"/><polygon points="250,0 290,0 400,240 190,240" fill="#ffd1f0" opacity=".12"/>'+cc(60,60,22,"#ff7ac8",.5)+cc(340,50,28,"#7ae0ff",.45)+cc(300,170,18,gl,.55)+cc(120,190,26,"#b48cff",.5)+cc(210,70,12,"#fff",.6)+'<text x="170" y="150" font-size="64" fill="#fff" opacity=".85">♫</text><text x="290" y="110" font-size="40" fill="'+gl+'">♪</text><text x="60" y="130" font-size="34" fill="#fff" opacity=".6">♪</text>'),
haldi:uri(G("#fff6b0","#ffc93a","#ff8a2b")+fl(80,70,44,"#ff9d00","#b34700")+fl(330,60,38,"#ffb300","#b34700")+fl(250,185,48,"#ff8a00","#b34700")+fl(40,190,30,"#ffd23f","#c25a00")+fl(180,40,24,"#ffd23f","#c25a00")+cc(150,140,6,"#fff",.6)+cc(120,200,4,"#fff",.6)+cc(370,140,5,"#fff",.6)),
wedding:uri(G("#ffa8b8","#ff5d8f","#7b2cbf")+'<path d="M90 240V130a110 110 0 0 1 220 0v110" fill="none" stroke="'+gl+'" stroke-width="7" stroke-linecap="round"/>'+ARCH.map(function(p){return fl(p[0],p[1],12,"#ff9d00","#b34700")}).join("")+'<path d="M200 205c-30-28-14-58 0-84 14 26 30 56 0 84z" fill="#ffd166"/><path d="M200 205c-14-14-6-32 0-44 6 12 14 30 0 44z" fill="#ff7a45"/><g fill="none" stroke="#fff3c4" stroke-width="5"><circle cx="330" cy="205" r="20"/><circle cx="352" cy="205" r="20"/></g>'+cc(50,60,4,"#fff",.8)+cc(360,90,3,"#fff",.8)+cc(30,120,3,"#fff",.7)),
reception:uri(G("#1b1464","#5b2ea6","#e63e8e")+'<path d="M0 30Q100 80 200 30T400 30" fill="none" stroke="#fff" opacity=".6"/>'+BULB.map(function(p){return cc(p[0],p[1]+6,6,gl)+cc(p[0],p[1]+6,12,gl,.25)}).join("")+fx(170,-14)+fx(235,14)+cc(60,150,5,"#fff",.6)+cc(340,140,7,"#fff",.5)+cc(300,200,4,"#fff",.7)+cc(90,200,6,"#ff9ad0",.6)+cc(210,110,4,"#fff",.9)),
engage:uri(G("#ffd9e6","#ff8fb8","#a96bff")+'<g fill="none" stroke="#ffe08a" stroke-width="8"><circle cx="170" cy="130" r="42"/><circle cx="222" cy="130" r="42"/></g><polygon points="196,52 210,68 196,88 182,68" fill="#fff" opacity=".92"/>'+cc(60,60,5,"#fff",.8)+cc(340,70,4,"#fff",.8)+cc(80,190,4,"#fff",.7)+cc(330,190,6,"#fff",.6)+fl(40,200,26,"#ff9d00","#b34700")+fl(360,40,24,"#ff9d00","#b34700")),
ritual:uri(G("#ffd27a","#ff8a3d","#c2185b")+[[120,170],[200,150],[280,170]].map(function(p){var x=p[0],y=p[1];return cc(x,y-20,28,"#fff6c8",.35)+'<path d="M'+(x-30)+' '+y+'q30 36 60 0z" fill="#8a3a14"/><path d="M'+x+' '+(y-4)+'c-12-14-5-26 0-36 5 10 12 22 0 36z" fill="#ffe08a"/>'}).join("")+fl(40,50,26,"#ff9d00","#b34700")+fl(360,60,26,"#ff9d00","#b34700")+cc(200,50,4,"#fff",.8)+cc(90,110,3,"#fff",.7)+cc(320,120,4,"#fff",.7))
};
function $(i){return document.getElementById(i)}
function t(k){return g(T[k])}
function map(k){return V[k].m||"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(g(V[k].n))}
function ft(h,m){var mm=(m<10?"0":"")+m,h12=h%12||12;
 if(L==0)return h12+":"+mm+(h<12?" AM":" PM");
 var p=h<12?0:h<16?1:h<20?2:3;
 var w=(L==1?["सुबह","दोपहर","शाम","रात"]:["सकाळी","दुपारी","सायंकाळी","रात्री"])[p];
 return w+" "+h12+":"+mm+(L==1?" बजे":" वाजता")}
function when(x){return g(D[x.day])+" · "+ft(x.h,x.m)}
function cd(ms){var m=Math.floor(ms/6e4),d=Math.floor(m/1440),h=Math.floor(m%1440/60);m%=60;
 return d>0?d+" "+t("ud")+" "+h+" "+t("uh"):h>0?h+" "+t("uh")+" "+m+" "+t("um"):m+" "+t("um")}
function render(){
 document.documentElement.lang=LS[L];
 document.querySelectorAll("[data-t]").forEach(function(n){n.textContent=t(n.getAttribute("data-t"))});
 $("lang").innerHTML=["English","हिन्दी","मराठी"].map(function(n,i){return '<button data-l="'+i+'"'+(i==L?' class="on"':'')+'>'+n+'</button>'}).join("");
 var ev="",tl="",vh="",cur="";
 E.forEach(function(x){
  ev+='<div class="card ev" id="c-'+x.id+'"><div class="in"><h3>'+g(x.n)+'</h3><div class="meta">'+when(x)+' · '+g(V[x.v].n)+'</div><div>'+g(x.d)+'</div>'+(x.t?'<span class="tag">'+t("dress")+': '+g(x.t)+'</span>':'')+'<div style="margin-top:8px"><a class="link" href="'+map(x.v)+'" target="_blank" rel="noopener">'+t("open")+'</a></div></div></div>';
  if(x.day!=cur){if(cur)tl+='</div>';cur=x.day;tl+='<div class="day">'+g(D[cur])+'</div><div class="tl card">'}
  x.sc.forEach(function(r,i){tl+='<div data-e="'+x.id+'"><b>'+ft(r[0],r[1])+'</b>'+(i==0?'<strong>'+g(x.n)+'</strong> — ':'')+g(r[2])+'</div>'});
 });
 tl+='</div>';
 Object.keys(V).forEach(function(k){vh+='<div class="card"><h3>'+g(V[k].n)+'</h3><div class="meta">'+g(V[k].a||"")+'</div><a class="link" href="'+map(k)+'" target="_blank" rel="noopener">'+t("getdir")+'</a></div>'});
 $("evlist").innerHTML=ev;$("tl").innerHTML=tl;$("vlist").innerHTML=vh;
 $("slist").innerHTML=S.map(function(x){return '<div class="card"><h3>'+g(x.n)+'</h3><div class="meta">'+g(x.a)+'</div><a class="link" href="'+x.m+'" target="_blank" rel="noopener">'+t("getdir")+'</a></div>'}).join("");
 $("clist").innerHTML=C.map(function(c){return '<p class="meta" style="margin:6px 0 0"><b style="color:var(--ink)">'+g(c.n)+'</b> · <a class="link" href="tel:+91'+c.p+'">+91 '+c.p.slice(0,5)+' '+c.p.slice(5)+'</a></p>'}).join("");
 E.forEach(function(x){$("c-"+x.id).style.backgroundImage='url("'+ART[x.art||x.id]+'")'});
 tick();
}
function tick(){
 var now=Date.now(),nx=null,p=$("panel");
 for(var i=0;i<E.length;i++){if(new Date(E[i].e).getTime()>now){nx=E[i];break}}
 if(!nx){$("nlbl").textContent=t("thanks");$("nttl").textContent=t("thanksub");$("ncd").textContent="";p.innerHTML="";return}
 var st=new Date(nx.s).getTime(),live=now>=st;
 $("nlbl").textContent=live?t("live"):t("next");
 $("nttl").textContent=g(nx.n);
 $("ncd").textContent=live?t("livetag"):t("inA")+cd(st-now)+(t("inB")?" "+t("inB"):"");
 p.innerHTML='<p><b>'+when(nx)+'</b></p><p>'+g(V[nx.v].n)+'<br><span style="opacity:.8">'+g(V[nx.v].a||"")+'</span></p><p style="opacity:.85">'+g(nx.d)+'</p><a class="btn" href="'+map(nx.v)+'" target="_blank" rel="noopener">'+t("dir")+'</a>';
 E.forEach(function(x){
  var past=new Date(x.e).getTime()<=now,c=$("c-"+x.id);
  if(c)c.classList.toggle("past",past);
  document.querySelectorAll('[data-e="'+x.id+'"]').forEach(function(n){n.classList.toggle("past",past)});
 });
}
$("lang").onclick=function(e){var b=e.target.closest("button");if(!b)return;L=+b.getAttribute("data-l");try{localStorage.setItem("lang",L)}catch(x){}render()};
$("nbtn").onclick=function(){var o=$("next").classList.toggle("open");this.setAttribute("aria-expanded",o)};
var gl=$("glow");
function lit(e){gl.style.opacity=1;gl.style.transform="translate("+e.clientX+"px,"+e.clientY+"px)";
 var c=e.target.closest?e.target.closest(".card"):null;
 document.querySelectorAll(".lit").forEach(function(n){if(n!==c)n.classList.remove("lit")});
 if(c){var r=c.getBoundingClientRect();c.style.setProperty("--x",e.clientX-r.left+"px");c.style.setProperty("--y",e.clientY-r.top+"px");c.classList.add("lit")}}
function fade(){gl.style.opacity=0;document.querySelectorAll(".lit").forEach(function(n){n.classList.remove("lit")})}
document.addEventListener("pointermove",lit);document.addEventListener("pointerdown",lit);
["pointerup","pointercancel","pointerleave"].forEach(function(n){document.addEventListener(n,fade)});
render();setInterval(tick,30000);
