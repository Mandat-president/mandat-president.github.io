/* Le pouvoir : ministres, campagne, promesses, complots, grands projets, opérations de guerre, réseaux et journal télévisé.
   Tous les personnages sont inventés. Effets en plus de ceux du moteur : l loyauté du ministre cité, n celle du second, i intentions de vote. */
(function(root){
const J=root.JEU,P=J.P,I=J.interne,R=Math.random,rnd=(a,b)=>a+R()*(b-a),pick=a=>a[R()*a.length|0],clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),mele=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ================= PERSONNAGES ================= */
/* groupe | pays | teints possibles (0 clair … 5 foncé) | prénoms de femmes | prénoms d'hommes | noms ; * = le nom passe devant */
const NOMS=`
fr|FRA BEL LUX MCO CHE HTI|0-4|Claire Inès Louise Nadia Camille Sophie Aya Margaux|Hugo Karim Antoine Paul Mathieu Yanis Olivier Simon|Vasseur Delorme Benali Marchal Roussel Traoré Lemoine Garnier Fontaine Meunier Carlier Brisset
en|GBR USA AUS NZL IRL CAN JAM BRB BHS TTO GUY ATG DMA GRD KNA LCA VCT BLZ MLT|0-4|Grace Olivia Emma Ruth Hannah Zoe Naomi Alice|Oliver James Noah Marcus Henry Owen Elijah Tom|Whitmore Hayes Bennett Okafor Sinclair Marlowe Ellis Prescott Harlow Bishop Lockwood Fairchild
es|ESP MEX ARG CHL COL PER VEN ECU BOL PRY URY CRI PAN GTM HND SLV NIC CUB DOM AND GNQ|1-4|Lucía Carmen Valeria Elena Paloma Marina Rocío Inés|Mateo Diego Andrés Tomás Rafael Emilio Joaquín Bruno|Salcedo Robledo Quiroga Montero Arriaga Valdivia Escobedo Paredes Luján Barrientos Olmedo Cáceres
pt|PRT BRA AGO MOZ CPV GNB STP TLS|1-5|Beatriz Luísa Mariana Joana Teresa Helena Clara Dulce|Tiago Rui Miguel Caio Vasco Nuno Davi Artur|Teixeira Peixoto Valadares Coutinho Figueira Seabra Nogueira Brandão Queiroz Sampaio Leite Moreira
de|DEU AUT LIE NLD SUR|0-3|Lena Greta Katrin Miriam Sabine Frieda Anneke Julia|Jonas Felix Lukas Matthias Emre Ruben Stefan Bram|Lindner-Haas Brandt-Keller Vogelsang Steinbach Hartwig Reuter Bergmann Falkner Dorn Winterfeld Aldenhoven Kessel
it|ITA SMR VAT|0-2|Giulia Chiara Bianca Livia Ornella Serena Marta Elisa|Lorenzo Pietro Fabio Dario Ettore Nico Sandro Guido|Bellandi Corvino Mazzari Santoro Ferrante Lombardi Vianello Galvani Rinaldi Moretta Pastore Serafini
no|SWE NOR DNK ISL FIN EST LVA LTU|0-1|Astrid Freja Ingrid Saga Elin Maja Runa Signe|Erik Lars Nils Aksel Mikkel Oskar Tor Jens|Lindqvist Dahlberg Holmgren Solheim Nygaard Bergstad Halvorsen Ekdahl Ravn Sandvik Lauritz Thorsen
ru|RUS BLR UKR KAZ KGZ|0-2|Irina Daria Olga Vera Anna Polina Nina Larissa|Alexeï Pavel Maxim Ilia Roman Igor Timour Lev|Morozenko Belinski Sokolov Karelin Voronov Tarassenko Lebedko Gromov Zorine Malinov Orlenko Stepnoï
ys|POL CZE SVK SVN HRV SRB BIH MNE MKD BGR XKX|0-1|Zofia Milena Jana Petra Ivana Katarzyna Vesna Mila|Marek Tomasz Milan Luka Goran Jakub Stefan Dusan|Kowalczyk Novotny Horvat Petrovski Zelenka Marinkov Wolski Dragović Kovač Radev Hudek Bielski
bk|ROU MDA ALB GRC CYP HUN|0-2|Ioana Elena Daphné Zsófia Mirela Anthi Kata Sofia|Andrei Nikos Bence Radu Arben Lefteris Mihai Gergő|Munteanu Vlahos Szabados Ardelean Kallias Dervishi Stavros Lungu Farkas Kostakis Albescu Marku
ar|DZA MAR TUN LBY EGY MRT SDN SAU ARE QAT KWT BHR OMN YEM JOR LBN SYR IRQ PSE DJI COM|1-4|Leïla Yasmine Salma Nour Amina Rania Hind Samia|Karim Samir Youssef Nabil Omar Tarek Walid Anis|Belhadj Mansouri Haddad Ziani Cherkaoui Rahmani Khoury Tazi Benamar Saadi Naccache Ouazzani
tr|TUR AZE UZB TKM|1-2|Elif Zeynep Aylin Defne Gülnara Selin Nilüfer Leyla|Emre Kerem Murat Rauf Baran Timur Orhan Cem|Yıldırım Karaca Aksoy Aliyarov Demirel-Kaya Polatlı Toprak Rahimov Çelikkol Arslanoğlu Güneş Safarov
pe|IRN TJK AFG PAK|1-3|Shirin Parisa Mina Fariba Zohra Laleh Sana Roya|Dariush Kaveh Navid Farhad Reza Zubair Bijan Imran|Farahani Moradi Tehrani Sohrabi Qaderi Nazari Rostami Shahbazi Durrani Kermani Azimi Yusufi
in|IND BGD NPL LKA BTN MDV MUS|2-4|Ananya Priya Meera Kavita Sunita Tara Nirmala Leena|Arjun Rohan Vikram Dev Sanjay Nikhil Anil Tashi|Chaudhari Bhattarai Mehrotra Iyer Rahmanov Pillai Wangdi Silvara Deshmukh Kapoorani Sengupta Thapaliya
cn|CHN TWN SGP|1-2|Meiling Xiu Lan Yating Jing Hua Rong Min|Wei Jun Tao Bo Liang Cheng Kai Feng|*Shen Luo Qiu Fang Gao Tian Meng Yao Bai Cui Dai Jiang
jp|JPN|1-2|Haruka Yui Aiko Naomi Sakura Emi Rin Kaori|Kenji Haruto Ryota Daichi Satoru Makoto Ren Isamu|Hayakawa Morishita Nishimura Okabe Fujisawa Tachibana Kurosawa Shiraishi Aoyama Minagawa Sakamoto Hirata
kr|KOR PRK|1-2|Ji-woo Seo-yeon Min-ji Ha-eun Eun-seo Yu-na Soo-ah Na-rae|Min-jun Do-yun Joon-ho Tae-yang Seung-woo Hyun Ji-hoon Woo-jin|*Kang Seo Bae Nam Ryu Han Jang Ahn Gwak Oh Shim Noh
se|VNM THA KHM LAO MMR IDN MYS BRN PHL MNG|2-3|Linh Mali Dewi Siti Sophea Ayu Thida Marisol|Minh Arun Budi Farid Sovann Jun Batbayar Somchai|Prasetyo Rattanak Suryadi Vongsa Santikul Hakimi Tranthi Bautistan Ganbaatar Maung Wiranto Chanthara
wa|SEN MLI CIV BFA NER GIN BEN TGO CMR GAB COG COD TCD CAF BDI RWA GMB|4-5|Awa Fatou Mariam Aminata Grâce Kadi Solange Bintou|Moussa Ibrahima Cheikh Serge Boubacar Fabrice Idrissa Didier|Diagne-Fall Coulibaly Sarr Ngoma Bamba Ouattarra-Sy Mbemba Tounkara Kaboré-Zongo Essomba Diarra Makosso
an|NGA GHA LBR SLE KEN TZA UGA ZAF NAM BWA ZWE ZMB MWI LSO SWZ SSD|4-5|Amara Zanele Wanjiru Efua Thandiwe Ngozi Naledi Chipo|Kwame Tendai Sipho Chidi Kofi Baraka Themba Otieno|Nwosu Mokoena Adjei Wekesa Banda-Phiri Okoro Dlamani Asante Chirwa Mutasa Boateng Njoroge
et|ETH ERI SOM|3-5|Selam Hanna Liya Makeda Sagal Ruta Almaz Ayan|Dawit Yonas Bereket Elias Abdi Samuel Tesfaye Nahom|Haile-Mariam Tekle Warsame Gebre Desta Woldu Farahsen Abebech Kidane Mengesha Bekele Osmanov
il|ISR|0-3|Noa Tamar Yael Shira Michal Dana Liora Rivka|Eitan Amir Yonatan Uri Daniel Gil Oren Nadav|Barzilaï Shalev Rozenfeld Amsalem Peretsky Navon Harari Ben-Tov Sasson Elkayam Dagan Mizrachi-Lev
ca|GEO ARM|0-2|Nino Ani Tamar Mariam Lusine Ketevan Salomé Narine|Giorgi Tigran Levan Aram Irakli Davit Hayk Luka|Beridzeli Sarkissov Kapanadze Melikian Gelovani Hakobian-Ter Lomidze Vardanov Tsereteli Petrossov Dolidzev Avakian
oc|FJI PNG SLB VUT WSM TON KIR FSM MHL PLW NRU TUV MDG SYC|3-5|Mele Lani Sina Tiare Noro Leilani Hery Talia|Tevita Sione Manu Rako Ioane Keli Tomasi Naivo|Tuilagivai Rakotova Kaumaitotoya Faleafa Matangi Andriana Lealaiauloto Tabuarik Moananu Vakasila Ralambo Tekinene`.trim().split('\n').map(l=>{const q=l.split('|'),[a,b]=q[2].split('-').map(Number);return{pays:q[1].split(' '),te:[a,b],f:q[3].split(' '),h:q[4].split(' '),av:q[5][0]==='*',n:q[5].replace('*','').split(' ')}});
const groupe=i=>NOMS.find(g=>g.pays.includes(P[i].id))||NOMS[[1,17,18,2,22][P[i].reg]];
function personne(i,o={}){const g=groupe(i),f=o.f??(R()<.5?1:0),a=pick(f?g.f:g.h),b=pick(g.n);return{n:g.av?b+' '+a:a+' '+b,p:a,f,s:R()*1e6|0,te:g.te[0]+(R()*(g.te[1]-g.te[0]+1)|0),...o}}
/* accords : {M} nom, {N} second nom, {e} accord, {Il} {il} {lui} {son} {R} ministère */
const dire=(t,m,n)=>{const f=m?.f,q=(a,b)=>f?b:a;return t.replace(/\b([Dd])e \{([MN])\}/g,(x,d,k)=>/^[AEIOUÉÈÊÀÂÎÔ]/.test((k==='M'?m:n)?.n??'')?d+'’{'+k+'}':x).replace(/\{M\}/g,m?.n??'').replace(/\{N\}/g,n?.n??'').replace(/\{R\}/g,()=>POSTES[m?.po]?.[2]||'').replace(/\{e\}/g,f?'e':'').replace(/\{Il\}/g,q('Il','Elle')).replace(/\{il\}/g,q('il','elle')).replace(/\{lui\}/g,q('lui','elle')).replace(/\{le\}/g,q('le','la')).replace(/\{Le\}/g,q('Le','La'))};

/* ================= MINISTRES ================= */
const POSTES={eco:['Économie','Croissance et impôts','de l’Économie'],arm:['Défense','Puissance de l’armée','de la Défense'],int:['Intérieur','Police et enquêtes','de l’Intérieur'],dip:['Affaires étrangères','Relations avec le monde','des Affaires étrangères'],soc:['Santé et école','Popularité','de la Santé et de l’École']};
const TRAITS={
integre:['Intègre','Refuse même un café offert.','Impossible à acheter'],
genie:['Génie','Major de promotion partout. Soupire beaucoup en réunion.','Compétence +1, mais susceptible'],
corrompu:['Corrompu{e}','Une très belle villa, pour un salaire de fonctionnaire.','Se sert dans les caisses'],
ambitieux:['Ambitieu','A déjà sa photo officielle de président, au cas où.','Sa loyauté fond chaque mois'],
fidele:['Fidèle','A refusé trois fois de trahir un ami.','Ne complote jamais'],
populaire:['Adoré{e} du peuple','Fait des selfies au marché tous les dimanches.','Popularité +1,5'],
dur:['Main de fer','Personne n’arrive en retard à ses réunions.','Armée +3 %, popularité −1'],
prudent:['Prudent{e}','Relit tout quatre fois, même les menus.','Recettes +2 %, croissance −0,1'],
inventif:['Inventi','Dix idées par jour, dont une bonne.','Croissance +0,2'],
colerique:['Colérique','Trois téléphones cassés cette année.','Fâche les autres ministres']};
const trait=m=>{const t=TRAITS[m.tr][0];return m.tr==='ambitieux'?t+(m.f?'se':'x'):m.tr==='inventif'?t+(m.f?'ve':'f'):dire(t,m)};
const niv=m=>Math.min(6,m.k+(m.tr==='genie'?1:0));
const etat=S=>{if(S.p)return S.p;const p=S.p={m:{},cand:{},c:null,pr:[],co:null,con:S.day+rnd(105,165)|0,gp:{},f:[],fv:{},jt:S.day,mn:S.day+rnd(44,62)|0,ex:[],st:{}};for(const k in POSTES)p.m[k]=personne(S.me,{po:k,k:R()<.6?3:2,l:rnd(46,68)|0,tr:pick(['integre','fidele','prudent','colerique','populaire','ambitieux','dur','inventif']),j:S.day,h:1});poster(S,S.day<40?'debut':'moyen',{},3);return p};
const min=(S,k)=>S.p?.m[k];
/* effets permanents : ministres et grands projets */
function bonus(S,k){const p=S.p;if(!p)return 0;let v=0;const e=q=>niv(p.m[q])-2.5;
 if(k==='g'){v+=e('eco')*.15;for(const q in p.m)v+=p.m[q].tr==='inventif'?.2:p.m[q].tr==='prudent'?-.1:0}
 if(k==='rv'){v+=e('eco')*1.1;for(const q in p.m)v+=p.m[q].tr==='corrompu'?-2.4:p.m[q].tr==='prudent'?2:0}
 if(k==='pw'){v+=e('arm')*2.6;for(const q in p.m)if(p.m[q].tr==='dur')v+=3}
 if(k==='a'){v+=e('soc')*1.1+e('int')*.5;for(const q in p.m)v+=p.m[q].tr==='populaire'?1.5:p.m[q].tr==='dur'?-1:0}
 if(k==='r')v+=e('dip')*.13;
 for(const g of GP)if(p.gp[g.id]?.f&&g.b[k])v+=g.b[k];
 return v}
const candidats=(S,k)=>{const p=etat(S),c=p.cand[k];if(c&&S.day-c.j<50)return c.l;const T=Object.keys(TRAITS),risque=['corrompu','ambitieux','colerique','genie'],sur=['fidele','integre','prudent','populaire'];
 const l=mele([personne(S.me,{k:pick([4,5]),tr:pick(risque),l:rnd(38,60)|0}),personne(S.me,{k:pick([2,3,3]),tr:pick(sur),l:rnd(62,82)|0}),personne(S.me,{k:pick([2,3,4]),tr:pick(T),l:rnd(45,72)|0})]).map(m=>({...m,po:k}));p.cand[k]={j:S.day,l};return l};
function nommer(k,i){const S=J.S,p=etat(S),v=p.m[k],n=candidats(S,k)[i];if(!n)return'Cette personne n’est plus disponible.';if(S.day-(v.j||0)<30&&!v.h)return'Laisse d’abord à '+v.n+' le temps de travailler : '+(30-S.day+v.j)+' jours.';
 partir(S,k);p.m[k]={...n,j:S.day};delete p.cand[k];for(const q in p.m)if(q!==k)p.m[q].l=clamp(p.m[q].l-2,0,100);I.news('Nouveau visage au gouvernement : '+n.n,'ok');I.emit('nomme',n);poster(S,'ministre',{M:n.n},1);tenter(S);return''}
function partir(S,k){const p=S.p,v=p.m[k];if(!v)return;p.ex.unshift({...v,l:clamp(v.l-35,0,100)});p.ex.length=Math.min(4,p.ex.length);if(v.tr==='populaire')I.eff({a:-3});else if(!v.h)I.eff({a:-1});p.m[k]=null}
const prixP=S=>S.gdp[S.me]*.0001;
function prime(k){const S=J.S,m=min(S,k),c=prixP(S);if(S.day-(m.pr??-99)<30)return'Réessaie dans '+(30-S.day+m.pr)+' jours.';if(S.cash<c)return'Trésor insuffisant.';S.cash-=c;m.pr=S.day;const v=m.tr==='integre'?5:m.tr==='corrompu'?20:13;m.l=clamp(m.l+v,0,100);return'Loyauté +'+v+'.'}
function sonder(k,i){const S=J.S,m=i==null?min(S,k):candidats(S,k)[i],c=prixP(S)*.6;if(m.vu)return'';if(S.cash<c)return'Trésor insuffisant.';S.cash-=c;m.vu=1;if(i==null&&R()<.35){m.l=clamp(m.l-10,0,100);return dire('Dossier obtenu, mais {M} l’a appris. Loyauté −10.',m)}return'Dossier obtenu.'}
/* un ministre remplacé sans choix du joueur : un intérimaire arrive */
const interim=(S,k)=>{S.p.m[k]=personne(S.me,{po:k,k:2,l:55,tr:pick(['fidele','prudent','integre']),j:S.day,h:1})};

/* condition | titre | décor | texte | choix {effets}   (vir : le ministre s'en va, su : son caractère est révélé) */
const lireC=s=>{const m=s.match(/^(.*?)\s*\{([^}]*)\}$/);if(!m)throw Error('choix : '+s);const o={};for(const t of m[2].split(' ').filter(Boolean)){const q=t.match(/^([a-z]+)(-?[\d.]+)$/);if(!q)throw Error('effet : '+s);o[q[1]]=+q[2]}return[m[1],o]};
const lignes=(t,n)=>t.trim().split('\n').map(l=>{const q=l.split('|');return{si:q[0],t:q[1],d:q[2],x:q[3],c:q.slice(4).map(lireC)}});
const MEV=lignes(`
corrompu|La villa au bord de l’eau|colere|Un journal publie des photos : {M}, au ministère {R}, vient d’acheter une villa payée en liquide.|{Le} renvoyer {a3 vir1}|Couvrir l’affaire {a-6 l18 su1}|Laisser faire la justice {a1 l-16 su1}
corrompu|Une enveloppe sur le bureau|nuit|{M} pose une enveloppe devant vous. « Un ami du bâtiment. Il ne demande presque rien. »|Refuser et prévenir la police {a2 vir1}|Prendre l’argent {m.25 a-5 su1}|Rendre l’enveloppe sans un mot {l-8 su1}
populaire|Plus populaire que vous|foule|Un sondage donne 71 % à {M}. Le vôtre est affiché juste à côté, en plus petit.|{Le} féliciter devant tous {l12 a1 su1}|L’envoyer loin, en mission {l-16 a-1}|Lui confier un grand discours {a4 l6 su1}
genie|Une idée à trois heures du matin|nuit|{M} vous réveille avec un plan de réforme de 6 pages. Même les notes de bas de page sont brillantes.|Tout appliquer {m-.35 g.6 l10}|Tester dans une région {m-.1 g.2}|Retourner dormir {l-12}
inventif|La réunion debout||{M} a fait retirer toutes les chaises du ministère {R}. Les réunions durent huit minutes au lieu de deux heures.|Généraliser {g.3 a1 l8 su1}|Rendre les chaises {a2 l-9}|Garder un tabouret {l2 a1}
ambitieux|Le dîner secret|nuit|{M} a dîné avec l’opposition, dans l’arrière-salle d’un petit restaurant. {Il} a pris deux desserts.|{Le} convoquer {l-9 su1}|Faire semblant de ne rien savoir {l-3}|S’inviter au prochain dîner {l7 a1 su1}
ambitieux|Une affiche de trop||Des affiches avec le visage de {M} ont été imprimées. L’élection est pourtant loin.|Exiger des explications {l-10 su1}|{Le} remplacer {vir1 a-1}|En rire en public {a2 l-4}
prudent|La note de 400 pages||{M} vous prévient depuis des semaines : il faut mettre de l’argent de côté avant la tempête.|Suivre ce conseil {m.35 g-.15 l10}|Lire seulement le résumé {l-4}|Dépenser quand même {a2 m-.2 l-9}
dur|Le couvre-feu|colere|{M} veut vider les rues dès 22 heures. « Dans un mois, plus un seul vol. »|Accepter {a-6 r-2 l10 su1}|Refuser {a2 l-10 su1}|Plus de patrouilles à la place {m-.12 a1}
colerique|Le téléphone a volé||Filmé{e} en train de lancer un téléphone par la fenêtre, {M} fait le tour des réseaux. Personne n’est blessé, sauf un pigeon vexé.|Exiger des excuses {a1 l-8 su1}|En rire {a2 l5 su1}|{Le} renvoyer {a-1 vir1}
fidele|L’offre refusée||Une grande entreprise a proposé dix fois son salaire à {M}. {Il} est resté{e}, et ne vous l’a même pas dit.|Une médaille {a1 l14 su1}|Un mot écrit à la main {l10 su1}|Ne pas en parler {l-2}
integre|Le cadeau renvoyé||{M} a renvoyé une montre en or à un émir, avec un mot poli. L’émir est vexé, le pays est fier.|{Le} soutenir {a3 r-1 l9 su1}|Appeler l’émir {r2 l-6}|Garder la montre {m.02 a-3 l-12}
2|Ils ne se parlent plus||{M} et {N} communiquent par petits mots depuis mardi. Au conseil, chacun réclame le départ de l’autre.|Donner raison à {M} {l13 n-17}|Donner raison à {N} {l-17 n13}|Les enfermer avec un café {l3 n3 a1}
2|Le secret trahi|nuit|{N} accuse {M} d’avoir tout raconté à un journaliste. {M} jure que c’est faux.|Croire {M} {l10 n-12}|Croire {N} {l-14 n9 su1}|Surveiller les deux {l-5 n-5 m-.02 su1}
*|Il manque de l’argent||{M} réclame un budget plus gros pour le ministère {R}, tableau à l’appui.|Dire oui {m-.35 a2 l12}|En donner la moitié {m-.15 a1 l3}|Dire non {l-10}
*|La sieste filmée||{M} s’est endormi{e} pendant votre discours. La vidéo a déjà sa musique.|En plaisanter {a3 l4}|{Le} sermonner {l-9}|Raccourcir vos discours {a2}
*|Un anniversaire oublié||C’était l’anniversaire de {M} hier. Tout le palais y a pensé, sauf vous.|Un gâteau à minuit {l11}|Un message collectif {l3}|Faire comme si de rien n’était {l-7}
dip|Le mauvais drapeau|globe|{M} a accueilli une délégation devant le drapeau du pays voisin. L’orchestre a joué le bon hymne, mais trop tard.|Appeler pour s’excuser {r1 l3}|Offrir un dîner d’État {m-.03 r3}|Accuser le protocole {r-2 l6}
eco|La virgule||{M} a déplacé une virgule dans le budget. Une école a reçu dix fois trop d’argent, et a déjà acheté un planétarium.|Garder le planétarium {a4 m-.12 l6}|Tout reprendre {a-3 m.02}|Corriger discrètement {l3}
arm|Le char en panne||En plein défilé, un char est tombé en panne. {M} a poussé avec les soldats, en costume.|Applaudir {a3 l8}|Moderniser les chars {m-.25 pw.02 l5}|Annuler les défilés {a-1 m.03}
int|La rafle du dimanche|gyro|La police a démantelé un trafic. {M} veut montrer la saisie devant toutes les caméras.|Grande conférence de presse {a3 l7}|Rester discret {a1 l-3}|Détruire et féliciter les agents {a2 l3}
soc|Une infirmière au palais||{M} a invité une infirmière à la réunion du matin. Elle a parlé six minutes. Personne n’a regardé son téléphone.|Augmenter les soignants {m-.3 a6 l9}|Ouvrir des lits {m-.15 a3 l4}|La remercier, sans plus {a-2 l-7}`);
const DEMI={t:'La lettre de démission',x:'{M} pose une lettre sur votre bureau. « Je ne peux plus défendre ce que nous faisons. »',c:[['Accepter',{a:-2,vir:1}],['{Le} convaincre de rester',{l:28,m:-.03}],['Déchirer la lettre',{l:9,a:-1}]]};
const cherche=(S,si)=>{const m=S.p.m,l=Object.values(m).filter(Boolean);if(si==='*'||si==='2')return pick(l);return POSTES[si]?m[si]:l.find(q=>q.tr===si)};
function evMin(S){const p=S.p,bas=Object.values(p.m).find(m=>m.l<16&&m.tr!=='fidele');if(bas&&!(S.day-(p.dem??-999)<60)){p.dem=S.day;return poser(S,DEMI,bas)}
 const l=MEV.filter(e=>cherche(S,e.si)),v=p.mv??={},mi=Math.min(...l.map(e=>v[e.t]||0)),e=pick(l.filter(e=>(v[e.t]||0)===mi));v[e.t]=(v[e.t]||0)+1;const m=cherche(S,e.si),n=e.si==='2'?pick(Object.values(p.m).filter(q=>q!==m)):null;return poser(S,e,m,n)}
