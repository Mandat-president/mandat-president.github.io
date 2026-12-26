/* L'âme de chaque pays : religion, régime, fêtes aux vraies dates, valeurs, tenues. Données neutres et générales, choix du jeu fictifs.
   Se branche sur CONTENU (conditions, lois, événements) avant le moteur. */
(function(root){
const X=root.CONTENU,PI=root.PAYS,ix={};PI.forEach((p,i)=>ix[p[0]]=i);
const R=Math.random,pick=l=>l[R()*l.length|0];
/* iso | régime | religions, la principale d'abord | place dans l'État | fêtes du pays (mm-jj ou règle)
   régime : dem élections, abs monarchie dirigée par le souverain, roi monarchie avec parlement où le souverain garde un grand rôle, par parti unique, theo pouvoir religieux, pap Vatican, tra transition
   place : E religion d'État ou officielle, R rôle reconnu, L État laïque, N ni l'un ni l'autre, A parti officiellement athée */
const T=`
AFG|theo|sun,chi|E|08-19 Fête de l’Indépendance;nor
AGO|dem|chr|L|11-11 Fête de l’Indépendance
ALB|dem|sun,ort,cat|L|11-28 Fête du Drapeau
AND|dem|cat|R|09-08 Fête de Meritxell
ARE|abs|sun|E|12-02 Fête nationale
ARG|dem|cat|R|05-25 Révolution de Mai;07-09 Fête de l’Indépendance
ARM|dem|arm|R|09-21 Fête de l’Indépendance
ATG|dem|chr|N|11-01 Fête de l’Indépendance
AUS|dem|chr|N|01-26 Fête nationale;04-25 ANZAC Day
AUT|dem|cat|N|10-26 Fête nationale
AZE|dem|chi,sun|L|05-28 Fête de l’Indépendance;nor
BDI|dem|cat,chr|L|07-01 Fête de l’Indépendance
BEL|dem|cat|N|07-21 Fête nationale
BEN|dem|chr,sun|L|08-01 Fête de l’Indépendance;01-10 Fête du Vodoun
BFA|tra|sun,cat|L|12-11 Fête nationale
BGD|dem|sun,hin|E|03-26 Fête de l’Indépendance;04-14 Nouvel An bengali
BGR|dem|ort|R|03-03 Fête de la Libération
BHR|roi|isl|E|12-16 Fête nationale
BHS|dem|chr|N|07-10 Fête de l’Indépendance
BIH|dem|sun,ort,cat|L|11-25 Jour de l’État
BLR|dem|ort,cat|N|07-03 Fête de l’Indépendance
BLZ|dem|chr|N|09-21 Fête de l’Indépendance
BOL|dem|cat|L|08-06 Fête de l’Indépendance;06-21 Nouvel An andin
BRA|dem|cat,chr|L|09-07 Fête de l’Indépendance;carn
BRB|dem|ang|N|11-30 Fête de l’Indépendance
BRN|abs|sun|E|02-23 Fête nationale
BTN|dem|bou|R|12-17 Fête nationale
BWA|dem|chr|N|09-30 Fête du Botswana
CAF|dem|chr|L|12-01 Fête de la République
CAN|dem|chr|N|07-01 Fête du Canada;09-30 Jour de la réconciliation
CHE|dem|chr|N|08-01 Fête nationale
CHL|dem|cat|N|09-18 Fêtes de la Patrie
CHN|par|asi|A|10-01 Fête nationale;lun
CIV|dem|sun,chr|L|08-07 Fête de l’Indépendance
CMR|dem|chr,sun|L|05-20 Fête nationale
COD|dem|chr|L|06-30 Fête de l’Indépendance
COG|dem|chr|L|08-15 Fête de l’Indépendance
COL|dem|cat|N|07-20 Fête de l’Indépendance
COM|dem|sun|E|07-06 Fête de l’Indépendance
CPV|dem|cat|L|07-05 Fête de l’Indépendance;carn
CRI|dem|cat|E|09-15 Fête de l’Indépendance
CUB|par|cat|L|07-26 Jour de la Rébellion;01-01 Triomphe de la Révolution
CYP|dem|ort|R|10-01 Fête de l’Indépendance
CZE|dem|cat|N|10-28 Fête nationale
DEU|dem|chr|N|10-03 Jour de l’Unité
DJI|dem|sun|E|06-27 Fête de l’Indépendance
DMA|dem|cat|N|11-03 Fête de l’Indépendance
DNK|dem|pro|E|06-05 Jour de la Constitution
DOM|dem|cat|R|02-27 Fête de l’Indépendance
DZA|dem|sun|E|07-05 Fête de l’Indépendance;11-01 Anniversaire de la Révolution;01-12 Yennayer, Nouvel An amazigh
ECU|dem|cat|L|08-10 Premier cri d’indépendance
EGY|dem|sun,ort|E|07-23 Fête de la Révolution;cham
ERI|par|ort,sun|L|05-24 Fête de l’Indépendance
ESP|dem|cat|N|10-12 Fête nationale
EST|dem|pro|N|02-24 Fête de l’Indépendance;06-24 Saint-Jean
ETH|dem|ort,sun|L|03-02 Victoire d’Adoua;09-11 Nouvel An éthiopien;09-27 Meskel
FIN|dem|pro|R|12-06 Fête de l’Indépendance;06-24 Saint-Jean
FJI|dem|chr,hin|L|10-10 Fête nationale
FRA|dem||L|07-14 Fête nationale;05-08 Victoire de 1945;11-11 Armistice de 1918;06-21 Fête de la musique
FSM|dem|cat|N|11-03 Fête de l’Indépendance
GAB|dem|chr|L|08-17 Fête de l’Indépendance
GBR|dem|ang|E|sam2-06 Anniversaire officiel du souverain;11-11 Jour du Souvenir
GEO|dem|ort|R|05-26 Fête de l’Indépendance
GHA|dem|chr,sun|N|03-06 Fête de l’Indépendance
GIN|dem|sun|L|10-02 Fête de l’Indépendance
GMB|dem|sun|N|02-18 Fête de l’Indépendance
GNB|tra|sun|L|09-24 Fête de l’Indépendance
GNQ|dem|cat|N|10-12 Fête de l’Indépendance
GRC|dem|ort|R|03-25 Fête nationale;10-28 Jour du Non
GRD|dem|cat|N|02-07 Fête de l’Indépendance
GTM|dem|cat|N|09-15 Fête de l’Indépendance
GUY|dem|chr,hin,sun|L|02-23 Mashramani, fête de la République
HND|dem|cat|N|09-15 Fête de l’Indépendance
HRV|dem|cat|N|05-30 Jour de l’État
HTI|tra|cat|N|01-01 Fête de l’Indépendance;05-18 Fête du Drapeau
HUN|dem|cat|N|08-20 Fête de Saint-Étienne
IDN|dem|sun,chr,hin|N|08-17 Fête de l’Indépendance
IND|dem|hin,sun|L|08-15 Fête de l’Indépendance;01-26 Jour de la République
IRL|dem|cat|N|03-17 Saint-Patrick
IRN|theo|chi|E|02-11 Anniversaire de la Révolution;nor
IRQ|dem|chi,sun|E|10-03 Fête nationale;nor
ISL|dem|pro|E|06-17 Fête nationale
ISR|dem|jui|R|atz Fête de l’Indépendance
ITA|dem|cat|N|06-02 Fête de la République;08-15 Ferragosto
JAM|dem|chr|N|08-06 Fête de l’Indépendance
JOR|roi|sun|E|05-25 Fête de l’Indépendance
JPN|dem|shi|N|02-11 Fondation de l’État;02-23 Anniversaire de l’empereur
KAZ|dem|sun|L|10-25 Jour de la République;nor
KEN|dem|chr|N|12-12 Fête de l’Indépendance
KGZ|dem|sun|L|08-31 Fête de l’Indépendance;nor
KHM|dem|bou|E|11-09 Fête de l’Indépendance;04-14 Nouvel An khmer
KIR|dem|cat|N|07-12 Fête de l’Indépendance
KNA|dem|chr|N|09-19 Fête de l’Indépendance
KOR|dem|chr,bou|N|08-15 Jour de la Libération;lun
KWT|abs|sun|E|02-25 Fête nationale
LAO|par|bou|N|12-02 Fête nationale;04-14 Nouvel An lao
LBN|dem|sun,chi,cat|N|11-22 Fête de l’Indépendance
LBR|dem|chr|N|07-26 Fête de l’Indépendance
LBY|tra|sun|E|12-24 Fête de l’Indépendance
LCA|dem|cat|N|02-22 Fête de l’Indépendance
LIE|roi|cat|E|08-15 Fête nationale
LKA|dem|bou,hin|R|02-04 Fête nationale;04-14 Nouvel An cingalais et tamoul
LSO|dem|chr|N|10-04 Fête de l’Indépendance
LTU|dem|cat|N|02-16 Restauration de l’État;06-24 Saint-Jean
LUX|dem|cat|N|06-23 Fête nationale
LVA|dem|chr|N|11-18 Proclamation de la République;06-24 Saint-Jean
MAR|roi|sun|E|07-30 Fête du Trône;01-14 Nouvel An amazigh
MCO|roi|cat|E|11-19 Fête du Prince
MDA|dem|ort|N|08-27 Fête de l’Indépendance
MDG|tra|chr|L|06-26 Fête de l’Indépendance
MDV|dem|sun|E|07-26 Fête de l’Indépendance
MEX|dem|cat|L|09-16 Fête de l’Indépendance;11-02 Jour des Morts
MHL|dem|pro|N|05-01 Jour de la Constitution
MKD|dem|ort,sun|N|08-02 Jour de la République
MLI|tra|sun|L|09-22 Fête de l’Indépendance
MLT|dem|cat|E|09-21 Fête de l’Indépendance
MMR|dem|bou|R|01-04 Fête de l’Indépendance;04-14 Thingyan, fête de l’eau
MNE|dem|ort|N|07-13 Fête nationale
MNG|dem|bou|N|07-11 Naadam;lun
MOZ|dem|chr,sun|L|06-25 Fête de l’Indépendance
MRT|dem|sun|E|11-28 Fête de l’Indépendance
MUS|dem|hin,chr,sun|N|03-12 Fête nationale
MWI|dem|chr|N|07-06 Fête de l’Indépendance
MYS|dem|sun,bou,hin|E|08-31 Fête nationale;lun
NAM|dem|chr|L|03-21 Fête de l’Indépendance
NER|tra|sun|L|12-18 Fête de la République
NGA|dem|sun,chr|N|10-01 Fête de l’Indépendance
NIC|dem|cat|N|07-19 Jour de la Révolution
NLD|dem|chr|N|04-27 Fête du Roi
NOR|dem|pro|R|05-17 Fête nationale
NPL|dem|hin,bou|L|09-20 Jour de la Constitution
NRU|dem|pro|N|01-31 Fête de l’Indépendance
NZL|dem|chr|N|02-06 Jour de Waitangi;04-25 ANZAC Day
OMN|abs|iba|E|11-20 Fête nationale
PAK|dem|sun,chi|E|08-14 Fête de l’Indépendance
PAN|dem|cat|N|11-03 Fête nationale;carn
PER|dem|cat|N|07-28 Fête de l’Indépendance;06-24 Inti Raymi, fête du Soleil
PHL|dem|cat|N|06-12 Fête de l’Indépendance
PLW|dem|chr|N|10-01 Fête de l’Indépendance
PNG|dem|chr|R|09-16 Fête de l’Indépendance
POL|dem|cat|N|11-11 Fête de l’Indépendance;05-03 Jour de la Constitution
PRK|par||A|09-09 Fondation de la République;04-15 Jour du Soleil
PRT|dem|cat|N|06-10 Jour du Portugal;04-25 Révolution des Œillets
PRY|dem|cat|N|05-15 Fête de l’Indépendance
QAT|abs|sun|E|12-18 Fête nationale
ROU|dem|ort|N|12-01 Grande Union
RUS|dem|ort,sun|L|06-12 Jour de la Russie;05-09 Jour de la Victoire
RWA|dem|chr|L|07-04 Jour de la Libération
SAU|abs|sun|E|09-23 Fête nationale;02-22 Jour de la Fondation
SDN|tra|sun|N|01-01 Fête de l’Indépendance
SEN|dem|sun|L|04-04 Fête de l’Indépendance;magal
SGP|dem|bou,sun,hin|L|08-09 Fête nationale;lun
SLB|dem|ang|N|07-07 Fête de l’Indépendance
SLE|dem|sun,chr|N|04-27 Fête de l’Indépendance
SLV|dem|cat|N|09-15 Fête de l’Indépendance
SMR|dem|cat|N|09-03 Fête de Saint-Marin
SOM|dem|sun|E|07-01 Fête de l’Indépendance
SRB|dem|ort|L|02-15 Jour de l’État
SSD|dem|chr|N|07-09 Fête de l’Indépendance
STP|dem|cat|L|07-12 Fête de l’Indépendance
SUR|dem|chr,hin,sun|N|11-25 Fête de l’Indépendance
SVK|dem|cat|N|08-29 Soulèvement national
SVN|dem|cat|N|06-25 Jour de l’État
SWE|dem|pro|N|06-06 Fête nationale;06-24 Midsommar
SWZ|abs|chr|N|09-06 Fête de l’Indépendance
SYC|dem|cat|N|06-29 Fête nationale
SYR|tra|sun,ort|R|12-08 Jour de la Libération
TCD|dem|sun,chr|L|08-11 Fête de l’Indépendance
TGO|dem|chr,sun|L|04-27 Fête de l’Indépendance
THA|dem|bou|R|12-05 Fête nationale;04-13 Songkran, fête de l’eau
TJK|dem|sun|L|09-09 Fête de l’Indépendance;nor
TKM|dem|sun|L|09-27 Fête de l’Indépendance;nor
TLS|dem|cat|N|11-28 Proclamation de l’Indépendance
TON|roi|pro|N|11-04 Fête nationale
TTO|dem|chr,hin,sun|N|08-31 Fête de l’Indépendance;carn
TUN|dem|sun|R|03-20 Fête de l’Indépendance;12-17 Jour de la Révolution
TUR|dem|sun|L|10-29 Jour de la République;04-23 Fête des Enfants
TUV|dem|pro|E|10-01 Fête nationale
TZA|dem|chr,sun|L|04-26 Fête de l’Union
UGA|dem|chr,sun|N|10-09 Fête de l’Indépendance
UKR|dem|ort|N|08-24 Fête de l’Indépendance
URY|dem||L|08-25 Fête de l’Indépendance;carn
USA|dem|chr|N|07-04 Fête de l’Indépendance;thk
UZB|dem|sun|L|09-01 Fête de l’Indépendance;nor
VAT|pap|cat|E|05-08 Anniversaire de l’élection du pape
VCT|dem|chr|N|10-27 Fête de l’Indépendance
VEN|dem|cat|N|07-05 Fête de l’Indépendance
VNM|par|bou|N|09-02 Fête nationale;lun
VUT|dem|pro|N|07-30 Fête de l’Indépendance
WSM|dem|pro|R|06-01 Fête de l’Indépendance
YEM|tra|sun,chi|E|05-22 Jour de l’Unité
ZAF|dem|chr|N|04-27 Jour de la Liberté;07-18 Journée Mandela
ZMB|dem|chr|R|10-24 Fête de l’Indépendance
ZWE|dem|chr|N|04-18 Fête de l’Indépendance
PSE|dem|sun,ort|E|11-15 Jour de l’Indépendance
TWN|dem|asi|N|10-10 Fête nationale;lun
UNK|dem|sun|L|02-17 Fête de l’Indépendance`.trim().split('\n').reduce((o,l)=>{const[i,r,f,s,j]=l.split('|');o[i]={r,f:f?f.split(','):[],s,j:j.split(';').map(q=>{const m=q.match(/^(\S+)(?: (.*))?$/);return{q:m[1],n:m[2]||''}})};return o},{});
const g=s=>new Set(s.split(' ')),de=id=>T[id]||{r:'dem',f:[],s:'N',j:[]};
const ISL=/^(sun|chi|iba|isl)$/,CHR=/^(cat|pro|ang|ort|arm|chr)$/;
const isl=id=>ISL.test(de(id).f[0]||''),VEN=g('SAU QAT KWT BHR OMN YEM DZA EGY LBY SDN SYR JOR IRQ PSE MDV BGD IRN AFG DJI SOM'),GOLFE=g('SAU ARE QAT KWT BHR OMN');
const OCI=g('AFG ALB DZA AZE BHR BGD BEN BRN BFA CMR TCD COM CIV DJI EGY GAB GMB GIN GNB GUY IDN IRN IRQ JOR KAZ KWT KGZ LBN LBY MYS MDV MLI MRT MAR MOZ NER NGA OMN PAK PSE QAT SAU SEN SLE SOM SDN SUR SYR TJK TGO TUN TUR TKM UGA ARE UZB YEM');

/* ---------- conditions utilisables dans les lois et les événements ---------- */
const tg=f=>c=>f(c.p.id,de(c.p.id));
Object.assign(X.TAGS,{
islam:tg(i=>isl(i)),etatislam:tg((i,d)=>isl(i)&&/[ER]/.test(d.s)),autreislam:tg((i,d)=>d.f.slice(1).some(f=>ISL.test(f))),chiite:tg((i,d)=>d.f.includes('chi')),
chretien:tg((i,d)=>CHR.test(d.f[0]||'')),etatchr:tg((i,d)=>CHR.test(d.f[0]||'')&&/[ER]/.test(d.s)),cath:tg((i,d)=>d.f[0]==='cat'),orth:tg((i,d)=>d.f[0]==='ort'||d.f[0]==='arm'),
bouddh:tg((i,d)=>d.f[0]==='bou'),hindou:tg((i,d)=>d.f[0]==='hin'),juif:tg((i,d)=>d.f[0]==='jui'),chinoise:tg((i,d)=>/^(asi|shi)$/.test(d.f[0]||'')),pluriel:tg((i,d)=>d.f.length>1),
laique:tg((i,d)=>d.s==='L'),athee:tg((i,d)=>d.s==='A'),foiE:tg((i,d)=>/[ER]/.test(d.s)),
elec:tg((i,d)=>d.r==='dem'),trone:tg((i,d)=>/abs|roi/.test(d.r)),parti:tg((i,d)=>d.r==='par'),theo:tg((i,d)=>/theo|pap/.test(d.r)),transi:tg((i,d)=>d.r==='tra'),
vendredi:tg(i=>VEN.has(i)),golfe:tg(i=>GOLFE.has(i)),oci:tg(i=>OCI.has(i))});

/* ---------- régimes : comment on reste au pouvoir ---------- */
const ROI=c=>X.TAGS.roi(c);
const REG={
dem:['Élections tous les quatre ans','Le peuple vote. Il te faut la moitié des voix.'],
abs:['Monarchie, sans élection','Le trône renouvelle son serment tous les quatre ans. Il te faut le soutien de la famille et des notables.'],
roi:['Monarchie, le souverain gouverne','Pas d’élection pour le trône. Tous les quatre ans, le pays te renouvelle son allégeance, ou pas.'],
par:['Parti unique','Tous les quatre ans, le congrès du parti confirme son dirigeant, ou le remplace.'],
theo:['Pouvoir religieux','Tous les quatre ans, un conseil de religieux te confirme, ou te retire sa confiance.'],
pap:['Le pape, élu par les cardinaux','Tous les quatre ans, un synode juge le chemin parcouru.'],
tra:['Transition, sans élection pour l’instant','Tous les quatre ans, un dialogue national dit si tu peux continuer.']};
/* mots de la vie politique : base | couronne | parti | religieux | Vatican | transition */
const COL={abs:1,roi:1,par:2,theo:3,pap:4,tra:5},MOTS=new Map(`
Campagne|Allégeance|Congrès|Conseil|Synode|Dialogue
Campagne électorale|Autour du trône|Avant le congrès|Avant le conseil|Avant le synode|Avant le dialogue national
Prochaine campagne|Prochaine allégeance|Prochain congrès|Prochain conseil|Prochain synode|Prochain dialogue national
Elle commence|Les visites commencent|Les réunions commencent|Les visites commencent|Les réunions commencent|Les réunions commencent
Vote le|Serment le|Congrès le|Conseil le|Synode le|Dialogue le
Vote dans|Serment dans|Congrès dans|Conseil dans|Synode dans|Dialogue dans
Élection|Serment d’allégeance|Congrès du parti|Conseil des religieux|Synode|Dialogue national
Élection dans|Serment dans|Congrès dans|Conseil dans|Synode dans|Dialogue national dans
Prochaine élection le|Prochaine allégeance le|Prochain congrès le|Prochain conseil le|Prochain synode le|Prochain dialogue national le
Soirée électorale|Cérémonie d’allégeance|Congrès du parti|Décision du conseil|Clôture du synode|Clôture du dialogue national
Intentions de vote|Soutien des notables|Soutien des délégués|Soutien du conseil|Soutien des évêques|Soutien des délégués
Votes|Soutien|Délégués|Soutien|Soutien|Soutien
Ton adversaire|Ton rival à la cour|Ton rival au parti|Ton rival au conseil|Ton critique le plus écouté|Ton rival
L’opposition|Le reste de la famille|L’autre courant|L’autre camp|Les autres voix|L’autre camp
Tenir un meeting|Ouvrir une audience|Parler aux délégués|Parler à la foule|Audience générale|Aller sur le terrain
Meeting|Audience|Discours|Discours|Audience|Rencontre
Coller des affiches|Envoyer des cadeaux|Accrocher des banderoles|Envoyer des messagers|Écrire aux diocèses|Passer à la radio
Les murs sont pleins|Tout le monde est servi|Les murs sont pleins|Tous sont prévenus|Tous ont reçu la lettre|Tout le pays a entendu
Débat télévisé|Grand conseil|Séance du comité|Face au conseil|Face aux évêques|Débat national
Le grand débat|Le grand conseil|La séance du comité|Face au conseil|Face aux évêques|Le débat national
Résultat du débat|Fin du grand conseil|Fin de la séance|Fin de la séance|Fin de la séance|Résultat du débat
Tu as écrasé le débat|La salle est à toi|La salle est à toi|La salle est à toi|La salle est à toi|Tu as écrasé le débat
Mandat renouvelé|Allégeance renouvelée|Reconduit par le parti|Confiance renouvelée|Un synode apaisé|Transition prolongée
Quatre ans de plus pour finir le travail.|La famille et les notables te renouvellent leur serment. Quatre ans tranquilles, peut-être.|Les délégués ont levé la main. Le parti te suit pour quatre ans.|Le conseil te garde sa confiance pour quatre ans.|Les évêques repartent confiants. Le chemin continue.|Les délégués te laissent finir le travail. Le pays attend la suite.
Battu aux urnes|Écarté du trône|Écarté par le parti|Le conseil retire sa confiance|La renonciation|Fin de la transition
Les électeurs ont choisi quelqu’un d’autre.|La famille a choisi quelqu’un d’autre. Vous quittez le palais par la petite porte.|Le congrès a choisi quelqu’un d’autre. Votre portrait est déjà décroché.|Un autre dirigeant prend votre place.|Vous renoncez à votre charge. Une fumée blanche annoncera votre successeur.|Le dialogue national confie le pays à quelqu’un d’autre.
Le parlement siège à nouveau dans|Prochain décret possible dans|L’assemblée siège à nouveau dans|Prochain décret possible dans|Prochain décret possible dans|Prochain décret possible dans
Voter|Signer|Voter|Signer|Signer|Signer
Prochain vote dans|Prochain décret dans|Prochain vote dans|Prochain décret dans|Prochain décret dans|Prochain décret dans
Loi adoptée|Décret signé|Loi adoptée|Décret signé|Décret signé|Décret signé
Vote ta première loi|Signe ton premier décret|Fais voter ta première loi|Signe ton premier décret|Signe ton premier décret|Signe ton premier décret
Vote +|Soutien +|Délégués +|Soutien +|Soutien +|Soutien +
Après la victoire, tu auras deux ans pour la tenir.|Après le serment, tu auras deux ans pour la tenir.|Après le congrès, tu auras deux ans pour la tenir.|Après le conseil, tu auras deux ans pour la tenir.|Après le synode, tu auras deux ans pour la tenir.|Après le dialogue, tu auras deux ans pour la tenir.
Entrer en campagne|Ouvrir les portes du palais|Préparer le congrès|Rencontrer les religieux|Ouvrir le synode|Partir sur les routes
Saluer un adversaire de valeur|Inviter ton rival à dîner|Saluer un camarade de valeur|Saluer un homme de foi|Écouter ses critiques|Lui tendre la main
La campagne commence|Des murmures à la cour|Le congrès approche|Le conseil va se réunir|Le synode approche|Le dialogue national approche
Refuser le débat|Ne pas y aller|Annuler la séance|Ne pas y aller|Annuler la séance|Refuser le débat
Être reconduit au pouvoir|Voir l’allégeance renouvelée|Être reconduit par le congrès|Garder la confiance du conseil|Réussir ton synode|Être confirmé par le dialogue national`.trim().split('\n').map(l=>{const q=l.split('|');return[q[0],q]}));
const mot=(i,t)=>{const c=COL[de(root.JEU?.P[i]?.id).r];return c?MOTS.get(t)?.[c]||t:t};
const RIV={abs:'{M}, de la famille, se verrait bien à votre place. Dans les salons du palais, on répète déjà sa phrase : « ',roi:'{M}, bien né{e} et bien entouré{e}, se verrait bien à votre place. Dans les salons du palais, on répète déjà sa phrase : « ',par:'{M}, du comité central, réunit des délégués le soir. Sa ligne tient en une phrase : « ',theo:'Un dignitaire, {M}, réunit des membres du conseil. Sa phrase fait le tour des villes : « ',pap:'Le cardinal {M} rassemble des évêques et propose un autre chemin : « ',tra:'{M} réclame votre place à la tête de la transition. Son slogan est sur les murs : « '};
const RIVT={abs:'Tout le palais attend votre face-à-face avec {M}, devant la famille réunie.',roi:'Tout le palais attend votre face-à-face avec {M}, devant les notables réunis.',par:'Les portes se ferment. {M} prend la parole en premier devant le comité.',theo:'Le conseil est réuni au complet. {M} parlera avant vous.',pap:'Les évêques sont assis en silence. Le cardinal {M} se lève le premier.',tra:'Tout le pays attend votre face-à-face avec {M}. C’est ce soir ou jamais.'};
/* petits événements avant le grand jour, sans élection */
const PRE=`
|Le cadeau de trop||{M} a offert des montres à toute une salle. On les reconnaît de loin, elles brillent.|Offrir une école à la place {i3 m-.06 a2}|Offrir des montres plus grosses {i2 a-4 m-.05}|Laisser passer {i-1.5}
|Une rumeur dans les couloirs|nuit|On dit que vous êtes malade et que {M} se prépare. C’est faux, mais on parle bas quand vous entrez.|Sortir marcher au milieu des gens {i3 a2}|Chercher qui parle {i1 a-1}|Ne rien dire {i-1.5}
|Un vieux sage demande à vous voir||Il a connu tous vos prédécesseurs. Il hésite encore entre {M} et vous.|L’écouter toute la soirée {i3}|Lui promettre une place {i2 a-2}|Envoyer un conseiller {i-1.5}
|La province oubliée|foule|Une région entière penche pour {M}. Personne du palais n’y est venu depuis des années.|Y aller dès demain {i3 a2 m-.03}|Y envoyer de l’argent {i2 m-.12}|Compter sur les autres régions {i-1}
|Une vieille photo|colere|Une photo de vous et de {M}, bras dessus bras dessous, ressort ce matin.|En rire ensemble {i2 a1 r1}|Dire que tout a changé {i1}|Faire retirer la photo {i-2.5 a-1}
|Le dernier comptage||Vos proches comptent les soutiens sur un bout de papier. Il en manque.|Appeler chacun, un par un {i2.5}|Faire confiance {i-.5 a1}|Serrer la vis {i2 a-4}`;

/* ---------- religion : phrase affichée ---------- */
const NOMF={sun:'islam sunnite',chi:'islam chiite',iba:'islam ibadite',isl:'islam',cat:'catholicisme',pro:'protestantisme',ang:'anglicanisme',ort:'christianisme orthodoxe',arm:'Église apostolique arménienne',chr:'christianisme',jui:'judaïsme',hin:'hindouisme',bou:'bouddhisme',asi:'bouddhisme, taoïsme et culte des ancêtres',shi:'shintoïsme et bouddhisme'};
const COURT={sun:'Islam',chi:'Islam chiite',iba:'Islam ibadite',isl:'Islam',cat:'Église catholique',pro:'Église protestante',ang:'Église anglicane',ort:'Église orthodoxe',arm:'Église arménienne',chr:'Christianisme',jui:'Judaïsme',hin:'Hindouisme',bou:'Bouddhisme'};
const SPEC={FRA:['Laïcité','L’État est séparé des religions depuis 1905. Chacun croit, ou ne croit pas, comme il veut.'],GBR:['Église d’Angleterre','Le souverain est à sa tête, mais le gouvernement reste à part.'],ISR:['État juif et démocratique','Le shabbat et les fêtes juives rythment la semaine et l’année.'],IDN:['Six religions reconnues','Le pays compte le plus grand nombre de musulmans au monde. La Constitution parle d’un Dieu unique.'],LBN:['Pouvoir partagé entre communautés','Musulmans et chrétiens se partagent les grands postes de l’État.'],VAT:['Centre de l’Église catholique','Un milliard quatre cents millions de catholiques écoutent le pape.'],SAU:['Islam, religion d’État','La Mecque et Médine sont ici. Le Coran sert de Constitution.'],IRN:['Islam chiite, religion d’État','Des religieux occupent les plus hauts postes.'],TUN:['Islam, cité dans la Constitution','L’État dit appartenir au monde musulman. La société est partagée entre tradition et ouverture.'],SYR:['Islam, source de la loi','Le pays compte aussi des chrétiens, des alaouites et des druzes.'],SDN:['Islam très majoritaire','La place de la religion dans l’État change avec les régimes.'],CHN:['Parti officiellement athée','Bouddhisme, taoïsme et culte des ancêtres restent très vivants.'],PRK:['État sans religion','Le culte des dirigeants tient toute la place.'],CUB:['État laïque','L’Église catholique et la santería restent très présentes.'],URY:['Laïcité, très ancienne','Noël s’y appelle officiellement « jour de la famille ».'],TUR:['État laïque, peuple musulman','La laïcité date d’Atatürk. La place de l’islam fait débat.'],IND:['État laïque, toutes les religions','Hindous en majorité, deux cents millions de musulmans, des sikhs, des chrétiens.'],GRC:['Église orthodoxe, reconnue','La Constitution en fait la religion dominante.'],JPN:['Shintoïsme et bouddhisme','On va au sanctuaire au Nouvel An et au temple pour les ancêtres. L’État reste à part.'],USA:['Pas de religion d’État','L’Église et l’État sont séparés, mais Dieu est sur les billets.'],CZE:['Peu de croyants','Un des pays les moins religieux du monde.'],EST:['Peu de croyants','Un des pays les moins religieux du monde.'],NLD:['Pas de religion d’État','La majorité des habitants ne se dit pas croyante.'],NZL:['Pas de religion d’État','La moitié du pays se dit sans religion. La culture maorie est partout.'],ZMB:['Nation chrétienne','C’est écrit dans la Constitution.'],WSM:['Nation chrétienne','C’est écrit dans la Constitution. Le dimanche, tout s’arrête.'],PNG:['Pays chrétien','C’est écrit dans la Constitution. Les traditions des clans restent fortes.'],TON:['Protestantisme, très suivi','Le repos du dimanche est inscrit dans la Constitution.'],BTN:['Bouddhisme, héritage du pays','L’État mesure le bonheur, pas seulement l’argent.'],THA:['Bouddhisme, protégé par le roi','Presque chaque famille a eu un fils moine.'],SEN:['État laïque, peuple musulman','Les confréries comptent beaucoup dans la vie du pays.'],ALB:['État laïque','Musulmans, orthodoxes et catholiques fêtent souvent ensemble.'],BIH:['Trois peuples, trois religions','Mosquées, églises et synagogue se touchent à Sarajevo.'],VNM:['Pas de religion d’État','Culte des ancêtres et bouddhisme dans presque toutes les maisons.'],KOR:['Pas de religion d’État','Chrétiens, bouddhistes, et une moitié du pays sans religion.'],ERI:['État laïque','Chrétiens orthodoxes et musulmans, à parts presque égales.'],BEN:['État laïque','Chrétiens, musulmans, et le vodoun, né ici.'],NGA:['Deux grandes religions','Musulmans surtout au nord, chrétiens surtout au sud.']};
const religion=i=>{const id=root.JEU.P[i].id,d=de(id);if(SPEC[id])return SPEC[id];const f=d.f[0],n=COURT[f]||'Religion',l=d.f.map(k=>NOMF[k]);const et=l.length>1?'Religions du pays : '+l.slice(0,-1).join(', ')+' et '+l.at(-1)+'.':'';
 if(d.s==='E')return[n+(/Église/.test(n)?', Église d’État':', religion d’État'),et||'Les fêtes religieuses sont des jours fériés, et l’État en tient compte.'];if(d.s==='R')return[n+(/Église/.test(n)?', rôle reconnu':', place reconnue'),et||'Pas de religion d’État, mais une place à part dans la loi.'];if(d.s==='L')return['État laïque',(et||'Religion la plus suivie : '+l[0]+'.')];return['Pas de religion d’État',et||'Religion la plus suivie : '+l[0]+'.']};

/* ---------- ce qui compte ici : trois valeurs ---------- */
const VAL={FRA:'Liberté, égalité, laïcité|Le pays râle, manifeste, et tient à ses services publics.',DZA:'Indépendance, dignité, famille|Le souvenir de la libération est partout. Pas de base étrangère, jamais.',SAU:'Foi, famille, hospitalité|Le royaume change vite, mais les Lieux saints passent avant tout.',MAR:'Dieu, la patrie, le roi|C’est la devise du royaume. Le roi est aussi Commandeur des croyants.',TUN:'Liberté, dignité, ouverture|Le pays de la première révolution de 2011.',EGY:'Foi, fierté, patience|Sept mille ans d’histoire, et le Nil au milieu.',USA:'Liberté, réussite, patrie|On n’aime ni les impôts ni qu’on touche aux armes à feu.',CHN:'Ordre, travail, unité|Le parti promet la stabilité et la prospérité.',JPN:'Respect, harmonie, travail|On évite le scandale et on ne perd pas la face.',IND:'Diversité, foi, débrouille|Vingt-deux langues reconnues et une fête presque chaque semaine.',ISR:'Sécurité, mémoire, débat|Tout le monde fait l’armée, tout le monde a un avis.',GBR:'Tradition, humour, liberté|On garde la couronne et on fait la queue.',DEU:'Rigueur, mémoire, stabilité|On respecte les règles, même sans voiture à l’horizon.',ITA:'Famille, beauté, terroir|Les gouvernements passent, la table reste.',ESP:'Fête, famille, régions|Chaque région tient à sa langue et à ses fêtes.',BRA:'Joie, foi, football|Le pays pardonne beaucoup, sauf la triche au football.',TUR:'Fierté, foi, laïcité|Un pays entre deux mondes, et entre deux idées de lui-même.',IRN:'Foi, fierté, poésie|Une révolution religieuse sur une culture très ancienne.',RUS:'Grandeur, patience, patrie|La victoire de 1945 reste sacrée.',CHE:'Neutralité, vote, précision|Ici, le peuple vote plusieurs fois par an.',CAN:'Respect, nature, diversité|Deux langues officielles et beaucoup d’accents.',SWE:'Égalité, confiance, nature|On se méfie de ceux qui se mettent en avant.',NOR:'Égalité, nature, sagesse|L’argent du pétrole est gardé pour les enfants.',SEN:'Accueil, paix, foi|On l’appelle « teranga », l’art de recevoir.',ZAF:'Pardon, liberté, dignité|La nation arc-en-ciel n’oublie pas l’apartheid.',MEX:'Famille, foi, fête|Même la mort a sa fête, avec des fleurs et des bougies.',KOR:'Travail, respect, vitesse|De la ruine à la puissance en deux générations.',IDN:'Unité, foi, entraide|Dix-sept mille îles, une devise : unis dans la diversité.',PAK:'Foi, honneur, armée|Le pays est né pour les musulmans des Indes.',QAT:'Foi, ambition, hospitalité|Petit pays, très grands projets.',ARE:'Foi, ambition, ouverture|Neuf habitants sur dix viennent d’ailleurs.',VAT:'Foi, paix, charité|Le plus petit État, écouté partout.',CUB:'Révolution, santé, musique|Des médecins envoyés partout, et des files d’attente ici.',PRK:'Parti, armée, silence|Le portrait des dirigeants est dans chaque maison.',VNM:'Famille, travail, indépendance|Le pays a tenu tête à trois empires.',PSE:'Terre, mémoire, espoir|L’olivier est le symbole de l’attachement à la terre.',LBN:'Liberté, cuisine, débrouille|Dix-huit communautés sur un petit territoire.',ARG:'Passion, football, débat|On parle d’économie à table, et on crie.',AUS:'Détente, équité, nature|On aime les gens simples et les grands espaces.',BTN:'Bonheur, nature, foi|Le bonheur national brut compte plus que le PIB.',GRC:'Mer, foi, liberté|Le pays a inventé le mot démocratie.',POL:'Foi, honneur, liberté|Le pays a disparu des cartes pendant cent vingt-trois ans.',IRL:'Histoires, liberté, accueil|Un petit pays, et une fête dans le monde entier.',UKR:'Liberté, terre, courage|Le pays se bat pour rester lui-même.',NGA:'Ambition, foi, énergie|Le pays le plus peuplé d’Afrique, et le plus bruyant de talent.',KEN:'Effort, nature, entraide|« Harambee » : tirons tous ensemble.',ETH:'Fierté, foi, mémoire|Un pays jamais colonisé, avec son propre calendrier.',THA:'Respect, sourire, foi|On ne se moque pas du roi, ni du Bouddha.',NZL:'Nature, respect, simplicité|Le haka ouvre les grands moments.'};
const VREG=[['Liberté, terroir, protection','Le pays tient à ses habitudes et à ses droits.'],['Famille, respect, travail','Les anciens comptent, l’école aussi.'],['Famille, entraide, dignité','On aide d’abord les siens, puis le voisin.'],['Liberté, famille, fête','La politique est une passion, comme la musique.'],['Communauté, mer, tradition','Tout le monde se connaît, et l’océan décide.']];
const valeurs=i=>{const p=root.JEU.P[i],v=VAL[p.id];if(v)return v.split('|');if(de(p.id).r==='par')return['Ordre, unité, travail','Le parti décide, et le pays suit.'];if(GOLFE.has(p.id))return['Foi, famille, hospitalité','On règle beaucoup de choses autour d’un café.'];if(isl(p.id)&&de(p.id).s==='E')return['Foi, famille, hospitalité','La religion rythme la journée et l’année.'];return VREG[p.reg]};
const LIEUX={SAU:'La Mecque et Médine',ISR:'Jérusalem, le mur des Lamentations',PSE:'Jérusalem, la mosquée Al-Aqsa, et Bethléem',VAT:'La basilique Saint-Pierre',IRQ:'Kerbala et Nadjaf',IRN:'Machhad et Qom',IND:'Varanasi et le Gange, Amritsar',ETH:'Les églises de Lalibela',SEN:'Touba',DZA:'La grande mosquée d’Alger',MAR:'La mosquée Hassan-II',EGY:'La mosquée Al-Azhar',TUR:'Sainte-Sophie et la mosquée Bleue',TUN:'Kairouan',MEX:'Notre-Dame de Guadalupe',POL:'Czestochowa',PRT:'Fátima',ESP:'Saint-Jacques-de-Compostelle',JPN:'Le sanctuaire d’Ise',THA:'Le temple du Bouddha d’émeraude',KHM:'Angkor',MMR:'La pagode Shwedagon',LKA:'Le temple de la Dent',NPL:'Lumbini, où est né le Bouddha',BTN:'Le monastère de Taktshang',CHN:'Le temple du Ciel',GRC:'Le mont Athos',RUS:'La laure de la Trinité-Saint-Serge',ARM:'Etchmiadzin',GEO:'La cathédrale de Mtskheta',BRA:'Notre-Dame d’Aparecida',FRA:'Le Panthéon',GBR:'L’abbaye de Westminster',ITA:'Assise',MLI:'La mosquée de Djenné',PAK:'La mosquée Fayçal',BGD:'La mosquée Baitul Mukarram',IDN:'La mosquée Istiqlal et le temple de Borobudur',USA:'Le cimetière d’Arlington',PER:'Le Machu Picchu',BOL:'Le lac Titicaca'};
/* l'institution qui veille sur l'esprit du pays */
const GARD={SAU:'le Conseil des grands oulémas',DZA:'le Haut Conseil islamique',MAR:'le Conseil supérieur des oulémas',EGY:'Al-Azhar',IRN:'le Conseil des gardiens',AFG:'le conseil des oulémas',VAT:'la Curie',FRA:'le Conseil constitutionnel',USA:'la Cour suprême',DEU:'la Cour constitutionnelle de Karlsruhe',GBR:'la Chambre des lords',ITA:'la Cour constitutionnelle',ISR:'la Cour suprême',IND:'la Cour suprême',CHN:'le Comité central',VNM:'le Comité central',LAO:'le Comité central',CUB:'le Comité central',PRK:'le Comité central',ERI:'le parti',TUR:'la Cour constitutionnelle',JPN:'la Maison impériale',THA:'le palais royal',TUN:'le mufti de la République',ARE:'le Conseil de la fatwa',PAK:'le Conseil de l’idéologie islamique',MYS:'le conseil des sultans',IDN:'le Conseil des oulémas',SEN:'les grandes confréries',MLT:'l’évêché',GRC:'l’Église de Grèce',CHE:'le peuple, par votation',PSE:'le mufti de Jérusalem'};
const gardien=i=>{const id=root.JEU.P[i].id,d=de(id);return GARD[id]||(d.r==='par'?'le Comité central':d.r==='abs'?'le conseil de la famille':isl(id)&&d.s==='E'?'le conseil des oulémas':d.s==='E'||d.s==='R'?'les chefs religieux':'la Cour constitutionnelle')};
/* prise de fonctions */
const SERM={SAU:'La famille royale et les tribus prêtent allégeance',DZA:'Serment, la main sur le Coran',USA:'Serment sur la Constitution, devant le Capitole',FRA:'Passation de pouvoirs à l’Élysée',GBR:'Poignée de main au palais de Buckingham',VAT:'Habemus papam',CHN:'Acclamé par le congrès du parti',MAR:'Les oulémas et les élus renouvellent l’allégeance',IRN:'Désigné par l’Assemblée des experts',ISR:'Serment devant la Knesset',IND:'Serment au palais présidentiel',JPN:'Désigné par la Diète, nommé par l’empereur',RUS:'Serment au Kremlin, la main sur la Constitution',EGY:'Serment devant le parlement'};
const serment=i=>{const id=root.JEU.P[i].id,d=de(id);return SERM[id]||{abs:'La famille et les notables prêtent allégeance',roi:'Le pays renouvelle son allégeance',par:'Acclamé par le parti',theo:'Désigné par les religieux',pap:'Habemus papam',tra:'Prise de fonctions, le temps de la transition'}[d.r]||'Serment devant le parlement'};
/* saluer selon le pays */
const SAL=[[/^(DZA|MAR|TUN|LBY|EGY|MRT|SDN|SAU|ARE|QAT|KWT|BHR|OMN|YEM|JOR|SYR|IRQ|PSE|COM|SOM|DJI|SEN|MLI|NER|GIN|GMB|TCD|BFA|PAK|AFG|BGD|MDV|MYS|BRN|IDN|IRN)$/,'As-salamou alaykoum'],[/^LBN$/,'Marhaba'],[/^(IND|NPL|MUS)$/,'Namasté'],[/^ISR$/,'Shalom'],[/^THA$/,'Sawasdee'],[/^(JPN)$/,'Konnichiwa'],[/^(CHN|TWN|SGP)$/,'Nǐ hǎo'],[/^(KOR|PRK)$/,'Annyeong haseyo'],[/^VNM$/,'Xin chào'],[/^TUR$/,'Merhaba'],[/^AZE$/,'Salam'],[/^(KAZ|KGZ|UZB|TKM|TJK)$/,'Salam'],[/^GRC|CYP$/,'Yassas'],[/^(ITA|SMR|VAT)$/,'Buongiorno'],[/^(ESP|MEX|ARG|CHL|COL|PER|VEN|ECU|BOL|PRY|URY|CRI|PAN|GTM|HND|SLV|NIC|CUB|DOM)$/,'Buenos días'],[/^(PRT|BRA|AGO|MOZ|CPV)$/,'Bom dia'],[/^(DEU|AUT|LIE)$/,'Guten Tag'],[/^(RUS|BLR)$/,'Zdravstvouïtié'],[/^(KEN|TZA|UGA)$/,'Jambo'],[/^NZL$/,'Kia ora'],[/^(USA|GBR|AUS|CAN|IRL)$/,'Hello']];
const salut=i=>SAL.find(s=>s[0].test(root.JEU.P[i].id))?.[1]||'Bonjour';

/* ---------- calendriers ---------- */
const J0=Date.UTC(2027,0,1),JM=864e5,dn=(a,m,j)=>Math.round((Date.UTC(a,m-1,j)-J0)/JM),an=d=>new Date(J0+d*JM).getUTCFullYear();
const jd=d=>d+2461406.5;/* jour julien à 0 h du jour d (0 = 1er janvier 2027) */
/* calendrier musulman : méthode arithmétique, à un jour près du ciel */
const hj=(a,m,j)=>Math.round(j+Math.ceil(29.5*(m-1))+(a-1)*354+Math.floor((3+11*a)/30)+1948439.5-1-jd(0));
const pasch=a=>{const A=a%19,b=a/100|0,c=a%100,d=b>>2,e=b%4,f=(b+8)/25|0,G=(b-f+1)/3|0,h=(19*A+b-d-G+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(A+11*h+22*l)/451|0,n=h+l-7*m+114;return dn(a,n/31|0,n%31+1)},paschO=a=>{const d=(19*(a%19)+15)%30,e=(2*(a%4)+4*(a%7)-d+34)%7,n=d+e+114;return dn(a,n/31|0,n%31+1)+13};
/* calendrier hébraïque : jour de Roch Hachana de l'année hébraïque y */
const heb=y=>{const m=Math.floor((235*y-234)/19),p=12084+13753*m;let d=m*29+Math.floor(p/25920);if(3*(d+1)%7<3)d++;return d};
const rosh=y=>{const a=heb(y-1),b=heb(y),c=heb(y+1),k=c-b===356?2:b-a===382?1:0;return Math.round(347997.5+b+k-jd(0))};
const plein=(a,m,j)=>{const k0=dn(2000,1,21)+.2,s=29.530588,x=dn(a,m,j);return Math.floor(k0+Math.ceil((x-k0)/s)*s)};/* première pleine lune à partir d'une date */
const LUN={2027:'02-06',2028:'01-26',2029:'02-13',2030:'02-03',2031:'01-23',2032:'02-11',2033:'01-31',2034:'02-19',2035:'02-08',2036:'01-28',2037:'02-15',2038:'02-04',2039:'01-24',2040:'02-12'},DIW={2027:'10-29',2028:'10-17',2029:'11-05',2030:'10-26',2031:'11-14',2032:'11-02',2033:'10-22',2034:'11-10',2035:'10-30',2036:'10-19',2037:'11-07',2038:'10-27',2039:'10-17',2040:'11-04'};
const mj=(a,s)=>{const[m,j]=s.split('-').map(Number);return dn(a,m,j)},fixe=(t,a)=>mj(a,t[a]||t[2027+(a-2027)%14]);
const nieme=(a,m,jr,n)=>{const p=dn(a,m,1),w=new Date(J0+p*JM).getUTCDay();return p+(jr-w+7)%7+(n-1)*7};
const LVAL={lun:{CHN:'Nouvel An lunaire, fête du Printemps',TWN:'Nouvel An lunaire',VNM:'Têt, le Nouvel An',KOR:'Seollal, le Nouvel An',MNG:'Tsagaan Sar, le Mois blanc',SGP:'Nouvel An lunaire',MYS:'Nouvel An lunaire'}};
/* toutes les fêtes d'un pays pour une année : {d jour de partie, k genre, n nom, x durée, g 2 grand jour, 1 petit} */
const NOEL7=g('RUS BLR SRB GEO MNE MKD ETH ERI EGY');
const memo={};
function fetes(id,a){if(a<2027)return[];const c=id+a;if(memo[c])return memo[c];const D=de(id),l=[],P=(d,k,n,g=2,x=1)=>{if(an(d)===a)l.push({d,k,n,x,g})};
 D.j.forEach((q,i)=>{if(q.q==='nor')P(dn(a,3,id==='IRN'||id==='AFG'?20:21),'nor',/IRN|AFG/.test(id)?'Norouz, le Nouvel An persan':'Norouz, fête du printemps',2,4);else if(q.q==='lun')P(fixe(LUN,a)-(id==='VNM'&&a===2030?1:0),'lun',LVAL.lun[id],2,3);else if(q.q==='carn')P(pasch(a)-50,'carn','Carnaval',2,4);else if(q.q==='cham')P(paschO(a)+1,'cham','Cham el-Nessim, fête du printemps',1);else if(q.q==='thk')P(nieme(a,11,4,4),'thk','Thanksgiving',2);else if(q.q==='magal')for(let h=1448;h<1470;h++)P(hj(h,2,18),'magal','Grand Magal de Touba',2);else if(q.q==='atz')for(const y of[a+3760])P(rosh(y+1)-163+20,'nat',q.n);else if(q.q.startsWith('sam'))P(nieme(a,+q.q.slice(5),6,+q.q[3]),'nat',q.n);else P(mj(a,q.q),i?'trad':'nat',q.n,i?1:2)});
 D.f.forEach((f,n)=>{const g=n?1:2;if(ISL.test(f)){if(l.some(q=>q.k==='ram'||q.k==='aid1'))return;for(let h=1448;h<1475;h++){if(!n){P(hj(h,9,1),'ram','Ramadan',2,hj(h,10,1)-hj(h,9,1));if(!/SAU|QAT/.test(id))P(hj(h,3,12),'mou',/DZA|MAR|TUN|LBY/.test(id)?'Mawlid, naissance du Prophète':'Mawlid, naissance du Prophète',1);P(hj(h,1,1),'hij','Nouvel An musulman '+h,1);if(id==='SAU')P(hj(h,12,8),'hajj','Hajj, le grand pèlerinage',2,6);else if(D.s==='E')P(hj(h,11,14),'hajd','Départ des pèlerins vers La Mecque',2)}P(hj(h,10,1),'aid1',/TUR|AZE|BIH|UNK|ALB/.test(id)?'Bayram, fin du ramadan':/SEN|MLI|CIV|BFA|NER|GIN/.test(id)?'Korité, fin du ramadan':'Aïd el-Fitr, fin du ramadan',g,2);P(hj(h,12,10),'aid2',/SEN|MLI|CIV|BFA|NER|GIN|CMR|BEN|TGO|TCD/.test(id)?'Tabaski, fête du mouton':'Aïd el-Adha, fête du sacrifice',g,3);if(f==='chi'||D.f.includes('chi')&&/PAK|LBN|YEM|AFG/.test(id)||/DZA|BHR/.test(id))if(!l.some(q=>q.k==='ach'&&Math.abs(q.d-hj(h,1,10))<3))P(hj(h,1,10),'ach','Achoura',f==='chi'&&!n?2:1)}}
  else if(CHR.test(f)){const o=f==='ort',e=l.some(q=>q.k==='noe');if(!e)P(id==='ARM'?mj(a,'01-06'):o&&NOEL7.has(id)?mj(a,'01-07'):mj(a,'12-25'),'noe',id==='ETH'?'Gena, le Noël éthiopien':o&&id==='EGY'?'Noël copte':'Noël',g);if(!l.some(q=>q.k==='paq'))P(o?paschO(a):pasch(a),'paq',o?'Pâques orthodoxes':'Pâques',g);if(!n&&f==='cat'&&!l.some(q=>q.d===mj(a,'08-15')))P(mj(a,'08-15'),'ass','Assomption',1)}
  else if(f==='jui'){const y=a+3760;P(rosh(y+1)-163,'pes','Pessa’h, la Pâque juive',2,7);P(rosh(y+1),'ros','Roch Hachana, le Nouvel An '+(y+1),2,2);P(rosh(y+1)+9,'kip','Yom Kippour',2);for(const z of[y,y+1]){const L=rosh(z+1)-rosh(z);P(rosh(z)+(L%10===5?84-0:83)-0,'han','Hanoucca, fête des Lumières',1,8)}}
  else if(f==='hin'){P(fixe(DIW,a),'diw',id==='NPL'?'Tihar, fête des Lumières':'Diwali, fête des Lumières',g,3);if(!n)P(plein(a,3,1),'hol','Holi, fête des Couleurs',2)}
  else if(f==='bou')P(plein(a,5,3),'ves','Vesak, naissance du Bouddha',g);
  else if(f==='shi'){P(mj(a,'01-01'),'jan','Nouvel An au sanctuaire',2,3);P(mj(a,'04-03'),'sak','Les cerisiers sont en fleur',1);P(mj(a,'08-13'),'obo','Obon, fête des ancêtres',2,3)}
  else if(f==='asi')P(plein(a,9,8),'lune','Fête de la mi-automne',1)});
 if(id==='FRA'||id==='URY'||id==='CZE')P(mj(a,'12-25'),'noe',id==='URY'?'Jour de la famille':'Noël',1);
 if(id==='JPN'&&a>2027);else if(id==='KOR')P(plein(a,9,8),'lune','Chuseok, fête des récoltes',2,3);else if(id==='VNM')P(plein(a,9,8),'lune','Fête de la mi-automne',1);
 l.sort((x,y)=>x.d-y.d);return memo[c]=l}
const enCours=(id,d)=>{const a=an(d);return[...(a>2027?fetes(id,a-1):[]),...fetes(id,a)].filter(f=>f.d<=d&&d<f.d+f.x).sort((x,y)=>x.x-y.x)};
const prochaines=(id,d,n=4)=>{const a=an(d);return[...fetes(id,a),...fetes(id,a+1)].filter(f=>f.d>=d).slice(0,n)};
root.IDENT={T,de,isl,GOLFE,OCI,VEN,REG,mot,RIV,RIVT,PRE,religion,valeurs,LIEUX,gardien,serment,salut,fetes,enCours,prochaines,hj,an,ISL,CHR};
})(typeof window==='undefined'?globalThis:window);

/* ================= LOIS, FÊTES ET ÉVÉNEMENTS PROPRES À CHAQUE PAYS =================
   s = âme du pays : monte quand on respecte ce qui compte ici */
(function(root){
const X=root.CONTENU,I=root.IDENT;
X.CAT.foi='Foi et traditions';
X.LOIS.push(...X.lireL(`
vendr|eco|vendredi|Magasins ouverts le vendredi|g.3 a-2 s-3
ramh|foi|etatislam|Journées plus courtes pendant le Ramadan|a4 g-.2 s6
rahma|foi|islam|Repas offerts tout le mois de Ramadan|a4 c.15 s6
zakat|foi|etatislam|Zakat, l’aumône, gérée par l’État|a3 rv1.5 s6
bqisl|foi|islam|Banques islamiques, sans intérêts|g.3 a2 s5
halal|foi|islam|Label halal national|g.25 a1 s3
hajja|foi|etatislam+!SAU|Aide aux pèlerins les plus modestes|a4 c.08 s7
coran|foi|etatislam|Écoles coraniques rénovées|a3 c.1 s6
mosqn|foi|islam|Mosquées ouvertes jour et nuit|a2 c.05 s5
imams|foi|DZA,TUN,MAR,EGY,SEN,MLI,NER,TUR,IDN|Imams formés au pays|a2 r1 c.04 s4
omra|foi|SAU|Visa Omra toute l’année|g.5 a1 r2 s4
hajjt|foi|SAU|Trains rapides entre les Lieux saints|g.3 a4 c.3 s7
spect|foi|SAU|Concerts, cinémas et stades pour tous|g.4 a4 s-7
alula|foi|SAU|Sites anciens ouverts aux visiteurs|g.3 r1 a1 s-1
femt|foi|golfe|Tous les métiers ouverts aux femmes|g.5 a3 r3 s-2
kafal|foi|golfe|Fin du parrainage des travailleurs étrangers|r5 g-.2 a-2
majl|foi|golfe|Majlis : une audience ouverte à tous chaque semaine|a5 s6
fauc|foi|golfe|Fauconnerie et courses de chameaux protégées|a2 c.02 s5
natg|foi|golfe|Emplois réservés aux nationaux|a5 g-.4 s2
filles|foi|AFG|Écoles rouvertes aux filles|r12 a6 g.4 s-4
tenue|foi|IRN|Règles de tenue assouplies|a8 r4 s-9
memo|foi|DZA|Grand musée de la Révolution|a3 c.05 s8
moudj|foi|DZA|Pensions des anciens moudjahidine augmentées|a3 c.12 s6
nobase|foi|DZA|Aucune base étrangère, gravé dans la loi|a4 r-1 s7|otanp
tamaz|foi|DZA,MAR|Tamazight dans toutes les écoles|a4 c.08 s5
cous|foi|DZA,MAR,TUN|Couscous, caftan et poterie protégés|a3 g.1 s5
jasm|foi|TUN|Mémoire de la révolution de 2011|a3 s5
laic|foi|FRA|Charte de la laïcité affichée partout|a2 s6
excep|foi|FRA|Cinéma et livres protégés|a2 r-1 c.06 s5
patoi|foi|FRA|Langues régionales à l’école|a2 c.04 s2
philo|foi|FRA|Philosophie dès le collège|a-1 rs3 s4
patri|foi|FRA,ITA,ESP,GRC,DEU,GBR,BEL,PRT,CZE,AUT|Vieux monuments sauvés|a3 c.12 g.1 s5
neutr|foi|laique+!FRA+!parti|État neutre envers toutes les religions|a1 r1 s4
dimr|foi|cath,DEU,CHE,NLD,TON,WSM|Repos du dimanche garanti|a3 g-.2 s5|dimanche
eglr|foi|etatchr,cath,orth|Vieilles églises restaurées|a2 c.1 s5
pelr|foi|cath|Chemins de pèlerinage balisés|g.1 a2 s4
mona|foi|orth|Monastères protégés|a2 c.06 s6
carl|foi|BRA,TTO,CPV,PAN,URY,COL,HTI|Carnaval financé par l’État|a4 c.06 g.1 s6
templ|foi|bouddh|Temples et moines soutenus|a3 c.08 s6
bnb|foi|BTN|Bonheur national brut avant le PIB|a7 g-.4 s9
medit|foi|bouddh,JPN|Dix minutes de silence à l’école|a2 rs2 s4
gange|foi|IND,NPL|Grand nettoyage du fleuve sacré|a4 c.15 r1 s7
toutf|foi|pluriel|Les fêtes de chaque religion, fériées|a5 g-.3 s5
dialr|foi|pluriel|Conseil de toutes les religions|a2 r2 s5
shab|foi|ISR|Bus et trains le samedi|a3 g.3 s-6
servt|foi|ISR|Service militaire pour tous, sans exception|a4 pw3 s-3
artis|foi|JPN,KOR,CHN,VNM,IRN,UZB|Grands artisans aidés par l’État|a2 c.03 s5
nomad|foi|MNG,KGZ,KAZ,TKM|Terres et droits des nomades|a3 c.03 s6
ancie|foi|af+!arabe|Conseil des anciens dans chaque village|a3 s5
griot|foi|SEN,MLI,GIN,GMB,BFA,NER,CIV|Griots et langues locales à la radio|a3 c.02 s5
maori|foi|NZL|Langue maorie partout|a2 c.04 s6
portar|foi|USA|Droit de porter une arme élargi|a3 r-2 s5|arme
pubs|foi|GBR,IRL|Pubs et fêtes de village protégés|a4 c.02 s4
pauvr|foi|VAT|Un tiers des dons aux plus pauvres|a5 r4 c.3 s7
jmj|foi|VAT|Grand rassemblement de la jeunesse|r5 a3 c.1 s5
quinq|eco|parti|Nouveau plan de cinq ans|g.5 a1 s5
petco|eco|CHN,VNM,LAO,CUB,PRK|Petits commerces libres|g.7 a4 s-3
disci|etat|parti|Discipline du parti renforcée|a-2 pw2 s5
ecran|ecole|CHN|Jeux vidéo limités pour les enfants|a1 rs1 s3
consu|etat|trone|Conseil élu par le peuple|a6 r4 s-3
bolet|etat|trone|Boîte aux lettres du souverain|a4 c.02 s4
elecd|etat|transi|Date des élections fixée|a5 r7 s3
assis|etat|transi|Assises nationales dans chaque région|a3 r2 s3`));

/* ce que le pays pense d'une loi commune à tous : loi | condition | popularité | âme | pourquoi */
const AFF=`
canna|etatislam|-11|-10|Interdit par l’islam
canna|islam|-7|-6|Mal vu par les familles
canna|JAM|7|5|Tout le monde attendait ça
canna|NLD,CAN,URY,DEU,LUX,MLT|3|1|Le pays y est habitué
canna|SGP,JPN,KOR,CHN,PHL,IDN,MYS|-9|-6|La drogue est un sujet très grave ici
arme|USA|-8|-7|Porter une arme est un droit dans la Constitution
arme|JPN,GBR,AUS,NZL|3|2|Le pays y tient
neutre|CHE|8|9|C’est l’âme du pays
neutre|AUT,IRL,MLT,CRI|5|5|C’est déjà la tradition
otanp|DZA|-12|-14|Aucune base étrangère depuis l’indépendance
otanp|CUB,IRN,PRK,VEN,MLI,BFA,NER,AFG,CHE,IRL|-10|-10|Le pays n’en veut pas
otanp|POL,EST,LVA,LTU,ROU|6|2|Le pays se sent plus sûr
conscr|CRI,ISL,PAN|-10|-9|Le pays vit sans armée
conscr|ISR,KOR,FIN,CHE,SGP,GRC,ERI,TUR,DZA|4|3|C’est déjà la tradition
nucl|JPN|-6|-3|On n’oublie pas Fukushima
nucl|DEU,AUT|-7|-4|Le pays en est sorti
nucl|FRA|3|2|Une vieille fierté
sortie|FRA|-4|-3|Une vieille fierté qu’on éteint
sortie|DEU,AUT|5|3|Le pays y tient
ret67|FRA|-7|-4|Sujet explosif, la rue se remplit
t48|FRA|-6|-4|On ne touche pas aux 35 heures
carbone|FRA|-5|0|On se souvient des gilets jaunes
langue|CAN,BEL,CHE,IND,ZAF,SGP|-7|-7|Le pays parle plusieurs langues
langue|FRA,ISL,EST,LVA,LTU,UKR|3|3|Le pays y tient
schiste|DZA,FRA|-5|-2|Le Sud et les campagnes n’en veulent pas
centre|CHE,DEU,USA,ESP,BEL,IND,BRA,AUS|-6|-6|Les régions tiennent à leur liberté
region|CHE,DEU,ESP,BEL,IND|3|3|C’est l’esprit du pays
censure|FRA,USA,GBR,SWE,NOR,DNK,FIN,NLD,DEU,CAN,IRL,BEL|-8|-9|On ne touche pas à la presse
censure|parti|3|4|Le parti approuve
presse|parti,SAU,IRN|2|-6|Les gardiens du régime n’aiment pas
refer|CHE|6|7|Ici, on vote déjà quatre fois par an
priv|CUB,PRK,VNM,CHN,LAO|-4|-8|Contraire à la ligne du parti
natio|USA|-7|-7|Le pays croit au marché
natio|CUB,VEN,DZA,BOL|3|3|Une vieille habitude
sante|USA|2|-2|La moitié du pays adore, l’autre crie
sante|GBR,FRA,CUB,CAN|4|4|C’est sacré ici
super|USA|-3|-3|On n’aime pas l’impôt ici
super|FRA|2|1|Un débat que le pays adore
dimanche|TON,WSM|-10|-12|Le dimanche, tout s’arrête
dimanche|DEU,AUT,CHE,POL,HRV,SVN|-6|-5|Le dimanche est sacré
vendr|etatislam|-3|-4|Le vendredi, c’est la prière
egal|ISL,SWE,NOR,FIN,DNK|4|4|Le pays est fier d’être en avance
egal|AFG,SAU,YEM,IRN|1|-5|Des religieux protestent
paren|SWE,NOR,ISL,DNK,FIN,EST|3|3|C’est la tradition du Nord
velo|NLD,DNK|5|4|Ici, on naît sur un vélo
immi|JPN,KOR,HUN,POL|-5|-4|Le pays a peur de changer trop vite
immi|CAN,ARE,QAT,AUS|3|1|Le pays s’est construit ainsi
visa|BTN|-5|-7|Le pays choisit peu de visiteurs
prix|DZA,EGY,TUN,VEN|3|2|Le pain, c’est sacré
essence|DZA,SAU,KWT,IRN,VEN,LBY|3|1|Le pays y est habitué
loyer|DEU,CHE,FRA|2|0|Beaucoup de locataires
sport|BRA,ARG,ESP,AUS,NZL|2|2|Le pays vit pour le sport
bio|FRA,ITA,AUT,DNK|2|1|On aime bien manger
parc|KEN,TZA,CRI,NZL,BWA,ISL,BTN|4|4|La nature est une fierté
roya|trone|3|-6|Le peuple applaudit, la famille beaucoup moins
transp|trone,parti|5|-5|Le peuple applaudit, le palais transpire
asile|JOR,LBN,TUR,DEU,UGA|-3|0|Le pays a déjà beaucoup accueilli
t35|JPN,KOR|-2|-3|Travailler dur est une fierté
karo|JPN,KOR|4|0|Les jeunes attendaient ça`.trim().split('\n').map(l=>{const q=l.split('|');return{id:q[0],si:q[1],a:+q[2],s:+q[3],x:q[4]}}),paf={};
/* avis d'un pays sur une loi : {a, s, x} ou rien */
const avis=(l,i)=>{const p=root.JEU.P[i],k=l.id+p.id;if(k in paf)return paf[k];const c={p,S:{stock:{},laws:[],app:50},G:1,pc:p.gdp*1000/p.pop,voisins:[]};return paf[k]=AFF.find(q=>q.id===l.id&&X.vrai(q.si,c))||null};

/* ---------- jours de fête : genre | condition | titre | décor | texte | choix ---------- */
const fetE=t=>t.trim().split('\n').map(l=>{const[k,...r]=l.split('|'),d=r.splice(2,1)[0],e=X.lire(r.join('|'))[0];return{...e,k,d}});
const EVF=fetE(`
ram||Le croissant est apparu|ram|Le Ramadan commence. Les familles remplissent les cuisines, et les prix montent déjà sur les marchés.|Bloquer les prix des produits de base {a4 m-.1 s3}|Alléger les horaires de travail {a3 g-.1 s3}|Offrir des repas dans chaque quartier {a4 m-.07 s5}
ram||La première rupture du jeûne|ram|Au coucher du soleil, les rues sont vides. Une minute plus tard, tout le pays est à table. On vous attend quelque part.|Avec les ouvriers d’un chantier {a5 s4}|Avec les ambassadeurs de {C} {r3 s2}|En famille, sans caméra {a1 s2}
ram|DZA,TUN,MAR,LBY|Chorba pour tous|ram|Des bénévoles servent des milliers de repas chaque soir. Il leur manque des marmites, et des bras.|Ouvrir les cuisines des casernes {a5 m-.03 s5}|Venir servir soi-même {a5 s4}|Leur donner une prime {a2 m-.05 s2}
ram|SAU|Des millions de fidèles à La Mecque|ram|Les nuits du Ramadan attirent des pèlerins du monde entier. Les hôtels sont pleins, la Grande Mosquée aussi.|Ouvrir de nouveaux étages {m-.2 a3 r3 s6}|Limiter les entrées {a-2 r-3 s-4}|Distribuer dattes et eau à tous {m-.05 a3 r2 s4}
ram|laique|Le pays jeûne, l’État travaille|ram|Beaucoup d’habitants jeûnent, d’autres non. Les écoles et les usines demandent quoi faire.|Laisser chacun s’organiser {a2 s3}|Horaires souples pour qui le demande {a3 g-.05 s2}|Ne rien changer {a-2 s1}
aid1||C’est l’Aïd|ram|Les enfants ont des habits neufs, les gâteaux débordent des assiettes. Vous devez parler au pays.|Gracier des prisonniers {a3 s3}|Une prime pour les familles modestes {a5 m-.12 s3}|Un message aux voisins, de toutes les religions {r3 a1 s2}
aid1||Les routes de l’Aïd|ram|Tout le monde rentre au village en même temps. Les gares sont pleines, les routes aussi.|Trains et bus gratuits deux jours {a5 m-.05 s2}|Un jour férié de plus {a4 g-.1 s3}|Demander de la patience {a-2}
aid2||Le prix du mouton|foule|À quelques jours de la fête, un mouton coûte un mois de salaire. Les pères de famille font leurs comptes.|Importer des moutons {m-.12 a6 s3}|Laisser faire le marché {a-4 s-2}|Inviter les familles à partager {a1 s4}
aid2||La part du voisin|ram|La tradition veut qu’une part aille aux plus pauvres. Une association propose de l’organiser dans tout le pays.|La financer {a4 m-.05 s5}|Donner sa propre part devant tous {a3 s3}|Laisser les familles faire {s1}
hajj|SAU|Deux millions de pèlerins|foule|Ils arrivent de 180 pays, en blanc, avec le même but. Le monde musulman vous regarde.|Trains et tentes climatisées {m-.3 a4 r4 s7}|Envoyer 30 000 soignants {m-.12 r3 a3 s4}|Limiter le nombre de pèlerins {r-4 a-2 s-6}
hajj|SAU|Arafat sous 48 degrés|foule|La plaine est blanche de monde et le soleil ne pardonne pas.|De l’ombre et de l’eau partout {m-.2 a4 r4 s6}|Un guide pour chaque groupe {m-.06 r2 s3}|Demander aux plus âgés de reporter {r-2 s-2 a1}
hajj|SAU|Un voisin fâché parmi les pèlerins|foule|Un ministre d’un pays avec qui rien ne va est venu, en simple pèlerin : {V}.|L’inviter à prendre un café {v18 s3}|Lui garantir une place, sans plus {v5 s2}|L’ignorer {v-6}
hajd|etatislam+!SAU|Le tirage au sort du Hajj|foule|Trop de demandes, pas assez de places. Une vieille dame tente sa chance depuis douze ans.|Lui donner une place officielle {a4 s4}|Demander plus de places à Riyad {a3 m-.03 s4}|Respecter le tirage {a-1 s1}
hajd|etatislam+!SAU|Les pèlerins sont bloqués|gyro|Trois avions de pèlerins restent au sol depuis hier. Des familles dorment par terre.|Envoyer les avions de l’État {m-.05 a5 s5}|Les loger à l’hôtel {m-.03 a2 s2}|Accuser la compagnie {a-3 s-3}
ach|chiite|Achoura|foule|Des foules en noir marchent et pleurent la mort de Hussein. Le pays retient son souffle.|Marcher avec elles {a3 s5}|De l’eau et des secours sur la route {m-.05 a3 s3}|Rester au palais {a-2 s-4}
nor||Norouz|gui|Le printemps commence à la minute près. Les maisons brillent, les enfants attendent leurs cadeaux.|Des vœux en poème, à la télévision {a3 s4}|Deux semaines de congé {a5 g-.15 s4}|Planter un arbre dans chaque école {a2 m-.03 r1 s2}
noe|cath,etatchr|La nuit de Noël|noel|Les cloches sonnent à {C}. On attend votre visage quelque part ce soir.|À la messe de minuit {a2 s5}|À l’hôpital, avec les malades {a4 s3}|Dans un refuge, à servir le repas {a4 s4}
noe|orth|Le Noël des bougies|noel|La neige, les chants, et une seule rue éclairée. Un prêtre vous tend une bougie.|Suivre la procession {a3 s5}|Inviter des orphelins au palais {a4 m-.02 s4}|Saluer et rentrer {s-1}
noe|!cath+!etatchr+!orth|Le sapin du palais|noel|Un village offre un arbre de vingt mètres pour la grande place. Il penche un peu.|Le garder, penché {a4 s3}|Une prime de fin d’année {a5 m-.12}|Un repas pour ceux qui sont seuls {a4 m-.03 s3}
paq|cath|La semaine sainte|foule|Des processions traversent les villes, et des familles entières rentrent au pays.|Marcher avec le cortège {a3 s5}|Un lundi férié de plus {a4 g-.1 s2}|Envoyer un ministre {s-2}
paq|orth|La flamme de Pâques|gui|À minuit, une seule flamme allume toutes les bougies de la ville.|Porter la flamme jusqu’au village le plus loin {a4 m-.02 s6}|Prier au premier rang {a2 s4}|Regarder depuis le palais {s-2}
paq|!cath+!orth|Les œufs du palais|foule|Mille enfants cherchent des œufs dans vos jardins. Un ministre en a déjà caché douze dans ses poches.|Chercher avec eux {a4 s2}|Ouvrir les jardins toute l’année {a3 m-.02 s2}|Fouiller le ministre {a3 s1}
carn||Carnaval|fete|Quatre jours de musique, et plus personne ne travaille. Un char porte votre portrait, avec un très grand nez.|Danser derrière le char {a6 s5}|Payer la fête {a4 m-.06 g.05 s4}|Demander un nez plus petit {a-3 s-3}
pes||Pessa’h|gui|Le pays range le pain et raconte la sortie d’Égypte. Des familles n’ont pas de quoi remplir la table.|Offrir des paniers {a5 m-.05 s4}|Inviter des soldats loin de chez eux {a4 s4}|Faire un discours {s1}
ros||Une nouvelle année commence|gui|Pommes et miel sur toutes les tables. On fait les comptes de l’année, et on demande pardon.|Demander pardon pour ses erreurs {a4 s4}|Promettre une année de paix {r3 a1 s2}|Parler du budget {a-2 g.05}
kip||Yom Kippour|nuit|Plus une voiture dans les rues. Le pays entier se tait, et les enfants roulent à vélo sur l’autoroute.|Jeûner et se taire {s5 a2}|Doubler la garde aux frontières {p1 s1}|Travailler au bureau {a-2 s-5}
han||Hanoucca|gui|Une lumière de plus chaque soir. Un kibboutz propose la plus grande lampe du monde.|L’allumer avec des enfants {a4 s4}|Inviter toutes les religions {r3 a2 s2}|Économiser l’électricité {a-3 s-3}
diw||Diwali|diw|Des millions de petites lampes s’allument. L’air sent la poudre et les gâteaux.|Des lampes, moins de pétards {a1 r2 s3}|La plus grande fête du monde {a5 m-.08 s5}|Une prime aux familles modestes {a5 m-.12 s2}
hol||Holi|fete|Poudre rose, verte, jaune : plus personne n’est propre, pas même vos gardes.|Descendre dans la rue {a5 s4}|Des poudres sans produits chimiques {a2 r1 s2}|Regarder du balcon {a-1 s-2}
ves||La pleine lune du Bouddha|ves|Des lanternes montent dans le ciel. Les moines marchent en silence, pieds nus.|Marcher avec eux {a3 s5}|Libérer des petits prisonniers {a3 r2 s4}|Restaurer un vieux temple {m-.06 a2 s4}
lun||La plus grande migration du monde|lan|Tout le pays rentre dîner chez ses parents, le même soir. Les gares débordent.|Des trains de nuit en plus {a5 m-.06 s4}|Des enveloppes rouges aux familles modestes {a5 m-.1 s4}|Une semaine de congé en plus {a5 g-.15 s3}
lune|KOR,VNM|La fête des récoltes|lan|Gâteaux de lune et tombes fleuries. Les anciens racontent, les petits s’endorment.|Aller voir les anciens d’un village {a4 s4}|Aider les paysans {a3 m-.05 s3}|Envoyer une carte {s-1}
obo||Obon|ves|On allume des lanternes pour guider les ancêtres, puis on les laisse partir sur l’eau.|Déposer une lanterne {a3 s5}|Trains moins chers pour rentrer {a4 m-.04 s2}|Rester au bureau {a-1 s-3}
jan||Premier matin de l’année|gui|Des millions de personnes font la queue au sanctuaire, dans le froid, pour un seul vœu.|Faire la queue comme tout le monde {a5 s4}|Un vœu de paix {r3 s2}|Un vœu de croissance {g.1 a-1}
thk||La dinde du palais|palais|Selon la tradition, vous devez sauver une dinde. Elle vous regarde de travers.|La gracier {a3 s3}|Servir le repas dans un refuge {a4 s4}|Les gracier toutes {a2 g-.05 r1}
magal||Le Grand Magal|foule|Des millions de pèlerins marchent vers Touba. Les routes et l’eau ne suffisent plus.|Citernes, bus et soignants {m-.08 a5 s6}|Aller saluer le khalife {a3 s5}|Laisser la confrérie s’organiser {a-2 s-2}
nat|DZA|Le jour de la liberté|fete|D’anciens moudjahidine sont au premier rang, certains en fauteuil. L’un d’eux porte encore sa vieille chemise.|Leur donner la parole {a4 s7}|Augmenter leurs pensions {m-.1 a3 s5}|Un grand défilé aérien {m-.05 a3 p1 s2}
nat|DZA|Le drapeau du quartier|fete|À {C}, un quartier a cousu un drapeau de cinquante mètres. Il couvre trois immeubles et la voiture du maire.|Aller le voir {a5 s5}|L’accrocher au palais {a3 s4}|Libérer la voiture du maire {a2}
nat|FRA|Le 14 Juillet|fete|Défilé le matin, bal des pompiers le soir. Les deux vous attendent, avec des chaussures différentes.|Ouvrir le bal {a5 s4}|Inviter un pays ami à défiler {r3 a1 s2}|Annuler le défilé {m.03 a-5 s-6}
nat|FRA|L’hymne du 14 Juillet|fete|Une chorale d’enfants chante la Marseillaise. L’un d’eux connaît les sept couplets. Vous, non.|Chanter quand même {a3 s4}|Demander à l’enfant de vous apprendre {a5 s3}|Bouger les lèvres {a-2 s-1}
nat|USA|Le 4 Juillet|fete|Barbecues, fanfares et feux d’artifice dans chaque ville. Un hot-dog de six mètres est arrivé au palais.|Le partager avec la foule {a4 s3}|Honorer les anciens soldats {a3 s5}|Faire voler des avions {m-.04 p1 a2 s2}
nat|SAU|Le 23 septembre, tout est vert|fete|Drapeaux verts, parfums et danses du sabre. Le pays fête son unité.|Danser l’ardah avec les anciens {a4 s6}|Un spectacle de mille drones {m-.05 a4 s2}|Un jour de congé en plus {a4 g-.1 s1}
nat|MAR|La fête du Trône|fete|Les délégations de toutes les régions sont venues renouveler leur allégeance.|Une grâce royale {a4 s5}|Un grand discours sur les campagnes {a3 m-.05 s4}|Des bourses pour les meilleurs élèves {a3 m-.04 s3}
nat|ISR|Le jour de l’Indépendance|fete|Hier, tout le pays se taisait pour ses morts. Ce soir, il danse dans la rue.|Danser avec les familles {a4 s5}|Tendre la main aux voisins {r4 s1}|Un défilé militaire {p1 a1 s1}
nat|VAT|L’anniversaire de l’élection|foule|Cent mille personnes attendent sur la place. Un enfant a franchi la barrière et marche vers vous.|Le prendre par la main {a5 s5 r2}|Parler de paix {r5 s4}|Laisser faire les gardes {a-3 s-3}
nat|CHN|Le premier octobre|fete|Des milliers de soldats au pas, des fleurs géantes, et le pays entier devant l’écran.|Montrer les nouveaux missiles {p1 r-2 a2 s2}|Montrer les ingénieurs {g.1 a3 s3}|Un discours très long {a-1 s3}
nat|CHE|Le 1er août|fete|Des feux sur chaque montagne, et un paysan vous propose de jouer du cor des Alpes.|Essayer {a5 s4}|L’écouter {a2 s3}|Visiter quatre villages, quatre langues {a3 s5}
nat||La fête nationale|fete|Drapeaux aux fenêtres et enfants sur les épaules. Il faut choisir la fête de cette année.|Un défilé militaire {m-.05 a2 p1 s2}|Un grand repas dans chaque rue {m-.05 a4 s4}|Annuler, pour faire des économies {m.03 a-5 s-6}
nat||La place d’honneur|fete|Une seule chaise reste libre à côté de vous, dans la tribune.|Pour une infirmière {a4 s3}|Pour le doyen du pays {a3 s5}|Pour un ambassadeur {r3 a-1}
nat|guerre|Fêter pendant la guerre|nuit|Le pays est en guerre, et c’est sa fête. Certains voudraient une nuit sans feux d’artifice.|Une minute de silence partout {a4 s5}|Fêter quand même, pour tenir {a3 s2}|Tout annuler {a-2 s-2}`);

/* ---------- événements de tous les jours, selon le pays ---------- */
X.EV.push(...X.lire(`
golfe|Votre faucon est une star|Une photo de votre faucon, posé sur le dossier urgent, fait des millions de vues.|Publier une vidéo {a4 s2}|L’inscrire à une course {a3 m-.01 s3}|Rester sérieux {a-1}
golfe|Le majlis du mardi|Cent personnes attendent, une lettre à la main. Le café à la cardamome est prêt.|Les recevoir toutes {a5 s5}|Lire les lettres ce soir {a2 s1}|Envoyer un conseiller {a-3 s-4}
golfe|Plus de tours que d’habitants|Un promoteur propose une tour d’un kilomètre. Des quartiers anciens seraient rasés.|Construire la tour {g.4 a-2 s-4}|Sauver le vieux quartier {a3 s5}|Construire plus loin {m-.05 g.2}
golfe|Les ouvriers en plein soleil|Des ouvriers étrangers travaillent à midi par 47 degrés. Le monde en parle.|Interdire le travail à midi {r5 g-.1 a1}|Contrôler les chantiers {r3 m-.03}|Ne rien changer {r-6 g.05}
SAU|Un concert à Riyad|Les jeunes veulent la plus grande scène du monde. Des savants religieux demandent un rendez-vous.|Autoriser le concert {a3 g.1 s-4}|L’autoriser loin des Lieux saints {a2 s-1}|Refuser {a-4 s4}
SAU|La Mecque s’agrandit|Il faut plus de place pour les pèlerins, mais des maisons anciennes sont sur le plan.|Agrandir {m-.2 r3 s4 a-1}|Garder les vieilles maisons {a2 s2 r-1}|Construire en hauteur, plus loin {m-.12 r1 s1}
SAU|Première capitaine d’avion|Une Saoudienne pose un gros porteur à Médine, équipage féminin complet.|La recevoir au palais {a4 r3 s-1}|Un message de félicitations {a2 r1}|Ne rien dire {a-2 r-2 s2}
SAU,ARE,QAT,KWT|Les jeunes et les emplois|Beaucoup de jeunes diplômés veulent travailler, mais les entreprises embauchent à l’étranger.|Un quota de nationaux {a4 g-.15 s2}|Payer leur formation {m-.12 a3 g.1}|Leur conseiller de créer leur entreprise {g.1 a-1}
etatislam|Un enfant et mille versets|Un enfant de neuf ans récite le Coran par cœur au concours national. La salle pleure.|Le recevoir avec ses parents {a3 s5}|Payer ses études {a3 m-.01 s3}|Envoyer un cadeau {a1 s1}
etatislam|La banque sans intérêts|Beaucoup d’habitants gardent leur argent à la maison, faute de banque conforme à leur foi.|Ouvrir des guichets islamiques {g.2 a2 s4}|Laisser les banques décider {s-1}|Lancer un emprunt d’État islamique {m.3 s2}
etatislam+!golfe|L’appel et le stade|La finale tombe à l’heure de la prière. Les deux camps vous écrivent.|Décaler le match {a3 s5}|Faire une pause pendant le match {a3 s3}|Ne rien changer {a-2 s-4}
islam|L’imam aux dix millions d’abonnés|Ses vidéos parlent de foi, de respect et de football. Il propose une campagne contre la drogue.|La faire avec lui {a4 s4}|Le remercier poliment {a1}|S’en méfier {a-3 s-3}
islam+!golfe|Vendredi ou dimanche ?|Des entreprises veulent le même week-end que leurs clients étrangers.|Garder le repos actuel {s4 a2}|Changer le week-end {g.3 a-3 s-4}|Laisser chaque entreprise choisir {g.1 s-1}
islam+pluriel|Voisins de toujours|Une mosquée et une église partagent le même parking, et depuis hier, la même fuite d’eau.|Réparer pour les deux {a3 m-.01 s4 r1}|Inviter les deux au palais {a2 s4 r2}|Envoyer un plombier {a1}
oci|Le sommet islamique|Cinquante-sept pays cherchent une ville d’accueil. {C} est sur la liste.|Accueillir {m-.05 r4 s4}|Proposer un plan pour la paix {r3 s2}|Laisser la place {r-1}
DZA,MAR,TUN|Qui a inventé le couscous ?|Le débat reprend avec les voisins. Une vidéo de grand-mère a mis le feu aux réseaux.|Un concours entre voisins {a4 r3 s2}|Dire que le meilleur est ici {a5 r-3 s4}|Manger sans parler {a1 r1}
DZA|Le lait en sachet|Il a disparu des épiceries. Les files commencent à six heures du matin.|En importer tout de suite {m-.08 a4}|Aider les éleveurs {m-.12 a3 f3 s2}|Attendre {a-6}
DZA|Des jeunes veulent partir|Dans un café, on parle plus de l’autre rive que du pays. Un père vous écrit.|Un grand plan pour l’emploi {m-.3 a5 g.1}|Aller parler avec eux {a3 s3}|Renforcer les côtes {a-3 m-.05}
DZA|Des objets de la résistance|Un musée étranger garde des objets de l’époque coloniale. Des familles demandent leur retour.|Exiger leur retour {a4 s7 r-1}|Négocier discrètement {a2 s4 r1}|Attendre {a-2 s-5}
DZA|La Casbah s’effrite|Des maisons classées tombent en morceaux au-dessus du port.|Un grand chantier de sauvetage {m-.12 a4 s6}|Reloger les familles {m-.08 a3}|Faire un rapport {a-3 s-3}
MAR|Des villages reculés|Dans l’Atlas, une école attend toujours sa route. Les enfants marchent deux heures.|Construire la route {m-.1 a5 s3}|Un bus tout-terrain {m-.02 a3}|Une école plus près {m-.06 a4}
TUN|Le jasmin sur l’oreille|Des jeunes de 2011 ont grandi. Ils demandent ce que la révolution est devenue.|Débattre avec eux {a4 s4}|Montrer ce qui a changé {a1 g.05}|Éviter le sujet {a-4 s-4}
EGY|Le pain et le palais|Le prix du pain aidé n’a pas bougé depuis longtemps. Le ministère voudrait y toucher.|Ne pas y toucher {m-.15 a4 s3}|L’augmenter un peu {m.1 a-7}|Aider seulement les plus pauvres {m-.05 a-2}
TUR,TUN,SEN,AZE,KAZ|Tradition ou modernité|Une émission de télé divise le pays : trop libre pour les uns, normale pour les autres.|Laisser l’émission {a1 s1 r1}|La décaler après 22 heures {a1}|La supprimer {a-2 r-2 s-1}
FRA|La crèche de la mairie|Un maire a installé une crèche dans le hall de sa mairie. La moitié du pays a déjà un avis.|Rappeler la loi, calmement {s4 a1}|Laisser le juge décider {s2}|Écrire une nouvelle loi {a-3 s-1}
FRA|Un mot anglais de trop|Une campagne officielle s’appelle « Choose la vie ». L’Académie s’étouffe.|La renommer en français {a3 s4}|L’assumer {a-2 r1 s-3}|Demander aux enfants un nouveau nom {a4 s2}
FRA|Encore une grève|Les trains, les écoles et même les plages. Le pays s’arrête avec beaucoup d’organisation.|Négocier toute la nuit {a4 m-.12 s2}|Tenir {a-4 g.1 s-1}|Rejoindre le cortège {a3 g-.1 s3}
FRA|Le fromage en danger|Une règle étrangère veut changer la recette de quarante fromages.|Se battre pour chaque croûte {a5 r-2 s5}|Négocier {a1 r1}|Accepter {a-6 s-7 g.1}
FRA,BEL,CHE|Un comique vous imite|Il a votre voix, vos mains et votre façon de dire « clairement ».|Monter sur scène avec lui {a5 s2}|En rire en privé {a1}|Se plaindre {a-5 s-4}
cath+!VAT|Le pape veut venir|Trois jours, cinq villes, et une messe en plein air pour un million de personnes.|Tout préparer {m-.08 a5 r3 s6}|Une seule ville {m-.02 a2 s2}|Reporter {a-3 r-3 s-5}
cath|Le saint patron du village|La statue du saint a perdu un bras pendant la procession. Le curé dit que c’est un signe, le menuisier dit que c’est la colle.|Payer la réparation {a3 m-.01 s4}|Croire le menuisier {a2}|Croire le curé {a1 s3}
orth|L’icône retrouvée|Une icône volée il y a quarante ans refait surface chez un collectionneur.|La racheter {m-.03 a3 s5}|L’exiger {r-1 a2 s4}|La laisser voyager {r2 s-2}
bouddh|Un moine traverse le pays|Il marche pieds nus depuis deux mois, pour la paix. Il arrive demain à {C}.|Marcher le dernier kilomètre {a4 r1 s5}|L’accueillir au palais {a2 s3}|Bloquer la circulation pour lui {a1 s2}
IND,NPL|Des vaches sur l’autoroute|Un troupeau s’est couché sur la voie rapide. Personne n’ose les pousser.|Attendre qu’elles partent {a1 s4 g-.05}|Des refuges près des routes {m-.05 a3 s3}|Les déplacer en douceur {a1 s-1}
hindou|Le grand bain|Des dizaines de millions de pèlerins descendent vers le fleuve sacré.|Ponts, eau et soignants {m-.12 a4 s6}|Se baigner avec eux {a4 s5}|Limiter la foule {a-2 s-3}
pluriel|Deux fêtes, une seule place|Deux communautés ont réservé la grande place de {C} le même jour.|Un seul grand repas pour tous {a5 r1 s6}|Une fête le matin, l’autre le soir {a2 s2}|Annuler les deux {a-5 s-6}
ISR|Les bus du samedi|Une ville veut faire rouler ses bus pendant le shabbat. Le téléphone chauffe.|Laisser les villes choisir {a2 s-1}|Rien le samedi {a-2 s4}|Des taxis partagés {a1 m-.02}
VAT|Un miracle à vérifier|Un village jure qu’une source a guéri trois personnes. Les cars de pèlerins arrivent déjà.|Envoyer des médecins {s3 r1}|Y aller en silence {a4 s4}|Attendre {s1}
VAT|Deux pays demandent votre voix|Ils se font la guerre, et tous les deux veulent votre bénédiction.|Les réunir ici {r6 s5}|Prier pour les deux {r2 s3}|Choisir un camp {r-6 s-5}
trone|Un prince trop rapide|Un membre de la famille a été filmé à 210 km/h dans une voiture en or.|Lui retirer son permis {a5 s-1}|Un stage chez les pompiers {a6 s1}|Étouffer l’affaire {a-6 s-2}
trone|La liste des invités|Trois cents cousins demandent une pension du palais. Il y a deux nouveaux depuis hier.|Payer tout le monde {m-.12 a-4 s4}|Garder les plus proches {a2 s-3}|Leur proposer un travail {a5 g.05 s-4}
trone|La lettre d’une veuve|Elle a écrit au souverain, à la main, pour une route inondée. La lettre a mis trois mois à arriver.|Aller la voir {a6 s4}|Réparer la route {a4 m-.03 s2}|Changer le service du courrier {a2 s1}
trone+impop|Des murmures au palais|On parle bas dans les couloirs. Deux notables n’ont pas assisté au dîner.|Les inviter tous à table {a3 s4 m-.02}|Changer les gardes {a-1}|Annoncer une grande réforme {a4 m-.2 s-2}
parti|Tous à 110 %|Toutes les régions annoncent avoir dépassé le plan. Même celle dont l’usine est fermée.|Vérifier sur place {a3 g-.05 s-1}|Féliciter tout le monde {a-3 s3}|Récompenser celle qui a dit la vérité {a5 s-2}
parti|Des applaudissements trop longs|Au congrès, personne n’ose s’arrêter d’applaudir le premier. Cela dure depuis onze minutes.|Faire signe de s’asseoir {a4 s2}|Laisser continuer {a-2 s3}|Applaudir aussi {a1 s1}
parti|La file et le téléphone|Une vidéo de file d’attente devient virale avant d’être retirée. Puis la vidéo du retrait devient virale.|Régler la file {m-.08 a5}|Retirer toutes les vidéos {a-5 s2}|En parler au journal {a3 s-2}
parti+impop|Le portrait décroché|Dans une usine, votre portrait a été retourné contre le mur.|Aller déjeuner à l’usine {a5 s1}|Chercher le coupable {a-5 s2}|Changer de portrait {a-1}
transi|À quand les élections ?|Les partenaires étrangers demandent une date. Les rues aussi.|Donner une date {a4 r7 s2}|Consulter tout le pays {a2 r1 s2}|Dire que ce n’est pas le moment {a-3 r-6}
transi|Des soldats à l’école|Dans une région sans maîtres, des soldats font la classe. Les enfants les adorent.|Recruter de vrais maîtres {m-.1 a5}|Continuer {a2 p-1}|Les décorer {a2 s2}
theo|Une question de cheveux|Une jeune fille chante cheveux au vent, et la vidéo fait le tour du pays.|Ne pas la poursuivre {a5 r3 s-5}|Lancer un débat {a2 s-2}|Appliquer la règle {a-7 r-5 s4}
SEN,MLI,GIN,GMB,BFA,NER,CIV|Le griot raconte votre histoire|Il chante vos ancêtres depuis quatre heures. Il en est à votre arrière-grand-père.|Écouter jusqu’au bout {a4 s5}|Lui offrir un studio {a3 m-.01 s4}|Regarder sa montre {a-3 s-4}
GBR,ESP,BEL,NLD,DNK,NOR,SWE,JPN,THA|L’avis du souverain|Au rendez-vous de la semaine, le souverain lève un sourcil devant votre réforme. Ici, un sourcil veut tout dire.|Revoir le texte {a1 s4}|Expliquer, encore {s1}|Faire comme si de rien n’était {a-1 s-4}
JPN,KOR|Les excuses du patron|Un patron s’incline pendant deux minutes devant les caméras. Sa compagnie a eu trois minutes de retard.|Accepter les excuses {a2 s3}|Demander des vacances pour ses employés {a4 s-1}|S’incliner aussi {a3 s2}
THA,KHM,LAO,MMR|La fête de l’eau|Une semaine de batailles d’eau. Votre voiture officielle n’a aucune chance.|Ouvrir la fenêtre {a5 s4}|Partir avec un pistolet à eau {a5 s3}|Rester au sec {a-3 s-3}
NZL|Le haka du Parlement|Une élue répond à un ministre par un haka. La salle se lève.|Se lever aussi {a4 s5}|Écouter en silence {a1 s3}|Demander le calme {a-4 s-5}
MNG,KAZ,KGZ|Trop de chevaux, pas assez d’herbe|L’hiver a été rude. Des familles nomades ont perdu leurs troupeaux.|Donner des bêtes {m-.08 a5 s4}|Ouvrir les réserves de foin {f-3 a4 s3}|Leur proposer la ville {a-2 s-5}`));

/* ---------- la vie en ligne : messages selon le pays ---------- */
const VIE=X.lire(`
DZA|Ma mère a fait du couscous pour douze. On est quatre. Il n’en reste pas.|
DZA|Le café du coin a une solution pour l’économie, le football et ma vie privée.|
DZA|Coucher de soleil sur la baie d’{C}. Mon oncle dit que c’était mieux avant. Même le soleil.|
MAR|Le thé est trop chaud, trop sucré, et parfait.|
TUN|On a mis un brin de jasmin sur le tableau de bord. La voiture tombe toujours en panne, mais elle sent bon.|
golfe|49 degrés. J’ai pris la voiture pour aller chercher le courrier. Il est à six mètres.|
golfe|Mon grand-père a connu le désert ici. Il cherche encore sa place de parking.|
golfe|Le café est servi, les dattes aussi. On a dit cinq minutes, il est minuit.|
SAU|Embouteillage à {C}, trois cousins dans la voiture, quatre avis sur l’itinéraire.|
SAU|De retour de Médine. Je n’ai pas les mots, alors je vous mets une photo du ciel.|
islam|L’appel à la prière, l’odeur du pain, et mon voisin qui cherche ses clés. Tout va bien.|
islam|Vendredi. Toute la famille chez ma grand-mère. Elle a dit « je n’ai rien préparé ». Il y avait neuf plats.|
FRA|J’ai demandé une baguette pas trop cuite. La boulangère m’a jugé, mais avec tendresse.|
FRA|Réunion entre voisins pour parler du bruit. On a fini à deux heures du matin, avec de la musique.|
FRA|Je ne suis pas d’accord. Je ne sais pas encore avec quoi, mais je me prépare.|
cath|Ma grand-mère a allumé un cierge pour mon examen. J’ai aussi révisé, au cas où.|
orth|Ma grand-mère a caché les gâteaux jusqu’à la fin du carême. Je sais où. Je me tais.|
bouddh|Je suis allé au temple pour trouver la paix. J’y ai croisé tout mon immeuble.|
hindou|Mariage de ma cousine : quatre jours, six cents invités. Je connais la mariée, je crois.|
juif|Dîner du vendredi : douze personnes, dix-sept opinions, un seul dessert.|
chinoise|Ma mère m’a envoyé quarante messages de santé ce matin. Je bois de l’eau chaude, maman.|
parti|La réunion a duré quatre heures. Nous avons décidé à l’unanimité d’en faire une autre.|
trone|J’ai vu passer le cortège du palais. J’ai salué. Un cheval m’a répondu.|
SEN,MLI,CIV,GIN,BFA|On a dit « viens juste goûter ». J’ai mangé trois assiettes, on m’appelle déjà mon fils.|
BRA|Il pleut, on a perdu, et la musique continue. Je ne pourrais vivre nulle part ailleurs.|
USA|Mon voisin a un drapeau plus grand que sa maison. J’en ai commandé un plus grand.|
GBR|Il pleut. On a dit « quel temps ». On est maintenant amis.|
JPN|Le train a eu une minute de retard. Le conducteur s’est excusé deux fois. Moi aussi, par politesse.|
ITA|Mon grand-père a renvoyé les pâtes en cuisine. On était chez lui.|
DEU|J’ai traversé au rouge. Un enfant m’a regardé. Je n’en dors plus.|
IND|Trois heures de bouchons à {C}, mais le vendeur de thé est venu jusqu’à la voiture.|
EGY|Le chauffeur de taxi m’a tout expliqué : la politique, les pyramides et pourquoi je ne suis pas marié.|
TUR|Je suis entré pour demander mon chemin. J’en suis à mon cinquième thé.|`.trim().split('\n').map(l=>l.replace(/\|$/,'|.')).join('\n')).map(e=>({si:e.si,t:e.t}));
const FETP={ram:['Ramadan moubarak ! Plus que onze heures avant la soupe.','Mon petit frère jeûne pour la première fois. Il annonce l’heure toutes les six minutes.','Les rues à minuit : plus de monde qu’à midi. J’adore ce mois.'],aid1:['Aïd moubarak à toutes les familles ! J’ai mangé quatorze gâteaux, et la journée commence.','Appelé tous mes cousins pour l’Aïd. J’en ai découvert deux.'],aid2:['Aïd moubarak ! Mon père négocie le mouton depuis trois jours. Le mouton commence à l’appeler par son prénom.','Une part pour nous, une pour la famille, une pour les voisins. C’est la règle, et la meilleure.'],hajd:['Mon grand-père part au Hajj. Il a fait sa valise il y a trois semaines. Il la refait chaque soir.'],hajj:['Ma mère est au Hajj. Elle a prié pour tout l’immeuble, même pour le voisin du troisième.'],mou:['Bougies, encens et chants à la maison ce soir. Belle fête à tous.'],ach:['On marche depuis l’aube. Des inconnus nous tendent de l’eau.'],nor:['Norouz ! J’ai nettoyé la maison, et retrouvé trois télécommandes.','La table est prête, le poisson rouge aussi. Bonne année !'],noe:['Joyeux Noël ! Mon oncle a commencé un débat politique au fromage. Record battu.','Joyeux Noël à ceux qui travaillent ce soir. Merci.'],paq:['Joyeuses Pâques ! Il manque un œuf. Le chien fait semblant de dormir.'],carn:['Je ne sens plus mes pieds. Encore trois jours.'],pes:['Pessa’h : on a lu, chanté, et caché le pain azyme si bien qu’on ne le retrouve plus.'],ros:['Shana tova ! Pommes, miel, et ma tante qui pleure dès l’entrée.'],kip:['Pas une voiture. J’ai entendu un oiseau, en pleine ville.'],han:['Hanoucca : huit soirs, quatre-vingts beignets, zéro regret.'],diw:['Joyeux Diwali ! On voit notre rue depuis l’espace, je crois.'],hol:['Joyeuse Holi ! Je suis vert. Ma voiture aussi.'],ves:['Pleine lune ce soir. On a lâché une lanterne pour grand-père.'],lun:['Bonne année ! Onze heures de train pour les raviolis de ma mère. Je recommencerais demain.'],lune:['Gâteaux de lune à la maison. La lune était en retard, pas les gâteaux.'],obo:['On a allumé la lanterne pour les anciens. Le chat a dormi à côté toute la nuit.'],jan:['Première visite au sanctuaire. Mon papier dit « petite chance ». Je prends.'],thk:['La dinde a brûlé. On a commandé des pizzas. Meilleur Thanksgiving de ma vie.'],magal:['En route pour Touba. Le bus est plein, le cœur aussi.'],nat:['Bonne fête à {P} ! J’ai un drapeau sur le balcon, un sur la joue et un dans la soupe.','Bonne fête nationale ! Mon père pleure à l’hymne, comme chaque année. Il dit que c’est le vent.'],trad:['Belle fête à tout le pays.']};
const HT={ram:'RamadanMoubarak',aid1:'AïdMoubarak',aid2:'AïdMoubarak',hajj:'Hajj',hajd:'Hajj',mou:'Mawlid',ach:'Achoura',nor:'Norouz',noe:'JoyeuxNoël',paq:'Pâques',carn:'Carnaval',pes:'Pessah',ros:'ShanaTova',kip:'YomKippour',han:'Hanoucca',diw:'Diwali',hol:'Holi',ves:'Vesak',lun:'BonneAnnée',lune:'PleineLune',obo:'Obon',jan:'PremierJour',thk:'Thanksgiving',magal:'Magal',nat:'FêteNationale',trad:'JourDeFête',hij:'BonneAnnée',ass:'Assomption',cham:'Printemps',sak:'Cerisiers'};
/* décor de ville pendant la fête */
const LUMI={ram:'ram',aid1:'ram',aid2:'ram',mou:'ram',nor:'gui',lun:'lan',lune:'lan',noe:'noel',diw:'diw',ves:'ves',obo:'ves',han:'gui',pes:'gui',ros:'gui',jan:'noel',nat:'dra',carn:'dra',hol:'dra'};
/* tenues et part de femmes : par pays, selon ce qu'on y voit le plus souvent, jamais tout le monde pareil */
const de=k=>new Set(k.split(' ')),VOI={AFG:.98,IRN:.97,SAU:.92,YEM:.96,SDN:.85,KWT:.72,QAT:.82,OMN:.85,ARE:.75,BHR:.62,IRQ:.8,EGY:.68,JOR:.66,PSE:.68,LBY:.82,MRT:.92,SOM:.92,DZA:.52,MAR:.5,TUN:.28,SYR:.5,LBN:.2,TUR:.32,PAK:.72,BGD:.45,MDV:.85,IDN:.62,MYS:.6,BRN:.88,COM:.75,DJI:.75,GMB:.4,NER:.6,MLI:.3,SEN:.22,GIN:.3,TCD:.4,NGA:.3,VAT:.7,TJK:.25,UZB:.15,KAZ:.04,AZE:.05,ERI:.2,ETH:.2},H=(k,t,q)=>[de(k),t,q],HOM=[H('SAU','gr',.72),H('SAU','gw',.95),H('ARE QAT KWT BHR','gw',.86),H('OMN','ku',.8),H('JOR','gr',.18),H('PSE','gw',.12),H('IRQ YEM','gw',.2),H('AFG','tu',.7),H('IRN','tu',.24),H('SDN MRT','tu',.42),H('PAK','ka',.2),H('ISR','ki',.3),H('IDN MYS BRN','so',.55),H('IND','ne',.4),H('NPL BTN BGD','ne',.2),H('SEN MLI GIN GMB NER BFA TCD NGA','ka',.42),H('DZA MAR LBY TUN','ka',.1),H('VAT','ca',1),H('SWZ LSO','ne',.1)];
const habit=(i,f,s)=>{const id=root.JEU.P[i].id,r=(s*7919%1000)/1000;if(f)return r<(VOI[id]||0)?'vo':'';let b=0;for(const[k,t,q]of HOM)if(k.has(id)&&r<(b=q))return t;return''};
const partF=(i,po)=>{const id=root.JEU.P[i].id;return id==='AFG'?(po?0:.25):id==='VAT'?.12:.5};
/* lieu de culte construit dans la capitale */
const REGF={golfe:'SAU ARE KWT QAT BHR OMN JOR YEM PSE SYR IRQ LBN',magh:'DZA MAR TUN LBY MRT',otto:'TUR ALB BIH UNK AZE',perse:'IRN UZB TKM TJK AFG PAK KAZ KGZ',sahel:'MLI NER BFA TCD GIN SEN GMB GNB SDN',asie:'IDN MYS BRN MDV BGD',russ:'RUS UKR BLR MDA',byz:'GRC CYP SRB BGR ROU MNE MKD ETH ERI',arm:'ARM GEO',colo:'ARG BOL CHL COL CRI CUB DOM ECU GTM HND MEX NIC PAN PER PHL PRY SLV VEN BRA ESP PRT CPV STP GNQ AGO',wat:'THA KHM LAO MMR',stup:'BTN MNG LKA NPL',pag:'CHN TWN VNM KOR SGP',hin:'IND MUS',syn:'ISR',shi:'JPN',jard:'FRA PRK URY'};
const REGI={};for(const k in REGF)for(const p of REGF[k].split(' '))REGI[p]=k;
const foi=id=>REGI[id]||(f=>/sun|chi|isl/.test(f[0])?'std':f[0]==='ort'?'byz':/cat/.test(f[0])?'egl':f.length?'clo':'jard')(I.de(id).f);
Object.assign(I,{foi,habit,partF,AFF,avis,EVF,VIE,FETP,HT,LUMI});
})(typeof window==='undefined'?globalThis:window);
