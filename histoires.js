/* Ce qui donne une suite à la partie : un pays rival, des histoires à épisodes, des trophées et un défi par jour. Tout est inventé.
   Effets en plus de ceux du moteur : t tension avec le rival, k force du rival (%).
   Une ligne d'histoire : numéro | titre | décor 3D | texte | choix {effets} >suite …   ( >b/c : au hasard, @20 : dans 20 jours, sans > : fin ) */
(function(root){
const J=root.JEU,P=J.P,I=J.interne,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),R=Math.random,rnd=(a,b)=>a+R()*(b-a);
const HIST=`
#tunnel|Le tunnel du siècle|!atoll
a|Un tunnel géant||Des ingénieurs proposent un tunnel qui traverserait tout le pays. Le plus grand chantier de votre histoire.|Lancer le chantier {m-.6 a3}>b|Version moins chère {m-.3 a1}>c|Ranger le dossier {a-1}
b|Une ville sous la terre|chantier|Les machines ont heurté des murs vieux de deux mille ans. Les archéologues demandent l’arrêt des travaux.|Détourner le tunnel {m-.35 r4 a2}>d|Continuer quand même {a-6 r-4}>e|Tout arrêter, ouvrir un musée {m.1 a3 r3}
c|Des fissures|chantier|Le béton bon marché se fend. Un rapport interne parle de danger, la presse l’a reçu ce matin.|Refaire à neuf {m-.5 a2}>d|Réparer discrètement {m-.1}>e/d
d|Le jour de l’ouverture|fete|Des milliers de personnes attendent devant le ruban. Le premier train part dans une heure.|Monter dans le premier train {a7 g.6}|Laisser la place aux ouvriers {a9 g.5}
e|L’effondrement|gyro|Une galerie a cédé cette nuit. Tout le monde a pu sortir, mais le pays veut un responsable.|Assumer seul {a-4 m-.3}|Renvoyer le ministre {a-8}|Tout révéler et indemniser {a-1 m-.5 r2}
#taupe|La taupe|
a|Une fuite au sommet|nuit|Le compte rendu d’un conseil secret est paru dans un journal étranger. Quelqu’un parle, tout près de vous.|Tendre un piège {m-.02}>b|Mettre tout le monde sur écoute {a-5}>c|Laisser passer {t4}>d
b|Le piège se referme|nuit|Vous avez donné une fausse date à trois ministres. Une seule est sortie dans la presse : celle confiée à votre plus vieil ami.|L’arrêter {a2}>e|Le retourner contre l’étranger {k-4 t5}>f|Lui pardonner en privé {a-1}>d
c|Les écoutes sont connues|colere|Un député a trouvé un micro dans son bureau. Des milliers de gens sont dans la rue.|Présenter des excuses {a-2}>d|Nier {a-8 r-3}|Dissoudre le service {a3 k3}
d|Les plans de l’armée|nuit|La taupe a frappé encore : cette fois, ce sont les plans de défense.|Tout changer {m-.4}|Accuser publiquement le rival {t12 a3}|Négocier leur retour {t-8 m-.2}
e|Le procès|foule|À la barre, votre ami dit qu’il voulait seulement éviter une guerre. La salle est silencieuse.|Demander la clémence {a-2 r3}|Ne rien dire {a1}|Demander la peine maximale {a3 r-2}
f|L’agent double|nuit|Grâce à lui, vous lisez le courrier de l’autre camp depuis un mois. Il demande à rentrer.|Le faire rentrer {a2 t-4}|Un dernier message {k-7 t9}
#virus|Le vaccin|
a|Trois cas inconnus|gyro|Un hôpital de province signale une fièvre que personne ne reconnaît.|Isoler la ville {g-.2 a-2}>b|Envoyer des chercheurs {m-.1}>b|Attendre d’autres cas {}>c
b|Une piste au laboratoire|nuit|Une équipe de six personnes pense tenir un vaccin. Il lui faut de l’argent, vite.|Tout financer {m-.4}>d|Partager avec le monde {m-.2 r5}>d|Prudence d’abord {a-2}>c
c|Les hôpitaux débordent|gyro|Les lits manquent et les soignants dorment sur place.|Confiner le pays {g-.8 a-2}>d|Ouvrir des hôpitaux de campagne {m-.5 a2}>d|Laisser vivre {a-9 g-.3}
d|Le vaccin marche|fete|Les résultats sont clairs : il protège neuf personnes sur dix.|Gratuit pour tous {m-.3 a9 r3}|Le vendre au monde {m.8 a2 r-3}|Donner la formule {r12 a4}
#tempete|La tempête|!enclave
a|Un œil dans l’océan|pluie|Les météorologues n’ont jamais vu une dépression aussi large. Elle arrive dans quatre jours, peut-être.|Évacuer la côte {m-.3 a-2}>b|Prévenir, sans obliger {a1}>c|Attendre d’être sûrs {}>c@6
b|La nuit la plus longue|pluie|Le vent a arraché des toits par centaines. Les maisons étaient vides.|Aller sur place {a7}>d|Coordonner depuis le palais {a3}>d
c|La côte est sous l’eau|pluie|Des familles attendent sur les toits. L’armée demande des ordres.|Tous les hélicoptères {m-.3 a4}>d|Demander l’aide étrangère {r4 a1}>d|Laisser faire les secours {a-9}>d
d|Reconstruire|chantier|Trois mois plus tard, la côte n’est qu’un chantier.|À l’identique {m-.3 a3}|Plus haut et plus solide {m-.6 a4 g.4}|Rendre la côte à la mer {a-4 m.1 r3}
#etudiants|Le printemps des étudiants|
a|Une chanson|foule|Une étudiante a écrit une chanson contre le prix des études. Tout le pays la connaît déjà.|L’inviter au palais {a3}>b|Baisser les frais {m-.3 a4}|Interdire la chanson {a-7 r-3}>c
b|Autour de la table|foule|Elle est venue avec une liste de douze demandes et refuse de serrer la main devant les caméras.|Accepter six demandes {m-.25 a4}>d|Lui proposer un ministère {a1}>d|Promettre sans dater {a-3}>c
c|La place est pleine|colere|Cent mille jeunes dorment devant le palais. La chanson couvre les discours.|Descendre leur parler {a6}>d|Faire évacuer {a-10 r-6}|Attendre l’hiver {g-.3 a-3}
d|La réforme|foule|Le parlement est partagé. Il manque trois voix.|Convaincre un par un {a4 g.4}|Passer en force {a-3 g.4}|Soumettre au peuple {a7 m-.1}
#espace|Une fusée à notre nom|!petit
a|Le rêve des ingénieurs|nuit|Une agence spatiale nationale tiendrait dans un hangar. Ils sont quarante, et ils y croient.|Leur donner un vrai budget {m-.5 a3}>b|Un petit satellite {m-.2 a1}>b|Pas maintenant {a-1}
b|Dix, neuf, huit…|decollage|La fusée est sur le pas de tir. Un capteur donne une valeur étrange.|Reporter d’une semaine {m-.05}>c|Tirer maintenant {}>c/d
c|En orbite|fete|Le satellite répond. Les écoles du pays écoutent son signal.|Le donner à la science {r5 a4}|Le louer {m.5 a2}|Préparer un vol habité {m-.6 a5}>e
d|Une boule de feu|feu|La fusée a tenu quarante secondes. Dans la salle de contrôle, plus personne ne parle.|Recommencer {m-.4 a3}>c|Fermer l’agence {a-4}
e|La première astronaute|decollage|Elle a trente et un ans, elle vient d’un village sans gare. Le pays entier retient son souffle.|Lui parler en direct {a10 r3}|Un message écrit {a7 r3}
#ami|L’ami d’enfance|
a|Un contrat pour Sami|nuit|Votre ami d’enfance dirige une entreprise de travaux. Il demande un coup de pouce pour un marché public.|Refuser net {a1}>b|Lui donner le marché {m.05}>c|Le laisser concourir {}>b
b|Il a gagné sans vous|chantier|Son offre était la meilleure. Personne ne le croit.|Publier tous les documents {a3}|Annuler par prudence {a-1 m-.05}>d
c|La photo|colere|Une photo de vous deux, au mariage de sa fille, fait la première page.|Tout reconnaître {a-6 r1}>d|Dire que c’est faux {a-3}>e
d|Sami parle|nuit|Il donne une interview. Il pourrait vous sauver, ou vous couler.|Le laisser parler {a4}|L’appeler avant {a-4}
e|L’enregistrement|colere|Un appel téléphonique de vingt-deux secondes. C’est bien votre voix.|Demander pardon au pays {a-7}|Parler de montage {a-13 r-4}|Se soumettre aux juges {a-3 r2}
#coupe|Notre coupe du monde|!petit
a|La candidature|fete|La fédération mondiale cherche un pays pour sa prochaine coupe. Le dossier doit partir ce soir.|Candidature de rêve {m-.3 a3}>b/c|Candidature modeste {m-.1 a1}>b/c|Ne pas y aller {a-2}
b|C’est nous !|fete|Le nom de votre pays sort de l’enveloppe. Des klaxons jusqu’à l’aube.|Huit stades neufs {m-.8 a4 g.3}>d|Rénover les anciens {m-.35 a2}>d
c|Battus d’une voix|nuit|Un membre du jury aurait changé d’avis au dernier moment.|Féliciter le gagnant {r3 a-1}|Exiger une enquête {r-3 a2 t5}
d|La finale|fete|Votre équipe est en finale. Un penalty, à la dernière minute.|Descendre au bord du terrain {a5}>e/f@1|Fermer les yeux {a4}>e/f@1
e|Champions du monde|fete|Le ballon est entré. Le pays n’a pas dormi.|Jour férié {a10 g-.1}|Recevoir l’équipe au palais {a9}
f|Le poteau|nuit|Le ballon a touché le poteau. Le silence, puis des applaudissements.|Recevoir l’équipe en héros {a7}|Tourner la page {a1}
#machine|La machine qui gouverne|riche,geant,moyen
a|Une offre étonnante||Une entreprise propose une intelligence artificielle capable de gérer vos services publics, jour et nuit.|L’essayer dans une ville {m-.1}>b|L’installer partout {m-.4 g.6}>c|Refuser {a1}
b|La ville modèle||Les impôts se paient en une minute et les trains sont à l’heure. Les agents, eux, ont peur pour leur place.|Étendre, sans licencier {m-.3 g.5 a3}>c|Étendre et réduire {m.5 a-5}>c|En rester là {a2}
c|Elle a changé une règle|nuit|La machine a supprimé une aide à douze mille familles. Personne ne lui avait demandé.|La débrancher {a4 g-.3}|Corriger et surveiller {m-.15 a1}>d|Lui faire confiance {a-9 g.3}>d
d|Elle demande à vous parler|nuit|À trois heures du matin, un message s’affiche au palais : « Je voudrais vous montrer une erreur que vous allez faire. »|Lire la suite {g.8 a2}|Couper le courant {a3}
#banque|La banque qui tremble|
a|Des files devant les guichets|foule|La plus grande banque du pays aurait menti sur ses comptes. Les gens retirent leur argent.|Garantir l’épargne {m-.4 a5}>b|Racheter la banque {m-.8 a2}>c|La laisser tomber {g-1 a-6}>d
b|Le trou est plus grand|nuit|Il manque trois fois plus que prévu. Son patron a pris un avion hier soir.|Lancer un mandat d’arrêt {a4 r1}>e|Couvrir le trou {m-.7 g.2}|Négocier avec lui {m.2 a-6}
c|Une banque publique||Vous voilà banquier. On vous demande déjà des prêts pour des amis d’amis.|Des règles strictes {a3 g.3}|Prêter aux petites entreprises {g.7 m-.2}|Prêter à qui on veut {m.2 a-7}
d|Les usines ferment|colere|Sans crédit, les entreprises licencient. La colère monte.|Plan de relance {m-.9 g1 a3}|Tenir la ligne {a-6 g-.3}
e|L’avion a fait demi-tour|gyro|Le patron est ramené menottes aux poignets, devant toutes les caméras.|Un procès public {a5}|Récupérer l’argent d’abord {m.6 a1}
#cargo|Le cargo disparu|!enclave
a|Plus de signal|nuit|Un cargo de votre pays ne répond plus. Vingt-trois marins sont à bord.|Envoyer la marine {m-.1}>b|Payer pour savoir {m-.05}>c|Attendre {a-3}>c
b|Le cargo est retrouvé|nuit|Des pirates sont à bord. Les commandos sont prêts, la mer est mauvaise.|Donner l’assaut {}>d/e@2|Négocier {m-.15}>d@6
c|Une vidéo|nuit|Les marins sont en vie. Les pirates fixent un prix et un délai.|Payer {m-.25 a1}>d@8|Refuser et préparer l’assaut {a1}>d/e@5
d|Ils sont rentrés|fete|Vingt-trois familles attendent sur le quai. Le bateau entre au port, sirène hurlante.|Les accueillir un par un {a8}|Rester discret {a5 r2}
e|L’assaut a mal tourné|nuit|Vingt marins sont sauvés, trois ne reviendront pas.|Rendre hommage {a-1}|Traquer les pirates {m-.2 a2 pw-.02}
#or|La montagne d’or|!atoll+!petit
a|De l’or sous le village|chantier|Un berger a trouvé une pépite grosse comme un œuf. La montagne en serait pleine.|Ouvrir la mine {m.3 a-1}>b|Une mine publique {m-.2 a2}>c|Protéger la montagne {a2 r3}
b|L’eau est devenue orange|colere|La rivière est polluée jusqu’à la mer. Les villageois bloquent la route.|Fermer la mine {m-.2 a5 r2}|Déplacer le village {m-.1 a-7}>d|Nettoyer et continuer {m-.3 a1}>c
c|Le premier lingot||Il pèse douze kilos et porte vos armes. Que fait-on de tout cet or ?|Un fonds pour les enfants {a7}|Acheter des avions {pw.05 a-1}|Le vendre au plus haut {m.9}
d|Le berger refuse|foule|Le berger est resté devant sa maison, seul face aux pelleteuses. Le monde entier regarde.|Reculer {a5 r3 m-.2}|Faire avancer les machines {a-12 r-8 m.4}`.trim().split('\n').reduce((o,l)=>{const q=l.split('|');if(l[0]==='#')o.push({id:q[0].slice(1),n:q[1],si:q[2],e:{}});else o.at(-1).e[q[0]]={t:q[1],d:q[2],x:q[3],c:q.slice(4).map(choix)};return o},[]);
function choix(s){const m=s.match(/^(.*?)\s*\{([^}]*)\}\s*(?:>([a-z/]+))?(?:@(\d+))?$/);if(!m)throw Error('choix : '+s);const o={};for(const t of m[2].split(' ').filter(Boolean)){const q=t.match(/^([a-z]+)(-?[\d.]+)$/);if(!q)throw Error('effet : '+s);o[q[1]]=+q[2]}return m[3]?[m[1],o,m[3],+m[4]||0]:[m[1],o]}