const poser=(S,e,m,n)=>{S.ev={mi:m.po,mi2:n?.po,d:e.d||'',t:e.t,x:dire(e.x,m,n),c:e.c.map(c=>[dire(c[0],m,n),c[1]])};return true};

/* ================= CAMPAGNE ================= */
/* caractère de l'adversaire : ce qui marche et ce qui rate dans un débat */
const STYLE={showman:['Bête de scène','Fait rire la salle. Déteste les chiffres précis.','chiffres','attaque'],prof:['Professeur','Des tableaux, des notes, zéro sourire. L’humour {le} désarme.','humour','chiffres'],ange:['Voix douce','Parle bas, écoute beaucoup. {Le} brusquer se retourne contre toi.','coeur','attaque'],fonceur:['Fonceur','Coupe la parole à tout le monde. Tiens-{lui} tête.','attaque','coeur']};
const SLOG=['Maintenant ou jamais','Un pays debout','Le changement, le vrai','Remettons de l’ordre','Demain nous appartient','La force tranquille du peuple','Plus jamais ça','Le courage d’abord'];
/* thèmes : note de ton bilan, de -1 à 1 */
const THEMES={eco:['Le niveau de vie',S=>(J.growth()-1.7)/2.5],impots:['Les impôts',S=>(66-S.tax.rev-S.tax.soc-S.tax.tva)/22],sante:['La santé',S=>(S.sp.sante-6)/3+(S.sites.hopital-5)/8],ecole:['L’école',S=>(S.sp.educ-4.5)/3+(S.sites.ecole-5)/8],secu:['La sécurité',S=>(S.sp.secu-2)/2+(niv(S.p.m.int)-2.5)/5],paix:['La paix',S=>S.wars.length?-.9:S.stat.paix?.7:.15],monde:['La place du pays',S=>(root.SUITE.amis(S,S.me)-55)/40]};
const bilanT=(S,k)=>clamp(THEMES[k][1](S),-1,1);
const soucis=S=>{const l=Object.keys(THEMES).map(k=>[k,Math.max(.25,1.15-bilanT(S,k))+(k==='eco'?.45:0)]),s=l.reduce((a,b)=>a+b[1],0);return l.map(([k,v])=>[k,Math.round(v/s*100)]).sort((a,b)=>b[1]-a[1])};
const DUREE=150,usure=S=>2.2+Math.min(4,(S.stat?.elec||0)*1.3),/* popularité, campagne et usure du pouvoir ; les extrêmes sont rares */intention=S=>50+31*Math.tanh(((S.app-50)*.5+(S.p?.c?.pts||0)-usure(S))/31);
function ouvrir(S){const p=etat(S),ex=p.ex.find(e=>e.tr==='ambitieux'||e.tr==='populaire'),a=ex&&R()<.6?{...ex,anc:1}:personne(S.me);p.c={a:{...a,st:pick(Object.keys(STYLE)),sl:pick(SLOG)},d:S.day,pts:ex===undefined?0:-1,pub:0,pr:[],h:[],n:S.day+rnd(22,32)|0};
 S.ev={ca:1,d:'foule',t:'La campagne commence',x:dire(a.anc?'{M}, qui était encore au gouvernement avec vous, se présente contre vous. Son slogan est déjà partout : « ':'{M} se présente contre vous. Son slogan est déjà sur tous les murs : « ',a)+p.c.a.sl+' ».',c:[['Entrer en campagne',{a:2}],['Saluer un adversaire de valeur',{a:1,r:1}],['Rester au travail',{g:.1}]]};poster(S,'campagne',{M:a.n},2);return true}
