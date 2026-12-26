/* Moteur de simulation : aucune dépendance à l'affichage. S = état de la partie (JSON pur). */
(function(root){
const P=root.PAYS.map((r,i)=>({i,id:r[0],iso:r[1],n:r[2],cap:r[3],reg:r[4],ti:r[5],chef:r[6],pop:r[7],gdp:r[8],act:r[9],res:r[10],bud:r[11],km:r[12],nuk:r[13],bloc:r[14],vois:r[15],lon:r[16][0],lat:r[16][1]}));
const ix={};P.forEach(p=>ix[p.id]=p.i);
const REG=['Europe','Asie','Afrique','Amériques','Océanie'],BLOCS=['Union européenne','OTAN','BRICS','OTSC','ASEAN','Ligue arabe'];
/* conflits réels : h = intensité 0..100 */
const NIV=[15,36,62,86],CONF=(root.CONFLITS||[]).map(c=>({id:c[0],n:c[1],e:c[2]==='E',lv:c[3],lon:c[4],lat:c[5],p:c[6].split(' ').map(k=>ix[k]),A:c[7],B:c[8],dep:c[9],morts:c[10],x:c[11],g:c[12]&&c[12].map(k=>ix[k]),h0:NIV[c[3]]}));
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
let S=null,emit=()=>{};
const rnd=(a=1,b)=>b==null?Math.random()*a:a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];

const TAX={rev:['Impôt sur le revenu',25,60,.0045],soc:['Impôt sur les sociétés',25,50,.0024],tva:['TVA',15,30,.0055]};
const SPEND={sante:['Santé',6,14],educ:['Éducation',4.5,12],secu:['Sécurité',2,8],infra:['Infrastructures',3,10],social:['Aides sociales',5,14],science:['Recherche',1.2,6]};
/* coût en M$, puissance, jours, métaux */
const UNITS={inf:['Infanterie','milliers',40,.6,12,.5],bli:['Blindés','unités',8,.5,30,1],art:['Artillerie','unités',5,.4,25,.8],avi:['Avions','unités',90,1,60,2],nav:['Navires','unités',600,3,120,9],dro:['Drones','unités',4,.2,15,.2],mis:['Missiles','unités',2,.1,14,.2]};
const SITES={ferme:['Fermes','nourriture',30,.0005],centrale:['Centrales','energie',55,.0009],mine:['Mines et aciéries','metaux',45,.0008],usine:['Usines','biens',60,.0011],hopital:['Hôpitaux',null,50,.0008],ecole:['Écoles et universités',null,50,.0008],port:['Ports et aéroports',null,80,.0014],caserne:['Bases militaires',null,60,.001]};
const RES={nourriture:['Nourriture',40],energie:['Énergie',60],metaux:['Métaux',90],biens:['Biens',120]};
const TECH=[
['e1','Agriculture de précision','Économie',45,'Fermes +25 %',null],['e2','Réseaux intelligents','Économie',60,'Centrales +25 %','e1'],['e3','Robotique','Économie',80,'Usines et mines +30 %','e2'],['e4','Intelligence artificielle','Économie',110,'Croissance +0,8 pt','e3'],['e5','Fusion nucléaire','Économie',160,'Énergie doublée, croissance +0,5 pt','e4'],
['s1','Télémédecine','Société',45,'Popularité +2','' ],['s2','Administration numérique','Société',60,'Recettes +5 %','s1'],['s3','Villes durables','Société',80,'Popularité +3','s2'],['s4','Thérapies géniques','Société',110,'Popularité +3, population +','s3'],['s5','Programme spatial','Société',170,'Relations +10 avec tous, popularité +4','s4'],
['d1','Formation des troupes','Défense',45,'Armée +10 %',null],['d2','Drones tactiques','Défense',60,'Armée +10 %','d1'],['d3','Cyberdéfense','Défense',80,'Espionnage plus sûr, armée +5 %','d2'],['d4','Bouclier antimissile','Défense',120,'Dégâts subis −25 %','d3'],['d5','Dissuasion nucléaire','Défense',220,'Donne 10 ogives, inquiète le monde','d4']];
const X=root.CONTENU,LAWS=X.LOIS,MAXLOIS=15;
/* effets cumulés des lois en vigueur : au-delà d'un seuil, chaque point en plus compte moins */
const SEUIL={a:14,g:1.8,rv:14};
/* effets d'une loi ici : les siens, plus ce que le pays en pense (IDENT.avis) */
const I=root.IDENT,avis=l=>I.avis(l,S.me),loiE=l=>{const q=avis(l);return q?{...l.e,a:+((l.e.a||0)+q.a).toFixed(1),s:(l.e.s||0)+q.s}:l.e},mot=t=>I.mot(S.me,t);
const lois=k=>{let v=0;for(const l of LAWS)if((l.e[k]||k==='a')&&law(l.id))v+=(k==='a'?loiE(l).a:l.e[k])||0;const m=SEUIL[k];return m&&v>m?m+(v-m)*.35:v};
/* articles, pour des phrases correctes avec n'importe quel pays */
const LES=new Set('USA NLD PHL FJI MDV SYC COM BHS ARE CPV MHL SLB PLW WSM'.split(' ')),NU=new Set('CUB HTI ISR OMN BHR MDG MLT CYP MCO SGP DJI TWN STP SMR KNA LCA VCT ATG TTO NRU TUV KIR TON'.split(' ')),MASC=new Set('BLZ KHM MEX MOZ ZWE SUR'.split(' '));
const art=p=>{const n=p.id==='COD'?'République démocratique du Congo':p.n.replace(/ \(.*\)/,'').replace(/^Îles/,'îles').replace(/^Île /,'île ');return LES.has(p.id)?'les '+n:NU.has(p.id)?n:/^[aeiouéèêîïôâ]/i.test(n)?'l’'+n:(/e$/.test(n)&&!MASC.has(p.id)||/^(République|Cité|Guinée|Corée|Macédoine|Papouasie)/.test(n)?'la ':'le ')+n};
const ecrire=(t,v)=>{const q=P[S.me];return t.replace(/\{C\}/g,q.cap).replace(/(\bde|\bDe) (Le )/g,'du ').replace(/(^|[^\p{L}])([àÀ]) Le /gu,(_,a,b)=>a+(b==='À'?'Au ':'au ')).replace(/\bde (?=[AEIOUÉÎÔaeiouéîô])/g,'d’').replace(/\{P\}/g,q.n).replace(/\{V\}/g,(_,o,t)=>{const x=art(P[v]);return o===0||/[.?!] $/.test(t.slice(0,o))?x[0].toUpperCase()+x.slice(1):x})};
const contexte=()=>{const p=P[S.me];return{p,S,G:G(),pc:p.gdp*1000/p.pop,voisins:p.vois.filter(i=>S.own[i]==null&&!S.wars.some(w=>w.i===i)),guerre:S.wars.length>0,conflit:CONF.some(c=>!S.conf[c.id].fin&&touche(c)&&!guerreDe(c)),annex:S.own.includes(S.me)}};
/* tirage : d'abord ce qui n'a pas encore été vu, avec une préférence pour ce qui colle au pays */
const vu=k=>(S.vu??={})[k]||0,noter=k=>{(S.vu??={})[k]=vu(k)+1};
const tirer=(l,cle,poids)=>{const m=Math.min(...l.map(x=>vu(cle(x)))),q=l.filter(x=>vu(cle(x))===m);let s=q.reduce((a,x)=>a+poids(x),0)*Math.random();const e=q.find(x=>(s-=poids(x))<0)||q[0];noter(cle(e));return e};
const partenaire=(e,c)=>{if(/voisin|enclave/.test(e.si))return c.voisins.length?pick(c.voisins):-1;const l=P.filter(p=>p.i!==S.me&&S.own[p.i]==null&&!S.wars.some(w=>w.i===p.i)).sort((a,b)=>b.gdp-a.gdp),q=l.filter((p,k)=>k<(e.si==='petit'?8:35)||(e.si!=='petit'&&p.reg===P[S.me].reg&&p.pop>1));return q.length?pick(q).i:-1};
/* une décision par mois environ. occupe : 0 libre, 1 le joueur travaille dans un panneau (on lui signale seulement qu'une décision attend), 2 laisser souffler */
const ECART=34,tour=(n=ECART)=>{if(S.day-(S.x?.der||0)<n)return false;const o=root.JEU.occupe;if(o===1)S.dem=S.day;return!o},affame=()=>S.day>=S.next&&S.day-(S.gen||0)>100;
function evenement(){const c=contexte(),l=X.EV.filter(e=>X.vrai(e.si,c)&&(!/voisin|enclave/.test(e.si)||c.voisins.length)),e=tirer(l,x=>x.t,x=>[1,2,5][x.f]),v=e.v?partenaire(e,c):-1;if(e.v&&v<0)return false;S.ev={t:ecrire(e.t,v),x:ecrire(e.x,v),c:e.c.map(k=>[ecrire(k[0],v),k[1]])};if(v>=0)S.ev.vi=v;emit('event');return true}
const GOALS=[
['site','Construire un premier site industriel',s=>s.stat.sites>=1,.3],['tra','Signer un accord commercial',s=>Object.values(s.dip).some(d=>d.tra),.3],['tec','Terminer une recherche',s=>s.tech.length>=1,.3],['pop60','Atteindre 60 % de popularité',s=>s.app>=60,.4],['army','Augmenter l’armée de 10 %',s=>power(s.me)>=s.stat.p0*1.1,.4],['paix','Mettre fin à un conflit réel',s=>s.stat.paix>=1,.6],['all','Conclure une alliance',s=>Object.values(s.dip).some(d=>d.all),.5],['gdp10','Augmenter le PIB de 10 %',s=>s.gdp[s.me]>=s.stat.g0*1.1,.6],['elec','Être reconduit au pouvoir',s=>s.stat.elec>=1,.8],['tra5','Avoir cinq accords commerciaux',s=>Object.values(s.dip).filter(d=>d.tra).length>=5,.6],['war','Gagner une guerre',s=>s.stat.won>=1,.8],['up','Gagner dix places au classement du PIB',s=>rank(s.me)<=Math.max(1,s.stat.r0-10),1],['first','Devenir la première puissance militaire',s=>s.pw.every((v,i)=>i===s.me||s.own[i]!=null||v<=power(s.me)),2]];

/* relations de départ, valeurs de jeu */
const TENSE='USA-RUS-50 USA-IRN-70 USA-PRK-80 KOR-PRK-80 JPN-PRK-70 ISR-IRN-90 IND-PAK-60 RUS-UKR-95 CHN-TWN-70 MAR-DZA-55 ARM-AZE-45 SRB-UNK-60 ISR-PSE-85 ISR-LBN-60 ISR-SYR-50 GRC-TUR-20 USA-CUB-50 USA-VEN-30 SAU-IRN-35 ETH-ERI-50 RWA-COD-65 GBR-RUS-60 FRA-RUS-50 POL-RUS-65 DEU-RUS-50 USA-CHN-35 IND-CHN-25 ISR-YEM-60 THA-KHM-45 AFG-PAK-45 SDN-TCD-30 COL-VEN-20 LTU-RUS-60 LVA-RUS-60 EST-RUS-60 BLR-UKR-60'.split(' ').reduce((o,t)=>{const m=t.match(/(\w+)-(\w+)(-\d+)/);o[m[1]+m[2]]=o[m[2]+m[1]]=+m[3];return o},{});
const FRIENDS='FRA-DEU+30 USA-GBR+35 USA-ISR+45 USA-JPN+35 USA-KOR+35 USA-CAN+15 CHN-PAK+35 CHN-RUS+25 RUS-BLR+45 PRK-RUS+30 CHN-PRK+20 AUS-NZL+45 AUS-USA+30 FRA-MAR+25 DZA-TUN+35 TUR-AZE+45 USA-SAU+20 ESP-PRT+20 BRA-ARG+10 FRA-SEN+15 USA-TWN+30 GBR-AUS+30 MAR-SAU+20 FRA-BEL+20'.split(' ').reduce((o,t)=>{const m=t.match(/(\w+)-(\w+)\+(\d+)/);o[m[1]+m[2]]=o[m[2]+m[1]]=+m[3];return o},{});
function base(a,b){const x=P[a],y=P[b],k=x.id+y.id;if(TENSE[k])return TENSE[k];let v=((a*37+b*37+a*b*13)%23)-9;for(let q=0;q<6;q++)if(x.bloc&y.bloc&(1<<q))v+=[28,24,16,30,22,20][q];if(x.reg===y.reg)v+=6;if(I.OCI.has(x.id)&&I.OCI.has(y.id))v+=5;if((x.bloc&2&&y.bloc&8)||(x.bloc&8&&y.bloc&2))v-=25;return clamp(v+(FRIENDS[k]||0),-90,85)}
const basePow=p=>Math.max(.4,p.act*.6+p.bud*12+p.res*.08);
const dist=(a,b)=>{const r=Math.PI/180,x=P[a],y=P[b];return Math.acos(clamp(Math.sin(x.lat*r)*Math.sin(y.lat*r)+Math.cos(x.lat*r)*Math.cos(y.lat*r)*Math.cos((x.lon-y.lon)*r),-1,1))*6371};

function neuve(me,nom){
 const p=P[me],q=p.bud*12+p.res*.08;
 S={v:1,me,nom:nom||p.chef,day:0,gdp:P.map(x=>x.gdp),pop:P.map(x=>x.pop),pw:P.map(basePow),rel:P.map((_,i)=>i===me?100:base(me,i)),own:P.map(()=>null),dip:{},
 cash:p.gdp*.03,debt:0,app:54,mods:[],tax:{rev:25,soc:25,tva:15},sp:{sante:6,educ:4.5,secu:2,infra:3,social:5,science:1.2},
 sites:{ferme:10,centrale:10,mine:6,usine:6,hopital:4,ecole:4,port:2,caserne:3},stock:{nourriture:40,energie:40,metaux:40,biens:30},prix:{nourriture:1,energie:1,metaux:1,biens:1},
 units:{inf:p.act,bli:Math.round(q*.2/.5),art:Math.round(q*.1/.4),avi:Math.round(q*.4),nav:Math.round(q*.2/3),dro:Math.round(q*.05/.2),mis:Math.round(q*.05/.1)},nuk:p.nuk,
 queue:[],tech:[],proj:null,laws:[],lawcd:0,wars:[],aiw:[],news:[],ev:null,next:14,uno:60,goals:[],elec:1461,low:0,over:null,wear:0,
 stat:{sites:0,won:0,lost:0,elec:0,g0:p.gdp,p0:0,r0:0,ann:0},hist:[]};
 S.conf=confInit();majNuk();
 S.units.inf=Math.max(.2,S.units.inf);S.km=1;S.km=Math.min(1,.018*p.gdp/(upkeep()*365));S.stat.p0=power(me);S.stat.r0=rank(me);S.stat.paix=0;
 for(const c of CONF)if(c.g?.includes(me)){const i=c.g[0]===me?c.g[1]:c.g[0],my=power(me),en=my*clamp(Math.pow(S.pw[i]/my,.12),.85,1.2)*1.08;S.rel[i]=-100;S.wars.push({i,off:['RUS','USA','PAK'].includes(p.id)?1:0,f:1,go:0,front:50,en,e0:en,lost:0,kill:0,d:0,k:.12,c:c.id});news('Guerre en cours : '+c.n,'bad')}
 news('Prise de fonctions : '+p.n,'ok');return S}

/* l'arme nucléaire : seulement les neuf pays qui l'ont dans la vraie vie (P.nuk). Les autres finissent la voie Défense avec une armée plus forte */
function majNuk(){const t=TECH.find(t=>t[0]==='d5'),n=P[S.me].nuk;t[1]=n?'Dissuasion nucléaire':'Armée de demain';t[4]=n?'Donne 10 ogives, inquiète le monde':'Armée +15 %';if(!n)S.nuk=0}
const has=t=>S.tech.includes(t),law=l=>S.laws.includes(l),siteX=k=>S.sites[k];
const rank=i=>1+S.gdp.filter((g,j)=>j!==i&&S.own[j]==null&&g>S.gdp[i]).length;
const PV=k=>root.POUV&&S.p?root.POUV.bonus(S,k):0;
const mult=()=>1+(has('d1')?.1:0)+(has('d2')?.1:0)+(has('d3')?.05:0)+(has('d5')&&!P[S.me].nuk?.15:0)+(siteX('caserne')-3)*.015+lois('pw')/100+PV('pw')/100;
function power(i){if(i!==S.me)return S.own[i]!=null?0:S.pw[i];let v=0;for(const k in UNITS)v+=S.units[k]*UNITS[k][3];return v*mult()}
const news=(t,k='')=>{S.news.unshift({d:S.day,t,k});S.news.length=Math.min(S.news.length,70);emit('news',{t,k})};
const G=()=>S.gdp[S.me];
const revenue=()=>{let r=0;for(const k in TAX)r+=S.tax[k]*TAX[k][3];r*=1+(has('s2')?.05:0)+lois('rv')/100+PV('rv')/100;return r*G()/365};
const upkeep=()=>{let v=0;for(const k in UNITS)v+=S.units[k]*UNITS[k][2]/1000*(k==='inf'?.8:.13);return v*(1+S.wars.reduce((s,w)=>s+(w.k?.05:.25),0))/365*S.km};
const lawCost=()=>lois('c');
const spending=()=>{let v=lawCost();for(const k in S.sp)v+=S.sp[k];return v/100*G()/365};
const interest=()=>S.debt*.05/365;
const trade=()=>{let v=0;for(const i in S.dip)if(S.dip[i].tra&&S.own[i]==null)v+=Math.min(S.gdp[i],G()*4)**.5*G()**.5*.0035;return v/365};
const budget=()=>{const o={rev:revenue(),tra:trade(),sp:spending(),arm:upkeep(),int:interest()};o.net=o.rev+o.tra-o.sp-o.arm-o.int;return o};
/* production en « jours de consommation » : 10 sites = équilibre */
const prod=()=>({nourriture:S.sites.ferme*.106*(has('e1')?1.25:1)*(1+lois('fo')/100),energie:S.sites.centrale*.106*(has('e2')?1.25:1)*(has('e5')?2:1)*(1+lois('en')/100),metaux:S.sites.mine*.11*(has('e3')?1.3:1),biens:S.sites.usine*.11*(has('e3')?1.3:1)});
const conso=()=>({nourriture:1,energie:1+(S.sites.usine-6)*.02,metaux:.5+S.sites.usine*.02,biens:.55});
const growth=()=>{let g=1.6+(S.sp.infra-3)*.28+(S.sp.educ-4.5)*.12+(S.sp.science-1.2)*.3-(S.tax.rev-25)*.035-(S.tax.soc-25)*.055-(S.tax.tva-15)*.04;g+=(S.sites.usine-6)*.14+(S.sites.port-2)*.22+(S.sites.ecole-4)*.08;if(has('e4'))g+=.8;if(has('e5'))g+=.5;g+=lois('g')+PV('g');g+=Object.values(S.dip).filter(d=>d.tra).length*.05;
 for(const k of['nourriture','energie'])if(S.stock[k]<=0)g-=1.6;if(S.debt>G()*.6)g-=(S.debt/G()-.6)*3;return clamp(g-S.wars.reduce((s,w)=>s+(w.k?.15:.4),0)-poids()*.012,-12,11)};
const target=()=>{let a=52-(S.tax.rev-25)*.5-(S.tax.soc-25)*.15-(S.tax.tva-15)*.75;a+=soft(S.sp.sante-6,2.4)+soft(S.sp.educ-4.5,1.8)+soft(S.sp.secu-2,1.8)+soft(S.sp.social-5,2.2)+soft(S.sp.infra-3,1);a+=(S.sites.hopital-4)*.5+(S.sites.ecole-4)*.3;if(has('s1'))a+=2;if(has('s3'))a+=3;if(has('s4'))a+=3;if(has('s5'))a+=4;a+=lois('a')+PV('a');
 if(S.stock.nourriture<=0)a-=18;if(S.stock.energie<=0)a-=12;if(S.stock.biens<=0)a-=3;a-=S.wear*.35+poids()*.05;a+=(growth()-1.5)*1.2;if(S.cash<0)a-=8;{const v=S.mods.reduce((s,m)=>s+m.a,0);a+=v>10?10+(v-10)*.4:v}return clamp(a,2,97)};
const confInit=()=>Object.fromEntries(CONF.map(c=>[c.id,{h:c.h0}]));
const touche=c=>c.p.some(i=>i===S.me||S.own[i]===S.me),guerreDe=c=>S.wars.find(w=>w.c===c.id);
const poids=()=>{let v=0;if(S.conf)for(const c of CONF)if(!S.conf[c.id].fin&&touche(c)&&!guerreDe(c))v+=S.conf[c.id].h;return Math.min(90,v)};
const soft=(d,k)=>d>0?k*Math.sqrt(d)*1.1:k*d*1.15;

function eff(o){const g=G();if(o.m)S.cash+=g*o.m/100;if(o.a){S.app=clamp(S.app+o.a*.6,1,99);S.mods.push({a:o.a*.7,t:150})}if(o.g)S.gdp[S.me]*=1+o.g/100;if(o.r)S.rel=S.rel.map((r,i)=>i===S.me?100:clamp(r+o.r,-100,100));if(o.f)S.stock.nourriture=Math.max(0,S.stock.nourriture+o.f);if(o.e)S.stock.energie=Math.max(0,S.stock.energie+o.e);if(o.pw)for(const k in S.units)S.units[k]=Math.floor(S.units[k]*(1+o.pw)*10)/10;if(o.s)root.POUV?.ame(S,o.s)}
const relAdd=(i,v)=>{S.rel[i]=clamp(S.rel[i]+v,-100,100);const q=S.x?.riv;if(q&&q.i===i)q.ten=clamp(q.ten-v*.5,0,100)};
const D=i=>S.dip[i]??={};

function jour(){
 if(S.over||S.ev)return;S.day++;const b=budget(),g=growth(),pr=prod(),co=conso();S.cash+=b.net;
 S.gdp[S.me]*=1+g/36500;S.pop[S.me]*=1+(has('s4')?1.1:.6)/36500;
 for(const k in RES){S.stock[k]=clamp(S.stock[k]+pr[k]-co[k],0,400);S.prix[k]=clamp(S.prix[k]*(1+rnd(-.02,.02))+(1-S.prix[k])*.01,.5,2)}
 S.app+=(target()-S.app)*.018;S.mods=S.mods.filter(m=>--m.t>0);S.wear=Math.max(0,S.wear+(S.wars.length?S.wars.reduce((s,w)=>s+(w.k?.008:.06),0):-.12));
 if(S.lawcd>0)S.lawcd--;
 for(const q of S.queue)q.t--;const done=S.queue.filter(q=>q.t<=0);S.queue=S.queue.filter(q=>q.t>0);
 for(const q of done){if(q.k==='site'){S.sites[q.x]++;S.stat.sites++;news('Chantier terminé : '+SITES[q.x][0].toLowerCase(),'ok');emit('site',q.x)}else{S.units[q.x]=+(S.units[q.x]+q.n).toFixed(1);news('Livraison : '+fmt(q.n)+' '+UNITS[q.x][0].toLowerCase(),'ok')}}
 if(S.proj){S.proj.t-=Math.sqrt(S.sp.science/1.2)*(1+lois('rs')/100)*(1+(S.sites.ecole-4)*.03);if(S.proj.t<=0){const t=TECH.find(t=>t[0]===S.proj.id);S.tech.push(t[0]);S.proj=null;news('Recherche terminée : '+t[1],'ok');emit('tech',t);if(t[0]==='s5')eff({r:10});if(t[0]==='d5'&&P[S.me].nuk){S.nuk+=10;eff({r:-15})}}}
 guerres();monde();
 if(S.day%30===0){S.hist.push([S.day,+G().toFixed(3),+S.app.toFixed(1),+power(S.me).toFixed(1),+S.cash.toFixed(3)]);if(S.hist.length>120)S.hist.shift();const lawr=lois('r');S.rel=S.rel.map((r,i)=>i===S.me?100:clamp(r+(base(S.me,i)-r)*.012+lawr*.12+(S.dip[i]?.amb?.35:0)+(S.dip[i]?.tra?.4:0)-(S.dip[i]?.san?.8:0),-100,100))}
 if(S.cash<0){const v=-S.cash+G()*.005;if(S.debt+v<G()*1.3){S.debt+=v;S.cash+=v;if(!S.auto||S.day-S.auto>60){S.auto=S.day;news('Trésor vide : emprunt automatique','bad')}}else if(S.cash<-G()*.05)return fin('Faillite','Le pays ne peut plus emprunter. Le gouvernement tombe.')}
 S.low=S.app<15?S.low+1:0;if(S.low>(law('surv')?130:75))return fin('Renversé','La rue a pris le palais. Votre mandat s’arrête ici.');
 for(const o of GOALS)if(!S.goals.includes(o[0])&&o[2](S)){S.goals.push(o[0]);S.cash+=G()*o[3]/100;news('Objectif atteint : '+o[1],'ok');emit('goal',o)}
 if(S.day>=S.elec){S.elec+=1461;const V=root.POUV?.vote(S)??(w=>({win:w,score:clamp(S.app+rnd(-2,2),w?50.1:20,w?90:49.8)}))(S.app+rnd(-2,2)>=50),win=V.win;emit('elec',V);if(win){S.stat.elec++;news(mot('Mandat renouvelé'),'ok')}else return fin(mot('Battu aux urnes'),mot('Les électeurs ont choisi quelqu’un d’autre.'),1)}
 else if(root.POUV?.jour(S)){S.x&&(S.x.der=S.day);emit('event')}
 else if(S.over||S.vic||S.ev)return;
 else if(root.SUITE?.jour(S))emit('event');
 else if(S.ev)return;
 else if(S.day>=S.uno&&tour()){S.uno=S.day+150+rnd(50)|0;const vifs=CONF.filter(c=>c.lv>1&&!S.conf[c.id].fin&&!guerreDe(c));if(Math.random()<.35&&vifs.length){const c=tirer(vifs,x=>'c:'+x.id,x=>touche(x)?3:1);S.ev={uno:1,cf:c.id,t:'Vote à l’ONU',x:'Appel au cessez-le-feu : '+c.n,c:[['Voter pour',{r:2}],['S’abstenir',{}],['Voter contre',{r:-3}]]};return emit('event')}const k=contexte(),u=tirer(X.UNO.filter(u=>X.vrai(u.si,k)),x=>'u:'+x.t,x=>x.si?2:1);S.ev={uno:1,t:'Vote à l’ONU',x:u.t,c:[['Voter pour',u.a],['S’abstenir',{}],['Voter contre',u.b]]};emit('event')}
 else if(S.day>=S.next&&tour()){S.next=S.day+44+rnd(40)|0;S.gen=S.day;for(let k=0;k<6&&!evenement();k++);}
}
function choisir(k){const e=S.ev;if(!e)return;S.dem=0;const c=e.c[k];S.ev=null;eff(c[1]);root.SUITE?.choisi(S,e,k);root.POUV?.choisi(S,e,k);if(e.vi!=null&&c[1].v)relAdd(e.vi,c[1].v);if(e.ult!=null){const i=e.ult;if(k===0){relAdd(i,35);news('Accord trouvé avec : '+P[i].n,'ok')}else if(k===2&&Math.random()<.5){relAdd(i,20);D(i).pna=1;news('Médiation réussie avec : '+P[i].n,'ok')}else{S.ult={i,t:35};news('Attaque possible sous 35 jours : '+P[i].n,'bad')}}else if(e.uno){const y=rnd(70,150)|0,n=rnd(10,185-y)|0;if(e.cf&&y>n){const q=S.conf[e.cf];q.h=Math.max(6,q.h-9)}news('ONU, '+e.x.toLowerCase()+' : '+(y>n?'adopté':'rejeté')+' ('+y+' pour, '+n+' contre)')}else news(e.t+' : '+c[0].toLowerCase())}
const fin=(t,x,v)=>{S.over={t,x,...(v?{v:1}:{})};emit('over')};

/* ---- guerres du joueur ---- */
const allies=i=>P.filter(p=>p.i!==i&&p.i!==S.me&&S.own[p.i]==null&&((P[i].bloc&2&&p.bloc&2)||(P[i].bloc&8&&p.bloc&8))&&S.rel[p.i]<70);
const support=i=>allies(i).reduce((s,p)=>s+S.pw[p.i],0)*.22;
const mesAllies=()=>P.filter(p=>S.dip[p.i]?.all&&S.own[p.i]==null);
const estim=(i,f=1)=>{const near=P[S.me].vois.includes(i)||P.some(p=>S.own[p.i]===S.me&&p.vois.includes(i)),d=dist(S.me,i);return{my:power(S.me)*f*(near?1:d>6000?.72:.85)+mesAllies().reduce((s,p)=>s+S.pw[p.i],0)*.1,en:S.pw[i]*1.2+support(i),near,days:near?6:Math.round(8+d/900)}};
function attaquer(i,f){if(S.wars.some(w=>w.i===i)||S.own[i]!=null||S.dip[i]?.pna||S.dip[i]?.all)return'Un traité vous lie à ce pays.';if(S.wars.length>=2)return'Deux guerres en même temps, c’est déjà trop.';const e=estim(i,f),r=S.rel[i];S.rel[i]=-100;const d=D(i);d.tra=d.amb=0;for(const p of allies(i))relAdd(p.i,-45);S.rel=S.rel.map((v,j)=>j===S.me||j===i?v:clamp(v-(r<-40?3:9),-100,100));eff({a:r<-40?-2:-9});S.wars.push({i,off:1,f,go:e.days,front:35,en:e.en,e0:e.en,lost:0,kill:0,d:0});news('Guerre déclarée : '+P[i].n,'bad');emit('war',{from:S.me,to:i,days:e.days});return''}
function subie(i,riv){S.rel[i]=-100;const d=D(i);d.tra=d.amb=0;const en=S.pw[i]*.85;S.wars.push({i,off:0,f:1,go:5,front:60,en,e0:en,lost:0,kill:0,d:0,riv});news(P[i].n+' vous déclare la guerre','bad');emit('attacked',{from:i,to:S.me})}
function guerres(){for(const w of [...S.wars]){if(w.go>0){w.go--;if(!w.go)emit('front',w);continue}w.d++;const K=w.k||1;
  const my=(w.off?(w.k?power(S.me)+mesAllies().reduce((s,p)=>s+S.pw[p.i],0)*.1:estim(w.i,w.f).my):power(S.me)*1.2+mesAllies().reduce((s,p)=>s+S.pw[p.i],0)*.3)*(.8+S.app/250),r=my/Math.max(.01,w.en);
  w.front=clamp(w.front+clamp(Math.log(r)*1.5,-2.6,2.6)*K+rnd(-.6,.6)*Math.sqrt(K),0,100);
  const lossE=clamp(.0065*r,.002,.03)*K*(w.k?.35:1),lossM=K*(w.k?.5:1)*clamp(.005/r,.0008,.012)*(has('d4')?.75:1);w.en*=1-lossE;w.kill+=w.e0*lossE;S.pw[w.i]*=1-lossE*.7;
  for(const k in S.units){const l=S.units[k]*lossM*w.f*rnd(.5,1.4);S.units[k]=Math.max(0,+(S.units[k]-l).toFixed(k==='inf'?2:1))}w.lost+=power(S.me)*lossM*w.f;
  if(w.d%4===0)emit('clash',w);
  if(w.front>=100){S.wars.splice(S.wars.indexOf(w),1);S.stat.won++;S.vic={i:w.i,off:w.off};finirGuerre(w);news('Victoire contre : '+P[w.i].n,'ok');emit('victory',w)}
  else if(w.front<=0){S.wars.splice(S.wars.indexOf(w),1);S.stat.lost++;finirGuerre(w);if(!w.off&&!w.riv&&S.pw[w.i]>power(S.me)*1.4)return fin('Pays occupé','La capitale est tombée. '+P[w.i].n+' impose ses conditions.');S.cash-=G()*.02;eff({a:-10,g:-3});D(w.i).pna=1;S.rel[w.i]=-60;news('Défaite contre : '+P[w.i].n,'bad');emit('defeat',w)}}}
function vaincre(ch){const v=S.vic;if(!v)return;const i=v.i;S.vic=null;if(ch==='annex'){S.own[i]=S.me;S.gdp[S.me]+=S.gdp[i]*.6;S.pop[S.me]+=S.pop[i];S.stat.ann++;for(const c of CONF)if(c.e&&c.p.includes(i)&&!S.conf[c.id].fin)finir(c);P.forEach(p=>{if(p.i!==S.me)relAdd(p.i,p.reg===P[i].reg?-18:-9)});eff({a:2});news('Annexion : '+P[i].n,'ok');emit('annex',i)}else if(ch==='repar'){S.cash+=S.gdp[i]*.12;S.gdp[i]*=.9;S.rel[i]=-70;D(i).pna=1;eff({a:4});news('Réparations de guerre reçues','ok')}else{S.rel[i]=-10;D(i).pna=1;eff({r:5,a:3});news('Paix signée avec : '+P[i].n,'ok')}}
function paix(i){const w=S.wars.find(w=>w.i===i);if(!w||w.go>0)return'Les troupes sont en route.';if(w.ask&&S.day-w.ask<12)return'Votre dernière offre est encore à l’étude.';w.ask=S.day;if(Math.random()<clamp((w.front-25)/70+w.d/500,.05,.9)){S.wars.splice(S.wars.indexOf(w),1);finirGuerre(w,1);S.rel[i]=-45;D(i).pna=1;news('Cessez-le-feu avec : '+P[i].n,'ok');emit('peace',i);return'Cessez-le-feu signé.'}return'Offre refusée.'}
function missiles(i){const w=S.wars.find(w=>w.i===i),n=Math.max(1,Math.ceil(S.units.mis*.2));if(!w)return'Aucune guerre avec ce pays.';if(S.units.mis<1)return'Plus de missiles en stock.';if(w.ms&&S.day-w.ms<5)return'Les lanceurs se rechargent.';w.ms=S.day;S.units.mis=Math.floor(S.units.mis-n);const c=clamp(n*.1*6/w.en,.01,.12);w.en*=1-c;S.pw[i]*=1-c*.6;w.front=clamp(w.front+c*40,0,99.5);emit('missile',{from:S.me,to:i});return fmt(n)+' missiles tirés, défense adverse −'+Math.round(c*100)+' %.'}
function atome(i){const w=S.wars.find(w=>w.i===i);if(!w)return'Aucune guerre avec ce pays.';if(S.nuk<1)return'Aucune ogive disponible.';S.nuk--;w.en*=.5;S.pw[i]*=.55;S.gdp[i]*=.75;S.pop[i]*=.97;w.front=clamp(w.front+28,0,99.5);S.rel=S.rel.map((r,j)=>j===S.me?100:clamp(r-55,-100,100));for(const k in S.dip){S.dip[k].tra=0;S.dip[k].all=0}eff({a:-22});emit('nuke',{from:S.me,to:i});news('Frappe nucléaire : condamnation mondiale','bad');if(P[i].nuk){S.gdp[S.me]*=.72;S.pop[S.me]*=.96;eff({a:-15});for(const k in S.units)S.units[k]=+(S.units[k]*.7).toFixed(1);emit('nuke',{from:i,to:S.me,late:1});news(P[i].n+' riposte avec l’arme nucléaire','bad')}return''}

/* ---- le reste du monde ---- */
function monde(){
 S.conf??=confInit();
 for(const c of CONF){const q=S.conf[c.id];if(q.fin||S.day%30!==(c.p[0]%30))continue;q.h=clamp(q.h+((q.b??c.h0)-q.h)*.15+rnd(-6,6),6,100);if(c.lv>1&&Math.random()<.07){const up=Math.random()<.5;q.h=clamp(q.h+(up?14:-14),6,100);if(touche(c)||c.p.some(i=>S.dip[i]?.all||P[S.me].vois.includes(i))||Math.random()<.22)news(c.n+' : '+pick(up?['les combats s’intensifient','nouvelle offensive','les familles fuient les combats']:['accalmie sur le terrain','une trêve locale tient','les convois d’aide passent']),up?'bad':'ok');if(up)emit('conf',c)}if(Math.random()<.0025&&!guerreDe(c))finir(c)}
 if(S.day%30===0)P.forEach(p=>{if(p.i===S.me||S.own[p.i]!=null)return;S.gdp[p.i]*=1+rnd(-.001,p.reg===0?.0035:.0065)-(S.dip[p.i]?.san?.004:0);S.pw[p.i]+=(basePow(p)*(1+S.day/9000)-S.pw[p.i])*.02});
 if(Math.random()<1/650&&S.day>200&&S.wars.length<1&&!S.ult&&!S.ev){const c=P.filter(p=>S.own[p.i]==null&&p.i!==S.me&&S.rel[p.i]<-45&&!S.dip[p.i]?.pna&&!S.wars.some(w=>w.i===p.i)&&S.pw[p.i]>power(S.me)*.55&&(p.vois.includes(S.me)||dist(p.i,S.me)<2500)&&!(P[S.me].bloc&2&&S.pw[p.i]<power(S.me)*3));if(c.length){const i=pick(c).i;S.ev={ult:i,t:'Ultimatum',x:P[i].n+' masse des troupes à votre frontière et exige des concessions.',c:[['Céder et négocier',{m:-.5,a:-4}],['Mobiliser, préparer la défense',{a:2}],['Demander la médiation de l’ONU',{m:-.05}]]};emit('event')}}
 if(S.ult&&--S.ult.t<=0){const i=S.ult.i;S.ult=null;if(S.own[i]==null&&S.rel[i]<-25&&!S.dip[i]?.pna&&!S.wars.some(w=>w.i===i))subie(i);else news('La tension retombe avec : '+P[i].n,'ok')}
 if(Math.random()<1/170&&S.aiw.length<3){const p=pick(P),v=p.vois.filter(j=>j!==S.me&&base(p.i,j)<-8);if(p.i!==S.me&&v.length&&S.own[p.i]==null){const j=pick(v);if(S.own[j]==null&&!S.aiw.some(w=>w.a===p.i||w.b===p.i||w.a===j||w.b===j)){S.aiw.push({a:p.i,b:j,t:rnd(50,130)|0});news('Nouvelle guerre : '+p.n+' contre '+P[j].n,'bad');emit('aiwar',{from:p.i,to:j})}}}
 for(const w of [...S.aiw]){w.t--;S.gdp[w.a]*=.9998;S.gdp[w.b]*=.9998;if(w.t%14===0)emit('aiclash',w);if(w.t<=0){S.aiw.splice(S.aiw.indexOf(w),1);news('Cessez-le-feu : '+P[w.a].n+' et '+P[w.b].n)}}
}
/* ---- agir sur les conflits réels ---- */
function finir(c,moi){const q=S.conf[c.id];if(q.fin)return;q.fin=S.day||1;q.h=0;if(moi){S.stat.paix=(S.stat.paix||0)+1;eff({a:2+c.lv*2,r:1+c.lv*1.5});for(const i of c.p)if(i!==S.me)relAdd(i,15)}news('Accord de paix : '+c.n,'ok');emit('conffin',c)}
function finirGuerre(w,moi){const c=w.c&&CONF.find(c=>c.id===w.c);if(c)finir(c,moi)}
const COUT={med:.02,aid:.05,cas:.06,armA:.12,armB:.12,nego:.03,ops:.12,dev:.25};
const coutConf=a=>G()*COUT[a]/100;
function agir(id,a){const c=CONF.find(c=>c.id===id),q=S.conf[id],t='c_'+a,k=coutConf(a);if(!c||q.fin)return'Ce conflit est terminé.';if(guerreDe(c))return'Tu es en guerre ici : passe par les commandes de guerre.';if(q[t]!=null&&S.day-q[t]<25)return'Réessaie dans '+(25-S.day+q[t])+' jours.';if(S.cash<k)return'Trésor insuffisant.';if(a==='cas'&&q.h>60)return'Trop de combats pour des Casques bleus. Fais d’abord baisser l’intensité.';
 q[t]=S.day;S.cash-=k;q.b??=c.h0;const bas=v=>{q.h=clamp(q.h-v,0,100);q.b=clamp(q.b-v*.8,0,100);if(q.h<=8){finir(c,1);return' La paix est signée !'}return''},rl=i=>i===S.me?0:S.rel[i];
 if(a==='med'||a==='nego'){const ok=clamp(.42+c.p.reduce((s,i)=>s+rl(i),0)/c.p.length/250+(rank(S.me)<=10?.12:0)-q.h/500,.12,.85);emit('confact',{c,k:'ok'});if(Math.random()<ok){const v=rnd(14,26)|0;const e=bas(v);if(!q.fin)news('Pourparlers en progrès : '+c.n,'ok');return'Intensité −'+v+'.'+e}return'Les camps ont quitté la table. Réessaie dans 25 jours.'}
 if(a==='aid'){for(const i of c.p)if(i!==S.me)relAdd(i,7);eff({a:1.5,r:.5});emit('confact',{c,k:'ok'});return'Aide livrée, relations +7.'+bas(2)}
 if(a==='cas'){S.units.inf=+(S.units.inf*.985).toFixed(2);eff({a:-1.5,r:2});emit('confact',{c,k:'army'});return'Casques bleus déployés, intensité −10.'+bas(10)}
 if(a==='armA'||a==='armB'){const m=a==='armA'?c.A:c.B,o=a==='armA'?c.B:c.A,i=ix[m[1]],j=ix[o[1]];S.pw[i]*=1.07;relAdd(i,14);if(j!=null)relAdd(j,-22);q.f=clamp((q.f??50)+(a==='armA'?9:-9),0,100);eff({a:-.8});emit('confact',{c,k:'army'});news('Soutien militaire : '+m[0]);if(!c.e)return'Armes livrées.'+bas(5);q.h=clamp(q.h+4,0,100);if(q.f>=95||q.f<=5){const g=m[0];finir(c);return g+' impose la fin des combats.'}return'Armes livrées. L’autre camp ne l’oubliera pas.'}
 if(a==='ops'){S.units.inf=+(S.units.inf*.99).toFixed(2);emit('conf',c);if(Math.random()<.72){eff({a:-.5});const v=rnd(8,17)|0;return'Opération réussie, intensité −'+v+'.'+bas(v)}eff({a:-3});q.h=clamp(q.h+6,0,100);return'L’opération échoue, la violence monte.'}
 eff({a:2});return'Écoles, routes et emplois sur place, intensité −9.'+bas(9)}
/* ---- actions ---- */
const siteCost=k=>G()*SITES[k][3]*(1+Math.max(0,S.sites[k]-4)*.03),siteMet=()=>4;
function construire(k){const c=siteCost(k);if(S.queue.filter(q=>q.k==='site').length>=5)return'Cinq chantiers maximum en même temps.';if(S.cash<c)return'Trésor insuffisant.';if(S.stock.metaux<siteMet())return'Pas assez de métaux.';S.cash-=c;S.stock.metaux-=siteMet();S.queue.push({k:'site',x:k,t:SITES[k][2],T:SITES[k][2]});return''}
const lot=k=>{const v=Math.max(S.units[k]*.05,G()*.00025*1000/UNITS[k][2]);return k==='inf'?Math.max(.1,+v.toFixed(1)):Math.max(1,Math.round(v))};
const prixLot=k=>lot(k)*UNITS[k][2]/1000*1.6*Math.max(.12,S.km);
function recruter(k,m=1){const n=+(lot(k)*m).toFixed(1),c=prixLot(k)*m,u=UNITS[k];if(S.queue.filter(q=>q.k==='unit').length>=6)return'Six commandes maximum en même temps.';if(S.cash<c)return'Trésor insuffisant.';const mt=2*m;if(S.stock.metaux<mt)return'Pas assez de métaux.';S.cash-=c;S.stock.metaux-=mt;const t=Math.ceil(u[4]*(law('conscr')?.5:1));S.queue.push({k:'unit',x:k,n,t,T:t});return''}
const cours=k=>G()/365*RES[k][1]/1000*S.prix[k];
function marche(k,q){if(q<0){if(S.stock[k]<-q)return'Stock insuffisant.';S.stock[k]+=q;S.cash+=cours(k)*-q*.85;S.prix[k]=clamp(S.prix[k]*.985,.5,2)}else{if(S.cash<cours(k)*q)return'Trésor insuffisant.';if(S.stock[k]+q>400)return'Entrepôts pleins.';S.cash-=cours(k)*q;S.stock[k]+=q;S.prix[k]=clamp(S.prix[k]*1.015,.5,2)}return''}
function emprunter(){const v=G()*.03;if(S.debt+v>G()*1.2)return'Les marchés refusent de prêter davantage.';S.debt+=v;S.cash+=v;return''}
function rembourser(){const v=Math.min(S.debt,S.cash,G()*.03);if(v<=0)return'Rien à rembourser pour l’instant.';S.debt-=v;S.cash-=v;return''}
function chercher(id){const t=TECH.find(t=>t[0]===id);if(S.proj)return'Une recherche est déjà en cours.';if(t[5]&&!has(t[5]))return'Il faut d’abord la recherche précédente.';S.proj={id,t:t[3],T:t[3]};return''}
const loiOk=l=>X.vrai(l.si,contexte());
function voter(id){if(S.lawcd>0)return mot('Le parlement siège à nouveau dans')+' '+S.lawcd+' jours.';const l=LAWS.find(l=>l.id===id);if(!l||(!law(id)&&!loiOk(l)))return'Cette loi n’existe pas ici.';if(law(id)){S.laws=S.laws.filter(x=>x!==id);root.POUV?.ame(S,-(loiE(l).s||0));news('Loi abrogée : '+l.n)}else{const q=S.laws.filter(x=>!l.x.includes(x));if(q.length>=MAXLOIS)return MAXLOIS+' lois au maximum. Abroge une loi d’abord.';for(const x of S.laws)if(l.x.includes(x)){const o=LAWS.find(k=>k.id===x);root.POUV?.ame(S,-(loiE(o).s||0));news('Loi remplacée : '+o.n)}S.laws=[...q,id];root.POUV?.ame(S,loiE(l).s||0);news(mot('Loi adoptée')+' : '+l.n);{const v=avis(l);if(v&&Math.abs(v.a)>=4)news(v.x,v.a>0?'ok':'bad')}root.POUV?.poster(S,'loi',{Q:l.n},2)}S.lawcd=12;return''}
const DIPLO={rel:['Visite officielle',i=>G()*.0002,i=>1],amb:['Ouvrir une ambassade',i=>G()*.0002,i=>S.rel[i]>-30],tra:['Accord commercial',i=>0,i=>S.rel[i]>=10],pna:['Pacte de non-agression',i=>0,i=>S.rel[i]>=20],all:['Alliance militaire',i=>0,i=>S.rel[i]>=60],aid:['Envoyer une aide',i=>Math.min(G()*.0015,S.gdp[i]*.01),i=>1],san:['Sanctions',i=>0,i=>1],spy:['Espionner',i=>G()*.0001,i=>1],sab:['Saboter l’armée',i=>G()*.0004,i=>1]};
const MIN={amb:-30,tra:10,pna:20,all:60};
function diplo(a,i){const d=D(i),c=DIPLO[a][1](i),r=S.rel[i],war=S.wars.some(w=>w.i===i);if(war)return'Impossible en temps de guerre.';if(S.own[i]!=null)return'Ce pays est annexé.';if(S.cash<c)return'Trésor insuffisant.';
 if((a==='tra'||a==='pna'||a==='all'||a==='amb')&&d[a]){d[a]=0;relAdd(i,-12);news('Accord rompu : '+P[i].n,'bad');return'Accord rompu.'}
 if(a==='san'){d.san=d.san?0:1;relAdd(i,d.san?-30:12);if(d.san)d.tra=0;news((d.san?'Sanctions contre : ':'Sanctions levées : ')+P[i].n);emit('link',{from:S.me,to:i,c:d.san?'bad':'ok'});return''}
 const cd='c_'+a;if(d[cd]&&S.day-d[cd]<20)return'Réessayez dans '+(20-S.day+d[cd])+' jours.';if(r<(MIN[a]??-101))return'Relations trop basses : il faut '+MIN[a]+'.';d[cd]=S.day;S.cash-=c;
 if(a==='rel'){const v=rnd(5,10)|0;relAdd(i,v);emit('link',{from:S.me,to:i,c:'ok'});return'Relations +'+v+'.'}
 if(a==='aid'){const v=rnd(10,17)|0;relAdd(i,v);emit('link',{from:S.me,to:i,c:'ok'});return'Relations +'+v+'.'}
 if(a==='spy'||a==='sab'){const ok=Math.random()<(has('d3')?.8:.6);if(!ok){relAdd(i,-18);news('Agents arrêtés : '+P[i].n,'bad');return'Agents découverts. Relations −18.'}if(a==='spy'){d.spy=S.day+200;return'Rapport complet obtenu pour 200 jours.'}S.pw[i]*=.95;const w=S.wars.find(w=>w.i===i);if(w)w.en*=.95;return'Opération réussie : armée −5 %.'}
 const ok=a==='amb'||Math.random()<clamp(.45+(r-MIN[a])/60,.3,.97);if(!ok){relAdd(i,-2);return'Proposition refusée. Réessayez dans 20 jours.'}d[a]=1;relAdd(i,6);news(DIPLO[a][0].replace('Ouvrir une a','A')+' : '+P[i].n,'ok');emit('link',{from:S.me,to:i,c:'ok'});return'Accepté.'}
/* ---- discussions : le moteur décide de ce qui est possible, l'IA ne fait que proposer ---- */
const ACC={amb:'Ouvrir une ambassade',tra:'Accord commercial',pna:'Pacte de non-agression',all:'Alliance militaire',aide:'Recevoir une aide financière',paix:'Signer la paix'};
const permis=i=>{const d=S.dip[i]||{},r=S.rel[i],w=S.wars.find(w=>w.i===i);if(S.own[i]!=null)return[];if(w)return w.go<=0&&w.front>=35?['paix']:[];const l=['amb','tra','pna','all'].filter(a=>!d[a]&&r>=MIN[a]-8);if(r>=35&&S.gdp[i]>1&&!(S.day-d.aideJ<120))l.push('aide');return l};
function humeur(i,v){const d=D(i);if(!(S.day-d.chJ<15)){d.chJ=S.day;d.chS=0}v=clamp(Math.round(+v||0),-12,8);if(v>0)v=Math.max(0,Math.min(v,12-d.chS));d.chS+=Math.max(0,v);if(v&&!S.wars.some(w=>w.i===i))relAdd(i,v);else v=0;return v}
function signer(a,i){if(!permis(i).includes(a))return'Cette offre n’est plus valable.';const d=D(i);
 if(a==='paix'){const w=S.wars.find(w=>w.i===i);S.wars.splice(S.wars.indexOf(w),1);finirGuerre(w,1);S.rel[i]=-35;d.pna=1;news('Paix négociée avec : '+P[i].n,'ok');emit('peace',i)}
 else if(a==='aide'){d.aideJ=S.day;const v=Math.min(S.gdp[i]*.004,G()*.01);S.cash+=v;relAdd(i,-6);news('Aide reçue de : '+P[i].n+', '+argent(v),'ok')}
 else{d[a]=1;relAdd(i,6);news(ACC[a]+' : '+P[i].n,'ok')}emit('link',{from:S.me,to:i,c:'ok'});return''}
const situation=i=>{const d=S.dip[i]||{},m=S.me,w=S.wars.find(w=>w.i===i),t=Object.entries({amb:'ambassade ouverte',tra:'accord commercial',pna:'pacte de non-agression',all:'alliance militaire',san:'sanctions du joueur contre toi'}).filter(([k])=>d[k]).map(x=>x[1]);
 return[`Date : ${date(S.day)}.`,`Ton pays : ${P[i].n}, capitale ${P[i].cap}, PIB ${argent(S.gdp[i])}, puissance militaire ${fmt(S.pw[i])}${P[i].nuk?', puissance nucléaire':''}.`,`Religion et État dans ton pays : ${I.religion(i)[0]}. Régime : ${I.REG[I.de(P[i].id).r][0]}. Ce qui compte pour vous : ${I.valeurs(i)[0]}. Salutation d’usage : ${I.salut(i)}.`,(f=>f?`En ce moment chez vous : ${f.n}.`:'')(I.enCours(P[i].id,S.day)[0]),(f=>f?`En ce moment dans le pays du joueur : ${f.n}.`:'')(I.enCours(P[m].id,S.day)[0]),`Religion et État dans le pays du joueur : ${I.religion(m)[0]}.`,`Le joueur dirige : ${P[m].n}, PIB ${argent(G())}, puissance militaire ${fmt(power(m))}${P[m].nuk?', puissance nucléaire':', sans arme nucléaire'}, popularité ${Math.round(S.app)} %.`,`Relations entre vous : ${Math.round(S.rel[i])} sur une échelle de -100 à 100.`,`Traités : ${t.join(', ')||'aucun'}.`,S.x?.riv?.i===i?`Ton pays et celui du joueur sont rivaux déclarés, en économie, en armée et en influence. Tension : ${Math.round(S.x.riv.ten)} sur 100.`:'',w?`Vous êtes en guerre. Front : ${Math.round(w.front)} % en faveur du joueur.`:'',`Conflits de ton pays : ${CONF.filter(c=>c.p.includes(i)&&!S.conf?.[c.id]?.fin).map(c=>c.n+' ('+c.x+')').join(' ; ')||'aucun'}.`,P.some(p=>S.own[p.i]===m)?'Pays annexés par le joueur : '+P.filter(p=>S.own[p.i]===m).map(p=>p.n).join(', ')+'.':'',S.laws.length?'Lois du pays du joueur : '+S.laws.map(k=>LAWS.find(l=>l.id===k)?.n).join(', ')+'.':''].filter(Boolean).join('\n')};
const fmt=(v,d)=>{const a=Math.abs(v);return v.toLocaleString('fr-FR',{maximumFractionDigits:d??(a<10?1:0)})};
const argent=v=>{const s=v<0?'−':'',a=Math.abs(v);if(a>=1000)return s+(a/1000).toLocaleString('fr-FR',{maximumFractionDigits:a>=1e4?1:2})+' Bn $';if(a>=1)return s+a.toLocaleString('fr-FR',{maximumFractionDigits:a>=100?0:a>=10?1:2})+' Md $';if(a>=.001)return s+(a*1000).toLocaleString('fr-FR',{maximumFractionDigits:a>=.1?0:1})+' M $';return s+Math.round(a*1e6).toLocaleString('fr-FR')+' k $'};
const date=d=>new Date(2027,0,1+d).toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'});
root.JEU={occupe:0,avis,loiE,mot,interne:{ecrire,eff,relAdd,news,contexte,subie,D,tour,affame,emit:(k,d)=>emit(k,d)},lois,loiOk,MAXLOIS,CAT:X.CAT,art,ACC,permis,humeur,signer,situation,CONF,touche,guerreDe,agir,coutConf,P,ix,REG,BLOCS,TAX,SPEND,UNITS,SITES,RES,TECH,LAWS,GOALS,DIPLO,MIN,get S(){return S},set S(v){S=v;if(v)majNuk()},on(f){emit=(k,d)=>{root.POUV?.sur(k,d);f(k,d)}},neuve,jour,choisir,power,rank,revenue,budget,prod,conso,growth,target,estim,attaquer,vaincre,paix,missiles,atome,construire,siteCost,siteMet,lot,prixLot,recruter,cours,marche,emprunter,rembourser,chercher,voter,diplo,has,law,allies,mesAllies,dist,base,fmt,argent,date};
})(typeof window==='undefined'?globalThis:window);