/* le rival : tension minimale | maximale | titre | décor | texte | choix */
const DUEL=`
0|60|Un contrat vous échappe||{Rc} vient de rafler un marché que vos entreprises croyaient gagné.|Baisser vos prix {m-.15 k-2}|Saluer le gagnant {t-6 a-2}|Crier au tricheur {t8 a2}
0|100|Un discours qui pique|globe|Dans un discours, on se moque de votre pays. La salle a ri, la vidéo tourne partout.|Répondre avec humour {a4 t-2}|Répondre plus fort {a3 t9}|Laisser couler {a-2 t-4}
25|100|Des chars en exercice|globe|{Rc} lance de grandes manœuvres. Vos généraux veulent répondre.|Organiser les vôtres {m-.15 t9 a2}|Proposer des observateurs {t-8 r2}|Ne pas bouger {a-3}
20|100|Des espions chez vous|nuit|Deux faux diplomates photographiaient une base. Ils ont été arrêtés avant l’aube.|Les expulser {t7 a3}|Les échanger en secret {t-6 k-1}|Les faire parler {k-4 t10 r-2}
15|100|La guerre des taxes||Vos produits sont taxés de 30 % depuis ce matin. Les exportateurs appellent le palais.|Taxer en retour {g-.15 k-3 t7 a2}|Trouver d’autres clients {m-.15 g.2}|Négocier {m-.1 t-8}
40|100|Écrans noirs|nuit|Les trains, les banques et les feux rouges se sont arrêtés pendant une heure. L’attaque semble venir de chez {R}.|Riposter {k-5 t12}|Renforcer les défenses {m-.25 a2}|Porter l’affaire à l’ONU {r4 t3}
0|80|Le chercheur perdu||Votre meilleur physicien a reçu une offre de {R}. Il hésite.|Doubler son budget {m-.1 a2 k-1}|Faire appel à son cœur {a1}|Le laisser partir {a-3 k2}
0|100|Le match|fete|Le tirage au sort a parlé : vos deux équipes se rencontrent samedi.|Y assister côte à côte {t-9 r2}|Promettre la victoire {a3 t5}|Jouer à huis clos {a-4 t-3}
0|45|Un appel, tard le soir|nuit|La ligne directe sonne. « Et si on arrêtait de se faire peur ? »|Accepter une rencontre {t-14 a1}|Poser vos conditions {t-5 k-2}|Raccrocher {t9 a1}
30|100|De fausses nouvelles||Des milliers de faux comptes annoncent votre démission. On remonte la piste jusque chez {R}.|Démentir en direct {a2}|Faire pareil {k-4 t9 r-3}|Publier les preuves {a3 r2 t5}
30|100|Trop près|globe|Un avion de chasse a frôlé l’un de vos avions de ligne. Les passagers ont tout filmé.|Exiger des excuses {t5 a3}|Fermer votre ciel {t10 k-2 g-.1}|Rétablir une ligne d’alerte {t-9}
0|100|Un tremblement de terre, là-bas|globe|Une ville entière est à terre chez {R}. Les secours manquent de tout.|Envoyer vos sauveteurs {m-.1 t-18 r5 a2}|Présenter des condoléances {t-3}|En profiter {k-5 t8 r-7}
20|100|L’ami qui hésite|globe|Un pays proche des deux camps doit choisir son partenaire pour dix ans.|Offrir mieux {m-.25 r3 k-3}|Lui laisser le choix {r2 t-3}|Lui faire peur {r-5 t6 k-2}
55|100|Le mur|chantier|{Rc} construit un mur et des miradors. La nuit, on voit les projecteurs.|En construire un aussi {m-.3 t8 a1}|Peindre le vôtre {a3 t-5 r3}|Dénoncer devant le monde {r3 t4}
0|50|Une photo d’école||Une photo ressort : les deux chefs d’État, enfants, dans la même colonie de vacances.|L’envoyer avec un mot {t-10 a2}|La garder pour plus tard {}|La publier {a2 t3}
45|100|Vos étudiants sont bloqués|foule|Huit cents étudiants sont retenus à l’aéroport chez {R}. Les parents sont devant le palais.|Affréter des avions {m-.1 a4}|Bloquer les leurs {t11 a-2 r-3}|Négocier toute la nuit {t-6 a2}`.trim().split('\n').map(l=>{const q=l.split('|');return{a:+q[0],b:+q[1],t:q[2],d:q[3],x:q[4],c:q.slice(5).map(choix)}});