const CEV=lignes(`
|Le sandwich||{M} a mangé un sandwich géant devant les caméras, sans une tache. Dix millions de vues.|Faire mieux : deux sandwichs {i1.5}|Parler du prix du pain {i2 m-.05}|Laisser passer {i-1.5}
|Une vieille vidéo|colere|Une vidéo de vous à vingt ans, en train de danser très mal, vient de ressortir.|Refaire la danse en direct {i3 a2}|Demander son retrait {i-3 r-1}|Ne rien dire {i-1}
|Le mensonge||{M} annonce que vous voulez vendre le palais. C’est faux, mais c’est partout.|Démentir, preuves en main {i1.5}|Ouvrir le palais aux visiteurs {i2.5 m-.05}|Répondre par un autre mensonge {i2 a-5}
|La poignée de main|foule|Au marché, un homme refuse votre main. Les téléphones sont levés.|Lui demander pourquoi {i2.5}|Passer au suivant {i-1.5}|Lui offrir un café {i2 a1}
|L’appel du financier|nuit|Un milliardaire propose de payer toutes vos affiches. Il aimerait « juste un petit coup de main » ensuite.|Refuser {i1 a1}|Accepter {i4 a-5}|Rendre l’offre publique {i2.5 g-.1}
|La panne de micro|foule|En plein discours, le micro lâche. Six mille personnes vous regardent.|Descendre parler dans la foule {i3 a1}|Attendre le technicien {i-1}|Chanter l’hymne {i2.5}
|Le grand retournement||Un vieux ministre de votre camp rejoint {M}. « Par conviction », dit-il.|Lui souhaiter bonne chance {i1}|Raconter ses secrets {i1.5 a-3}|Recruter un proche de {M} {i2 m-.04}
|Le dernier sondage||Un institut vous donne perdant de dix points. Vos conseillers disent qu’il se trompe toujours.|Travailler deux fois plus {i2}|Commander un autre sondage {i.5 m-.03}|En rire à la télévision {i1.5 a1}`);
const evCamp=S=>{const p=S.p,c=p.c;let e;if(!c.deb&&S.elec-S.day<16){c.deb=-1;S.ev={ca:1,deb:1,t:'Le grand débat',d:'',x:dire('Tout le pays attend votre face-à-face avec {M}. C’est ce soir ou jamais.',c.a),c:[['Y aller',{}],['Refuser le débat',{i:-4.5}]]};return true}
 const v=p.cv??={},m=Math.min(...CEV.map(e=>v[e.t]||0));e=pick(CEV.filter(e=>(v[e.t]||0)===m));v[e.t]=(v[e.t]||0)+1;S.ev={ca:1,d:e.d,t:e.t,x:dire(e.x,c.a),c:e.c.map(q=>[dire(q[0],c.a),q[1]])};return true};
