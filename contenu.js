/* Lois, événements et votes à l'ONU. Tout est fictif.
   Effets : m trésor (% du PIB), a popularité, g PIB %, r relations avec tous, f nourriture (jours), e énergie (jours), p armée (%), v relations avec le pays cité.
   Lois : a popularité, g croissance par an, r relations, c coût (% du PIB par an), rv recettes %, en énergie %, fo nourriture %, rs recherche %, pw armée %.
   Conditions : mots de TAGS ou codes de pays, « + » = et, « , » = ou, « ! » = sauf. {P} pays, {C} capitale, {V} pays cité. */
(function(root){
/* ---------- conditions ---------- */
const g=s=>new Set(s.split(' ')),dans=s=>{const x=g(s);return c=>x.has(c.p.id)};
const TAGS={
eu:c=>c.p.reg===0,as:c=>c.p.reg===1,af:c=>c.p.reg===2,am:c=>c.p.reg===3,oc:c=>c.p.reg===4,
ue:c=>c.p.bloc&1,otan:c=>c.p.bloc&2,brics:c=>c.p.bloc&4,otsc:c=>c.p.bloc&8,asean:c=>c.p.bloc&16,arabe:c=>c.p.bloc&32,nuk:c=>c.p.nuk>0,
pauvre:c=>c.pc<3500,moyen:c=>c.pc>=3500&&c.pc<18000,riche:c=>c.pc>=18000,geant:c=>c.p.pop>=80,petit:c=>c.p.pop<1.5,
ile:dans('ATG AUS BHR BHS BRB COM CPV CUB CYP DMA DOM FJI FSM GBR GRD HTI IDN IRL ISL JAM JPN KIR KNA LCA LKA MDG MDV MHL MLT MUS NRU NZL PHL PLW PNG SGP SLB STP SYC TLS TON TTO TUV TWN VCT VUT WSM'),
atoll:dans('KIR MDV MHL TUV NRU FSM TON'),
enclave:dans('AFG AND ARM AUT AZE BDI BFA BLR BOL BTN BWA CAF CHE CZE ETH HUN KAZ KGZ LAO LIE LSO LUX MDA MKD MLI MNG MWI NER NPL PRY RWA SMR SRB SSD SVK SWZ TCD TJK TKM UGA UNK UZB VAT ZMB ZWE'),
desert:dans('DZA EGY LBY TUN MAR MRT MLI NER TCD SDN SAU ARE QAT KWT OMN BHR YEM JOR IRQ SYR ISR PSE IRN AFG PAK DJI ERI SOM NAM BWA TKM UZB KAZ MNG AUS'),
sahel:dans('MRT MLI NER TCD SDN BFA SEN NGA ERI SSD'),
petrole:dans('DZA AGO ARE AZE BHR BRA BRN CAN COG COL ECU GAB GNQ GUY IRN IRQ KAZ KWT LBY MEX NGA NOR OMN QAT RUS SAU SSD TCD TKM TTO USA VEN'),
gaz:dans('DZA QAT RUS TKM NOR IRN AZE USA NGA AUS EGY MOZ TTO'),
mines:dans('CHL PER COD ZMB AUS ZAF GIN MNG IDN KAZ BOL ARG CAN BRA ZWE NAM MRT PNG MLI BFA GHA TZA NER BWA AGO SLE LBR LAO UZB'),
foret:dans('BRA COD COG GAB CMR CAF GNQ IDN MYS PNG PER COL ECU BOL VEN GUY SUR CAN RUS SWE FIN MDG LBR'),
froid:dans('RUS CAN NOR SWE FIN ISL DNK EST LVA LTU KAZ MNG BLR'),
montagne:dans('CHE AUT NPL BTN AND PER BOL CHL KGZ TJK GEO ARM AFG PAK LSO MNE SVN ECU LIE'),
seisme:dans('JPN TUR IDN CHL MEX ITA GRC IRN NPL PHL TWN NZL PER ECU HTI MAR DZA AFG PAK GTM SLV PNG SYR VUT TON CHN USA'),
volcan:dans('ISL IDN PHL ITA JPN GTM ECU COD VUT VCT NZL PNG NIC CRI CPV COM TON WSM'),
cyclone:dans('ATG BHS BRB CUB DMA DOM GRD HTI JAM KNA LCA VCT USA MEX PHL JPN TWN CHN VNM BGD IND MMR MDG MOZ MUS FJI VUT TON WSM SLB HND NIC BLZ KOR AUS LKA'),
mousson:dans('IND BGD NPL PAK LKA MMR THA KHM LAO VNM PHL IDN BTN'),
plage:dans('ESP GRC ITA HRV PRT FRA MLT CYP TUR TUN MAR EGY THA IDN MDV MUS SYC BHS BRB JAM DOM CUB ATG LCA KNA GRD DMA VCT FJI MEX CRI PHL CPV ALB MNE LKA VUT WSM PLW KEN TZA MYS VNM BLZ'),
agri:dans('FRA UKR ARG BRA USA RUS CAN AUS POL ROU IND THA VNM ESP ITA NZL URY PRY KAZ HUN DEU NLD CHN MAR IRL BLR SRB BGR'),
cacao:dans('CIV GHA CMR NGA TGO ECU'),cafe:dans('BRA COL ETH VNM HND GTM UGA CRI NIC SLV RWA BDI KEN'),
finance:dans('CHE LUX SGP GBR USA LIE MCO BHS PAN MLT CYP ARE IRL JPN DEU FRA NLD'),
tech:dans('USA CHN KOR JPN TWN ISR IND SGP DEU GBR FRA SWE FIN EST NLD CAN IRL'),
auto:dans('DEU JPN KOR USA CHN FRA ITA CZE SVK MEX ESP MAR IND TUR ROU HUN BRA'),
nucl:dans('FRA USA CHN RUS KOR JPN GBR CAN UKR IND SWE FIN ESP CZE SVK HUN BGR ROU BEL PAK ARG BRA CHE SVN ARM IRN ZAF MEX BLR ARE'),
safari:dans('KEN TZA ZAF BWA NAM ZWE ZMB UGA RWA MOZ MWI COG GAB SWZ ETH CAF TCD'),
foot:dans('BRA ARG FRA ESP ITA DEU GBR PRT NLD URY MAR SEN DZA EGY NGA CMR CIV GHA MEX COL HRV BEL TUN TUR SAU JPN KOR USA'),
roi:c=>/^(Roi|Émir|Sultan|Prince)/.test(c.p.ti)||dans('GBR ESP BEL NLD DNK NOR SWE JPN THA KHM MYS LUX LIE LSO JOR BTN')(c),
vieux:dans('JPN ITA DEU KOR PRT GRC ESP FIN BGR HRV LVA LTU ROU HUN POL TWN SRB BIH UKR CHN CUB SVN FRA'),
jeune:c=>c.p.reg===2||dans('AFG YEM IRQ PAK PSE TLS SLB VUT PNG HTI')(c),
seul:c=>!c.voisins.length,voisin:c=>c.voisins.length>0,
guerre:c=>c.guerre,calme:c=>!c.guerre,conflit:c=>c.conflit,impop:c=>c.S.app<38,aime:c=>c.S.app>64,dette:c=>c.S.debt>c.G*.3,coffre:c=>c.S.cash>c.G*.05,
faim:c=>c.S.stock.nourriture<22,noir:c=>c.S.stock.energie<22,annex:c=>c.annex};
const vrai=(s,c)=>{if(!s)return true;return s.split(',').some(o=>o.split('+').every(t=>{const n=t[0]==='!',k=n?t.slice(1):t,v=TAGS[k]?!!TAGS[k](c):c.p.id===k;return n?!v:v}))};
/* 0 = pour tous, 1 = selon la situation ou la région, 2 = pays nommé */
const force=s=>!s?0:s.split(/[+,]/).every(t=>/^[A-Z]{3}$/.test(t))?2:1;
const fx=s=>{const o={};for(const m of s.matchAll(/([a-z]+)(-?\d*\.?\d+)/g))o[m[1]==='p'?'pw':m[1]]=m[1]==='p'?+m[2]/100:+m[2];return o};

/* ---------- lois : id | rubrique | condition | nom | effets | remplace | note ---------- */
const CAT={pays:'Ton pays',eco:'Économie',soc:'Social',sante:'Santé',ecole:'École et culture',vert:'Énergie et nature',secu:'Sécurité et armée',etat:'État et justice',monde:'Monde'};
const LOIST=`
libre|eco||Libre-échange|g.7 a-2|protec
protec|eco||Droits de douane élevés|a3 rv3 g-.4 r-3|libre
priv|eco||Privatisations|rv4 a-5|natio
natio|eco||Nationalisation des grands groupes|rv6 g-.5 r-2 a1|priv
super|eco||Impôt sur les grandes fortunes|rv5 a4 g-.4|flat
flat|eco||Impôt unique pour tous|g.6 rv-4 a-2|super
pme|eco||Aide aux petites entreprises|g.4 c.25 a1
startup|eco||Statut spécial pour les start-up|g.3 c.15 rs8
franche|eco||Zones franches|g.6 rv-3|
dimanche|eco|!vendredi+!juif|Magasins ouverts le dimanche|g.3 a-2
loyer|eco||Loyers plafonnés|a5 g-.3
logis|eco||Un million de logements|a4 g.2 c.6
prix|eco||Prix des produits de base bloqués|a5 g-.4 fo-5
gafa|eco||Taxe sur les géants du numérique|rv3 r-2 a2
smic|soc||Hausse du salaire minimum|a5 g-.4
t35|soc||Semaine de quatre jours|a6 g-.7|t48
t48|soc||Semaine de travail plus longue|g.8 a-7|t35
ret60|soc||Retraite plus tôt|a7 c.8 g-.2|ret67
ret67|soc||Retraite plus tard|g.4 rv3 a-7|ret60
revenu|soc||Revenu de base pour tous|a9 c1.6 g-.2
paren|soc||Congé parental d’un an|a4 c.3
creche|soc||Crèches gratuites|a4 c.35 g.2
egal|soc||Salaires égaux femmes-hommes|a3 r2 g-.1
handi|soc||Accès partout pour les personnes handicapées|a3 c.15 r1
conges|soc||Deux semaines de congés en plus|a5 g-.5
immi|soc||Visas de travail|g.5 a-3|quota
quota|soc||Immigration limitée|a2 g-.3 r-2|immi
sante|sante||Soins gratuits pour tous|a6 c.8
hopi|sante||Plan hôpitaux|a4 c.4
vaccin|sante||Vaccins obligatoires|a-2 g.2 c.05
tabac|sante||Tabac très taxé|rv2 a-2 r1
sucre|sante||Taxe sur le sucre|rv1.5 a-1
psy|sante||Soins psychologiques remboursés|a3 c.15
medoc|sante||Médicaments produits au pays|c.2 g.15 a2
sport|sante||Sport gratuit pour les jeunes|a2 c.1
ecole|ecole||Gratuité des études|a3 c.4 rs20
prof|ecole||Professeurs mieux payés|a3 c.35 rs10
cantine|ecole||Cantines gratuites|a4 c.2 fo-4
code|ecole||Informatique dès l’école primaire|rs12 c.1 g.1
tel|ecole||Téléphones interdits à l’école|a2 rs4 c.02
appren|ecole||Un apprentissage pour chaque jeune|g.4 c.2 a1
culture|ecole||Grand plan culture|a3 r2 c.2
bourse|ecole||Bourses pour étudiants étrangers|r4 c.15 rs6
labo|ecole||Doublement des labos publics|rs25 c.4
vert|vert||Transition écologique|a3 r3 en-10
solaire|vert||Panneaux solaires sur tous les toits|en14 c.4 a1
nucl|vert|nucl,riche,moyen|Nouvelles centrales nucléaires|en25 c.6 a-2|sortie
sortie|vert|nucl|Sortie du nucléaire|en-20 a3 r1|nucl
carbone|vert||Taxe carbone|rv4 a-4 r3
schiste|vert|petrole,gaz,mines|Forages autorisés partout|en18 rv2 a-4 r-3
voiture|vert||Fin des voitures à essence|a-3 r3 c.2 en-5
train|vert||Trains et bus gratuits|a5 c.4
bio|vert||Agriculture sans pesticides|a3 fo-10 r1
irrig|vert||Grand plan d’irrigation|fo18 c.25
plast|vert||Plastique jetable interdit|r2 a1 g-.1
parc|vert||Un tiers du pays protégé|r4 a2 g-.3
conscr|secu||Service militaire obligatoire|a-5|metier|Recrutement deux fois plus rapide
metier|secu||Armée de métier renforcée|pw8 c.3|conscr
surv|secu||Surveillance renforcée|a-4 r-1||Révoltes plus lentes à éclater
police|secu||Police de proximité|a4 c.25
camera|secu||Caméras dans toutes les villes|a1 c.15 r-1
arme|secu||Armes à feu très contrôlées|a2 r1 c.05
usarm|secu||Industrie d’armement nationale|pw10 g.2 c.35 r-2
reserve|secu||Réserve citoyenne|pw5 c.1 a-1
cyber|secu||Armée numérique|pw4 rs5 c.15
gfront|secu||Frontières renforcées|a2 r-3 c.2
corr|etat||Lutte anticorruption|a2 rv3 c.1
transp|etat||Comptes publics ouverts à tous|a3 r1 rv1 c.05
refer|etat|elec|Référendums demandés par le peuple|a5 g-.2
region|etat||Plus de pouvoir aux régions|a3 rv-2|centre
centre|etat||Pouvoir concentré à la capitale|rv3 a-4|region
fonct|etat||Moins de fonctionnaires|rv4 a-5 g.1
presse|etat||Presse protégée par la loi|r4 a1 c.03|censure
censure|etat||Médias contrôlés par l’État|a3 r-7 g-.2|presse
vote16|etat|elec|Droit de vote à 16 ans|a2 c.02
prison|etat||Prisons : apprendre un métier|a1 g.1 c.08
canna|etat|!SAU+!AFG+!IRN+!KWT+!QAT+!ARE+!BRN+!VAT+!YEM|Cannabis légal et taxé|rv3 a-1 r-1
aideint|monde||Aide aux pays pauvres|r7 c.3 a-1
asile|monde||Droit d’asile élargi|r5 a-3 g.2
neutre|monde||Neutralité inscrite dans la Constitution|r4 pw-6 a2|otanp
otanp|monde||Troupes étrangères accueillies|pw10 r-2 a-3|neutre
visa|monde||Tourisme sans visa|g.4 r3 a-1
langue|monde||Langue nationale obligatoire|a3 r-2 g-.1
casque|monde||Casques bleus en mission|r5 c.1 pw-2
rente|pays|petrole,gaz|Fonds pétrolier pour les générations futures|a3 r1 g.3 c.3
essence|pays|petrole|Essence presque gratuite|a7 c.7 en-8
apres|pays|petrole,gaz|Plan pour l’après-pétrole|g.5 c.4 rs8 a-1
minloc|pays|mines|Minerais transformés sur place|g.7 r-2 c.2
royal|pays|mines|Redevance minière doublée|rv6 g-.3 a3
amazon|pays|foret|Zéro déforestation|r7 g-.4 a2
eau|pays|desert|Usines pour dessaler la mer|fo14 en-8 c.3 a2
murver|pays|sahel|Grande muraille verte|fo10 r4 c.2
cotier|pays|ile|Digues et villages déplacés|a4 c.35 r1
douanile|pays|ile|Pavillon maritime attractif|rv5 r-2
corrid|pays|enclave|Corridor vers la mer|g.6 c.2 r2
antisis|pays|seisme|Bâtiments antisismiques obligatoires|a3 c.25 g.1
alerte|pays|cyclone,mousson|Abris et alertes tempête|a4 c.15
quotat|pays|plage|Touristes limités sur les côtes|a4 g-.2 r1
palace|pays|plage|Grand plan tourisme|g.6 a-1 c.15
cacaoj|pays|cacao,cafe|Prix garanti aux planteurs|a5 fo3 c.2
braco|pays|safari|Brigades contre le braconnage|r5 c.1 g.1
secret|pays|finance|Secret bancaire renforcé|rv5 r-5|clair
clair|pays|finance|Fin du secret bancaire|r5 rv-2 a2|secret
puce|pays|tech|Plan puces électroniques|g.6 rs12 c.5
robot|pays|auto|Usines automobiles électriques|g.5 c.3 r1
natal|pays|vieux|Prime à chaque naissance|a4 c.35
vieil|pays|vieux|Aide à domicile pour les anciens|a5 c.3
jeun|pays|jeune|Un million d’emplois jeunes|a5 g.4 c.5
electr|pays|pauvre|L’électricité dans chaque village|en10 a5 c.45
micro|pays|pauvre|Petits crédits pour tous|g.5 a2 c.15
eaup|pays|pauvre|Eau potable partout|a6 c.4
euro|pays|ue|Emprunt commun avec l’Europe|g.4 r3 a-2
armeu|pays|ue|Achats d’armes européens|pw6 r2 c.15
arabu|pays|arabe|Marché commun arabe|g.4 r3 c.05
afru|pays|af|Marché africain sans frontières|g.5 r3 a-1
asea|pays|asean|Visa unique d’Asie du Sud-Est|g.4 r3 a-1
brix|pays|brics|Payer sans passer par le dollar|g.3 r-1 a2
roya|pays|roi|Train de vie du palais réduit|a4 rv1
diasp|pays|DZA,MAR,TUN,SEN,PHL,IND,LBN,EGY,PRT,MEX,SLV,HTI,ARM,PAK,BGD,NPL,CPV,COM,MLI,CMR,ALB|Pass investisseur pour la diaspora|g.4 r2 a1
sieste|pays|ESP,GRC,ITA,PRT|Travail interdit aux heures de canicule|a4 g-.2
secu5|pays|FRA|Uniforme à l’école|a1 c.1
transe|pays|eu|Trains de nuit dans toute l’Europe|r3 a2 c.2
velo|pays|eu|Pistes cyclables partout|a3 c.15 en3
villag|pays|eu|Services publics gardés dans les villages|a4 c.25
soie|pays|as|Grande route commerciale d’Asie|g.4 r1 c.2
riz|pays|as|Réserve nationale de riz|fo12 c.15
seis|pays|as|Cours du soir pour adultes|rs6 a2 c.1
autoch|pays|am|Terres rendues aux peuples autochtones|r4 a2 g-.2
musiq|pays|am|Musique et danse au patrimoine national|a3 r1 c.05
bidon|pays|am+!riche|Quartiers pauvres rénovés|a6 c.4
gene|pays|oc|Pêche industrielle interdite|r4 fo-5 a2
ocean|pays|oc|Énergie des vagues|en12 c.25 r1
mobile|pays|af|Paiement par téléphone pour tous|g.4 rv2 a1
reboi|pays|af|Un arbre planté par habitant|r3 fo4 c.1
train2|pays|geant|Nouvelles villes autour de la capitale|g.4 c.5 a2
timbr|pays|petit|Nationalité contre investissement|rv7 r-3 a-1
vallee|pays|montagne|Villages de montagne aidés|a3 c.15 fo2
hiver|pays|froid|Chauffage payé aux familles modestes|a5 c.3 en-3
semence|pays|agri|Exportations agricoles sans taxe|g.4 rv-2 fo-4
stade|pays|foot|Un terrain dans chaque quartier|a3 c.12
fromage|pays|FRA,CHE,ITA,NLD|Produits du terroir protégés|a3 r1 g.1
sante6|pays|USA|Assurance santé pour tous|a7 c1 r2
autor|pays|DEU|Vitesse limitée sur les autoroutes|r2 a-3 en4
karo|pays|JPN,KOR|Heures supplémentaires interdites|a6 g-.4
sahara|pays|DZA,MAR,EGY,TUN,LBY|Centrales solaires du désert|en22 c.4 r2
houb|pays|DZA|Hydrogène vert pour l’exportation|g.5 r3 c.3
canalx|pays|EGY,PAN|Tarifs du canal augmentés|rv7 r-3
the|pays|IND,PAK,BGD|Trains à grande vitesse nationaux|g.5 c.5 a3
arct|pays|RUS,CAN,NOR,DNK|Route maritime du Grand Nord|g.4 c.25 r-1
gaucho|pays|ARG,BRA,URY,PRY|Label mondial pour la viande|g.3 fo5 r1
ubunt|pays|ZAF|Fin des coupures de courant|en15 a5 c.4`.trim();
const lireL=t=>t.trim().split('\n').map(l=>{const[id,cat,si,n,e,x,note]=l.split('|');const o={};for(const m of e.matchAll(/([a-z]+)(-?\d*\.?\d+)/g))o[m[1]]=+m[2];return{id,cat,si,n,e:o,x:(x||'').split(' ').filter(Boolean),note:note||''}});

/* ---------- événements : condition | titre | texte | choix {effets} | … ---------- */
const lire=s=>s.trim().split('\n').map(l=>{const[si,t,x,...c]=l.split('|');return{si,t,x,f:force(si),v:/\{V\}/.test(t+x+c.join()),c:c.map(k=>{const m=k.match(/^(.*?)\s*\{(.*)\}$/);return[m[1],fx(m[2])]})}});
const EV=lire(`
|Inondations|Des crues ont touché plusieurs provinces. Les habitants attendent une réponse.|Débloquer des fonds d’urgence {m-.25 a4}|Envoyer l’armée aider {m-.08 a2}|Laisser faire les régions {a-6}
!trone+!parti+!theo|Grève générale|Les transports sont à l’arrêt et les syndicats demandent des hausses de salaire.|Négocier et augmenter {m-.3 a5}|Tenir bon {g-.3 a-4}|Réquisitionner {a-7 g-.05}
|Découverte d’un gisement|Des géologues ont trouvé une réserve importante sous une zone protégée.|Exploiter {m.6 a-3 r-1}|Protéger la zone {a3 r2}|Exploiter la moitié {m.25 a-1}
|Scandale au gouvernement|Un ministre aurait favorisé une entreprise amie. La presse en parle partout.|Le renvoyer {a3}|Le soutenir {a-7}|Ouvrir une enquête {m-.03 a1}
|Épidémie|Un virus se propage dans les grandes villes.|Campagne de vaccination {m-.35 a4}|Confinement court {g-.6 a-1}|Attendre {a-8 g-.3}
|Offre d’un géant de la tech|Une multinationale veut installer son siège ici contre des avantages fiscaux.|Accepter {g.5 a-2}|Refuser {a2}|Accepter, avec des emplois garantis {g.25 m-.05 a1}
|Sommet sur le climat|Les délégations attendent un engagement chiffré de votre part.|S’engager fortement {m-.2 r5 a1}|Promettre sans date {r-1}|Boycotter {r-5 a1}
|Grande compétition sportive|Votre pays peut accueillir un tournoi mondial.|Se porter candidat {m-.4 a6 r3}|Proposer une candidature à deux pays {m-.2 a3 r4}|Laisser passer {a-1}
|Panne d’électricité géante|Un tiers du pays est dans le noir depuis hier soir.|Réparer en urgence {m-.2 a1}|Importer du courant {m-.1 e-5}|Rationner {a-5}
|Bulle immobilière|Les prix des logements ont doublé à {C}.|Construire massivement {m-.4 a5 g.1}|Plafonner les loyers {a3 g-.2}|Laisser le marché décider {a-4}
|Cyberattaque|Les hôpitaux et les impôts sont paralysés par un logiciel de rançon.|Payer la rançon {m-.12 a-3}|Reconstruire les systèmes {m-.25 a2}|Contre-attaquer {m-.1 r-3 a3}
|Victoire nationale|L’équipe nationale remporte le titre. La foule est dans les rues.|Jour férié {a4 g-.1}|Réception au palais {a2}|Prime aux joueurs {m-.02 a-1}
|Percée scientifique|Une équipe nationale publie une avancée majeure sur les batteries.|Financer l’industrialisation {m-.3 g.6}|Vendre le brevet {m.4}|Partager avec le monde {r6 a1}
!parti+!golfe|Manifestation étudiante|Les universités sont occupées, les étudiants demandent des moyens.|Augmenter les budgets {m-.15 a3}|Recevoir une délégation {a1}|Évacuer les campus {a-5}
|Banque en difficulté|Une grande banque menace de faire faillite.|La sauver {m-.7 a-3}|La nationaliser {m-.4 a2 g-.1}|La laisser tomber {g-.8 a-2}
|Accident industriel|Un incendie touche une usine chimique près d’une ville.|Évacuer et indemniser {m-.2 a3}|Fermer toutes les usines à risque {g-.4 a4}|Minimiser {a-6}
|Don d’un milliardaire|Il propose de financer des hôpitaux à son nom.|Accepter {m.15 a1}|Refuser poliment {a1}|Accepter sans son nom {m.05 a3}
|Pénurie de médicaments|Les pharmacies n’ont plus d’antibiotiques pour enfants.|Acheter au prix fort {m-.15 a3}|Lancer une production locale {m-.25 g.2 a1}|Demander de la patience {a-5}
|Fuite de données|Les dossiers de millions d’habitants sont en vente sur Internet.|Prévenir tout le monde {a1 m-.05}|Indemniser les victimes {m-.2 a4}|Cacher l’affaire {a-6 r-1}
|Prix de l’essence|Les prix à la pompe battent un record. Des barrages se forment.|Aider les automobilistes {m-.3 a4}|Baisser les taxes un mois {m-.2 a3}|Ne rien changer {a-5}
|Pont effondré|Un pont très fréquenté s’est écroulé. Il n’était plus contrôlé.|Contrôler tous les ponts {m-.3 a3}|Punir l’entreprise {a2 g-.05}|Parler d’accident {a-6}
|Agriculteurs en colère|Des centaines de tracteurs bloquent les routes vers {C}.|Garantir leurs prix {m-.25 a4 f4}|Négocier sur place {a1}|Dégager les routes {a-5 f-3}
|Rapport explosif|Un rapport dit que l’argent des aides est mal distribué.|Réformer les aides {m.2 a-2}|Publier tous les comptes {a3}|Ranger le rapport {a-3}
|Fake news|Une vidéo truquée de vous fait le tour des réseaux.|Répondre en direct {a3}|Faire retirer la vidéo {a-1 r-1}|L’ignorer {a-3}
!etatislam|Votre chien est une star|Une photo de votre chien au bureau fait des millions de vues.|En faire la mascotte du pays {a4}|Lancer une campagne contre l’abandon {m-.01 a3 r1}|Rester sérieux {a-1}
|Ovni au-dessus de {C}|Des lumières étranges ont été filmées. Tout le monde veut une réponse.|Rendre les images publiques {a3}|Parler d’un ballon météo {a-1}|Envoyer l’aviation {m-.02 a1}
|Grande découverte archéologique|Un chantier de métro révèle une cité très ancienne.|Créer un musée {m-.15 g.1 a3 r2}|Déplacer les objets {a1}|Continuer le chantier {a-4 r-2 g.1}
|Hôpitaux débordés|Les urgences ferment la nuit par manque de soignants.|Recruter tout de suite {m-.3 a5}|Payer les heures en plus {m-.15 a2}|Fermer les petits hôpitaux {m.1 a-7}
|Usine qui part à l’étranger|Un grand employeur annonce la fermeture de son usine.|Racheter l’usine {m-.3 a4}|Trouver un repreneur {m-.08 a1}|Laisser partir {a-4 g-.2}
!parti|Un artiste contre vous|Une chanson très critique est numéro un dans tout le pays.|L’inviter à {C} {a3}|En rire {a2}|Interdire la chanson {a-6 r-3}
|Nouvelle monnaie numérique|La banque centrale propose une monnaie sur téléphone.|La lancer {g.3 a-1 m-.05}|Faire un test dans une ville {g.1}|Refuser {a1}
|Canicule|Plus de 40 degrés depuis dix jours. Les écoles n’ont pas de climatisation.|Fermer les écoles {a1 g-.1}|Équiper les écoles {m-.2 a4 e-2}|Conseiller de boire de l’eau {a-4}
|Ferry en détresse|Un bateau avec 400 passagers appelle à l’aide.|Envoyer tous les secours {m-.05 a4}|Demander de l’aide aux voisins {a1 r2}|Laisser la compagnie gérer {a-7}
|Usine de robots|Un groupe veut remplacer 20 000 ouvriers par des robots.|Autoriser {g.5 a-5}|Taxer chaque robot {m.15 a1}|Interdire {a3 g-.2}
|Lanceur d’alerte|Une employée de l’État révèle des dépenses cachées.|La protéger {a4 r1}|Corriger en silence {a-1}|La poursuivre {a-5 r-3}
|Un journaliste bloqué à l’étranger|Sa famille vous demande d’agir.|Négocier en secret {m-.05 a3}|Protester publiquement {a2 r-1}|Attendre {a-3}
|Fusée à lancer|Votre agence spatiale est prête pour un premier satellite.|Lancer {m-.25 a4 r1 g.1}|Payer une fusée étrangère {m-.1 a1 r1}|Reporter {a-1}
elec|Nouveau parti politique|Un mouvement né sur les réseaux remplit les stades.|Débattre avec son chef {a2}|Reprendre ses idées {m-.15 a4}|L’attaquer {a-3}
|Enfants et écrans|Des parents demandent une loi sur les réseaux sociaux.|Interdire avant 15 ans {a3 g-.05}|Faire des cours à l’école {m-.05 a2}|Laisser les parents décider {a-1}
|Loup, le retour|Des éleveurs perdent des bêtes, les écologistes défendent les loups.|Payer des clôtures {m-.04 a2}|Autoriser la chasse {a-1 r-1 f1}|Ne rien faire {a-2}
|Coffre oublié|On retrouve des tonnes d’or dans une ancienne réserve.|Rembourser la dette {m.4}|Le distribuer aux familles {a7}|L’exposer au musée {a2 r1}
|Championnat d’e-sport|Vos jeunes joueurs sont champions du monde.|Créer une école du jeu vidéo {m-.05 g.1 a2}|Les recevoir au palais {a2}|Dire que ce n’est pas du sport {a-3}
impop+elec|Appels à la démission|Des milliers de personnes crient votre nom devant le palais.|Changer de gouvernement {a6 g-.1}|Annoncer des aides {m-.4 a7}|Rester ferme {a-3}
impop|Ministre qui claque la porte|Votre bras droit quitte le gouvernement et vous critique à la télé.|Le remplacer par un expert {a3}|Lui répondre {a-2}|Lui offrir un autre poste {m-.03 a1}
impop+elec|Chaîne de télé hostile|Une chaîne vous attaque chaque soir.|Aller sur son plateau {a4}|Couper ses aides {m.02 a-3 r-2}|Laisser dire {a-1}
aime|État de grâce|Votre popularité est très haute. Vos conseillers veulent en profiter.|Lancer une grande réforme {g.5 a-4}|Partir en tournée mondiale {m-.05 r5}|Faire une fête nationale {m-.1 a3}
aime|Votre visage partout|Des fans vendent des t-shirts à votre image.|Verser l’argent à une cause {a3}|Demander qu’on arrête {a1}|Ouvrir une boutique officielle {m.02 a-2}
dette|Les créanciers s’inquiètent|Les agences menacent de baisser la note du pays.|Faire des économies {m.5 a-5}|Vendre des bâtiments publics {m.4 a-2}|Les ignorer {g-.4 a1}
dette|Le FMI propose son aide|Un prêt contre des réformes difficiles.|Accepter {m1 a-7}|Négocier un prêt plus petit {m.4 a-3}|Refuser {a3 g-.2}
coffre|Trésor bien rempli|Les caisses débordent. Chacun a son idée.|Baisser les impôts {m-.6 a6}|Investir dans l’industrie {m-.6 g.8}|Aider des pays amis {m-.4 r7}
coffre|Rachat d’un club célèbre|Un grand club de sport européen est à vendre.|L’acheter {m-.4 a2 r3}|Financer les clubs du pays {m-.15 a4}|Garder l’argent {}
faim|Rayons vides|Les réserves de nourriture sont basses. Les gens font la queue.|Acheter à l’étranger {m-.35 f18}|Rationner {a-4 f8}|Aider les fermes {m-.2 f9 a1}
noir|Énergie au plus bas|Les réserves d’énergie ne tiendront pas longtemps.|Acheter à l’étranger {m-.35 e18}|Couper les bureaux la nuit {a-2 e8}|Payer pour consommer moins {m-.15 e8 a1}
guerre|Lettres du front|Les familles des soldats demandent des nouvelles.|Recevoir les familles {a4}|Augmenter la solde {m-.2 a3 p1}|Censurer les lettres {a-5}
guerre|Vague de volontaires|Des milliers de jeunes veulent s’engager.|Les former vite {m-.15 p3}|Les affecter aux secours {a3}|Refuser les moins de 21 ans {a2 p1}
guerre|Marche pour la paix|Une foule immense demande la fin des combats.|Écouter leurs représentants {a4 p-1}|Expliquer la guerre à la télé {a1}|Interdire la marche {a-7 r-2}
guerre|Usines à court d’obus|L’armée consomme plus que ce que le pays fabrique.|Usines jour et nuit {m-.35 p4}|Acheter aux alliés {m-.25 p3 r-1}|Économiser les munitions {p-2}
conflit|Attaque dans une région instable|Un poste de sécurité a été visé pendant la nuit.|Envoyer des renforts {m-.15 a2 p-1}|Ouvrir le dialogue local {a1 r2}|Ne rien dire {a-5}
conflit|Des déplacés dans les écoles|Des familles fuient les combats et dorment dans les classes.|Construire des logements {m-.3 a4 r2}|Appeler l’aide internationale {r1 a1}|Les renvoyer chez eux {a-4 r-5}
annex|Résistance dans un territoire annexé|Des drapeaux de l’ancien pays réapparaissent la nuit.|Donner plus d’autonomie {a2 r4}|Construire écoles et routes {m-.3 r2 a1}|Imposer un couvre-feu {a-2 r-5}
calme+!petit|Des avions militaires vieillissants|La moitié de la flotte ne vole plus.|Les remplacer {m-.4 p4}|Les réparer {m-.15 p2}|Les garder au sol {p-2}
voisin|Tension avec un voisin|Une patrouille de ce pays a franchi la frontière : {V}.|Protester calmement {v-3 a1}|Appeler votre homologue {v6}|Déployer l’armée {v-14 a4 m-.05}
voisin|Un pont entre deux pays|{V} propose de construire un pont ou une route avec vous.|Payer la moitié {m-.2 v12 g.2}|Demander plus d’argent au voisin {v-3 g.1}|Refuser {v-7}
voisin|Rivière partagée|{V} construit un barrage sur un fleuve qui traverse les deux pays.|Négocier le partage de l’eau {v5 f3}|Porter plainte {v-8 r1}|Laisser faire {f-8 a-3 v3}
voisin|Contrebande|Un trafic énorme passe par la frontière avec un voisin : {V}.|Monter une police commune {m-.05 v7 a2}|Fermer la frontière {v-10 a1 g-.1}|Fermer les yeux {a-3}
voisin|Tremblement de terre chez un voisin|Le pays touché : {V}. Il manque de tentes et de médecins.|Envoyer secours et argent {m-.12 v16 r2}|Envoyer une équipe {m-.03 v7}|Envoyer un message {v1}
voisin|Réfugiés à la frontière|Des milliers de personnes arrivent depuis ce pays : {V}.|Les accueillir {m-.15 r4 a-2 v3}|Financer un camp {m-.1 r1}|Fermer la frontière {r-5 a1 v-4}
voisin|Match à haute tension|Votre équipe joue contre un voisin ce soir : {V}.|Y aller ensemble {v7 a1}|Renforcer la sécurité {m-.02 a1}|Provoquer l’adversaire {v-7 a3}
|Visite d’État|Une délégation arrive à {C}. Pays : {V}.|Grand dîner et cadeaux {m-.03 v10}|Parler affaires {v5 g.1}|Recevoir un simple ministre {v-6}
|Espion arrêté|Il travaillait pour ce pays : {V}.|L’expulser {v-8 a2}|L’échanger en secret {v3}|Le juger en public {v-16 a5}
|Contrat géant|Ce pays veut acheter vos produits, avec une remise : {V}.|Accepter {m.25 v9}|Garder vos prix {m.1 v-1}|Refuser {v-6 a1}
|Fausse carte|Une carte officielle de votre ministère oublie ce pays : {V}.|S’excuser {v3 a-1}|En rire ensemble {v5}|Ne pas répondre {v-9}
|Prêt entre États|{V} a besoin d’argent et vous sollicite.|Prêter {m-.3 v18}|Prêter contre un port {m-.2 v2 g.3}|Refuser {v-5}
|Échange d’étudiants|Un programme d’échange est proposé avec ce pays : {V}.|Le financer {m-.04 v9 a1}|Faire un essai {v3}|Refuser {v-3}
|Produits dangereux|Des jouets importés sont retirés de la vente. Origine : {V}.|Bloquer les importations {v-10 a3}|Contrôler ensemble {m-.03 v3 a1}|Retirer seulement ce modèle {a-1}
desert|Tempête de sable géante|{C} disparaît sous la poussière, les avions sont cloués au sol.|Distribuer des masques {m-.05 a3}|Planter des arbres {m-.2 a2 r2 f2}|Attendre que ça passe {a-3 g-.1}
desert|Nappe d’eau sous le désert|Une immense réserve d’eau vient d’être trouvée.|Créer des oasis agricoles {m-.25 f16 a2}|La garder pour l’avenir {r2 a1}|La vendre {m.35 a-4}
desert|Invasion de criquets|Des nuages d’insectes dévorent les cultures.|Traiter par avion {m-.12 f-3 a1}|Appeler les pays voisins {f-5 r2}|Laisser passer {f-16 a-4}
sahel|Puits à sec|Des éleveurs et des villages se disputent la dernière eau.|Creuser des puits {m-.15 a4 f4}|Organiser une médiation {a2}|Envoyer la gendarmerie {a-2}
petrole|Le prix du pétrole s’effondre|Le budget de l’État est touché.|Réduire la production avec les autres pays {r2 g-.1 m.05}|Vendre plus {m.15 r-3}|Diversifier l’économie {m-.3 g.5}
petrole|Le pétrole flambe|Les recettes explosent en quelques semaines.|Épargner {m.5}|Tout redistribuer {a7 m.05}|Construire des usines {m.1 g.5}
petrole|Marée noire|Un pipeline a lâché près d’une zone habitée.|Nettoyer et indemniser {m-.25 a3 r1}|Faire payer la compagnie {m.05 g-.1 a2}|Nier {a-7 r-4}
gaz|Un client veut tout votre gaz|Un groupe de pays propose un contrat de vingt ans.|Signer {m.4 r2 e-6}|Signer pour cinq ans {m.2 r1}|Garder le gaz pour le pays {e10 a2}
mines|Mine effondrée|Trente mineurs sont bloqués sous terre.|Tout faire pour les sauver {m-.08 a6}|Demander de l’aide étrangère {r2 a3}|Laisser faire la compagnie {a-8}
mines|La ruée vers les métaux rares|Des groupes étrangers se battent pour vos sols.|Vendre au plus offrant {m.5 a-3}|Exiger des usines sur place {m.15 g.5}|Créer une société nationale {m-.25 a4 g.3}
foret|La forêt brûle|Le feu avance vite et la fumée atteint les villes.|Louer des avions bombardiers d’eau {m-.2 a3 r2}|Mobiliser l’armée {m-.08 a1 p-1}|Dire que c’est naturel {a-5 r-6}
foret|Coupe illégale|Des camions sortent des arbres rares la nuit.|Surveiller par satellite {m-.08 r4 a1}|Légaliser et taxer {m.2 r-4}|Fermer les yeux {r-5 a-2}
froid|Vague de froid extrême|Moins 35 degrés. Le chauffage lâche dans plusieurs villes.|Ouvrir les bâtiments publics {m-.08 a3 e-3}|Livrer du chauffage {m-.2 a5}|Conseiller de se couvrir {a-6}
montagne|Avalanche|Un village de montagne est coupé du monde.|Envoyer des hélicoptères {m-.05 a4}|Construire des tunnels {m-.3 g.2 a3}|Attendre le dégel {a-6}
montagne|Barrage géant|Des ingénieurs proposent de noyer une vallée pour produire du courant.|Construire {m-.3 e22 a-3}|Construire plus petit {m-.15 e9}|Protéger la vallée {a3 r2}
seisme|Séisme|La terre a tremblé pendant quarante secondes. Des immeubles sont tombés.|Secours et reconstruction {m-.5 a6}|Accepter l’aide du monde {m-.15 a2 r3}|Gérer seul et à petit budget {m-.1 a-6}
seisme|Alerte dans une école|Un expert dit que mille écoles ne résisteraient pas à un séisme.|Les renforcer toutes {m-.4 a5}|Commencer par les pires {m-.15 a2}|Cacher le rapport {a-7}
volcan|Le volcan se réveille|Des cendres tombent déjà sur les villages.|Évacuer {m-.12 a3}|Surveiller de près {m-.03 a-1}|Laisser les touristes monter {m.03 a-5 r-1}
cyclone|Cyclone en approche|Il touchera les côtes dans trente heures.|Évacuer la côte {m-.2 a4 g-.1}|Ouvrir les abris {m-.08 a1}|Attendre d’être sûr {a-8 g-.2}
mousson|Mousson en retard|Les agriculteurs regardent le ciel depuis un mois.|Payer les semences {m-.2 a4 f3}|Faire pleuvoir par avion {m-.1 f4 a1}|Attendre {f-12 a-3}
plage|Saison touristique record|Les hôtels sont pleins et les habitants se plaignent.|Taxer les séjours {m.2 a1}|Investir dans l’accueil {m-.1 g.3}|Limiter les locations courtes {a4 g-.1}
plage|Algues sur les plages|Une odeur terrible fait fuir les touristes.|Nettoyer chaque matin {m-.08 a2 g.1}|En faire de l’engrais {m-.05 f3 g.1}|Fermer les plages {g-.2 a-2}
ile+!GBR+!JPN+!AUS|La mer avance|Des maisons sont tombées dans l’eau cette nuit.|Construire des digues {m-.35 a4}|Déplacer les villages {m-.2 a1}|Alerter le monde entier {r5 a1}
atoll|Sauver le pays de l’eau|Des experts proposent une île artificielle.|La construire {m-.6 a6 r2}|Acheter des terres à l’étranger {m-.4 a-1}|Créer un pays numérique {m-.05 r5 a2}
ile|Bateaux de pêche étrangers|Ils vident vos eaux pendant la nuit.|Envoyer les garde-côtes {m-.06 a3 f4 r-1}|Vendre des permis {m.2 a-2}|Porter plainte {r1 a1}
enclave|Frontière bloquée|Vos camions n’ont plus accès à la mer. Pays de passage : {V}.|Payer un droit de passage {m-.15 v6}|Passer par un autre pays {m-.08 g-.1}|Menacer {v-12 a3}
agri|Récolte record|Les silos débordent.|Tout exporter {m.35 r1}|Remplir les réserves {f22}|En donner aux pays touchés par la faim {r7 f4}
agri|Maladie dans les élevages|Un cas de grippe animale est confirmé.|Abattre et rembourser {m-.2 a1 f-4}|Vacciner {m-.12 f-1}|Ne rien dire {a-6 r-4}
|Sécheresse|Les récoltes sont en baisse et les prix montent sur les marchés.|Subventionner l’alimentation {m-.2 a3}|Puiser dans les réserves {f-12 a1}|Ne rien faire {a-5}
cacao|Le prix du cacao double|Les planteurs veulent leur part.|Doubler leur prix {m-.1 a6}|Tout garder pour l’État {m.4 a-5}|Ouvrir des chocolateries {m-.2 g.5 a2}
cafe|Le café en danger|Un champignon attaque les plants.|Remplacer les plants {m-.15 g.1 a2}|Aider les familles {m-.1 a3}|Laisser le marché faire {a-4 g-.2}
finance|Comptes secrets|Une fuite montre des fortunes cachées dans vos banques.|Tout transmettre à la justice {r6 g-.2}|Faire payer une amende {m.3 r1}|Défendre le secret {r-6 m.1}
tech|Course à l’intelligence artificielle|Vos chercheurs reçoivent des offres de l’étranger.|Doubler leur salaire {m-.15 g.4}|Créer un grand centre {m-.35 g.6 a1}|Les laisser partir {g-.3}
tech|Pénurie de puces|Les usines tournent au ralenti.|Construire une usine {m-.5 g.6}|Payer plus cher {m-.2}|Attendre {g-.4 a-1}
auto|Rappel de millions de voitures|Un défaut de freins touche une marque nationale.|Obliger à tout réparer {a3 g-.2}|Aider la marque {m-.2 a-1 g.1}|Minimiser {a-5 r-3}
nucl|Fissure dans une centrale|Un réacteur montre des signes d’usure.|L’arrêter {e-8 a2}|Le réparer en marche {m-.15 a-2}|Construire un remplaçant {m-.4 e4 a1}
safari|Braconniers dans le parc|Des éléphants ont été tués cette semaine.|Former des gardes {m-.06 r4 a1}|Payer les villages pour protéger {m-.08 a3 r3}|Fermer le parc {g-.1 r1}
safari|Un lion en ville|Il se promène près du marché central.|L’endormir et le relâcher {m-.01 a3 r2}|Fermer le marché {a-1}|Appeler les chasseurs {a-2 r-3}
foot|Finale ce soir|Le pays s’arrête : votre équipe joue la finale.|Écrans géants partout {m-.03 a4}|Partir au stade {a2 r1}|Rappeler que demain on travaille {a-4 g.05}
foot|Le stade divise|{C} veut un stade neuf très cher.|Le construire {m-.35 a4}|Rénover l’ancien {m-.1 a2}|Construire des écoles à la place {m-.2 a1 g.2}
roi+!VAT|Mariage royal|Le monde entier veut voir la cérémonie.|Grande fête publique {m-.12 a5 r2}|Cérémonie simple {a2}|Vendre les images {m.05 a-1}
roi+!trone|Le coût du palais|La presse publie les dépenses de la cour.|Les réduire {m.03 a3}|Tout publier {a2}|Interdire l’article {a-5 r-3}
vieux|Plus de retraités que de bébés|Les maternités ferment une à une.|Payer les naissances {m-.3 a3}|Accueillir des travailleurs {g.4 a-3}|Travailler plus longtemps {g.3 a-6}
jeune|Une génération sans emploi|Des diplômés vendent dans la rue pour vivre.|Créer des emplois publics {m-.35 a6}|Prêter pour créer des entreprises {m-.2 g.4 a2}|Encourager le départ {a-4 m.05}
jeune|Start-up de quartier|Trois étudiants inventent une appli de paiement très utilisée.|Investir {m-.05 g.4 a2}|Les laisser grandir {g.2}|Tout réguler {a-2 m.03}
pauvre|Offre de la Chine et de l’Occident|Deux camps veulent construire votre port.|Le prix le plus bas {m-.1 g.4 a-1}|Le projet avec le plus d’emplois {m-.2 g.3 a3}|Faire jouer la concurrence {m-.05 g.2 r-1}
pauvre|Village sans école|Une classe de cent élèves sous un arbre émeut le monde.|Construire mille écoles {m-.35 a6 g.1}|Accepter une ONG {a2 r2}|Dire que ça viendra {a-4}
pauvre|Dette annulée ?|Des pays riches proposent d’effacer une partie de votre dette.|Accepter leurs conditions {m.6 a-3}|Négocier {m.35}|Refuser par fierté {a3 r-1}
riche|Fuite des riches|Des fortunes partent vers des pays moins taxés.|Baisser leur impôt {m-.15 g.3 a-4}|Taxer le départ {m.2 a2 r-1}|Laisser partir {g-.1}
riche|Solitude|Un habitant sur quatre dit n’avoir personne à qui parler.|Créer un ministère {m-.05 a2}|Ouvrir des cafés de quartier {m-.1 a4}|Ce n’est pas le rôle de l’État {a-2}
geant|Bouchons monstres|À {C}, on passe trois heures par jour dans les transports.|Trois lignes de métro {m-.5 a5 g.3}|Télétravail obligatoire {a2 g-.1}|Péage urbain {m.2 a-4}
petit|Le timbre le plus cher du monde|Votre pays devient célèbre chez les collectionneurs.|En imprimer d’autres {m.3 a1}|Une seule édition rare {m.15 r2}|L’offrir aux habitants {a5}
petit|Un géant vous drague|Un grand pays veut louer un bout de votre territoire : {V}.|Louer {m.7 a-5 v12}|Louer pour des bateaux civils {m.3 v5}|Refuser {a4 v-7}
ue|Bruxelles demande des comptes|Votre déficit est jugé trop élevé.|Faire des économies {m.3 a-4 r2}|Négocier un délai {r-1}|Refuser {a3 r-4}
ue|Une armée européenne ?|Plusieurs pays proposent une force commune.|Y participer {m-.15 r4 p2}|Seulement pour les secours {r1 a1}|Refuser {a1 r-3}
otan|Exercice de l’OTAN|L’alliance veut s’entraîner sur votre sol.|Accueillir {r2 p2 a-1}|Envoyer des observateurs {r0.5}|Refuser {a2 r-4}
brics|Sommet des BRICS|Vos partenaires veulent une banque commune plus forte.|Investir {m-.2 g.3 r2}|Soutenir en paroles {r1}|Rester à l’écart {r-2}
otsc|Manœuvres entre alliés|L’OTSC organise un grand exercice.|Participer {m-.06 p2 a-1}|Envoyer une petite équipe {r1}|Décliner {a1 r-2}
asean|Pirates en mer|Des cargos sont attaqués dans le détroit.|Patrouilles communes {m-.06 r4 g.1}|Escorter vos navires {m-.08 p1}|Attendre {g-.2 r-1}
arabe|Sommet arabe|{C} peut accueillir la prochaine réunion.|Tout organiser {m-.08 r5 a1}|Y aller simplement {r2}|Ne pas venir {r-4}
af|Union africaine|On vous propose la présidence tournante.|Accepter {m-.05 r6 a2}|Proposer un autre pays {r2}|Refuser {r-2}
oc|Baleines dans le port|Un groupe de baleines bloque la sortie des bateaux.|Fermer le port deux jours {g-.1 a4 r3}|Les guider vers le large {m-.03 a2}|Laisser sortir les bateaux {a-6 r-4}
FRA|Un nouveau métro pour {C}|Le chantier a deux ans de retard et coûte plus cher.|Payer pour finir {m-.25 a3 g.2}|Couper la moitié des lignes {a-4}|Changer d’entreprise {m-.1 a1}
FRA|La baguette à deux euros|Les boulangers disent ne plus s’en sortir.|Aider les boulangers {m-.06 a4}|Bloquer le prix {a3 g-.05}|Laisser le prix monter {a-5}
DZA|Hydrogène du Sahara|Des pays européens veulent un câble et un pipeline.|Construire avec eux {m-.25 g.6 r3}|Demander plus d’usines ici {g.4 a2}|Refuser {a1 r-2}
DZA|Les Fennecs en finale|Tout le pays est en vert et blanc.|Avions gratuits pour les supporters {m-.04 a6}|Écrans géants {m-.02 a4}|Rien de spécial {a-3}
DZA,TUN,LBY,MAR,EGY|Pain subventionné|Le prix réel du pain a doublé.|Garder le prix bas {m-.25 a5}|Aider seulement les plus pauvres {m-.1 a-1}|Supprimer l’aide {m.1 a-9}
MAR|Tunnel vers l’Europe|Le projet sous le détroit revient sur la table.|Lancer les études {m-.1 r4 a1}|Lancer le chantier {m-.5 g.7 r5}|Garder les ferries {}
MAR,PRT,ESP|Coupe du monde partagée|Les stades doivent être prêts à temps.|Accélérer {m-.35 a5 g.2}|Faire plus simple {m-.15 a1}|Laisser vos partenaires faire plus {a-3 r-1}
EGY|Le Nil trop bas|Les paysans du delta manquent d’eau.|Moderniser l’irrigation {m-.25 f12 a2}|Négocier avec les pays en amont {r3 f3}|Rationner {a-4 f-3}
EGY|Une pyramide jamais ouverte|Des scientifiques demandent à percer un mur.|Percer en direct à la télé {m.1 a4 r3}|Utiliser un petit robot {r2 a1}|Refuser {a-1}
USA|Le budget bloqué|Le Congrès refuse de voter, les administrations ferment.|Trouver un compromis {a2 m-.1}|Tenir jusqu’au bout {a-4 g-.3}|Signer un texte provisoire {a-1}
USA|Mission vers Mars|L’agence spatiale demande une décision.|Partir dans cinq ans {m-.3 a4 r2}|D’abord la Lune {m-.12 a2}|Payer les routes à la place {m-.2 a2 g.2}
CHN|Villes fantômes|Des millions d’appartements neufs restent vides.|Les transformer en logements sociaux {m-.3 a5}|Aider les constructeurs {m-.3 g.3}|Les démolir {g-.2 a-1}
CHN,JPN,KOR,TWN|Examen national|Des millions d’élèves craquent sous la pression.|Alléger l’examen {a4 g-.05}|Payer des psychologues {m-.05 a3}|Ne rien changer {a-3}
RUS|Le sol gelé qui fond|Des routes et des immeubles penchent en Sibérie.|Tout consolider {m-.3 a3}|Déplacer des villes {m-.2 a-1}|Attendre {g-.3 a-3}
UKR,POL,ROU|Grain bloqué|Le blé n’arrive plus aux ports.|Ouvrir un couloir ferroviaire {m-.12 g.2 r2}|Stocker {f14}|Vendre à perte {m.05 a-2}
GBR|Le parapluie de trop|Il pleut depuis quarante jours, la Tamise déborde.|Ouvrir les barrières et pomper {m-.12 a3}|Construire une nouvelle digue {m-.3 a2 g.1}|Offrir du thé {a1}
DEU|Trains en retard|Un train sur deux n’est pas à l’heure.|Tout rénover {m-.4 a5 g.2}|Rembourser les retards {m-.1 a3}|Accuser la météo {a-5}
ITA|{C} sous les scooters|Les monuments s’abîment à cause de la pollution.|Centre-ville sans moteur {a1 r3 g-.05}|Restaurer avec des mécènes {r2 m.02}|Laisser faire {a-2 r-2}
ESP|Trop de touristes|Des habitants arrosent les visiteurs au pistolet à eau.|Limiter les locations {a5 g-.15}|Taxe touristique {m.2 a2}|En faire une fête {a1 g.1}
BRA|Carnaval sans budget|Les écoles de samba manquent d’argent.|Tout financer {m-.06 a6 g.1}|Chercher des sponsors {a2}|Annuler {a-9 g-.2}
ARG|Les prix s’envolent encore|Les commerçants changent les étiquettes deux fois par jour.|Bloquer les prix {a3 g-.3}|Couper les dépenses {m.4 a-5}|Changer de monnaie {g.2 a-2 r-1}
MEX,COL,ECU|Les cartels frappent|Une ville entière n’ose plus sortir.|Envoyer l’armée {m-.12 a2 p-1}|Investir dans les quartiers {m-.3 a4}|Négocier en secret {a-5 r-3}
IND|Pollution record à {C}|On ne voit plus à cinquante mètres.|Arrêter les usines une semaine {g-.2 a3}|Bus électriques {m-.2 a3 r2}|Distribuer des masques {m-.05 a-1}
IND|Mission lunaire|Votre sonde va se poser ce soir.|Suivre en direct avec les écoles {a5 r2}|Rester discret {a2}|Vendre la technologie {m.2 r1}
JPN|Robots pour les anciens|Une entreprise veut équiper toutes les maisons de retraite.|Payer {m-.2 a3 g.2}|Garder des humains {m-.15 a3}|Laisser le choix {g.1}
SAU,ARE,QAT,KWT|Une ville dans le désert|Vos architectes montrent une ville de verre géante.|Lancer le chantier {m-.7 g.7 r2}|En construire un quart {m-.25 g.3}|Abandonner {a1 r-1}
SAU|Pèlerinage par grande chaleur|Des millions de pèlerins arrivent sous 48 degrés.|Allées climatisées et eau partout {m-.15 a4 r4}|Limiter les heures {a1 r1}|Ne rien changer {a-5 r-5}
TUR|Un nouveau canal|Un canal géant éviterait le détroit.|Creuser {m-.6 g.6 a-2 r-2}|Étudier encore {m-.03}|Abandonner {a2 r2}
ZAF|Coupures de courant|Le réseau lâche jusqu’à dix heures par jour.|Reconstruire le réseau {m-.4 e14 a5}|Panneaux solaires pour tous {m-.25 e8 a3}|Planifier les coupures {a-5}
NGA|Le cinéma cartonne|Vos films battent des records sur tout le continent.|Construire des studios {m-.1 g.4 a3 r2}|Taxer les plateformes {m.1 a-1}|Lancer un festival {m-.03 r3 a2}
NGA,GHA|La jeunesse code|Des géants du numérique veulent s’installer.|Créer une ville de la tech {m-.2 g.6 a2}|Exiger des emplois locaux {g.3 a3}|Refuser les avantages {a1}
SEN|Premier gaz en mer|La production commence au large.|Un fonds pour les jeunes {m.2 a4}|Baisser la facture de courant {e10 a4}|Rembourser la dette {m.45}
CIV,GHA,CMR|Chocolat fabriqué ici|Un industriel propose une usine géante.|Entrer au capital {m-.15 g.4 a2}|Offrir le terrain {g.3 a-1}|Refuser {g-.05}
COD|Le cobalt du monde|Toutes les batteries passent par vos mines.|Interdire l’exportation brute {g.5 r-4 a4}|Certifier les mines {m-.08 r5}|Vendre davantage {m.5 a-4}
ETH|Le grand barrage|Il peut éclairer toute la région.|Vendre le courant {m.3 r2}|Éclairer d’abord le pays {e18 a4}|Partager l’eau avec l’aval {r6 a-1}
KEN|Les coureurs champions|Vos athlètes gagnent les plus grands marathons.|Ouvrir un centre mondial {m-.06 g.2 r2 a2}|Prime aux champions {m-.02 a3}|Rien {a-1}
CAN|Un ours au Parlement|Il s’est installé dans le jardin.|Le ramener dans la forêt {a3 r1}|Lui donner un nom {a4}|Faire venir la police {a-2}
AUS|Récif en danger|Le corail blanchit à grande vitesse.|Tout protéger {m-.2 r5 a2 g-.1}|Financer la recherche {m-.08 r3}|Garder les ports de charbon ouverts {g.2 r-5 a-1}
CHE|Votation surprise|Une initiative veut interdire les avions le dimanche.|Soutenir {a2 g-.1 r1}|Combattre {a-1 g.1}|Laisser le peuple voter {a3}
ISL|Énergie sans fin|Vos volcans attirent les centres de données.|Tous les accueillir {m.3 g.5 a-3}|En choisir trois {m.15 g.2 a1}|Garder la nature intacte {a4 r2}
ISR,PSE|Olives et pourparlers|Des villages des deux côtés veulent récolter ensemble.|Protéger la récolte {a1 r5}|Laisser les maires décider {r2}|Interdire {r-5 a-2}
LBN|Les lumières de {C}|Les habitants paient des générateurs privés.|Reconstruire une centrale {m-.4 e16 a6}|Solaire sur les toits {m-.2 e8 a3}|Taxer les générateurs {m.1 a-4}
IRN,IRQ,SYR,AFG|Patrimoine en péril|Des sites millénaires sont pillés.|Payer des gardiens {m-.05 r3 a2}|Demander l’UNESCO {r4}|Attendre {r-2 a-2}
CUB|Vieilles voitures, nouveau marché|Des collectionneurs du monde entier veulent les acheter.|Vendre {m.3 a-4}|Créer un musée roulant {m-.03 g.2 a3}|Interdire l’export {a2}
HTI|Quartiers sans État|Des bandes contrôlent plusieurs routes.|Demander une force internationale {r2 a-1 g.2}|Former la police {m-.2 a3 p1}|Ouvrir des écoles et des emplois {m-.25 a4}
VEN|Raffineries à l’arrêt|Le pays du pétrole manque d’essence.|Réparer {m-.35 e14 a4}|Inviter des groupes étrangers {m.15 e8 a-2 r3}|Rationner {a-5}
VNM,BGD,KHM|Les usines de vêtements|Les ouvrières demandent de meilleurs salaires.|Augmenter les salaires {a6 g-.2 r2}|Négocier avec les marques {a3 r1}|Garder les salaires bas {g.2 a-6 r-2}
IDN|Une nouvelle capitale|Les travaux au milieu de la forêt coûtent très cher.|Continuer {m-.45 g.4 a1 r-2}|Ralentir {m-.15}|Rester à {C} {a-1 r2}
THA|Rue contre éléphants|Des troupeaux affamés entrent dans les villages.|Créer des couloirs verts {m-.08 r4 a3}|Les nourrir {m-.03 a1}|Les chasser {a-3 r-4}
NPL|Sommet encombré|Il y a la queue au sommet le plus haut du monde.|Limiter les permis {r3 a1 g-.1}|Doubler le prix {m.25}|Nettoyer la montagne {m-.05 r4 a2}
KOR|La pop conquiert le monde|Un groupe célèbre doit faire son service militaire.|Pas d’exception {a1 p1}|Reporter leur service {a2 g.2}|Les nommer ambassadeurs {r5 a1}
PRK|Un ballon vient du Sud|Il transporte des clés USB et des chocolats.|Le renvoyer {a1 r-1}|Ouvrir une ligne directe {r6}|Faire un défilé {m-.05 a2 r-3 p1}
PER,BOL,CHL|Lithium et lacs salés|Des géants des batteries font la queue.|Société publique {m-.2 g.4 a4}|Appel d’offres mondial {m.45 a-3}|Protéger l’eau des villages {a4 r3}
PAN|Le canal manque d’eau|Les navires attendent pendant des semaines.|Construire un réservoir {m-.35 g.5}|Vendre les passages aux enchères {m.4 r-3}|Donner l’eau aux villes {a4 g-.3}
VAT|Fresques en danger|Six millions de visiteurs par an abîment les murs.|Limiter les visites {r3 g-.2}|Visite virtuelle mondiale {m-.1 r5 g.2}|Appeler aux dons {m.3}
MCO|Un yacht trop grand|Il ne rentre pas dans le port.|Agrandir le port {m-.3 g.4}|Lui demander un don {m.2 r1}|Refuser {a3}`);

/* ---------- votes à l'ONU : condition | sujet | pour {effets} | contre {effets} ---------- */
const UNO=`
|Réduction mondiale des émissions|a1 g-.1 r2|a-1 r-2
|Fonds d’aide humanitaire|m-.08 r3|r-2
|Traité de désarmement|a2 r2 p-3|r-2
|Libre circulation maritime|g.15 r1|r-1
|Encadrement de l’intelligence artificielle|a1 r1|g.1 r-1
|Annulation de dettes de pays pauvres|m-.12 r4|r-3
|Interdiction des armes autonomes|r3 p-1|p1 r-3
|Traité mondial sur le plastique|r3 g-.05|g.05 r-2
|Partage des vaccins|m-.06 r4|r-4 a1
|Protection de la haute mer|r3 f-1|f2 r-3
|Impôt mondial minimum pour les multinationales|m.1 r2|g.15 r-2
|Accès à l’eau, un droit pour tous|m-.05 r3 a1|r-3
|Protection des journalistes|r3|r-4
|Règles pour l’espace et les satellites|r2|g.05 r-2
|Interdiction des mines antipersonnel|r3 p-1|r-4
|Aide aux pays touchés par la faim|f-4 r5|r-3
|Lutte contre la piraterie en mer|m-.04 r2 g.05|r-1
|Tribunal international renforcé|r3 a-1|r-3 a1
|Un siège permanent pour l’Afrique|r4|r-5
|Fin du droit de veto|r3|r-1
|Protection des enfants en ligne|a2 r1|r-2
|Lutte contre le trafic d’êtres humains|m-.03 r3 a1|r-5
|Sauvegarde des langues menacées|r2 m-.01|r-1
|Droits des travailleurs migrants|r3 a-1|r-2 a1
|Cyberattaques contre les hôpitaux interdites|r3|r-4
|Fonds pour les pays victimes du climat|m-.1 r4|r-3
|Contrôle du commerce des armes|r3 g-.05|m.08 r-2
|Protection des forêts tropicales|r3|r-2
|Jeux olympiques : trêve mondiale|r2 a1|r-3
|Réforme du Conseil de sécurité|r2|r-1
nuk|Réduire le nombre d’ogives nucléaires|r5 a1 p-3|p1 r-4
petrole|Sortie progressive du pétrole|r5 g-.3|g.1 r-4
ile|Fonds pour les îles menacées|r3 m.1|r-3
pauvre|Prix plus justes pour les matières premières|m.15 r1|r-1
enclave|Accès à la mer pour les pays enclavés|g.2 r1|r-1
foret|Payer les pays qui gardent leurs forêts|m.2 r2|r-3
finance|Fin des paradis fiscaux|r4 g-.1|m.1 r-5
desert|Lutte contre l’avancée du désert|m-.03 r3 f3|r-2`.trim().split('\n').map(l=>{const[si,t,a,b]=l.split('|');return{si,t,a:fx(a),b:fx(b)}});
root.CONTENU={TAGS,vrai,CAT,LOIS:lireL(LOIST),EV,UNO,lireL,lire};
})(typeof window!=='undefined'?window:globalThis);