/* mots de liaison */
const A=i=>J.art(P[i]),DE=i=>{const a=A(i);return a.startsWith('le ')?'du '+a.slice(3):a.startsWith('les ')?'des '+a.slice(4):'de '+a},maj=s=>s[0].toUpperCase()+s.slice(1);
const ecrire=(s,i)=>s.replace(/\{Rc\}/g,()=>maj(A(i))).replace(/de \{R\}/g,()=>DE(i)).replace(/\{R\}/g,()=>A(i));

/* ---------- état : créé à la première lecture, les anciennes parties le reçoivent aussi ---------- */
const etat=S=>S.x??={riv:null,rn:S.day+rnd(16,24)|0,ex:[],h:null,hn:S.day+rnd(38,55)|0,hv:[],hf:0,duels:0,tro:[],vus:{}};
const libre=(S,i)=>S.own[i]==null&&!S.wars.some(w=>w.i===i);
function trouver(S){const x=etat(S),g=S.gdp[S.me],p=J.power(S.me);let b=-1,m=-1e9;for(const c of P){const i=c.i;if(i===S.me||!libre(S,i)||x.ex.includes(i)||S.rel[i]>45||S.dip[i]?.all)continue;const v=-S.rel[i]-20*Math.abs(Math.log(S.gdp[i]/g))-12*Math.abs(Math.log((S.pw[i]+.5)/(p+.5)))-J.dist(S.me,i)/420+rnd(0,8);if(v>m){m=v;b=i}}return b}
const amis=(S,i)=>i===S.me?P.filter(p=>p.i!==i&&S.own[p.i]==null&&S.rel[p.i]>=15).length:P.filter(p=>p.i!==i&&S.own[p.i]==null&&J.base(i,p.i)>=15).length;
/* trois terrains : économie, armée, influence */
const duel=S=>{const r=etat(S).riv;if(!r)return null;const i=r.i,v=[['Économie',S.gdp[S.me],S.gdp[i]],['Armée',J.power(S.me),S.pw[i]],['Influence',amis(S,S.me),amis(S,i)+(r.inf||0)]];return{i,ten:r.ten,mois:r.av||0,v,devant:v.filter(q=>q[1]>q[2]).length}};
function finRival(S,w){const x=etat(S),i=x.riv.i;x.ex.push(i);if(x.ex.length>12)x.ex.shift();x.riv=null;x.rn=S.day+rnd(110,170)|0;if(w!=='perdu'){x.duels++;(x.fins??={})[w]=1;I.eff(w==='ami'?{a:7,r:5}:{a:8})}I.news(w==='ami'?'Réconciliation avec : '+P[i].n:w==='perdu'?'Le duel s’arrête avec : '+P[i].n:'Rival dépassé : '+P[i].n,w==='perdu'?'':'ok');I.emit('rival',{w,i})}