const ajoute=(S,v)=>{const c=S.p.c;if(c)c.pts=clamp(c.pts+v,-18,14)};
/* affiches et spots : chaque vague coûte plus cher et rapporte moins */
const prixPub=S=>S.gdp[S.me]*.0002*(1+(S.p.c?.pub||0)*.7);
function pub(){const S=J.S,c=S.p.c;if(!c)return'Pas de campagne en cours.';if(c.pub>=5)return'Les murs sont déjà pleins.';if(S.day-(c.pj??-9)<6)return'L’affichage est en cours.';const k=prixPub(S);if(S.cash<k)return'Trésor insuffisant.';S.cash-=k;const v=1.7/(1+c.pub*.4);c.pub++;c.pj=S.day;ajoute(S,v);return'Intentions de vote +'+J.fmt(v,1)+'.'}
/* meeting : lire l'humeur de la foule et trouver le bon ton, trois fois */
const HUME={fatigue:[['La foule bâille. Il fait nuit et tout le monde travaille demain.','Au fond, on commence à partir.','Les enfants dorment sur les épaules.'],'court'],colere:[['La foule gronde. Quelqu’un crie : « Et nos salaires ? »','Des sifflets montent du côté gauche.','Une banderole : « Assez de mots ».'],'promesse'],joie:[['La foule chante déjà votre nom.','Un tambour bat la mesure, tout le monde saute.','Les drapeaux tournent, les gens rient.'],'humour'],emue:[['Une vieille dame au premier rang essuie une larme.','Le silence est complet. On entend un drapeau claquer.','Un soldat en uniforme tient la photo d’un ami.'],'coeur']};
const TONS={court:['Faire court',['« Je serai bref : rentrez vous reposer, je m’occupe du reste. »','« Une phrase, et je vous laisse dormir : on y est presque. »','« Trois mots seulement : merci d’être là. »']],promesse:['Répondre franchement',['« Vos salaires, on en parle maintenant, et avec des dates. »','« Vous avez raison d’être en colère. Voilà ce qui change lundi. »','« Pas de grand mot : je signe demain matin. »']],humour:['Plaisanter',['« J’ai promis d’être drôle. C’est la seule promesse facile. »','« Mon adversaire a tout prévu, sauf vous ce soir ! »','« On m’entend au fond ? Tant mieux, là-bas ils me croient plus grand. »']],coeur:['Parler du fond du cœur',['« Je pense à ceux qui ne sont pas là ce soir. »','« Ma grand-mère disait : on juge un pays à ses anciens. »','« Je n’oublierai jamais vos visages. »']]};
const HR={bon:['La place explose.','Un tonnerre d’applaudissements.','On reprend votre phrase en chœur.'],moyen:['Quelques applaudissements polis.','Ça passe, sans plus.'],mauvais:['Un long silence gênant.','Des sifflets.','Quelqu’un tousse. Longtemps.']};
function meeting(theme){const S=J.S,c=S.p.c;if(!c)return'Pas de campagne en cours.';if(S.day-(c.me??-99)<14)return'La scène se démonte. Prochain meeting dans '+(14-S.day+c.me)+' jours.';const k=S.gdp[S.me]*.00005;if(S.cash<k)return'Trésor insuffisant.';S.cash-=k;c.me=S.day;c.th=theme;return''}
const tourM=()=>{const h=pick(Object.keys(HUME)),b=HUME[h][1],l=mele([b,...mele(Object.keys(TONS).filter(t=>t!==b)).slice(0,2)]);return{h,x:pick(HUME[h][0]),b,l:l.map(t=>[t,TONS[t][0],pick(TONS[t][1])])}};
function finMeeting(n){const S=J.S,c=S.p.c,s=soucis(S),q=s.find(x=>x[0]===c.th)?.[1]||10,b=bilanT(S,c.th),v=+((n-1)*1.15+b*1.3+(q-14)/14).toFixed(1);ajoute(S,v);(c.nb=(c.nb||0)+1);poster(S,v>1.5?'meetingB':'meetingM',{},1);I.news('Meeting : '+(v>=0?'+':'−')+J.fmt(Math.abs(v),1)+' point d’intentions de vote',v>=0?'ok':'bad');return v}
/* débat : quatre attaques, trois réponses */
const ATT={eco:'« Les gens comptent chaque pièce à la fin du mois. Vous, vous comptez quoi ? »',impots:'« Vous avez les mains dans toutes les poches du pays ! »',sante:'« On attend des heures aux urgences. Vous y êtes déjà allé{e}, au moins une fois ? »',ecole:'« Il pleut dans des salles de classe, et vous parlez d’avenir ? »',secu:'« Le soir, des parents ont peur pour leurs enfants. Que leur dites-vous ? »',paix:'« Nos soldats, nos voisins, nos morts : où est la paix que vous aviez promise ? »',monde:'« À l’étranger, on ne nous écoute plus. On nous supporte. »'};
const REP={chiffres:['Sortir les chiffres','« Regardons les chiffres, tous les chiffres. »'],humour:['Répondre avec humour','« Vous répétez cette phrase devant votre miroir, ou c’est de famille ? »'],coeur:['Raconter une rencontre','« Hier, une mère m’a pris la main. Voilà ce qu’elle m’a dit. »'],attaque:['Contre-attaquer','« Et vous, qu’avez-vous fait de votre vie, à part des affiches ? »']};
function debat(){const S=J.S,c=S.p.c;if(!c)return null;c.deb=1;const T=soucis(S).map(x=>x[0]).slice(0,5),sty=STYLE[c.a.st];return{a:c.a,n:0,s:0,q:mele(T).slice(0,4).map(k=>({k,t:THEMES[k][0],x:dire(ATT[k],{f:0}),b:bilanT(S,k),l:mele([sty[2],...mele(Object.keys(REP).filter(r=>r!==sty[2])).slice(0,2)])})),
 repondre(r){const q=this.q[this.n++];let v=r===sty[2]?1.5:r===sty[3]?-1.2:.1;if(r==='chiffres')v+=q.b*1.5;else v+=q.b*.4;v+=rnd(-.35,.35);v=clamp(v,-2,2.6);this.s+=v;return{v,t:v>1?pick(['La salle applaudit.','{M} cherche ses notes.','Bien envoyé.']):v>0?pick(['Réponse correcte.','Les journalistes hochent la tête.']):pick(['{M} sourit. Mauvais signe.','Un blanc de trois secondes.','La salle murmure.'])}},
 fin(){const v=+clamp(this.s*1.05,-6,7).toFixed(1);ajoute(S,v);I.news('Débat télévisé : '+(v>0?'tu as convaincu':'l’adversaire a convaincu'),v>0?'ok':'bad');if(v>1.5){S.p.st.deb=1;tenter(S)}poster(S,v>0?'debatB':'debatM',{M:c.a.n},2);return v}}}
/* promesses : elles rapportent tout de suite, et se vérifient deux ans après l'élection */
const PROM=[['impots','Baisser les impôts','impots',S=>S.tax.rev+S.tax.soc+S.tax.tva,(S,v)=>(v-(S.tax.rev+S.tax.soc+S.tax.tva))/6,'6 points d’impôts en moins'],['hop','Ouvrir trois hôpitaux','sante',S=>S.sites.hopital,(S,v)=>(S.sites.hopital-v)/3,'3 hôpitaux de plus'],['eco','Ouvrir trois écoles','ecole',S=>S.sites.ecole,(S,v)=>(S.sites.ecole-v)/3,'3 écoles de plus'],['emp','Créer des emplois','eco',S=>S.sites.usine,(S,v)=>(S.sites.usine-v)/3,'3 usines de plus'],['pol','Rendre les rues plus sûres','secu',S=>S.sp.secu,(S,v)=>(S.sp.secu-v)/1,'1 point de PIB en plus pour la sécurité'],['pai','Vivre en paix','paix',S=>0,S=>S.wars.length?0:1,'Aucune guerre à la date prévue'],['ami','Signer trois accords commerciaux','monde',S=>Object.values(S.dip).filter(d=>d.tra).length,(S,v)=>(Object.values(S.dip).filter(d=>d.tra).length-v)/3,'3 accords de plus'],['sci','Relancer la recherche','ecole',S=>S.tech.length,(S,v)=>(S.tech.length-v)/2,'2 recherches terminées'],['grd','Bâtir un grand projet','monde',S=>Object.values(S.p.gp).filter(g=>g.f).length,(S,v)=>Object.values(S.p.gp).filter(g=>g.f).length-v,'1 grand projet terminé'],['ene','Une énergie pour tous','eco',S=>S.sites.centrale,(S,v)=>(S.sites.centrale-v)/3,'3 centrales de plus']];
const promD=id=>PROM.find(p=>p[0]===id),avanceP=(S,p)=>clamp(promD(p.id)[4](S,p.v),0,1);
function promettre(id){const S=J.S,c=S.p.c;if(!c)return'Pas de campagne en cours.';if(c.pr.some(p=>p.id===id))return'Déjà promis.';if(c.pr.length>=3)return'Trois promesses maximum, sinon plus personne n’y croit.';if(S.p.pr.some(p=>p.id===id))return'Tiens d’abord la promesse d’avant.';const d=promD(id),q=soucis(S).find(x=>x[0]===d[2])[1],v=+(1.2+q/12).toFixed(1);c.pr.push({id,v:0});ajoute(S,v);poster(S,'promesse',{Q:d[1].toLowerCase()},1);return'Intentions de vote +'+J.fmt(v,1)+'.'}
/* le soir du vote */
function vote(S){const p=S.p;if(!p)return null;const c=p.c,s=clamp(intention(S)+rnd(-1.3,1.3),8,92),win=s>=50;if(win&&c){for(const q of c.pr)p.pr.push({id:q.id,v:promD(q.id)[3](S),fin:S.day+730});poster(S,'elu',{},3)}p.c=null;return{win,score:win?Math.max(50.1,s):Math.min(49.8,s),a:c?.a,n:c?.nb||0}}

/* ================= COMPLOTS ================= */
const CPL={coup:['Le coup de force','Des officiers préparent quelque chose. Ils ont compté les gardes du palais.'],vol:['Les caisses de l’État','Quelqu’un vide un compte secret du Trésor, un peu chaque nuit.'],fuite:['Les dossiers volés','Des dossiers secrets ont disparu d’un coffre du palais. La serrure est intacte.'],cortege:['La route du cortège','Quelqu’un a donné le trajet de votre voiture à des inconnus.']};
/* indices : ce qu'on sait des suspects, ce que la police trouve */
const IND={main:['Main gauche','Main droite','Le mot a été écrit de la main gauche.','Le mot a été écrit de la main droite.'],auto:['Voiture noire','Voiture blanche','Une voiture noire attendait devant la grille.','Une voiture blanche attendait devant la grille.'],bois:['Boit du thé','Boit du café','Sur la table du rendez-vous : une tasse de thé, encore tiède.','Sur la table du rendez-vous : trois cafés vides.'],taille:['Grande taille','Petite taille','La caméra montre une grande silhouette.','La caméra montre une petite silhouette.'],chien:['A un chien','A un chat','Des poils de chien sur le dossier.','Des poils de chat sur le dossier.'],nuit:['Couche-tard','Lève-tôt','Les messages partent toujours après minuit.','Les messages partent toujours avant l’aube.']};
const ROLES=['Général à la retraite','Homme d’affaires|Femme d’affaires','Chef de la garde|Cheffe de la garde','Propriétaire d’un journal','Ancien conseiller|Ancienne conseillère','Chef de l’opposition|Cheffe de l’opposition','Ambassadeur rappelé|Ambassadrice rappelée','Secrétaire du palais'];
const METH={ecoute:['Écoutes','Rapide, un peu chère',7,.00012],filature:['Filature','Lente et discrète',11,.00004],fouille:['Fouille','Très sûre, mais ça se voit',9,.00006]};
function complot(S){const p=S.p,ms=Object.values(p.m).filter(m=>m.tr!=='fidele').sort((a,b)=>a.l-b.l),k=Object.keys(IND),t=S.app<48&&R()<.4?'coup':pick(['vol','fuite','cortege']);
 const s=[...ms.slice(0,2).map(m=>({n:m.n,f:m.f,s:m.s,te:m.te,ro:'Ministre '+POSTES[m.po][2],po:m.po,l:m.l}))],ro=mele(ROLES);while(s.length<5){const q=personne(S.me),r=ro.pop().split('|');s.push({n:q.n,f:q.f,s:q.s,te:q.te,ro:r[q.f&&r[1]?1:0],l:40})}
 /* tous différents : au moins deux indices séparent chaque suspect du coupable */
 let c=0;{const w=s.map(x=>120-x.l);let z=R()*w.reduce((a,b)=>a+b,0);c=w.findIndex(v=>(z-=v)<0);if(c<0)c=0}
 for(let e=0;e<60;e++){for(const x of s)x.i=k.map(()=>R()<.5?0:1);if(s.every((x,j)=>j===c||x.i.filter((v,q)=>v!==s[c].i[q]).length>=2)&&s.filter((x,j)=>j!==c&&x.i[0]===s[c].i[0]&&x.i[1]===s[c].i[1]).length<=2)break}
 const o=mele(s.map((x,j)=>j));p.co={t,s:o.map(j=>s[j]),c:o.indexOf(c),tr:[],ord:mele(k),fin:S.day+78,ec:[]};
 S.ev={cx:1,d:'nuit',t:'Une lettre sans signature',x:CPL[t][1]+' La lettre donne cinq noms, et un délai : moins de trois mois.',c:[['Ouvrir une enquête secrète',{}],['Tout rendre public',{a:2,r:-1}],['Brûler la lettre',{a:-1}]]};return true}
