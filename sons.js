/* Sons du jeu, sans musique. Tout est dans sons.mp3 : PLAN donne [début, durée, boucle] en secondes. */
window.SONS=(function(){
const PLAN={"clic":[0.12,0.171],"marteau":[0.411,1.7],"tampon":[2.231,2.253],"telephone":[4.603,3.579],"telex":[8.302,2.012],"pieces":[10.435,1.387],"photos":[11.942,2.6],"papier":[14.662,1.251],"chantier":[16.033,3.6],"avion":[19.753,7.2],"missile":[27.073,1.193],"explosion":[28.386,2.328],"sirene":[30.833,5.0],"tonnerre":[35.953,6.0],"seisme":[42.073,5.0],"acclamation":[47.193,5.5],"applaudis":[52.813,4.2],"huees":[57.133,4.3],"labo":[61.553,2.4],"ville":[64.32324,12.0,1],"vent":[76.94324,12.0,1],"pluie":[89.56324,8.5,1],"guerre":[98.68324,13.0,1],"colere":[112.30324,11.0,1]};
let ac,buf,charge,sortie,effets,fond,coupe=false,ambOn=true,veut={},boucles={},dernier={};
function demarrer(){
 if(coupe)return;
 try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();sortie=ac.createDynamicsCompressor();sortie.threshold.value=-14;sortie.ratio.value=5;sortie.connect(ac.destination);effets=ac.createGain();effets.gain.value=.55;effets.connect(sortie);fond=ac.createGain();fond.gain.value=ambOn?1:0;const doux=ac.createGain();doux.gain.value=.6;fond.connect(doux);doux.connect(sortie)}
 if(ac.state!=='running'&&!document.hidden)ac.resume().catch(()=>{});
 charge??=(window.SONS_DATA?Promise.resolve(Uint8Array.from(atob(window.SONS_DATA),c=>c.charCodeAt(0)).buffer):fetch('sons.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()})).then(b=>new Promise((o,n)=>ac.decodeAudioData(b,o,n))).then(b=>{buf=b;ambiance(veut)}).catch(()=>{setTimeout(()=>{charge=null},15000)})}catch{}
}
/* un son : volume 0..1, vitesse, délai en secondes. Le même son ne se répète pas trop vite. */
function jouer(k,v=.5,vit=1,delai=0){
 if(coupe||!buf||!ac||ac.state!=='running'||document.hidden||!PLAN[k])return false;
 const t=ac.currentTime+delai,p=PLAN[k],min=k==='clic'?.04:Math.min(1.6,p[1]*.45);if(t-(dernier[k]??-9)<min)return false;dernier[k]=t;
 const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf;s.playbackRate.value=vit*(.97+Math.random()*.06);g.gain.value=v;s.connect(g).connect(effets);s.start(t,p[0],p[1]);s.onended=()=>g.disconnect();return true}
/* ambiance : {nom: volume}. Les boucles montent et descendent en douceur. */
function ambiance(o){veut=o;if(!buf||!ac||coupe)return;const t=ac.currentTime;
 for(const k in o)if(o[k]>0&&!boucles[k]&&ambOn){const s=ac.createBufferSource(),g=ac.createGain(),p=PLAN[k];s.buffer=buf;s.loop=true;s.loopStart=p[0];s.loopEnd=p[0]+p[1];g.gain.value=0;s.connect(g).connect(fond);s.start(t,p[0]+Math.random()*p[1]*.8);boucles[k]={s,g,v:0}}
 for(const k in boucles){const b=boucles[k],v=ambOn?o[k]||0:0;if(b.v!==v){b.v=v;b.g.gain.cancelScheduledValues(t);b.g.gain.setTargetAtTime(v,t,.7);b.fin=v?0:t+4}else if(!v&&b.fin&&t>b.fin){b.s.stop();b.g.disconnect();delete boucles[k]}}}
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend().catch(()=>{}):coupe||ac.resume().catch(()=>{})});
for(const e of['pointerup','keydown','touchend'])addEventListener(e,demarrer,{passive:true,capture:true});
return{jouer,ambiance,PLAN,couper(x){coupe=x;if(ac)x?ac.suspend().catch(()=>{}):demarrer()},ambOn(x){ambOn=x;if(fond)fond.gain.setTargetAtTime(x?1:0,ac.currentTime,.3);ambiance(veut)},baisser(x){if(fond&&ambOn)fond.gain.setTargetAtTime(x?.15:1,ac.currentTime,.25)},get etat(){return{pret:!!buf,ctx:ac?.state,boucles:Object.fromEntries(Object.entries(boucles).map(([k,b])=>[k,b.v])),dernier:{...dernier}}}}
})();