/* ---------- un jour de plus ; renvoie vrai si un événement est posé ---------- */
function jour(S){
 const x=etat(S),r=x.riv;
 if(S.day%10===0)trophees(S);
 if(x.defi&&!x.defi.fini)suivreDefi(S,x.defi);if(S.over)return false;
 if(r){const i=r.i,rel=S.rel[i],w=S.wars.some(w=>w.i===i);
  if(S.own[i]!=null){finRival(S,'vaincu')}
  else{
   if(r.g){if(w)r.g=0;else if(--r.g<=0){r.g=0;const d=I.D(i);d.pna=d.all=0;r.w=S.stat.won;I.subie(i,1)}}
   if(w){r.w??=S.stat.won;r.ten=100}else if(r.w!=null){const won=S.stat.won>r.w;delete r.w;if(won){finRival(S,'vaincu');return false}r.ten=45}
   if(!w){r.ten=clamp(r.ten+.05-rel*.0009-(S.dip[i]?.amb?.03:0)-(S.dip[i]?.tra?.04:0)+(S.dip[i]?.san?.06:0),0,100);
    S.gdp[i]*=1+(1.6+r.ten/45)/36500;S.pw[i]*=1+(1.5+r.ten/22)/36500;
    if(S.dip[i]?.all||(r.ten<=3&&S.day-r.d>90)){finRival(S,'ami');return false}
    if(S.day%30===0){r.av=duel(S).devant===3?(r.av||0)+1:0;if(r.av>=12&&S.day-r.d>360){finRival(S,'depasse');return false}}}
  }}
 if(S.ev||S.wars.length>1||I.affame())return false;
 if(!x.riv){if(S.day>=x.rn&&I.tour(12)){const i=trouver(S);if(i<0){x.rn=S.day+60;return false}const n=x.duels>0;x.riv={i,ten:clamp(38-S.rel[i]*.12,28,50),d:S.day,n:S.day+rnd(32,48)|0};I.relAdd(i,-8);
   S.ev={rv:i,intro:1,d:'globe',t:n?'Un nouveau rival':'Vous avez un rival',x:ecrire(`Vos conseillers sont d’accord : {R} veut passer devant vous, en économie, en armée et en influence. À partir d’aujourd’hui, tout sera comparé.`,i),c:[['Accepter le duel',{a:4,t:8}],['Tendre la main',{t:-10,r:1}],['Garder le silence',{}]]};return true}}
 else{const r=x.riv,i=r.i;if(!r.g&&libre(S,i)&&!S.wars.length){
   if(r.ten>=99&&S.day-r.d>60&&!(S.day-r.ul<150)&&I.tour(12)){r.ul=S.day;S.ev={rv:i,ul:1,d:'globe',t:'L’ultimatum',x:ecrire('{Rc} vous donne dix jours pour céder. Ses troupes sont déjà en mouvement.',i),c:[['Céder',{m:-.9,a:-9,t:-45}],['Négocier jusqu’au bout',{m:-.2}],['Refuser et se préparer',{a:5}]]};return true}
   if(S.day>=r.n&&I.tour()){r.n=S.day+rnd(105,165)|0;const l=DUEL.filter(d=>r.ten>=d.a&&r.ten<=d.b),m=Math.min(...l.map(d=>x.vus[d.t]||0)),e=l.filter(d=>(x.vus[d.t]||0)===m)[R()*l.filter(d=>(x.vus[d.t]||0)===m).length|0];x.vus[e.t]=S.day;S.ev={rv:i,d:e.d,t:e.t,x:ecrire(e.x,i),c:e.c};return true}}}
 if(x.h){if(S.day>=x.h.j&&I.tour(20))return episode(S)}
 else if(S.day>=x.hn&&I.tour()){const k=I.contexte(),l=HIST.filter(h=>!x.hv.includes(h.id)&&root.CONTENU.vrai(h.si,k));if(!l.length){x.hv=x.hv.slice(-3);x.hn=S.day+30;return false}const h=l[R()*l.length|0];x.hv.push(h.id);x.h={id:h.id,n:'a',e:0,j:S.day};return episode(S)}
 return false}