const vitE=S=>1+(niv(S.p.m.int)-2.5)*.16;
function enqueter(m){const S=J.S,q=S.p.co,d=METH[m],c=S.gdp[S.me]*d[3];if(!q)return'Aucune enquête en cours.';if(q.en)return'Les agents sont déjà sur une piste.';if(q.tr.length>=Object.keys(IND).length)return'Tous les indices sont réunis. À toi de trancher.';if(S.cash<c)return'Trésor insuffisant.';S.cash-=c;const T=Math.max(3,Math.round(d[2]/vitE(S)));q.en={m,t:T,T};if(m==='fouille')I.eff({a:-.8});return''}
const ecarter=i=>{const q=J.S.p.co;q.ec=q.ec.includes(i)?q.ec.filter(x=>x!==i):[...q.ec,i]};
function accuser(i){const S=J.S,p=S.p,q=p.co,x=q?.s[i];if(!x)return;const m=x.po&&p.m[x.po]?.n===x.n?p.m[x.po]:null;
 if(i===q.c){p.co=null;p.con=S.day+rnd(230,340)|0;p.st.cpl=(p.st.cpl||0)+1;if(m){m.l=0;p.m[x.po]=null;interim(S,x.po)}I.news('Complot déjoué : '+CPL[q.t][0].toLowerCase(),'ok');poster(S,'complotB',{},2);tenter(S);S.ev={cx:1,d:'gyro',t:'La bonne personne',x:dire('{M} a tout avoué avant le deuxième café. Le palais respire. Que fait-on maintenant ?',x),c:[['Un procès public',{a:7,r:2}],['Le silence, et l’exil',{a:3,g:.2}],['Le pardon',{a:4,r:4}]]};I.emit('event');return}
 q.fin-=16;I.eff({a:-5});q.ec=[...new Set([...q.ec,i])];if(m)m.l=clamp(m.l-30,0,100);I.news(dire('{M} est innocent{e}. Tout le pays l’a su.',x),'bad');poster(S,'complotM',{M:x.n},1);return dire('{M} n’y est pour rien. Popularité −3, et le temps presse.',x)}
function finComplot(S){const p=S.p,q=p.co,x=q.s[q.c];p.co=null;p.con=S.day+rnd(230,340)|0;poster(S,'crise',{},2);const m=x.po&&p.m[x.po]?.n===x.n;if(m){p.m[x.po]=null;interim(S,x.po)}
 if(q.t==='coup'){const f=S.app+p.m.arm.l*.6+(p.m.arm.tr==='fidele'?18:0)+rnd(-14,14);if(f<46){S.over={t:'Renversé',x:dire('À l’aube, les chars étaient autour du palais. {M} a lu un communiqué à votre place.',x)};I.emit('over');return false}S.ev={cx:1,d:'colere',t:'La nuit des chars',x:dire('Les blindés de {M} sont arrivés jusqu’aux grilles. L’armée a refusé de les suivre, et le peuple est descendu dans la rue.',x),c:[['Parler depuis le balcon',{a:8,g:-.8}],['Arrêter tous les officiers',{a:-3,pw:-.06}],['Pardonner aux soldats',{a:3,pw:-.01,r:2}]]};return true}
 const T={vol:['Le compte est vide','{M} est parti{e} cette nuit avec une valise et un très bon avocat.',[['Lancer un mandat international',{m:-.8,a:-2,r:1}],['Tout dire au pays',{m:-.9,a:2}],['Accuser une panne',{m:-.9,a:-7}]]],fuite:['Tout est en ligne','{M} a publié vos dossiers. Le monde entier lit vos notes sur les autres chefs d’État. Certaines sont drôles.',[['S’excuser auprès de chacun',{r:-4,a:1}],['Assumer chaque mot',{r:-9,a:5}],['Parler de faux',{r:-6,a:-5}]]],cortege:['La voiture vide','Une explosion a soufflé votre voiture sur la route du palais. Elle était vide : vous aviez choisi de marcher. {M} a disparu.',[['Finir le trajet à pied',{a:9}],['Doubler la garde',{a:2,m:-.12}],['Fermer les frontières trois jours',{a:-3,g:-.3}]]]}[q.t];
 S.ev={cx:1,d:q.t==='cortege'?'gyro':'nuit',t:T[0],x:dire(T[1],x),c:T[2]};return true}

/* ================= GRANDS PROJETS ================= */
/* coût total en % du PIB, durée en jours, effets à la fin (e) et pour toujours (b) */
const GP=[
{id:'musee',n:'La pyramide de verre',x:'Un musée géant sous une pyramide de lumière.',c:.35,j:120,e:{a:4,r:4},b:{a:1.2},et:['Fouilles','Charpente','Verre','Œuvres']},
{id:'serre',n:'Les jardins sous verre',x:'Trois dômes, dix mille espèces, un air de futur.',c:.42,j:140,e:{a:5,r:2},b:{a:1.6,g:.05},et:['Terrassement','Arches','Vitrage','Plantation']},
{id:'stade',n:'Le grand stade',x:'Quatre-vingt mille places. À la fin, la Coupe du monde.',c:.6,j:170,e:{a:5,g:.3,r:3},b:{a:1.4,g:.08},et:['Fondations','Tribunes','Toiture','Pelouse']},
{id:'eolien',n:'Le parc en mer',x:'Vingt-quatre éoliennes géantes au large.',c:.7,j:180,e:{a:3,r:3},b:{g:.18,en:16},et:['Relevés en mer','Fondations','Mâts','Raccordement']},
{id:'tour',n:'La tour des nuages',x:'Le plus haut toit du continent. Vertige garanti.',c:.85,j:210,e:{a:4,r:4},b:{g:.22,a:.6},et:['Fondations','Noyau','Étages','Flèche']},
{id:'tgv',n:'Le train sur la mer',x:'Un viaduc de verre et d’acier le long de la côte, à 380 km/h.',c:1.15,j:240,e:{a:6,g:.4},b:{g:.3,a:1},et:['Tracé','Piliers','Voies','Premier train']},
{id:'cite',n:'La cité sur l’eau',x:'Une ville neuve posée sur la mer, reliée par un pont.',c:1.9,j:330,e:{a:6,g:.6,r:5},b:{g:.45,a:1.2},et:['Île artificielle','Pont','Tours','Lumières']},
{id:'lune',n:'La mission Lune',x:'Une fusée, un équipage, et ton drapeau là-haut.',c:1.6,j:300,e:{a:10,r:10,g:.3},b:{a:2,g:.15},et:['Équipage','Fusée','Vol d’essai','Alunissage']}];
const gp=id=>GP.find(g=>g.id===id),coutE=(S,g)=>S.gdp[S.me]*g.c/400,enCours=S=>GP.filter(g=>S.p?.gp[g.id]&&!S.p.gp[g.id].f);
function lancer(id){const S=J.S,p=etat(S),g=gp(id);if(p.gp[id])return'Déjà lancé.';if(enCours(S).length>=2)return'Deux grands projets à la fois, pas plus.';const c=coutE(S,g);if(S.cash<c)return'Il faut '+J.argent(c)+' pour la première étape.';S.cash-=c;p.gp[id]={e:0,t:Math.round(g.j/4),d:S.day};I.eff({a:1.5});I.news('Grand projet lancé : '+g.n.toLowerCase(),'ok');poster(S,'projet',{Q:g.n},1);I.emit('gp',{id});return''}
const PEV=lignes(`
|Des ossements sous les pelleteuses|chantier|Sur le chantier « {Q} », on a trouvé un squelette de dinosaure. Il sourit.|L’exposer sur place {a4 j12 m-.03}|Le confier au musée {a2 j4}|Continuer à creuser {a-4}
|Le vertige des chiffres|chantier|Le chantier « {Q} » coûte déjà plus cher que prévu. Le comptable a demandé à s’asseoir.|Payer {m-.18 a-1}|Chercher un sponsor {m.05 a-3}|Ralentir {j18}
|Les ouvriers posent leurs casques|foule|Sur le chantier « {Q} », les ouvriers demandent une prime et des repas chauds.|Accepter {m-.1 a3}|Manger avec eux {a4 j3}|Refuser {a-4 j15}
|L’architecte change d’avis||L’architecte de « {Q} » a rêvé d’une autre forme cette nuit. Les plans sont déjà refaits.|Garder la première idée {}|Tenter la nouvelle {j14 m-.08 a4}|Demander aux enfants des écoles {a3 j6}
|Une visite surprise|fete|Une classe entière visite « {Q} ». Une petite fille demande si elle pourra y travailler un jour.|Lui donner un casque {a4}|Ouvrir le chantier aux écoles {a5 j8}|Continuer la visite {a1}`);
function finGP(S,g){const q=S.p.gp[g.id];q.f=S.day;I.eff(g.e);S.p.st.gp=(S.p.st.gp||0)+1;I.news('Inauguration : '+g.n.toLowerCase(),'ok');poster(S,'inaugure',{Q:g.n},3);tenter(S);const L=g.id==='lune',C=g.id==='stade';
 S.ev={gp:g.id,d:'gp:'+g.id,t:L?'Un pas dans la poussière':C?'Coup d’envoi':g.n,x:L?'La radio grésille, puis une voix : « On y est. » Votre drapeau est planté sur la Lune, et la Terre se lève derrière.':C?'Quatre-vingt mille personnes, et le monde entier derrière son écran. La Coupe du monde commence ici ce soir.':'Le ruban est coupé. Des familles attendent depuis l’aube pour entrer. Quel nom lui donner ?',c:L?[['Parler à l’équipage',{a:3}],['Dédier l’exploit aux enfants',{a:4,r:2}],['Le silence, et regarder',{r:3}]]:C?[['Donner le coup d’envoi',{a:3}],['Inviter le pays rival',{r:4,t:-10}],['Offrir les places aux écoles',{a:5,m:-.02}]]:[['Celui d’une héroïne oubliée',{a:3}],['Le vôtre',{a:-3}],['Laisser le peuple voter',{a:4}]]};return true}

/* ================= OPÉRATIONS DE GUERRE ================= */
/* objectifs, tous militaires : effet une fois pris */
const OBJ={ligne:['Ligne de front','Ouvre la route'],base:['Base aérienne','L’ennemi ne vole plus'],depot:['Dépôt de munitions','L’ennemi s’affaiblit chaque jour'],port:['Port militaire','Ses renforts n’arrivent plus'],radar:['Station radar','Tes frappes touchent mieux'],qg:['Centre de commandement','Porte le coup décisif']};
const OPS={sol:['Assaut des blindés','bli',6,'Prend l’objectif','chars'],air:['Frappe aérienne','avi',3,'Affaiblit la défense','avions'],mer:['Débarquement','nav',7,'Seulement sur un port','navires'],dro:['Essaim de drones','dro',2,'Discret et rapide','drones']};
function carte(S,w,cote){if(w.z)return w.z;const l=['ligne','base','depot',cote?'port':'radar','qg'];w.z=l.map(k=>({k,d:k==='qg'?88:k==='ligne'?46:58+R()*14|0,m:0}));w.ops=[];return w.z}
const ouvert=(w,i)=>{const z=w.z[i];if(z.m)return true;if(z.k==='ligne')return true;if(z.k==='qg')return w.z.filter(q=>q.m).length>=3;return w.z[0].m||z.k==='port'||z.k==='base'||z.k==='radar'};
/* chances d'un assaut : matériel engagé contre défense de la zone */
const chance=(S,w,i,o)=>{const z=w.z[i],r=J.power(S.me)/Math.max(.1,w.en),u=S.units[OPS[o][1]]||0,q=clamp(u*{bli:.5,avi:1,nav:3,dro:.2}[OPS[o][1]]/Math.max(1,J.power(S.me)*.09),.25,1.25),rad=w.z.some(a=>a.k==='radar'&&a.m)?8:0;return clamp(Math.round((o==='air'||o==='dro'?66:50)+Math.log(r)*17+(q-1)*22-(z.d-55)*.7+rad+(o==='mer'?6:0)+(niv(S.p.m.arm)-2.5)*3),6,94)};
function operer(i,zi,o){const S=J.S,w=S.wars.find(w=>w.i===i),z=w?.z?.[zi],d=OPS[o];if(!z)return'Aucune guerre avec ce pays.';if(w.go>0)return'Les troupes sont en route.';if(z.m)return'Cet objectif est déjà à toi.';if(o==='mer'&&z.k!=='port')return'Il faut un port pour débarquer.';if((o==='sol'||o==='mer')&&!ouvert(w,zi))return z.k==='qg'?'Prends d’abord trois objectifs.':'Prends d’abord la ligne de front.';if(w.ops.filter(q=>q.moi).length>=2)return'Deux opérations à la fois, pas plus.';if((S.units[d[1]]||0)<1)return'Tu n’as pas '+(/^[aeiouhé]/i.test(d[4])?'d’':'de ')+d[4]+'.';
 w.ops.push({moi:1,o,z:zi,t:d[2],T:d[2],c:chance(S,w,zi,o),id:R()*1e9|0});I.emit('opgo',{w,o,z:zi});return''}
