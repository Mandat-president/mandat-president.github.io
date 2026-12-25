/* Musique : de vrais morceaux libres (CC0, OpenGameArt).
   accueil « The Field Of Dreams », Paulius Jurgelevičius · calme « Another August » et « Sirens in Darkness », The Cynic Project · guerre « Laments of the War », Cethiel */
window.MUSIQUE=(function(){
const F={accueil:['musique-accueil.mp3'],calme:['musique-calme-1.mp3','musique-calme-2.mp3','musique-accueil.mp3'],guerre:['musique-guerre.mp3']},VOL={accueil:.9,calme:.75,guerre:.75};
/* les fichiers sont déjà enregistrés tout bas (-26 LUFS) : l'iPhone ignore a.volume */
/* un seul lecteur : une fois débloqué par le premier geste, il peut changer de morceau tout seul */
const a=new Audio();a.preload='auto';
let on=true,scene=null,joue=null,rang={accueil:0,calme:0,guerre:0},temps={},bas=false,vol=0,tm,echecs=0;
const cible=()=>!on||!scene||joue!==scene?0:VOL[scene]*(bas?.2:1);
const lancer=()=>{if(!on||!scene||document.hidden)return;const p=a.play();p&&p.catch(()=>{})};
function charger(k){joue=k;const f=F[k][rang[k]%F[k].length],d=window.MUSIQUE_DATA?.[f]||f;a.src=d;const t=temps[k];if(t)a.addEventListener('loadedmetadata',()=>{if(joue===k)try{a.currentTime=t}catch{}},{once:true});lancer()}
/* le volume glisse ; quand il touche zéro, on change de morceau ou on s'arrête */
function pas(){const c=cible();vol=c>vol?Math.min(c,vol+.02):Math.max(c,vol-.035);a.volume=vol;if(vol>0||c>0){if(vol===c&&joue===scene){clearInterval(tm);tm=0}return}
 clearInterval(tm);tm=0;if(joue&&joue!==scene)temps[joue]=a.currentTime;if(on&&scene){if(joue!==scene){charger(scene);glisser()}}else a.pause()}
const glisser=()=>{tm||=setInterval(pas,50)};
a.addEventListener('ended',()=>{echecs=0;temps[joue]=0;rang[joue]++;vol=0;charger(joue);glisser()});
a.addEventListener('error',()=>{if(joue&&echecs++<4){temps[joue]=0;rang[joue]++;setTimeout(()=>joue&&charger(joue),1500*echecs)}});
/* les navigateurs attendent souvent un geste avant de laisser partir la musique */
for(const e of['pointerup','touchend','click','keydown'])addEventListener(e,()=>{if(on&&scene&&a.paused&&a.src){vol=a.volume=0;lancer();glisser()}},{passive:true,capture:true});
document.addEventListener('visibilitychange',()=>document.hidden?a.pause():lancer());
return{scene(k){if(k===scene)return;scene=k;if(on)glisser()},actif(x){if(on===x)return;on=x;if(x&&joue===scene)lancer();glisser()},baisser(x){if(bas!==x){bas=x;glisser()}},get etat(){return{on,scene,joue,morceau:joue&&F[joue][rang[joue]%F[joue].length],vol:+vol.toFixed(2),pause:a.paused,t:+a.currentTime.toFixed(1),erreur:a.error?.message}}}
})();