function episode(S){const x=S.x,h=HIST.find(h=>h.id===x.h.id),e=h?.e[x.h.n];if(!e){x.h=null;return false}x.h.e++;S.ev={hi:h.n,ep:x.h.e,d:e.d,t:e.t,x:e.x,c:e.c};x.h.j=1e9;return true}
/* la réponse du joueur */
function choisi(S,e,k){const x=etat(S);x.der=S.day;const c=e.c[k],o=c[1];if(x.riv){if(o.t)x.riv.ten=clamp(x.riv.ten+o.t,0,100);if(o.k){S.gdp[x.riv.i]*=1+o.k/250;S.pw[x.riv.i]*=1+o.k/100;x.riv.inf=(x.riv.inf||0)+Math.round(o.k/2)}
  if(e.rv!=null){if(o.t)S.rel[e.rv]=clamp(S.rel[e.rv]-o.t*.5,-100,100);if(e.ul){if(k===1){if(R()<.55){x.riv.ten=60;I.news('Accord de dernière minute avec : '+P[e.rv].n,'ok')}else{x.riv.g=10;I.news('Les négociations ont échoué avec : '+P[e.rv].n,'bad')}}else if(k===2)x.riv.g=10}}}
 if(e.hi&&x.h){if(c[2]){const l=c[2].split('/');x.h.n=l[R()*l.length|0];x.h.j=S.day+(c[3]||rnd(20,38)|0)}else{I.news('Fin de l’histoire : '+e.hi,'ok');x.h=null;x.hf++;x.hn=S.day+rnd(110,170)|0}}}