function opGuerre(S){for(const w of S.wars){if(!w.z||w.go>0)continue;const E=w.en/Math.max(.1,w.e0);
 if(w.z.some(z=>z.k==='depot'&&z.m))w.en*=w.k?.9995:.9965;
 /* l'ennemi contre-attaque : il vise un objectif perdu ou ta ligne */
 if(!w.ops.some(q=>!q.moi)&&w.d>8&&R()<(w.k?.018:.06)*(.5+E)){const pr=w.z.map((z,i)=>z.m?i:-1).filter(i=>i>=0),vol=!w.z.some(z=>z.k==='base'&&z.m),o=vol&&R()<.5?'air':'sol';w.ops.push({o,z:pr.length?pick(pr):0,t:o==='air'?4:7,T:o==='air'?4:7,c:clamp(Math.round(44+Math.log(w.en/J.power(S.me))*16),10,80),id:R()*1e9|0});I.emit('opennemi',{w,op:w.ops.at(-1)})}
 for(const q of [...w.ops]){if(--q.t>0)continue;w.ops.splice(w.ops.indexOf(q),1);const z=w.z[q.z],n=OBJ[z.k][0].toLowerCase(),u=OPS[q.o][1],ok=R()*100<q.c;
  if(q.moi){const per=(k,v)=>{const l=S.units[k]*v;S.units[k]=Math.max(0,+(S.units[k]-l).toFixed(k==='inf'?2:1))};
   if(q.o==='air'||q.o==='dro'){if(ok){const v=q.o==='air'?rnd(20,30):rnd(11,18);z.d=Math.max(8,z.d-v|0);w.en*=.985;w.front=clamp(w.front+(w.k?.8:1.6),0,99.5);I.news('Frappe réussie : '+n,'ok')}else{per(u,.03);I.news('Frappe manquée : '+n,'bad')}}
   else if(ok){z.m=1;z.d=45;per(u,.02);per('inf',.006);w.front=clamp(w.front+({ligne:9,qg:26}[z.k]||11)*(w.k?.55:1),0,99.9);if(z.k==='port')w.en*=.93;I.eff({a:1});I.news('Objectif pris : '+n,'ok');poster(S,'guerreB',{},1)}
   else{per(u,.07);per('inf',.015);z.d=Math.max(12,z.d-9);w.front=clamp(w.front-3*(w.k?.5:1),1,100);I.eff({a:-.8});I.news('Assaut repoussé : '+n,'bad')}}
  else if(ok){if(z.m){z.m=0;z.d=52;I.news('Objectif perdu : '+n,'bad')}else I.news('L’ennemi avance sur le front','bad');w.front=clamp(w.front-(q.o==='air'?3:6)*(w.k?.5:1),.5,100)}else{w.en*=.985;I.news('Contre-attaque repoussée','ok')}
  I.emit('opfin',{w,op:q,ok})}}}
/* faire décoller les avions contre une attaque en cours */
function intercepter(i,id){const S=J.S,w=S.wars.find(w=>w.i===i),q=w?.ops.find(o=>o.id===id);if(!q||q.moi)return'Trop tard.';if(q.int)return'Tes avions sont déjà en l’air.';if((S.units.avi||0)<1&&(S.units.dro||0)<1)return'Ni avions, ni drones pour intercepter.';q.int=1;const v=rnd(18,34)|0;q.c=Math.max(3,q.c-v);S.units.avi=Math.max(0,+(S.units.avi*.99).toFixed(1));I.emit('opint',{w,op:q});return'Réussite ennemie −'+v+' %.'}

/* ================= RÉSEAUX ================= */
const METIER='boulanger|boulangère,chauffeur de taxi,prof de maths,infirmier|infirmière,étudiant|étudiante,pêcheur|pêcheuse,coiffeur|coiffeuse,retraité|retraitée,agriculteur|agricultrice,gardien de but|gardienne de but,maçon|maçonne,vendeur de glaces|vendeuse de glaces,facteur|factrice,poète du dimanche,mécanicien|mécanicienne,gamer professionnel|gameuse professionnelle,grand-père|grand-mère,pompier|pompière,plombier|plombière,astronome amateur'.split(',');
/* sujet : messages. {P} pays, {C} capitale, {Q} objet, {M} personne */
const FIL={
debut:['Nouvelle tête au palais. J’ai mis la photo sur mon frigo. Mon frère l’a enlevée.','Bon courage à {P} et à sa nouvelle présidence. Première demande : le banc devant chez moi.','Je n’ai pas voté pour, mais je regarde. On ne sait jamais, ça peut être bien.','À {C}, tout le monde a un conseil à donner au palais. Moi j’en ai douze.'],
loi:['« {Q} ». Bon. Je relis demain, à jeun.','Le parlement a voté « {Q} ». Mon oncle a déjà un avis. Et un deuxième.','{Q} : enfin ! J’attendais ça depuis que j’ai des dents.','{Q}, et concrètement je fais quoi lundi matin ?','Mon chat a dormi sur le journal, pile sur l’article « {Q} ». Il est contre.','J’ai expliqué « {Q} » à ma grand-mère. C’est elle qui a fini par me l’expliquer.','{Q} : quelqu’un a un résumé de moins de 200 pages ?','On vote « {Q} » et moi j’ai toujours pas retrouvé ma deuxième chaussette.'],
impot:['Ma fiche de paie et moi, on ne se parle plus.','Les impôts bougent encore. Mon portefeuille a demandé l’asile.','Je veux bien payer, mais qu’on répare le trou devant chez moi. Il a trois ans. Il s’appelle Bernard.','Le caissier m’a dit le prix. J’ai ri. Il ne plaisantait pas.'],
baisse:['Des impôts en moins ? Je garde ce message en photo, au cas où.','Il me reste de l’argent le 20 du mois. Je crois à une erreur.'],
guerre:['Mon frère est parti ce matin avec son sac. Rentre vite, idiot.','On a tous arrêté de parler dans le bus quand la radio a dit le mot « guerre ».','La nuit, on écoute les avions. On ne dort pas, on compte.','Je ne suis pas général, mais la paix, ça se tente aussi.'],
guerreB:['Le front avance. À la boulangerie, on parle bas mais on sourit.','Bonne nouvelle du front ce matin. J’ai appelé ma mère. Elle a pleuré, puis elle m’a grondé.'],
paix:['LA PAIX. Je klaxonne depuis dix minutes et personne ne m’en veut.','Mon fils rentre dimanche. Je fais trop à manger, exprès.','Le voisin a sorti son accordéon. Même mal joué, c’est beau.'],
penurie:['Rayon vide. J’ai acheté des bougies et un ananas. On verra.','Coupure de courant : on a joué aux cartes. J’ai perdu, mais on a ri.','La file d’attente fait le tour du pâté de maisons. J’y ai trouvé un mari.'],
haut:['Je critique tout, d’habitude. Là, je cherche.','Ça va bien en ce moment, non ? J’ai peur de porter malheur.','Même mon beau-père dit du bien du palais. Appelez un médecin.','Je suis passé devant le palais, j’ai dit merci au portail. Le garde a répondu.'],
bas:['Dans mon immeuble, on n’est d’accord sur rien, sauf sur le gouvernement.','J’ai écrit au palais. On m’a répondu avec une brochure sur le tri.','Le pays va mal, et en plus il pleut.','Si quelqu’un trouve la solution, qu’il la glisse sous la porte du palais.'],
moyen:['Il paraît qu’on a un nouveau rond-point. Je prends la voiture exprès.','Lever de soleil sur {C} ce matin. Personne pour le taxer, pour l’instant.','Question sérieuse : qui nourrit les canards du bassin du palais ?','J’ai croisé un ministre au supermarché. Il hésitait entre deux yaourts depuis dix minutes.','Mon fils veut devenir président. Je lui ai dit : commence par ta chambre.','Aujourd’hui tout fonctionnait à {C}. Je n’ai pas aimé, c’était suspect.','Trois heures de réunion pour choisir la couleur des bancs publics. Ils seront gris.','Le facteur connaît mieux le pays que la télévision.'],
ministre:['{M} au gouvernement ? On était dans la même classe ! Je lui dois encore une gomme.','Nouveau visage : {M}. Belle coiffure. Pour le reste, on verra.','{M} entre au gouvernement. Ma mère demande si le poste est bien payé.'],
campagne:['{M} se présente. Les affiches sont collées de travers, j’y vois un symbole.','La campagne commence. J’ai débranché ma sonnette.','Mon père a déjà choisi son camp, et la télécommande.'],
meetingB:['J’étais au meeting. J’ai perdu ma voix et mon écharpe. Aucun regret.','Ce discours ! Même le vendeur de saucisses a arrêté de servir.'],
meetingM:['Le meeting était long. J’ai eu le temps de lire toute l’étiquette de ma bouteille.','J’ai applaudi au mauvais moment. Tout le monde m’a suivi, c’était gênant.'],
debatB:['Ce débat ! Mon voisin et moi, on a crié à travers le mur. Même équipe.','{M} cherchait ses mots. J’ai failli lui en prêter.'],
debatM:['{M} a gagné ce débat, et pourtant j’étais dans l’autre camp.','J’ai regardé le débat entre mes doigts.'],
promesse:['« {Q} » : c’est noté. Au feutre. Sur le frigo.','Promesse du jour : {q}. Je mets un réveil dans deux ans.'],
tenue:['Promesse tenue : {q}. J’efface le frigo. Je suis ému.','Ils avaient promis, ils l’ont fait. Je ne sais plus comment râler.'],
trahie:['« {Q} », c’était pour quand, déjà ? Mon frigo se souvient, lui.','Promesse non tenue. Je garde l’affiche, elle fait un très bon cerf-volant.'],
elu:['Réélection ! Ma rue klaxonne. Ma fille de deux ans aussi.','Quatre ans de plus. J’ouvre la bonne bouteille. Enfin, la moins mauvaise.','Mon candidat a perdu. J’ai quand même dansé, l’orchestre était bon.'],
complotB:['Un complot au palais, et ils l’ont trouvé avec des poils de chien. J’adore ce pays.','Mieux que toutes les séries de l’année.'],
complotM:['On a accusé {M} pour rien ? J’espère qu’on lui a au moins envoyé des fleurs.','Le palais cherche un traître et trouve un innocent. Au suivant.'],
crise:['Nuit bizarre à {C}. Prenez soin de vos voisins.','J’ai fait du café pour toute la cage d’escalier. On attend les nouvelles ensemble.'],
projet:['« {Q} », sérieusement ? Je suis contre, et je veux absolument visiter.','Un chantier géant à {C}. Mon petit frère a déjà mis son casque.'],
inaugure:['« {Q} » est ouvert ! J’ai pleuré devant un bâtiment. Première fois.','J’ai fait quatre heures de route pour voir « {Q} ». J’y retourne demain.','Photo floue de « {Q} » : je tremblais.'],
science:['On a trouvé ça chez nous ! « {Q} » ! Mon prof de physique danse sur la table.','« {Q} » : je n’ai rien compris, mais je suis fier.'],
rival:['Le pays d’à côté nous regarde de travers. On a mis nos lunettes de soleil.','Un rival ? Parfait, ma tante cherchait justement quelqu’un à détester.']};
const TAGS={debut:'NouveauMandat',loi:'LaLoi',impot:'MesImpôts',baisse:'MerciLePalais',guerre:'LaPaixVite',guerreB:'OnTientBon',paix:'Paix',penurie:'RayonsVides',haut:'ÇaVaBien',bas:'RasLeBol',moyen:'VieDeQuartier',ministre:'Remaniement',campagne:'Campagne',meetingB:'LeMeeting',meetingM:'LeMeeting',debatB:'LeDébat',debatM:'LeDébat',promesse:'PromisJuré',tenue:'ParoleTenue',trahie:'PromessesPromesses',elu:'QuatreAnsDePlus',complotB:'LaTaupe',complotM:'LaTaupe',crise:'RestezChezVous',projet:'LeGrandChantier',inaugure:'JyÉtais',science:'CocoricoScience',rival:'LeRival'};
const ton=k=>/^(baisse|guerreB|paix|haut|meetingB|debatB|tenue|elu|complotB|inaugure|science)$/.test(k)?1:/^(impot|guerre|penurie|bas|meetingM|debatM|trahie|complotM|crise)$/.test(k)?-1:0;
function poster(S,k,v={},n=1){const p=S.p;if(!p||!FIL[k])return;const w=p.fv;while(n--){const m=Math.min(...FIL[k].map((_,i)=>w[k+i]||0)),l=FIL[k].map((_,i)=>i).filter(i=>(w[k+i]||0)===m),i=pick(l);w[k+i]=m+1;const q=personne(S.me),r=pick(METIER).split('|'),Q=v.Q||'';p.f.unshift({d:S.day,k,a:q.p,f:q.f,s:q.s,te:q.te,j:r[q.f&&r[1]?1:0],t:FIL[k][i].replace(/\{P\}/g,P[S.me].n).replace(/\{C\}/g,P[S.me].cap).replace(/\{M\}/g,v.M||'').replace(/\{Q\}/g,Q[0]?.toUpperCase()+Q.slice(1)).replace(/\{q\}/g,Q.toLowerCase()),l:Math.round(Math.exp(rnd(3,11))),v:0})}if(p.f.length>40)p.f.length=40;p.fn=(p.fn||0)+1}
const tendance=S=>{const f=S.p.f.filter(m=>S.day-m.d<45&&!m.moi),o={};for(const m of f)o[TAGS[m.k]]=(o[TAGS[m.k]]||0)+m.l;return Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,3)};
const humeurF=S=>{const f=S.p.f.filter(m=>!m.moi).slice(0,14);return clamp(50+f.reduce((s,m)=>s+ton(m.k),0)*4.5+(S.app-50)*.7,3,97)};
/* répondre à un message : l'humour marche si le peuple t'aime, le sérieux s'il est en colère */
const RP={rire:['Avec humour',['« Le palais confirme : c’est aussi l’avis du chat. »','« Bien vu. On vous embauche ? »','« Transmis au ministre concerné, qui rit jaune. »']],vrai:['Sérieusement',['« Merci. Votre message est sur mon bureau, et j’y réponds lundi. »','« Vous avez raison de le dire. On corrige. »','« Je vous appelle demain, vraiment. »']]};
function repondreF(i,t){const S=J.S,p=S.p,m=p.f[i];if(!m||m.r||m.moi)return'';if(S.day-(p.rj??-9)<4)return'Ton équipe refuse que tu répondes à tout. Attends quelques jours.';p.rj=S.day;m.r=pick(RP[t][1]);const s=ton(m.k),c=t==='rire'?(s<0?.32:.45+S.app/250):(s<0?.75:.55),ok=R()<c,v=ok?rnd(.8,2.2):-rnd(.6,1.6);m.rv=v;m.l=Math.round(m.l*(ok?6:3)+900);I.eff({a:v});return ok?'La réponse fait le tour du pays. Popularité +'+J.fmt(v*.6,1)+'.':'La réponse passe mal. Popularité −'+J.fmt(-v*.6,1)+'.'}
/* publier soi-même */
const PUB={chat:['Une photo du chat du palais','Le vrai chef ici, c’est lui.',.82,1.4,-.8],selfie:['Un selfie sur un chantier','Casque trop petit, moral au plus haut.',.6,2.2,-1.6],cuisine:['Ta recette du dimanche','Le secret : trop d’ail. Toujours trop d’ail.',.7,1.8,-1.2],danse:['Une vidéo de danse','On m’a dit de ne pas la publier.',.45,4,-3.2],merci:['Un merci aux soignants','Vous tenez le pays debout. Merci.',.86,1.6,-.6]};
function publier(k){const S=J.S,p=S.p,d=PUB[k];if(S.day-(p.pj??-99)<16)return'Prochaine publication dans '+(16-S.day+p.pj)+' jours.';p.pj=S.day;const u=p.pv??={},n=u[k]||0;u[k]=n+1;const ok=R()<d[2]-n*.12,v=ok?d[3]:d[4];I.eff({a:v});p.f.unshift({d:S.day,moi:1,k:'moyen',t:d[1],l:Math.round(Math.exp(ok?rnd(12,14.5):rnd(7,9))),rv:v});return(ok?'Ça devient viral. Popularité +':'Gros malaise. Popularité −')+J.fmt(Math.abs(v)*.6,1)+'.'}

