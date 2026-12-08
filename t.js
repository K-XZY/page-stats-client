/*! page-stats: cookie-free page analytics, https://github.com/K-XZY/page-stats-client */
(function(w,d,n,l){var s=d.currentScript;if(!s||n.doNotTrack=="1"||w.doNotTrack=="1"||n.globalPrivacyControl||n.webdriver)return;
var E=s.getAttribute("data-endpoint")||"https://xzy-ubuntu.tailb405ab.ts.net/hit",S=s.getAttribute("data-site"),
V=(Math.random().toString(36)+"0000000000000").slice(2,14),T=0,M=0,t0=d.hidden?0:Date.now(),h=d.documentElement;
function P(o){o.s=S;o.v=V;var b=JSON.stringify(o);try{if(n.sendBeacon(E,b))return}catch(e){}
try{fetch(E,{method:"POST",body:b,keepalive:!0,credentials:"omit"})}catch(e){}}
function u(){return l.pathname.slice(0,512)}
var q=new URLSearchParams(l.search),o={k:"p",u:u(),h:l.hash.slice(0,128),t:d.title.slice(0,200),r:d.referrer.slice(0,512),
sw:screen.width,sh:screen.height,vw:innerWidth,vh:innerHeight,l:(n.language||"").slice(0,35)},
U={us:"source",um:"medium",uc:"campaign",ut:"term",un:"content"},k;
try{o.z=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
for(k in U)if(q.get("utm_"+U[k]))o[k]=q.get("utm_"+U[k]).slice(0,100);P(o);
function sc(){var p=Math.round(Math.min(1,(scrollY+innerHeight)/Math.max(h.scrollHeight,1))*100);if(p>M)M=p}
function eg(){if(t0){T+=Date.now()-t0;t0=0}P({k:"e",t:Math.min(T,864e5),p:M})}
sc();w.addEventListener("scroll",sc,{passive:!0});w.addEventListener("pagehide",eg);
d.addEventListener("visibilitychange",function(){d.hidden?eg():t0=Date.now()});
w.addEventListener("hashchange",function(){P({k:"h",u:u(),h:l.hash.slice(0,128)})});
d.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href],[data-track]"),m;if(!a)return;
m=a.getAttribute("data-track");if(m)P({k:"c",u:u(),n:m.slice(0,64)});
else if(a.host&&a.host!=l.host&&/^https?:$/.test(a.protocol))P({k:"o",u:u(),x:(a.protocol+"//"+a.host+a.pathname).slice(0,512)})},!0)
})(window,document,navigator,location);