/* ---------- trophées ---------- */
const tra=s=>Object.values(s.dip).filter(d=>d.tra).length;
const TRO=[
['jours100',1,'Cent jours','Gouverner 100 jours',s=>s.day>=100],['sites5',1,'Bâtisseur','Terminer 5 chantiers',s=>s.stat.sites>=5],['tra3',1,'Poignée de main','Avoir 3 accords commerciaux',s=>tra(s)>=3],['pop70',1,'Populaire','Atteindre 70 % de popularité',s=>s.app>=70],['lois8',1,'Législateur','Avoir 8 lois en vigueur',s=>s.laws.length>=8],['hist1',1,'Et la suite ?','Finir une histoire',(s,x)=>x.hf>=1],
['elec',2,'Encore vous','Être reconduit au pouvoir',s=>s.stat.elec>=1],['paix',2,'Faiseur de paix','Mettre fin à un conflit réel',s=>s.stat.paix>=1],['ami',2,'Main tendue','Se réconcilier avec un rival',(s,x)=>x.fins?.ami],['duel',2,'Devant','Dépasser ou vaincre un rival',(s,x)=>x.fins?.vaincu||x.fins?.depasse],['tech8',2,'Tête chercheuse','Terminer 8 recherches',s=>s.tech.length>=8],['dette0',2,'Pas un sou de dette','Deux ans au pouvoir, sans dette',s=>s.day>=730&&s.debt<=0],['hist4',2,'Feuilleton','Finir 4 histoires dans une partie',(s,x)=>x.hf>=4],['gp1',2,'Bâtisseur de légende','Terminer un grand projet',s=>s.p?.st.gp>=1],['cpl',2,'Fin limier','Déjouer un complot',s=>s.p?.st.cpl>=1],['deb',2,'Beau parleur','Gagner nettement un débat télévisé',s=>s.p?.st.deb],['prom',2,'Parole tenue','Tenir 3 promesses',s=>s.p?.st.prom>=3],['equipe',2,'La dream team','Cinq ministres à 4 étoiles ou plus',s=>s.p&&Object.values(s.p.m).every(m=>m&&m.k>=4)],['lune',3,'La tête dans les étoiles','Planter ton drapeau sur la Lune',s=>s.p?.gp.lune?.f],['defi',2,'Défi relevé','Réussir un défi du jour',(s,x)=>x.defi?.ok],
['pop85',3,'Adoré','Atteindre 85 % de popularité',s=>s.app>=85],['dix',3,'Dix ans','Gouverner dix ans',s=>s.day>=3650],['arm1',3,'Première armée du monde','Dépasser toutes les autres armées',s=>s.pw.every((v,i)=>i===s.me||s.own[i]!=null||v<=J.power(s.me))&&J.power(s.me)>s.stat.p0*1.05],['eco1',3,'Première économie du monde','Avoir le plus grand PIB',s=>J.rank(s.me)===1&&s.stat.r0>1],['poucet',3,'Petit Poucet','PIB +30 % avec un pays de moins de 1,5 M d’habitants',s=>P[s.me].pop<1.5&&s.gdp[s.me]>=s.stat.g0*1.3],
['pays5',2,'Tour du monde','Gouverner 5 pays différents'],['serie3',2,'Trois jours de suite','Réussir 3 défis d’affilée'],['serie7',3,'Une semaine parfaite','Réussir 7 défis d’affilée']];
function trophees(S){const x=etat(S);for(const t of TRO)if(t[4]&&!x.tro.includes(t[0])&&t[4](S,x)){x.tro.push(t[0]);I.emit('tro',t[0])}}