/* ================= JOURNAL TÉLÉVISÉ ================= */
/* nouvelle du moteur → titre du bandeau, phrases du présentateur, image */
const JT=[
[/^Loi adoptée : (.+)/,'Le parlement a voté',['C’est voté. La loi « {1} » est adoptée, au bout d’une nuit où plusieurs députés ont dormi, mais pas en même temps.','La loi « {1} » est passée. Ses partisans parlent d’un grand jour, ses adversaires d’un jour, tout court.'],'bureau'],
[/^Loi abrogée : (.+)/,'Une loi disparaît',['Marche arrière : la loi « {1} » est supprimée. Les panneaux, eux, resteront quelques années.'],'bureau'],
[/^Chantier terminé : (.+)/,'Un chantier livré',['Encore un chantier terminé : {1}. Le ruban a résisté trente secondes aux ciseaux du palais.','Le pays construit toujours. Livraison du jour : {1}.','Ça construit. Dernière ouverture en date : {1}.'],'industrie'],
[/^Recherche terminée : (.+)/,'Percée scientifique',['Percée majeure dans nos laboratoires : {1}. Nous avons demandé une explication simple. Elle a duré quarante minutes.'],'science'],
[/^Guerre déclarée : (.+)/,'La guerre',['Le pays est en guerre contre : {1}. Les premières colonnes sont parties cette nuit.'],'nuit'],
[/^(.+) vous déclare la guerre/,'Attaqués',['{1} nous a déclaré la guerre. Le palais appelle au calme et à l’unité.'],'nuit'],
[/^Victoire contre : (.+)/,'Victoire',['La guerre est gagnée. Dans les rues, on s’embrasse entre inconnus.'],'fete'],
[/^Défaite contre : (.+)/,'Défaite',['La guerre est perdue. Les drapeaux sont en berne ce soir.'],'nuit'],
[/^(?:Cessez-le-feu avec|Paix signée avec|Paix négociée avec) : (.+)/,'Les armes se taisent',['Les armes se sont tues avec : {1}. Des familles attendent déjà sur les quais de gare.'],'foule'],
[/^Objectif pris : (.+)/,'Le front avance',['Sur le front, un objectif important est tombé : {1}.'],'nuit'],
[/^Objectif perdu : (.+)|^L’ennemi avance/,'Le front recule',['Mauvaises nouvelles du front : nos troupes ont dû reculer.'],'nuit'],
[/^Accord de paix : (.+)/,'Un accord historique',['Un accord de paix met fin à un long conflit : {1}. Ce soir, des familles se retrouvent.','C’est signé. Le conflit « {1} » est terminé. Les armes doivent se taire à minuit.'],'foule'],
[/^Accord commercial : (.+)/,'Commerce',['Nouvel accord commercial avec ce partenaire : {1}. Les ports se frottent les mains.'],'industrie'],
[/^Alliance militaire : (.+)/,'Une alliance',['Alliance militaire signée avec : {1}. La poignée de main a duré onze secondes, nous avons compté.'],'serment'],
[/^Nouveau visage au gouvernement : (.+)/,'Remaniement',['Un nouveau visage au gouvernement : {1}. Son prédécesseur a emporté les stylos.'],'palais'],
[/^Complot déjoué : (.+)/,'Complot déjoué',['Le palais a déjoué un complot. La police remercie un chien, un café froid et beaucoup de patience.'],'gyro'],
[/^Grand projet lancé : (.+)/,'Le chantier du siècle',['Les pelleteuses sont arrivées. Le grand projet du moment : {1}.'],'chantier'],
[/^Inauguration : (.+)/,'Inauguration',['Il est enfin là : {1}. Certains visiteurs font déjà la queue pour demain.'],'fete'],
[/^Promesse tenue : (.+)/,'Promesse tenue',['Une promesse tenue : {1}. Nos archives cherchent un précédent.'],'foule'],
[/^Promesse oubliée : (.+)/,'Promesse oubliée',['Une promesse n’a pas été tenue : {1}. Nous avons gardé l’enregistrement.'],'colere'],
[/^Mandat renouvelé/,'Élection',['Le palais garde son locataire pour quatre ans de plus. Les déménageurs ont été décommandés.'],'fete'],
[/^Trésor vide/,'Le Trésor à sec',['Le Trésor est vide et l’État a dû emprunter. Au ministère, on éteint la lumière en sortant.'],'eco'],
[/^Attaque possible sous 35 jours : (.+)/,'Tension à la frontière',['Des troupes se massent à notre frontière. L’armée est en alerte.'],'nuit'],
[/^Nouvelle guerre : (.+)/,'Dans le monde',['À l’étranger, une nouvelle guerre éclate : {1}.'],'globe'],
[/^Rival dépassé : (.+)|^Réconciliation avec : (.+)/,'Fin du duel',['Le long duel avec notre rival est terminé. On respire.'],'foule'],
[/^Fin de l’histoire : (.+)/,'La fin d’un feuilleton',['Et c’est la fin d’un feuilleton qui a passionné le pays : {1}.'],'palais'],
[/^Objectif atteint : (.+)/,'Bonne nouvelle',['Un cap est franchi : {q}.'],'palais'],
[/^ONU, (.+) : (adopté|rejeté)/,'Nations unies',['Aux Nations unies, le texte est {2}, après une très longue nuit.','À l’ONU, le vote est tombé : texte {2}. Les traducteurs demandent une pause.','Le texte discuté aux Nations unies est {2}. Notre envoyé spécial cherche encore la sortie du bâtiment.'],'globe']];
const METEO=['Demain, soleil le matin et parapluies l’après-midi. Ou l’inverse.','Côté météo : du vent. Tenez vos chapeaux et vos dossiers.','Demain, grand ciel bleu. Personne au gouvernement n’y est pour rien, mais trois ministres s’en félicitent.','Des nuages demain. Ils ont été vus entrant dans le pays sans passeport.'];
const BREVE=['Insolite : un canard du bassin du palais a suivi un ambassadeur jusqu’à son avion. Il a été raccompagné en première classe.','Insolite : une mairie a repeint un passage piéton de travers. Les habitants l’adorent et veulent le garder.','Insolite : un village a élu une chèvre comme maire d’un jour. Son bilan est jugé honnête.','Insolite : à {C}, un enfant a rendu un portefeuille plein. Il a demandé un tour de camion de pompiers. Accordé.','Insolite : la plus vieille horloge de {C} est à l’heure. Les spécialistes enquêtent.'];
/* question au président, de temps en temps */
const QUEST=[['Vos adversaires disent que vous ne sortez plus du palais. Que répondez-vous ?',[['« Demain, je prends le bus. Venez. »',{a:2}],['« Le travail se fait assis. »',{a:-1,g:.05}],['« Ils me surveillent bien, merci. »',{a:1}]]],['Une question d’enfant : quel est votre animal préféré ?',[['« Le chien : fidèle, et il ne vote pas. »',{a:1.5}],['« Question suivante. »',{a:-2}],['« Celui de cet enfant. »',{a:2}]]],['Les prix montent, dit-on. Combien coûte un pain, aujourd’hui ?',[['Donner le bon prix',{a:2}],['« Trop cher, et je m’en occupe. »',{a:1,m:-.03}],['« Demandez à mon ministre. »',{a:-2.5}]]],['Quel est votre plus grand regret depuis votre prise de fonctions ?',[['« De ne pas avoir assez écouté. »',{a:2}],['« Aucun. »',{a:-1.5}],['« D’avoir accepté cette interview. »',{a:1}]]],['On vous dit seul au sommet. Vrai ou faux ?',[['« J’ai une équipe formidable. »',{a:1,l:3}],['« Le sommet, on y voit mieux. »',{a:-1}],['« Vous êtes là, vous ! »',{a:1.5}]]]];
function journal(S){const p=etat(S),bas=/^(ONU|Chantier terminé|Nouvelle guerre|Objectif atteint|Loi|Accord commercial)/,l=S.news.filter(n=>n.d>=p.jt-1&&S.day-n.d<110).sort((a,b)=>bas.test(a.t)-bas.test(b.t)),vus=new Set(),s=[],C=P[S.me].cap;for(const n of l){if(s.length>=3)break;for(const [r,t,x,v]of JT){const m=n.t.match(r);if(!m||vus.has(t))continue;vus.add(t);s.push({t,x:pick(x).replace('{1}',(m[1]||m[2]||'').trim()).replace('{q}',(m[1]||'').replace(/^./,c=>c.toLowerCase())).replace('{2}',m[2]||''),v,k:n.k});break}}
 const d=S.app-(p.ja??S.app),pop=Math.round(S.app),op=[S.app>62?'haut':S.app<38?'bas':'moyen'];s.push({t:'Le baromètre',x:`${pop} % des habitants font confiance au palais. ${Math.abs(d)<2?'C’est stable.':d>0?'C’est mieux que la dernière fois.':'C’est moins que la dernière fois.'} ${J.growth()>2.5?'L’économie, elle, accélère.':J.growth()<.5?'L’économie, elle, tousse.':'L’économie avance doucement.'}`,v:S.app>62?'foule':S.app<38?'colere':'eco'});
 const pr=pick;s.push({t:R()<.5?'La météo':'Insolite',x:'',v:'palais'});const z=s.at(-1);z.x=z.t==='Insolite'?pr(BREVE).replace(/\{C\}/g,C):pr(METEO);p.jt=S.day;p.ja=S.app;p.jn=(p.jn||0)+1;
 const f=p.pre??=personne(S.me,{s:R()*1e6|0});return{p:f,s:[{t:'Le journal de 20 heures',x:`Bonsoir. ${f.p} avec vous, en direct de ${C}. Voici les titres.`,v:'palais'},...s,{t:'Bonne soirée',x:'C’est la fin de ce journal. Bonne soirée à toutes et à tous.',v:'nuit'}],q:p.jn%2===0||R()<.35?pick(QUEST):null}}