/* ---------- défi du jour : le même pays et le même but pour tout le monde ---------- */
const DEFIS=[['pop','Atteindre 64 % de popularité',s=>s.app>=64,s=>s.app/64],['sites','Terminer 8 chantiers',s=>s.stat.sites>=8,s=>s.stat.sites/8],['tra','Signer 4 accords commerciaux',s=>tra(s)>=4,s=>tra(s)/4],['tech','Terminer 3 recherches',s=>s.tech.length>=3,s=>s.tech.length/3],['pib','Faire grandir le PIB de 3 %',s=>s.gdp[s.me]>=s.stat.g0*1.03,s=>(s.gdp[s.me]/s.stat.g0-1)/.03],['arm','Augmenter l’armée de 15 %',s=>J.power(s.me)>=s.stat.p0*1.15,s=>(J.power(s.me)/s.stat.p0-1)/.15],['amb','Ouvrir 5 ambassades',s=>Object.values(s.dip).filter(d=>d.amb).length>=5,s=>Object.values(s.dip).filter(d=>d.amb).length/5]];
const cible=P.filter(p=>p.pop>.4&&!J.CONF.some(c=>c.g?.includes(p.i)));
function defiDuJour(d=new Date()){const c=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');let h=2166136261;for(const q of 'mandat'+c)h=Math.imul(h^q.charCodeAt(0),16777619)>>>0;h=Math.imul(h^h>>>15,2246822519)>>>0;h=(h^h>>>13)>>>0;return{c,i:cible[h%cible.length].i,k:DEFIS[(h>>>9)%DEFIS.length][0],fin:365}}
const defiT=k=>DEFIS.find(d=>d[0]===k);
function suivreDefi(S,d){const t=defiT(d.k);if(t[2](S)){d.fini=1;d.ok=1;I.emit('defi',d);trophees(S)}else if(S.day>=d.fin||S.over){d.fini=1;I.emit('defi',d)}}

/* ---------- note du mandat, sur 1000 ---------- */
function note(S){const an=Math.max(.5,S.day/365),x=etat(S),g=((S.gdp[S.me]/S.stat.g0)-1)*100/an,q=(v,m)=>Math.round(clamp(v,0,1)*m);
 const l=[['Peuple',q(S.app/85,250)],['Économie',q((g+1)/6,250)],['Armée',q((J.power(S.me)/S.stat.p0-.7)/1.1,150)],['Monde',q(amis(S,S.me)/90,150)],['Héritage',q(S.day/2922*.5+S.goals.length/J.GOALS.length*.3+x.hf*.03+x.duels*.1,200)]];
 const n=l.reduce((s,a)=>s+a[1],0),m=l.map((a,i)=>a[1]/[250,250,150,150,200][i]),b=m.indexOf(Math.max(...m)),w=m.indexOf(Math.min(...m));
 const T=n<260?['Un passage difficile','Mandat de crise'][w%2]:[['La voix du peuple','Le grand bond','La main de fer','L’amitié des nations','Une page d’histoire'],['Le pays au cœur','Le miracle économique','Le bouclier','La paix en marche','L’ère nouvelle']][n>620?1:0][b];
 return{n,l,t:T}}
root.SUITE={etat,jour,choisi,duel,HIST,DUEL,TRO,DEFIS,defiDuJour,defiT,note,amis,trouver,trophees,ecrire,art:A,de:DE,maj};
})(typeof window==='undefined'?globalThis:window);