function repJT(c){I.eff(c[1]);if(c[1].l)for(const k in J.S.p.m)J.S.p.m[k].l=clamp(J.S.p.m[k].l+c[1].l,0,100)}

/* ================= LE TEMPS QUI PASSE ================= */
const tenter=S=>root.SUITE?.trophees(S);
let vuP={};
function sur(k,d){const S=J.S;if(!S?.p)return;if(k==='tech')poster(S,'science',{Q:d[1]},1);else if(k==='war'||k==='attacked')poster(S,'guerre',{},2);else if(k==='peace'||k==='conffin'&&J.touche(d))poster(S,'paix',{},2);else if(k==='victory')poster(S,'paix',{},2);else if(k==='rival')poster(S,'rival',{},1)}
function jour(S){const p=etat(S);opGuerre(S);if(S.over||S.vic)return false;
 if(S.day%30===0){for(const k in p.m){const m=p.m[k],col=Object.values(p.m).some(q=>q!==m&&q.tr==='colerique');m.l=clamp(m.l+(S.app-50)*.05+(m.tr==='ambitieux'?-2.6:m.tr==='fidele'?1.6:m.tr==='integre'?-(Object.values(p.m).filter(q=>q.tr==='corrompu').length)*1.5:-.2)-(col?.5:0)+rnd(-1.2,1.2),m.tr==='fidele'?40:0,100)}const r=bonus(S,'r');if(r)S.rel=S.rel.map((v,i)=>i===S.me?100:clamp(v+r,-100,100));
  const b=bonus(S,'en');if(b)S.stock.energie=clamp(S.stock.energie+b*.3,0,400)}
 if(S.day%19===0)poster(S,S.stock.nourriture<=0||S.stock.energie<=0?'penurie':S.wars.some(w=>!w.k)&&R()<.4?'guerre':S.app>64?'haut':S.app<36?'bas':'moyen');
 {const t=S.tax.rev+S.tax.soc+S.tax.tva;if(p.tx==null)p.tx=t;else if(S.day%12===0&&Math.abs(t-p.tx)>=3){poster(S,t>p.tx?'impot':'baisse',{},2);p.tx=t}}
 /* projets */
 for(const g of enCours(S)){const q=p.gp[g.id];if(q.e>=4){if(!S.ev)return finGP(S,g);continue}if(q.att){if(S.cash>coutE(S,g)*1.02){S.cash-=coutE(S,g);q.att=0}continue}if(--q.t<=0){q.e++;I.emit('gp',{id:g.id,e:q.e});if(q.e<4){I.news(g.n+' : '+g.et[q.e].toLowerCase());const c=coutE(S,g);if(S.cash>=c)S.cash-=c;else{q.att=1;I.news('Chantier arrêté, le Trésor est vide : '+g.n.toLowerCase(),'bad')}q.t=Math.round(g.j/4)}}}
 /* promesses */
 for(const q of[...p.pr]){const d=promD(q.id),a=avanceP(S,q);if(a>=1&&q.id!=='pai'||S.day>=q.fin){p.pr=p.pr.filter(x=>x!==q);if(a>=1){I.eff({a:6});p.st.prom=(p.st.prom||0)+1;I.news('Promesse tenue : '+d[1].toLowerCase(),'ok');poster(S,'tenue',{Q:d[1]},2);tenter(S)}else{I.eff({a:-9});I.news('Promesse oubliée : '+d[1].toLowerCase(),'bad');poster(S,'trahie',{Q:d[1]},2)}}}
 /* campagne : l'adversaire grignote, le sondage est relevé chaque semaine */
 if(p.c){p.c.pts=clamp(p.c.pts-.026-(p.c.pts>6?.02:0),-18,14);if(S.day%7===0){p.c.h.push(+intention(S).toFixed(1));if(p.c.h.length>30)p.c.h.shift()}}
 /* enquête */
 const q=p.co;if(q?.en&&--q.en.t<=0){const m=q.en.m;q.en=null;if(m!=='fouille'&&R()<.1-(niv(p.m.int)-2.5)*.03)I.news('Enquête : la piste ne donne rien','bad');else{q.tr.push(q.ord[q.tr.length]);I.news('Enquête : un nouvel indice','ok');I.emit('indice')}}
 if(S.ev)return false;
 if(q&&S.day>=q.fin)return finComplot(S);
 if(!p.c&&S.elec-S.day<=DUREE&&S.elec-S.day>20)return ouvrir(S);
 if(S.day-(S.x?.der||0)<7)return false;
 if(p.c&&!p.c.deb&&S.elec-S.day<16)return evCamp(S);
 if(p.c&&S.day>=p.c.n&&S.elec-S.day>4){p.c.n=S.day+rnd(26,38)|0;return evCamp(S)}
 if(!q&&S.day>=p.con&&!p.c&&S.wars.every(w=>w.k)&&R()<.05)return complot(S);
 {const g=enCours(S).find(g=>!p.gp[g.id].ev&&p.gp[g.id].e>=1&&S.day-p.gp[g.id].d>g.j*.4);if(g){const v=p.gv??={},m=Math.min(...PEV.map(e=>v[e.t]||0)),e=pick(PEV.filter(e=>(v[e.t]||0)===m));v[e.t]=(v[e.t]||0)+1;p.gp[g.id].ev=1;S.ev={ge:g.id,d:e.d,t:e.t,x:e.x.replace('{Q}',g.n),c:e.c};return true}}
 if(S.day>=p.mn){p.mn=S.day+rnd(58,92)|0;return evMin(S)}
 return false}
/* la réponse du joueur à un événement de ce fichier */
function choisi(S,e,k){const p=S.p;if(!p)return;const o=e.c[k][1];if(o.i)ajoute(S,o.i);if(e.ge&&o.j&&p.gp[e.ge])p.gp[e.ge].t+=o.j;
 if(e.mi){const m=p.m[e.mi],n=e.mi2&&p.m[e.mi2];if(m&&o.l)m.l=clamp(m.l+o.l,0,100);if(n&&o.n)n.l=clamp(n.l+o.n,0,100);if(m&&o.su)m.vu=1;if(m&&o.vir){partir(S,e.mi);interim(S,e.mi);I.news('Départ du gouvernement : '+m.n)}}
 if(e.cx&&p.co&&k===2&&/lettre/.test(e.t))p.co.fin-=18}
root.POUV={etat,bonus,jour,choisi,sur,vote,POSTES,TRAITS,trait,niv,candidats,nommer,prime,prixP,sonder,dire,personne,STYLE,THEMES,soucis,bilanT,intention,DUREE,prixPub,pub,meeting,tourM,finMeeting,HR,debat,REP,PROM,promD,avanceP,promettre,CPL,IND,METH,enqueter,ecarter,accuser,vitE,GP,gp,coutE,enCours,lancer,OBJ,OPS,carte,ouvert,chance,operer,intercepter,FIL,TAGS,ton,poster,tendance,humeurF,RP,repondreF,PUB,publier,journal,repJT,MEV,CEV,PEV};
})(typeof window==='undefined'?globalThis:window);
