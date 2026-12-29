# Schémas imprimés des cours de 2nde : version fixe des animations de chaque page.
# clé -> (chapitre, ancre, svg). Ancre : id du svg animé (le schéma est placé après l'animation),
# ou texte commençant par ">" (le schéma est placé après le bloc qui contient ce texte).
# Usage : python3 schemas.py   (réécrit les blocs <!--schema:clé--> dans les pages)
import os, re, sys, math, random
from dessin import *
F={}
def fig(k,cle,ancre,svg): F[(k,cle)]=(ancre,svg)

gt=lambda x,y,s:f'<g transform="translate({x} {y})">{s}</g>'
# ---------------------------------------------------------------- 1. Précision
def ax(x0,x1,y,a,b,pas,fmt=lambda v:f'{v:g}'.replace('.',','),z=11,u=''):
    s=Ln(x0,y,x1,y); X=lambda v:x0+(v-a)*(x1-x0)/(b-a); v=a
    while v<=b+1e-9: s+=Ln(X(v),y-4,X(v),y+4)+T(X(v),y+17,fmt(v),z); v=round(v+pas,6)
    return s+(T(x1+8,y+4,u,z,'start') if u else ''),X
s1,X=ax(40,300,82,14,26,2,u='min')
s=T(170,14,'« Le trajet dure 20 minutes »',14)+T(170,32,'un physicien écrit : 20 ± 2 min',13,b=1)+Re(X(18),58,X(22)-X(18),24,OF,O)+s1+C(X(20),70,4,K)
def tab(x0,pts,t,st):
    a,X=ax(x0,x0+190,82,119.8,120.9,.2,lambda v:'' if round(v*10)%4 else f'{v:.1f}'.replace('.',','),10)
    q=T(x0+95,14,t,13,b=1)+T(x0+95,30,st,11.5)+Ln(X(120.2),40,X(120.2),82,V,1.4,'4 3')+a; c={}
    for v in pts: c[v]=c.get(v,0)+1; q+=C(X(v),82-6-(c[v]-1)*10,4.5,O if x0>500 else B)
    return q
fig(1,'ie','ieSvgCours',S(104,s,w=360))
# 1. deux familles d'erreurs
def tab(x0,pts,t,st,st2):
    a,X=ax(x0,x0+260,92,119.8,121,.2,lambda v:f'{v:.1f}'.replace('.',','),11,'cm')
    q=T(x0+130,14,t,14,b=1)+T(x0+130,31,st,12)+Ln(X(120.2),44,X(120.2),92,V,1.4,'4 3')+T(X(120.2)-6 if x0>300 else X(120.2)-24,52,'valeur vraie' ,11,'end',V)+a; c={}
    for v in pts: c[v]=c.get(v,0)+1; q+=C(X(v),86-(c[v]-1)*10,4.5,K)
    return q+T(x0+130,127,st2,12,i=1)
fig(1,'et','etSvgCours',S(132,tab(40,[120.1,120.2,120.2,120.3,120.4],'Erreurs aléatoires','cinq élèves mesurent la même table','résultats dispersés, des deux côtés'),tab(390,[120.5,120.6,120.6,120.7,120.8],'Erreur systématique','mètre ruban dont le bout est usé','résultats décalés, toujours du même côté')))
def cs(x,ch,sig,lab):
    q='';
    for i,(c,g) in enumerate(zip(ch,sig)):
        xx=x+i*24
        if c==',': q+=T(xx+11,34,',',22); continue
        q+=(Re(xx,12,22,28,BF,B,1.6,3) if g=='1' else Re(xx,12,22,28,W,M,1,3,'3 3'))+T(xx+11,34,c,20,c=K if g=='1' else G,b=g=='1')
    return q+T(x+len(ch)*12,58,lab,12)
fig(1,'sf','sfSvgCours',S(78,cs(40,'3,20','1.11','zéro final après la virgule : 3 CS'),cs(278,'0,0450','0.0111','zéros de tête non comptés : 3 CS'),cs(545,'205','111','zéro encadré : 3 CS'),T(350,75,'cadre plein : chiffre significatif ; cadre en pointillés : zéro qui ne compte pas',11,i=1)))
def sn(x,ch,pos,de,a,r,sens):
    q=''; X=lambda i:x+i*20
    for i,c in enumerate(ch): q+=T(X(i),48,c,20)
    for k in range(4 if sens<0 else 3):
        x1=de+sens*k*20; x2=x1+sens*20; q+=Pa(f'M{x1} 28 Q{(x1+x2)/2} 12 {x2} 28',O,1.4)+T((x1+x2)/2,13,str(k+1),10,c=O)
    return q+A(x+len(ch)*20+2,42,x+len(ch)*20+40,42)+T(x+len(ch)*20+52,48,a,18,'start',b=1)+T(x+90,72,r,12)
fig(1,'sn','snSvgCours',S(80,sn(40,'45000',0,130,'4,5 × 10^{4}','virgule décalée de 4 rangs vers la gauche',-1),sn(390,'0,0032',0,400,'3,2 × 10^{−3}','virgule décalée de 3 rangs vers la droite',1)))
def pose(x):
    q=''
    for j,(l,y) in enumerate([('12,4 ?',36),(' 3,17',58)]):
        for i,c in enumerate(l.replace('4 ?','4?')): q+=T(x+i*15,y,c,18,c=R if c=='?' else K)
    q+=T(x-20,58,'+',18)+Ln(x-26,66,x+70,66)
    for i,c in enumerate('15,57'): q+=T(x+i*15,86,c,18,c=G if i==4 else K)
    return Re(x+51,18,18,74,OF,O,1,2,'3 3')+q+Ln(x+53,90,x+67,72,R,1.6)
fig(1,'so','soSvgCours',S(118,T(165,12,'Somme : on compte les décimales',13,b=1),pose(60),T(160,40,'1 décimale',12,'start'),T(160,62,'2 décimales',12,'start'),A(150,82,176,82),T(184,87,'15,6',18,'start',b=1),T(165,112,'une décimale inconnue rend le reste inutile',12,i=1),
 Ln(350,6,350,112,M,1),T(525,12,'Produit : on compte les CS',13,b=1),T(400,40,'12',18,'start'),T(470,40,'2 CS',12,'start'),T(380,62,'×',18),T(400,62,'3,68',18,'start'),T(470,62,'3 CS',12,'start'),Ln(372,68,446,68),T(400,88,'44',18,'start',b=1),T(421,88,',16',18,'start',G),Ln(424,90,446,74,R,1.6),A(456,82,482,82),T(490,87,'44',18,'start',b=1),T(525,112,'on garde le plus petit nombre de CS : 2',12,i=1)))
fig(1,'mc','mcSvgCours',S(112,T(350,14,'Un cycliste parcourt 5,0 m à 1,1 m/s, puis 8,5 m à 3,0 m/s : durée totale *t* = *t*_{1} + *t*_{2}',13),
 Re(10,28,180,76,L,G,1,5),T(100,48,'*t*_{1} = 5,0 / 1,1 = 4,545… s',13),T(100,72,'*t*_{2} = 8,5 / 3,0 = 2,833… s',13),T(100,95,'on garde tous les chiffres',11,i=1),
 A(194,52,232,44),A(194,82,232,90),
 Re(238,26,300,34,W,V,1.5,5),T(388,48,'4,545… + 2,833… = 7,378… s   puis on arrondit',12.5),T(552,48,'7,4 s',17,'start',V,1),T(610,48,'juste',13,'start',V),
 Re(238,72,300,34,W,R,1.5,5,'5 3'),T(388,94,'arrondi trop tôt : 4,5 + 2,8',12.5),T(552,94,'7,3 s',17,'start',R,1),T(610,94,'faux',13,'start',R)))
def regle(x,a,b,sub,U,lab):
    X=lambda v:x+(v-a)*290/(b-a); q=Re(X(15.3-U) if sub>1 else X(15.3)-X(.5)+X(0),30,(X(U)-X(-U)),30,OF,O,1.3); q+=Re(x-8,38,306,26,'none')
    N=round((b-a)*sub)
    for i in range(N+1):
        v=a+i/sub; big=i%sub==0; q+=Ln(X(v),38,X(v),38+(12 if big else 7),K,1.2 if big else .8)
        if big: q+=T(X(v),61,f'{v:g}',10)
    return q+A(X(15.3),14,X(15.3),36,B,1.8,7)+T(X(15.3)+8,20,'15,3 cm',12,'start',B,1)+T(x+145,84,lab,12.5)
fig(1,'mu','muSvgCours',S(92,regle(20,13,18,1,.5,'graduation : 1 cm, donc *U*(*x*) = 1/2 = 0,5 cm'),regle(385,14,17,10,.05,'graduation : 0,1 cm, donc *U*(*x*) = 0,1/2 = 0,05 cm')))
s1,X=ax(90,450,62,14.8,15.8,.2,u='cm')
fig(1,'ci','ciSvgCours',S(98,Re(X(15),34,X(15.6)-X(15),28,OF,O),s1,Ln(X(15.3),26,X(15.3),62,B,2),T(X(15.3),18,'*x*_{mesuré} = 15,3',13,c=B),AA(X(15),48,X(15.3)-1,48,O),AA(X(15.3)+1,48,X(15.6),48,O),T((X(15)+X(15.3))/2,44,'*U*',12),T((X(15.3)+X(15.6))/2,44,'*U*',12),T(270,95,'*L* = 15,3 ± 0,3 cm : la valeur vraie est probablement entre 15,0 et 15,6 cm',13),w=560))

# ---------------------------------------------------------------- 2. Corps purs et mélanges
random.seed(4)
def loupe(x,y,r,pts): return C(x,y,r,W,K,1.6)+''.join(pts)
def semis(x,y,r,N,f,m=9,ymin=None):
    P=[];
    for _ in range(9000):
        if len(P)>=N: break
        a=random.uniform(-r,r);b=random.uniform(-r,r)
        if math.hypot(a,b)<r-7 and all(math.hypot(a-p[0],b-p[1])>m for p in P): P.append((a,b))
    return [f(x+a,y+b,i) for i,(a,b) in enumerate(P)]
pl=lambda x,y:C(x,y,4,K,K,.8); vi=lambda x,y:C(x,y,4,W,K,1.3)
def cas(x,t,ex,liq,dots,extra=''):
    return T(x+100,14,t,14,b=1)+T(x+100,30,ex,12,i=1)+liq+extra+C(x+48,84,9,'none',K,1,'3 2')+Ln(x+52,76,x+128,48,G,1,'4 3')+Ln(x+52,92,x+128,120,G,1,'4 3')+loupe(x+150,84,40,dots)
fig(2,'pm','pmSvgCours',S(150,cas(0,'Corps pur','eau',Be(18,44,60,80,.7,BF),semis(150,84,40,24,lambda a,b,i:vi(a,b))),
 cas(240,'Mélange homogène','eau sucrée',Be(258,44,60,80,.7,BF),semis(390,84,40,24,lambda a,b,i:pl(a,b) if i%4==0 else vi(a,b))),
 cas(480,'Mélange hétérogène','eau et sable',Be(498,44,60,80,.7,BF),[vi(a,b) for a,b in [(608,62),(622,58),(636,60),(650,63),(612,74),(627,72),(642,74),(657,76),(603,84),(619,85),(634,86),(650,87)]]+[pl(a,b) for a,b in [(604,99),(613,99),(622,99),(631,99),(640,99),(649,99),(609,107),(618,107),(627,107),(636,107),(645,107),(654,106)]],Re(499,108,58,16,M,'none',0)+''.join(C(502+i*6,110+(i%3)*5,1.8,K,K,.3) for i in range(10))),
 T(350,147,'un seul type de rond : une seule espèce ; deux types : au moins deux espèces',12,i=1)))
g=''.join(C(20+(i%20)*13,16+(i//20)*13,4.6,K if i<78 else W if i<99 else M,K,1) for i in range(100))
fig(2,'pr','prSvgCours',S(92,g,T(146,88,'100 entités de l\'air',12,i=1),C(312,20,5,K),T(324,24,'diazote N_{2} : 78 sur 100, soit 78 %',13,'start'),C(312,42,5,W),T(324,46,'dioxygène O_{2} : 21 %',13,'start'),C(312,64,5,M),T(324,68,'autres gaz : 1 %',13,'start'),w=560))
def grT(x,t,pts,lab,extra=''):
    return A(x,128,x,14,K,1.4,7)+A(x,128,x+250,128,K,1.4,7)+T(x+4,12,'température θ (°C)',11.5,'start')+T(x+250,143,'temps',11.5,'end')+Po([(x+a,b) for a,b in pts],B,2.4)+T(x+140,30,t,13,b=1)+extra+lab
fig(2,'sc','scSvgCours',S(150,grT(50,'Corps pur (eau)',[(6,46),(70,88),(165,88),(230,116)],T(100,58,'liquide',12,'start')+T(272,102,'solide',12,'start')+T(186,80,'palier : liquide + solide',12)+Ln(50,88,120,88,G,1,'3 3')+T(44,92,'0',12,'end')),
 grT(400,'Mélange (eau salée)',[(6,46),(74,90),(165,106),(230,122)],T(452,58,'liquide',12,'start')+T(492,86,'liquide + solide : pas de palier',12,'start'))))
def bech(x,t,a,b,c,sub): return Be(x,26,90,84,.86,BF)+Re(x+1,38 if c>0 else 74,88,36,OF,K,1)+T(x+45,60 if c>0 else 96,'E',15,b=1)+T(x+45,96 if c>0 else 60,'eau',13)+T(x+45,14,t,13,b=1)+T(x+45,128,sub,12)
fig(2,'dc','dcSvgCours',S(134,bech(60,'*d*_{E} &lt; 1',0,0,1,'E surnage'),bech(230,'*d*_{E} &gt; 1',0,0,-1,'E est au fond'),T(360,56,'E n\'est pas miscible à l\'eau (*d*_{eau} = 1).',13,'start'),T(360,78,'Exemple : l\'huile (*d* ≈ 0,9) flotte sur l\'eau.',13,'start')))
def tube(x,t,r,des): return des+T(x,96,t,13,b=1)+T(x,112,r,12)
def tb(x,f,h=36,ex=''): return Pa(f'M{x-13} {78-h} L{x-13} 66 Q{x-13} 80 {x} 80 Q{x+13} 80 {x+13} 66 L{x+13} {78-h} Z',K,.8,f)+Pa(f'M{x-13} 14 L{x-13} 66 Q{x-13} 80 {x} 80 Q{x+13} 80 {x+13} 66 L{x+13} 14',K,1.6)+ex
fl=lambda x,y,s=1:Pa(f'M{x} {y} C{x-9*s} {y-8*s} {x-3*s} {y-14*s} {x} {y-24*s} C{x+3*s} {y-14*s} {x+9*s} {y-8*s} {x} {y} Z',O,1.3,OF)
fig(2,'tc','>ravive une allumette',S(130,'<g transform="translate(0 12)">',tube(85,'eau H_{2}O','la poudre blanche bleuit',Be(35,34,34,44,.45,W)+A(74,60,94,60)+Be(102,34,34,44,.45,'#8fb3dc')),
 tube(262,'dioxyde de carbone CO_{2}','l\'eau de chaux se trouble',tb(262,M)+Pa('M262 6 L262 62',K,2)+''.join(C(262+d,e,2.2,W) for d,e in [(-6,60),(6,56),(5,68),(-5,70)])),
 tube(440,'dioxygène O_{2}','l\'allumette se ravive',tb(440,W,60)+Ln(440,0,440,44,K,2.4)+fl(440,62)),
 tube(615,'dihydrogène H_{2}','détonation à la flamme',tb(615,W,60)+Ln(660,30,634,16,K,2.4)+fl(632,18,.8)+''.join(Ln(615+math.cos(a)*7,12+math.sin(a)*7,615+math.cos(a)*15,12+math.sin(a)*15,R,1.6) for a in (-2.8,-2.2,-1.5,-.9))),'</g>'))
def ccm(x,h,t,app):
    q=T(x+75,14,t,13,b=1)+Re(x,24,150,126,W,K,1.6)+Re(x+1,134,148,15,BF,'none',0)+Ln(x,134,x+150,134,K,1)+Re(x+22,32,106,112,'#f7f7f7',K,1.2)+Ln(x+22,117,x+128,117,G,1,'4 3')
    for i,l in enumerate(('A','A + B','B')): q+=T(x+42+i*33,131,l,9.5)
    e=lambda i,y,f:E(x+42+i*33,y,6,4,f,K,1.2)
    if app: q+=Ln(x+22,42,x+128,42,G,1,'4 3')+e(0,94,K)+e(1,94,K)+e(1,64,W)+e(2,64,W)+Ln(x+30,94,x+92,94,O,.9,'2 2')+Ln(x+62,64,x+116,64,O,.9,'2 2')
    else: q+=e(0,117,K)+e(1,117,M)+e(2,117,W)
    return q
fig(2,'ch','chSvgCours',S(156,ccm(110,0,'avant l\'élution',0),A(272,86,318,86),T(295,62,'l\'éluant',11)+T(295,76,'monte',11),ccm(330,0,'après l\'élution',1),T(100,121,'ligne de dépôt',12,'end'),T(100,146,'éluant',12,'end'),T(490,46,'front de l\'éluant',12,'start'),T(490,68,'même hauteur : espèce B',12,'start'),T(490,98,'même hauteur : espèce A',12,'start'),T(490,122,'A + B donne deux taches :',12,'start'),T(490,137,'c\'est un mélange',12,'start')))

# ---------------------------------------------------------------- 3. Solutions
def ion(x,y,s): return C(x,y,9,RF if s=='+' else BF,K,1.2)+T(x,y+4.5,s,13,b=1)
def glu(x,y): return Po([(x+9*math.cos(a*math.pi/3),y+9*math.sin(a*math.pi/3)) for a in range(7)],K,1.3,OF)
P=[(24,64),(50,57),(78,65),(104,57),(38,89),(66,86),(96,89),(124,77)]
def cuve(x,t,o,ex): return Be(x,34,144,70,.86,'#f1f6fb')+''.join(o(x+a,b,i) for i,(a,b) in enumerate(P))+T(x+72,14,t,13,b=1)+T(x+72,121,ex,12.5)
fig(3,'st','stSvgCours',S(128,cuve(90,'Soluté ionique : des ions',lambda a,b,i:ion(a,b,'+−'[i%2]),'Na^{+}(aq) + Cl^{−}(aq)'),cuve(450,'Soluté moléculaire : des molécules',lambda a,b,i:glu(a,b),'C_{6}H_{12}O_{6}(aq), glucose')))
def sat(x,t,N,dep,l1,l2):
    random.seed(7); p=[(x+random.uniform(8,92),random.uniform(52,96)) for _ in range(N)]
    return Be(x,30,100,80,.76,BF)+''.join(C(a,b,2.6,K) for a,b in p)+(''.join(C(x+8+i*7+(j*3),106-j*6,2.8,K) for j in range(2) for i in range(13-j)) if dep else '')+T(x+50,14,t,13,b=1)+T(x+114,58,l1,13,'start')+T(x+114,78,l2,13,'start')+(A(x+150,100,x+104,104,K,1.2,6)+T(x+154,103,'dépôt solide',12.5,'start') if dep else '')
fig(3,'mc','mcSvgCours',S(118,sat(40,'Solution non saturée',14,0,'on introduit 25 g pour 1 L','*t* = 25 g·L^{−1} &lt; *s*'),sat(390,'Solution saturée',28,1,'on introduit 70 g pour 1 L','*t* = *s* = 50 g·L^{−1}')))
def teint(i,x,l,y=8,S_=0):
    c=['#fff3e8','#fcdcbd','#f3b27a','#d97f35','#9c4a0a'][i] if i<5 else '#e59a57'
    return Re(x,y,34,46,c,K,2.2 if S_ else 1.3,4)+T(x+17,y+62,l,13,b=S_)
fig(3,'cs','csSvgCours',S(134,*[teint(i,90+i*66,f'*t*_{{{i+1}}}') for i in range(5)],A(90,82,392,82,G,1.2,6),T(241,97,'concentration croissante',11.5,i=1),teint(5,510,'S',8,1),T(527,86,'solution inconnue',12),T(300,126,'teinte de S comprise entre celles des étalons 3 et 4, donc *t*_{3} &lt; *t* &lt; *t*_{4}',14,b=0)))

# ---------------------------------------------------------------- 4. Mouvements
def auto(x,y): return Re(x-14,y-7,28,14,L,K,1.4,4)+Re(x-6,y-5,12,10,W,K,1,2)
fig(4,'vh','vhSvg',S(108,T(130,12,'« 50 km/h » : où sera la voiture ?',13),auto(130,62),*[A(130+20*math.cos(a),62+20*math.sin(a),130+42*math.cos(a),62+42*math.sin(a),G,1.4,6,'4 3') for a in [i*math.pi/4 for i in range(8)]],T(215,58,'?',18,c=G),T(420,12,'avec une flèche, on le sait',13),auto(340,54),A(356,54,470,54,O,2.6,10),Ve(405,46,'v','',O,16),C(560,54,12,'none',G,1.2,'4 3'),T(560,84,'position prévue',12),w=640))
fig(4,'va','vaSvg',S(128,Ln(60,122,370,18,G,1,'6 4'),A(150,92,290,45,O,3,11),C(150,92,4.5,K),T(143,110,'M',14),Ve(196,64,'v','',O,17),Ln(156,108,296,61,K,1),Ln(152,102,160,114,K,1),Ln(292,55,300,67,K,1),T(236,98,'valeur : longueur de la flèche',13,'start'),T(376,22,'direction : la droite',13,'start'),T(312,56,'sens : la pointe',13,'start'),T(135,86,'point d\'application',13,'end'),w=560))
par=lambda x,x0,l,h,y:y-h*(1-((x-x0-l/2)/(l/2))**2)
def lob(x0,l,h,y,us):
    q=Po([(x0+i*l/40,par(x0+i*l/40,x0,l,h,y)) for i in range(41)],G,1.2,'none','5 4')
    for u in us:
        x=x0+u*l; yy=par(x,x0,l,h,y); vx=26; vy=-8*h*(.5-u)/l*1*vx/1; q+=A(x,yy,x+vx,yy+vy,O,2.2,8)+C(x,yy,5,L,K,1.4)
    return q
fig(4,'vl','vlSvg',S(120,Ln(20,112,400,112),lob(60,280,84,108,[.04,.27,.5,.73]),Ve(92,68,'v','',O,16),T(380,40,'La flèche part toujours de la bille.',13,'start'),T(380,62,'Elle change de direction et de longueur',13,'start'),T(380,82,'au cours du mouvement.',13,'start')))
def rep(x):
    pts=[(0,0),(1,1.75),(2,3),(3,3.75),(4,4),(5,3.75),(6,3)]; X=lambda a:x+a*34; Y=lambda b:118-b*22; q=A(x,118,x+250,118,K,1.3,7)+A(x,118,x,14,K,1.3,7)+T(x+250,133,'*x* (m)',12)+T(x+6,16,'*y* (m)',12,'start')
    for i in range(1,7): q+=Ln(X(i),115,X(i),121)+T(X(i),133,str(i),10.5)
    for i in range(1,5): q+=Ln(x-3,Y(i),x+3,Y(i))+T(x-7,Y(i)+4,str(i),10.5,'end')
    for i,(a,b) in enumerate(pts): q+=C(X(a),Y(b),5,OF,K,1.3)+T(X(a)+(8 if i<3 else 0),Y(b)-(6 if i<3 else 10),f'{i*.2:.1f} s'.replace('.',','),10,'start' if i<3 else 'middle')
    return q
fig(4,'fr','frSvgCours',S(138,rep(50),Re(370,18,270,28,L,G,1,5),T(505,37,'repère : où est le ballon ? (*x* ; *y*)',13),Re(370,54,270,28,L,G,1,5),T(505,73,'horloge : à quel instant ? (*t*)',13),T(505,108,'repère + horloge = référentiel',14.5,b=1)))
def tr(x,t,pts,e): return Po(pts,G,1.2,'none','5 4')+''.join(C(a,b,4.2,K) for a,b in e)+T(x,14,t,13,b=1)
c1=[(100+(i*20)-80,70-(i*6)+20) for i in range(9)]
c2=[(350+44*math.cos(a),68+44*math.sin(a)) for a in [i*math.pi/20 for i in range(41)]]
c3=[(500+i*4,70+26*math.sin(i/7)*(1+i/80)-i*.2) for i in range(43)]
fig(4,'tt','ttSvgCours',S(136,tr(100,'rectiligne',c1,c1),tr(350,'circulaire',c2,c2[::4][:-1]),tr(585,'curviligne',c3,c3[::5]),T(100,132,'portion de droite',12,i=1),T(350,132,'portion de cercle',12,i=1),T(585,132,'les autres cas',12,i=1)))
def deux(x,vec): return Pa(f'M{x} 100 C{x+30} 10 {x+150} 90 {x+200} 26',K,1.3,'none','6 4')+Pa(f'M{x} 100 C{x+80} 130 {x+190} 120 {x+200} 26',K,1.3,'none','2 3')+T(x-6,116,'M',14,'end')+T(x+208,26,"M'",14,'start')+vec+C(x,100,4,K)+C(x+200,26,4,K)
fig(4,'dv','dvSvgCours',S(126,deux(50,A(50,100,246,28,O,2.8,10)),Ve(130,58+30,"MM'",'',O,15),T(70,48,'trajet 1',12),T(205,108,'trajet 2',12,'start'),T(300,54,'Deux trajets différents, un seul',13,'start'),T(300,74,'vecteur déplacement : de M vers M\'.',13,'start'),w=560))
fig(4,'av','av2SvgCours',S(126,deux(50,Ln(50,100,250,26,G,1.1)+A(50,100,132,69.7,B,3.2,10)),Ve(76,72,'v','moy',B,16),T(205,108,'même durée Δ*t*',12,'start'),T(300,44,'Même vecteur déplacement et même durée :',13,'start'),T(300,64,'les deux systèmes ont le même',13,'start'),T(300,84,'vecteur vitesse moyenne.',13,'start')))
def arc(x,us,lab):
    f=lambda u:(x+190*u,104-84*math.sin(u*math.pi*.62)); q=Po([f(i/30) for i in range(31)],K,1.3,'none','5 4'); a=f(.12)
    for u,k in us:
        b=f(u); q+=Ln(a[0],a[1],b[0],b[1],G,1)+C(b[0],b[1],3.6,W,K,1.3)+T(b[0]-5,b[1]-7,k,12,'end' if u<.5 else 'middle')
    return q,a,f
q,a,f=arc(40,[(.95,"M'_{1}"),(.62,"M'_{2}"),(.36,"M'_{3}")],'')
q2,a2,f2=arc(390,[],''); u=f2(.125); th=math.atan2(u[1]-a2[1],u[0]-a2[0])
fig(4,'vt','vtSvgCours',S(132,q,C(a[0],a[1],4,K),T(a[0]-8,a[1]+4,'M',14,'end'),T(150,128,'plus Δ*t* est courte, plus M\' se rapproche de M',12.5,i=1),A(270,64,330,64),q2,Ln(a2[0]-28*math.cos(th),a2[1]-28*math.sin(th),a2[0]+100*math.cos(th),a2[1]+100*math.sin(th),G,1,'4 3'),A(a2[0],a2[1],a2[0]+62*math.cos(th),a2[1]+62*math.sin(th),O,2.8,10),C(a2[0],a2[1],4,K),T(a2[0]+10,a2[1]+10,'M',14,'start'),Ve(a2[0]+14,a2[1]-46,'v','',O,16,'end'),T(a2[0]+82,18,'tangente à la trajectoire',12,'start'),T(500,128,'le vecteur vitesse est porté par la tangente en M',12.5,i=1))) 
def wag(x,y,op=1): return Re(x,y,60,26,W if op else 'none',K,1.3,4)+C(x+14,y+30,4,W)+C(x+46,y+30,4,W)
def train(x0,mode):
    q=''
    if mode: 
        for i in range(3): q+=wag(x0+i*80,34)+C(x0+30+i*80,48,5,O,K,1)
        q+=Ln(x0-10,69,x0+240,69)+A(x0+30,24,x0+200,24,O,1.6,8)
    else: q+=wag(x0+80,34)+C(x0+110,48,5,O,K,1)+Ln(x0+20,69,x0+210,69,G,1.2,'5 4')+A(x0+100,82,x0+50,82,G,1.4,7)+T(x0+108,86,'le quai recule',11,'start')
    return q
fig(4,'rel','relSvgCours',S(122,T(155,12,'Référentiel : le quai',13,b=1),train(40,1),T(155,90,'positions successives du passager : alignées',12),T(155,114,'le passager est en mouvement',13,i=1),T(525,12,'Référentiel : le train',13,b=1),train(410,0),T(525,114,'le passager est immobile',13,i=1)))
def chro(y,t,xs,vs):
    q=T(132,y+5,t,13,'end',b=1)
    for x,v in zip(xs,vs): q+=(A(150+x,y,150+x+v,y,O,2.2,7) if v else '')+C(150+x,y,3.6,K)
    return q
fig(4,'mn','mnSvgCours',S(116,'<g transform="translate(0 11)">',chro(18,'uniforme',[i*62 for i in range(7)],[36]*6+[0]),chro(50,'accéléré',[0,18,54,108,180,270,378],[12,20,28,36,46,56,0]),chro(82,'décéléré',[378-v for v in (378,270,180,108,54,18,0)],[56,46,36,28,20,12,0]),Ve(162,12,'v','',O,13),T(560,22,'points à intervalles égaux,',11.5,'start'),T(560,36,'flèches de même longueur',11.5,'start'),T(560,58,'la valeur augmente',11.5,'start'),T(560,86,'la valeur diminue',11.5,'start'),T(340,102,'positions relevées à intervalles de temps égaux',11.5,i=1),'</g>'))

# ---------------------------------------------------------------- 5. Forces
fig(5,'fv','fvSvgCours',S(122,'<g transform="translate(18 0)">',Ln(40,112,360,26,G,1,'6 4'),A(120,90.5,270,50,O,3,11),C(120,90.5,4.5,K),T(112,108,'M',14),Ve(172,62,'F','',O,17),Ln(126,106,276,65.5,K,1),Ln(123,100,129,112),Ln(273,59,279,71),T(206,108,'norme : 300 N, soit 3 graduations',13,'start'),T(366,30,'direction : la droite d\'action',13,'start'),T(290,66,'sens',13,'start'),T(108,84,'point d\'application',13,'end'),Ln(400,72,450,72,K,1.6),Ln(400,67,400,77),Ln(450,67,450,77),T(458,77,'échelle : 100 N',12.5,'start'),'</g>',w=600))
def para(x): return Pa(f'M{x-44} 46 Q{x} -10 {x+44} 46 Q{x+30} 38 {x+15} 46 Q{x} 38 {x-15} 46 Q{x-30} 38 {x-44} 46 Z',K,1.3,L)+Ln(x-44,46,x,82,K,.8)+Ln(x+44,46,x,82,K,.8)+Ln(x-15,46,x,82,K,.8)+Ln(x+15,46,x,82,K,.8)+C(x,84,5,W)+Ln(x,89,x,104,K,2)+Ln(x,104,x-6,116,K,1.6)+Ln(x,104,x+6,116,K,1.6)+Ln(x-9,92,x+9,92,K,1.6)
fig(5,'pa','paraSvgCours',S(134,para(80),T(80,131,'situation réelle',12,i=1),A(150,70,205,70),T(178,60,'on modélise',11.5),C(260,68,4.5,K),T(248,72,'M',14,'end'),A(260,68,260,14,B,2.8,10),A(260,68,260,122,O,2.8,10),Ve(272,28,'F','air/parachutiste',B,15),Ve(272,112,'P','',O,15),T(400,58,'Le système est réduit au point M.',13,'start'),T(400,78,'Chaque action devient une flèche',13,'start'),T(400,98,'qui part de M.',13,'start')))
def ar(x):
    return Ln(x,8,x,136,G,1,'5 4')+T(x+6,16,'droite d\'action',11.5,'start',G)+Re(x-34,52,68,20,OF,K,1.4)+T(x-40,66,'livre',12.5,'end')+Re(x-90,72,180,8,L,K,1.4)+Ln(x-80,80,x-80,132,K,2)+Ln(x+80,80,x+80,132,K,2)+T(x+96,80,'table',12.5,'start')+A(x,72,x,28,B,2.8,9)+A(x,72,x,116,O,2.8,9)+C(x,72,3,K)+Ve(x+10,42,'F','table/livre',B,14)+Ve(x+10,112,'F','livre/table',O,14)
def aim(x,y,a,b): return Re(x,y,34,26,L,K,1.3)+Re(x+34,y,34,26,W,K,1.3)+T(x+(8 if a=='S' else 26),y+10 if 0 else y+23,a,12)+T(x+(8+34 if b=='S' else 60),y+23,b,12)
fig(5,'ra','raSvgCours',S(140,T(40,14,'contact',13,'start',b=1),ar(170),T(410,14,'à distance',13,'start',b=1),aim(440,58,'S','N'),aim(560,58,'N','S'),T(474,96,'aimant 1',12.5),T(594,96,'aimant 2',12.5),Ln(412,66,656,66,G,1,'5 4'),A(474,66,418,66,B,2.8,9),A(594,66,650,66,O,2.8,9),C(474,66,3,K),C(594,66,3,K),Ve(414,46,'F','2/1',B,14),Ve(632,46,'F','1/2',O,14),T(534,122,'même droite d\'action, même valeur, sens contraires',12,i=1)))
fig(5,'gf','gfSvgCours',S(118,Ln(60,52,420,52,G,1,'5 4'),C(100,52,30,BF,K,1.5),C(380,52,16,OF,K,1.5),A(100,52,190,52,B,2.8,10),A(380,52,290,52,O,2.8,10),C(100,52,3.5,K),C(380,52,3.5,K),T(100,72,'A',14),T(382,84,'B',14),Ve(148,42,'F','B/A',B,15),Ve(300,42,'F','A/B',O,15),AA(100,98,380,98),Ln(100,86,100,103,G,1),Ln(380,88,380,103,G,1),T(240,113,'distance *d* entre les centres',12.5),T(450,46,'Masses différentes, mais',13,'start'),T(450,66,'forces de même valeur.',13,'start')))
def astre(x,nm,g,P,l): return Pa(f'M{x-60} 62 Q{x} 40 {x+60} 62 L{x+60} 72 Q{x} 56 {x-60} 72 Z',K,1.3,L)+Re(x-12,28,24,24,OF,K,1.3)+A(x,40,x,40+l,O,2.8,9)+C(x,40,2.6,K)+T(x,14,nm,14,b=1)+T(x-66,40,f'*g* = {g}',12,'end') + Ve(x+10,40+l-2 if l>40 else 92,'P','',O,14)+T(x+30 if 1 else x,40+l-2 if l>40 else 92,f'= {P} N',13,'start')
fig(5,'wc','wcSvgCours',S(150,astre(150,'Terre','9,8 N·kg^{−1}',784,98),astre(390,'Mars','3,7 N·kg^{−1}',296,37),astre(606,'Lune','1,6 N·kg^{−1}',128,16),T(470,128,'même masse *m* = 80 kg partout : seul le poids change',12.5,i=1)))
th=math.radians(20)
def incl(x):
    q=Po([(x-90,112),(x+90,112),(x+90,112-180*math.tan(th)),(x-90,112)],K,1.4,L); cx,cy=x+10,112-100*math.tan(th); ux,uy=math.cos(th),-math.sin(th); nx,ny=-math.sin(th),-math.cos(th)
    P=[(cx-18*ux,cy-18*uy),(cx+18*ux,cy+18*uy),(cx+18*ux+24*nx,cy+18*uy+24*ny),(cx-18*ux+24*nx,cy-18*uy+24*ny)]
    return q,P,(cx+12*nx,cy+12*ny),(nx,ny)
q1,P1,c1_,nn=incl(400); q2,P2,c2_,_=incl(606)
fig(5,'cf','cfSvgCours',S(152,T(40,16,'fil',13,b=1),Ln(60,20,120,20,K,2),*[Ln(62+i*9,20,68+i*9,14,K,1) for i in range(6)],Ln(90,20,90,74,K,1.4),C(90,82,10,OF),A(90,82,90,36,B,2.8,9),A(90,82,90,128,O,2.8,9),Ve(100,48,'F','fil/système',B,14),Ve(100,122,'P','',O,14),
 T(235,12,'support horizontal',13,b=1),Re(180,94,110,8,L),Re(217,70,36,24,OF),A(235,82,235,36,B,2.8,9),A(235,82,235,128,O,2.8,9),Ve(245,48,'F','support',B,14),Ve(245,126,'P','',O,14),
 T(400,12,'incliné, sans frottement',13,b=1),q1,Po(P1+[P1[0]],K,1.3,OF),A(*c1_,c1_[0]+46*nn[0],c1_[1]+46*nn[1],B,2.8,9),A(*c1_,c1_[0],c1_[1]+48,O,2.8,9),Ve(c1_[0]+8,c1_[1]+42,'P','',O,14),Ve(400,40,'F','support',B,14),T(400,130,'perpendiculaire à la surface',12,i=1),
 T(610,12,'incliné, avec frottements',13,b=1),q2,Po(P2+[P2[0]],K,1.3,OF),A(*c2_,c2_[0],c2_[1]-46,B,2.8,9),A(*c2_,c2_[0],c2_[1]+46,O,2.8,9),Ve(c2_[0]+8,c2_[1]+42,'P','',O,14),Ve(622,40,'F','support',B,14),T(610,130,'le système reste immobile :',12,i=1),T(610,145,'force opposée au poids',12,i=1)))

# ---------------------------------------------------------------- 6. Inertie
def raq(x): return f'<g transform="rotate(14 {x} 60)">'+E(x,44,11,30,W,K,1.8)+''.join(Ln(x-9,30+i*9,x+9,30+i*9,G,.6) for i in range(4))+Ln(x,74,x-0,108,K,3.5)+'</g>'
fig(6,'fe','feSvgCours',S(122,T(170,12,'avant la frappe',13,b=1),raq(40),*[C(100+i*42,64,5,OF) for i in range(6)],A(226,64,182,64,O,2.6,9),Ve(196,54,'v','avant',O,14),T(200,96,'positions régulières',12,i=1),A(330,60,372,60),T(530,12,'après la frappe',13,b=1),raq(400),*[C(434+i*62,63-i*12+i*i*.8,5,OF) for i in range(5)],A(496,51.8,554,42.2,O,2.6,9),Ve(500,34,'v','après',O,14),T(560,96,'la direction et la valeur ont changé',12,i=1)))
def fb(x,a1,l1,a2,l2,ok,l):
    return gt(0,14,fb_(x,a1,l1,a2,l2,ok,l))
def fb_(x,a1,l1,a2,l2,ok,l):
    p=lambda a,l:(x+l*math.cos(a),50-l*math.sin(a)); q=Ln(x-78,50+78*math.tan(a1)*1,x+78,50-78*math.tan(a1),G,1,'4 3') if abs(a1)<1 else ''
    return q+A(x,50,*p(a1,l1),B,2.8,9)+A(x,50,*p(a2,l2),O,2.8,9)+C(x,50,4,K)+Ve(p(a1,l1)[0]-14,p(a1,l1)[1]-10,'F','1',B,14)+Ve(p(a2,l2)[0]-6,p(a2,l2)[1]-10 if a2<=math.pi else p(a2,l2)[1]+24,'F','2',O,14)+T(x,98,l,12.5)+T(x,115,ok,12.5,b=1)
fig(6,'fb','fbSvgCours',S(134,fb(130,0,64,math.pi,64,'se compensent','même droite, sens opposés, même valeur'),fb(370,0,64,math.pi,34,'ne se compensent pas','valeurs différentes'),fb(590,0,64,math.pi*.8,64,'ne se compensent pas','droites d\'action différentes')))
def file(y,xs,vs,x0): 
    q=''
    for x,v in zip(xs,vs): q+=(A(x0+x,y,x0+x+v,y,O,2.2,7) if v else '')+C(x0+x,y,3.4,K)
    return q
fig(6,'cf','cfSvgCours',S(150,Re(40,72,300,14,L,K,1.3),*[Ln(50+i*14,69,50+i*14,66,G,1) for i in range(21)],T(48,58,'table à coussin d\'air',12,'start'),Re(236,58,44,10,OF,K,1.4,3),A(258,63,258,18,B,2.8,9),A(258,63,258,108,O,2.8,9),C(258,63,3,K),Ve(268,30,'F','table/palet',B,14),Ve(268,106,'P','',O,14),file(128,[i*48 for i in range(6)],[32]*5+[0],50),Ve(58,120,'v','',O,14),T(170,147,'positions régulièrement espacées',12,i=1),T(390,52,'*Les forces se compensent :*',13,'start'),Ve(400,80,'P','',K,14),T(418,80,'+',13,'start'),Ve(434,80,'F','table/palet',K,14),T(500,80,'=',13,'start'),Ve(516,80,'0','',K,14),Ve(390,108,'v','',K,14),T(406,108,'ne varie pas : le mouvement est',13,'start'),T(390,127,'rectiligne uniforme.',13,'start',b=1)))
fig(6,'nc','ncSvgCours',S(150,Re(40,86,320,12,L,'none',0),Ln(40,86,360,86,K,1.4),T(48,80,'sable',12,'start'),C(250,66,20,W,K,1.5),A(250,66,250,122,O,2.8,9),A(250,86,240,28,B,2.8,9),A(230,66,196,66,V,2.8,9),Ve(260,118,'P','',O,14),Ve(262,34,'F','sable/ballon',B,14),Ve(150,56,'F','air/ballon',V,14),file(128,[0,62,112,150,176,192,200],[46,38,28,20,12,0,0],50),Ve(58,120,'v','',O,14),T(170,147,'positions de plus en plus rapprochées',12,i=1),T(390,56,'*Les forces ne se compensent pas.*',13,'start'),Ve(390,84,'v','',K,14),T(406,84,'varie (sa valeur diminue) :',13,'start'),T(390,104,'le mouvement n\'est pas',13,'start'),T(390,123,'rectiligne uniforme.',13,'start',b=1)))
def tubn(x,t,yb,yp,f):
    q=Re(x,22,70,116,W,K,1.6,14)+T(x+35,14,t,13,b=1)
    for i,(a,b) in enumerate(zip(yb,yp)): q+=C(x+22,a,5,K if i==len(yb)-1 else M,K,1)+Pa(f'M{x+42} {b+5} Q{x+48} {b-8} {x+58} {b-5} Q{x+54} {b+4} {x+42} {b+5}',K,1,W if i==len(yb)-1 else L)
    return q
fig(6,'ff','ffSvgCours',S(156,tubn(40,'vide',[36,44,66,102,128],[36,44,66,102,128],0),T(75,152,'bille et plume ensemble',11.5,i=1),C(180,70,4,K),A(180,70,180,120,O,2.8,9),Ve(190,116,'P','',O,14),T(150,40,'seul le poids agit :',12.5,'start'),T(150,56,'chute libre',13,'start',b=1),
 tubn(380,'air',[36,44,66,102,128],[36,40,47,55,63],1),T(415,152,'la plume est freinée',11.5,i=1),C(530,84,4,K),A(530,84,530,132,O,2.8,9),A(530,84,530,54,B,2.8,9),Ve(540,130,'P','',O,14),Ve(540,66,'F','air/plume',B,14),T(490,26,'le poids et l\'air agissent :',12.5,'start'),T(490,42,'ce n\'est pas une chute libre',13,'start',b=1)))
def jong(x,t,up):
    hs=[0,34,60,78,88]; vs=[34,26,18,10,0]; q=T(x,12,t,13,b=1)
    for h,v in zip(hs,vs):
        y=122-h; q+=(A(x,y,x,y-v if up else y+v*.9,O,2.4,7) if v else '')+C(x,y,4.4,L)
    return q
def jong(x,t,up):
    ys=[136,100,72,52,40]; vs=[30,23,16,9,0]; q=T(x,14,t,13,b=1)
    for i,(y,v) in enumerate(zip(ys,vs)):
        q+=C(x,y,4.4,L)+(A(x+16,y+(0 if up else -v*.9),x+16,y-(v if up else 0),O,2.4,7) if v and up else A(x+16,y-v*.5,x+16,y+v*.5,O,2.4,7) if v else '')
    return q+T(x+24,44,'*v* = 0' ,12,'start')
fig(6,'fv','fvSvgCours',S(152,jong(80,'montée',1),Ve(104,112,'v','',O,14),T(150,70,'vers le haut,',12.5,'start'),T(150,87,'sa valeur diminue',12.5,'start'),jong(320,'descente',0),Ve(344,140,'v','',O,14),T(390,70,'vers le bas,',12.5,'start'),T(390,87,'sa valeur augmente',12.5,'start'),Ln(530,20,530,140,M,1),C(570,60,4.4,L),A(570,60,570,106,B,2.8,9),Ve(580,102,'P','',B,14),T(550,30,'à tout instant,',12.5,'start'),T(550,46,'une seule force',12.5,'start')))

# ---------------------------------------------------------------- 7. Atome
def noy(x,y,Z,N,r=7,seed=1,lab=1):
    tot=Z+N; P=[]; gr=[(0,0)]+[(r*1.75*k*math.cos(t+k),r*1.75*k*math.sin(t+k)) for k in range(1,8) for t in [2*math.pi*j/(6*k) for j in range(6*k)]]
    ty=['p']*Z+['n']*N; random.seed(seed); random.shuffle(ty); q=''
    for (a,b),t in list(zip(gr,ty))[::-1]: q+=C(x+a,y+b,r,RF if t=='p' else W,K,1)+(T(x+a,y+b+r*.55,'+',r*1.7,b=1) if t=='p' and lab else '')
    return q
def el(x,y): return C(x,y,5,K)+Ln(x-2.6,y,x+2.6,y,W,1.3)
def leg(x,y): return C(x,y,7,RF)+T(x,y+4,'+',12,b=1)+T(x+13,y+4,'proton : charge +*e*',12.5,'start')+C(x,y+22,7,W)+T(x+13,y+26,'neutron : charge nulle',12.5,'start')+el(x,y+44)+T(x+13,y+48,'électron : charge −*e*',12.5,'start')
Q=[(34,-40),(-48,-22),(52,18),(-30,46),(8,60),(-60,20)]
fig(7,'am','amSvgCours',S(148,C(110,74,68,'#fafafa',G,1,'4 4'),noy(110,74,6,6,6.5),*[el(110+a,74+b) for a,b in Q],Ln(122,66,214,40,G,1),T(218,44,'noyau : 6 protons et 6 neutrons',13,'start'),Ln(168,92,214,86,G,1),T(218,90,'6 électrons autour du noyau',13,'start'),T(110,146,'',12),T(218,122,'charge totale : 6 × (+*e*) + 6 × (−*e*) = 0',13,'start'),T(218,22,'Atome de carbone (*Z* = 6)',14,'start',b=1),leg(520,46)))
fig(7,'as','asSvgCours',S(130,C(90,58,50,'#fafafa',K,1.3,'4 4'),C(90,58,1.1,R,R,.5),A(90,58,90,10,K,1,5),T(84,38,'10^{−10} m',10.5,'end'),T(90,122,'atome',13),Ln(93,57,250,20,G,1,'4 3'),Ln(93,59,250,98,G,1,'4 3'),T(196,62,'× 100 000',14,b=1),C(290,58,40,W,K,1.3),noy(290,58,6,6,8),T(290,122,'noyau : rayon 10^{−15} m',13),T(380,46,'Entre le noyau et les électrons : du vide.',13,'start'),T(380,68,'L\'atome a une structure lacunaire.',13,'start')))
def nz(x,y,a,z,s,k=26): return T(x-3,y-k*.42,a,k*.6,'end')+T(x-3,y+k*.16,z,k*.6,'end')+T(x,y,s,k,'start',b=1)
fig(7,'nc','ncSvgCours',S(112,nz(230,66,'63','29','Cu',44),Ln(150,34,184,42,G,1.1),T(146,30,'*A* : nombre de nucléons',13,'end'),T(146,46,'(protons + neutrons)',12,'end'),Ln(150,84,184,74,G,1.1),T(146,82,'*Z* : nombre de protons',13,'end'),T(146,98,'(numéro atomique)',12,'end'),Ln(294,52,330,52,G,1.1),T(336,56,'symbole de l\'élément',13,'start'),T(500,38,'63 nucléons',13,'start'),T(500,58,'29 protons',13,'start'),Ln(496,64,640,64),T(500,82,'63 − 29 = 34 neutrons',13,'start',b=1)))
def ionf(x,Z,N,pos,t,l1,l2,ghost=None):
    q=C(x,66,44,'#fafafa',G,1,'4 4')+noy(x,66,Z,N,6 if Z<5 else 4.6)+''.join(el(x+a,66+b) for a,b in pos)
    if ghost: q+=C(x+ghost[0],66+ghost[1],5,W,K,1.2,'2 2')
    return q+T(x,14,t,14,b=1)+T(x,126,l1,12)+T(x,142,l2,12)
F9=[(44*math.cos(t),44*math.sin(t)) for t in [i*2*math.pi/9 for i in range(9)]]
F10=[(44*math.cos(t),44*math.sin(t)) for t in [i*2*math.pi/10 for i in range(10)]]
fig(7,'if','ifSvgCours',S(148,ionf(70,3,4,[(30,-32),(-34,28),(-28,-34)],'atome Li','3 protons, 3 électrons','neutre'),A(126,66,196,66),T(161,56,'perd 1 électron',11),ionf(252,3,4,[(-34,28),(-28,-34)],'cation Li^{+}','3 protons, 2 électrons','charge +*e*'),Ln(340,20,340,130,M,1),ionf(420,9,10,F9,'atome F','9 protons, 9 électrons','neutre'),A(476,66,546,66),T(511,56,'gagne 1 électron',11),ionf(604,9,10,F10,'anion F^{−}','9 protons, 10 électrons','charge −*e*')))
def ligne(y,cs,b=0,f=None): return (Re(20,y-17,600,24,f,'none',0) if f else '')+''.join(T(x,y,c,13,b=b or (i==2)) for i,(x,c) in enumerate(zip((110,260,380,490,580),cs)))+Ln(20,y+7,620,y+7,M,.8)
fig(7,'se','seSvgCours',S(118,ligne(22,('entité','écriture du noyau','protons (*Z*)','neutrons','électrons'),1,L),ligne(48,('atome de cuivre Cu','','29','34','29')),ligne(74,('ion cuivre Cu^{2+}','','29','34','27')),ligne(100,('autre atome de cuivre','','29','36','29')),Re(338,28,84,80,'none',O,2,4),T(424,117,'même Z : même élément',12,'start',O) if 0 else '',*[nz(254,y+1,a,'29','Cu',15) for y,a in ((48,'63'),(74,'63'),(100,'65'))],w=640))
def mm(x,ob,t,dots,l): return ob+T(x+50,118,t,13,b=1)+Ln(x+60,40,x+108,18,G,1,'4 3')+Ln(x+60,62,x+108,86,G,1,'4 3')+C(x+140,52,40,W,K,1.5)+dots+T(x+140,118,l,12.5)
fer=''.join(C(140+a,52+b,6.5,M,K,1) for a,b in [(i*13+(j%2)*6.5,j*11.3) for i in range(-3,4) for j in range(-3,4)] if math.hypot(a,b)<33)
def h2o(x,y,t): c,s=math.cos(t),math.sin(t); f=lambda a,b:(x+a*c-b*s,y+a*s+b*c); u,v=f(-6,5),f(6,5); return C(*u,3.6,W,K,1)+C(*v,3.6,W,K,1)+C(x,y,5.6,RF,K,1)
random.seed(3); eau=''.join(semis(0,0,33,9,lambda a,b,i:h2o(a,b,i*1.3),15))
sel=''.join((C(a,b,7,BF,K,1)+T(a,b+4,'−',11,b=1)) if (i+j)%2 else (C(a,b,5.4,OF,K,1)+T(a,b+4,'+',11,b=1)) for i in range(-2,3) for j in range(-2,3) for a,b in [(i*13,j*13)] if math.hypot(a,b)<32)
fig(7,'mm','mmSvgCours',S(126,mm(0,Re(20,34,60,34,M,K,1.4),'fer',fer,'atomes Fe'),mm(240,Be(262,28,56,56,.75,BF),'eau',gt(380,52,eau),'molécules H_{2}O'),mm(480,Po([(500,82),(530,34),(560,82),(500,82)],K,1.4,L),'sel',gt(620,52,sel),'ions Na^{+} et Cl^{−}')))

# ---------------------------------------------------------------- 8. Entités stables
def sc(x,y,nb,mx,t,f=W): return T(x+mx*9,y-5,t,12)+Re(x,y,mx*18,20,f,K,1.3,4)+''.join(C(x+9+i*18,y+10,5,K if i<nb else W,K if i<nb else M,1) for i in range(mx))
fig(8,'ec','ecSvgCours',S(132,T(60,30,'*n* = 3',13,'end'),sc(80,18,2,2,'3s',OF),sc(140,18,2,6,'3p',OF),T(60,74,'*n* = 2',13,'end'),sc(80,62,2,2,'2s'),sc(140,62,6,6,'2p'),T(60,118,'*n* = 1',13,'end'),sc(80,106,2,2,'1s'),Pa('M258 14 q8 0 8 6 v6 q0 4 6 4 q-6 0 -6 4 v2 q0 6 -8 6',K,1.2),T(280,30,'couche de valence : 2 + 2 = 4 électrons',13,'start'),T(280,46,'de valence',13,'start'),T(280,78,'couche *n* = 2 saturée',13,'start',G),T(140,121,'couche *n* = 1 saturée',13,'start',G),T(440,122,'silicium (*Z* = 14) : 1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{2}',13.5,b=1),w=620))
EL=[('H',1,1,1),('He',2,1,18),('Li',3,2,1),('Be',4,2,2),('B',5,2,13),('C',6,2,14),('N',7,2,15),('O',8,2,16),('F',9,2,17),('Ne',10,2,18),('Na',11,3,1),('Mg',12,3,2),('Al',13,3,13),('Si',14,3,14),('P',15,3,15),('S',16,3,16),('Cl',17,3,17),('Ar',18,3,18)]
def xc(c): return 60+(c-1)*46 if c<3 else 190+(c-13)*46
q=''
for sy,Z,p,c in EL: q+=Re(xc(c),36+(p-1)*32,44,30,OF if sy=='P' else W,O if sy=='P' else K,2.4 if sy=='P' else 1)+T(xc(c)+22,58+(p-1)*32,sy,15,b=sy=='P')+T(xc(c)+4,46+(p-1)*32,str(Z),8.5,'start')
fig(8,'pp','ppSvgCours',S(152,q,*[T(xc(c)+22,30,str(c),11.5) for c in (1,2,13,14,15,16,17,18)],T(106,14,'bloc s',12,b=1),T(328,14,'bloc p',12,b=1),*[T(48,56+i*32,str(i+1),12) for i in range(3)],T(166,90,'…',16),T(166,122,'…',16),T(40,150,'',8),T(486,48,'phosphore P (*Z* = 15) :',13,'start'),T(486,66,'1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{3}',13,'start',b=1),T(486,90,'*n* le plus grand = 3 : 3^{e} période',12.5,'start'),T(486,109,'3^{e} colonne du bloc p : colonne 15',12.5,'start'),T(486,128,'2 + 3 = 5 électrons de valence',12.5,'start'),T(270,149,'colonnes : familles ; lignes : périodes',12,i=1)))
def cou(x,sy,cs,t,l):
    q=C(x,62,11,L,K,1.3)+T(x,67,sy,12.5,b=1)
    for r,k in zip((20,33,46),cs): q+=C(x,62,r,'none',G,.8)+''.join(C(x+r*math.cos(a),62+r*math.sin(a),3.4,K) for a in [i*2*math.pi/k-1.57 for i in range(k)])
    return q+T(x,124,t,13,b=1)+T(x,140,l,11.5)
fig(8,'si','siSvgCours',S(146,cou(70,'Al',(2,8,3),'atome Al','3 électrons de valence'),A(126,62,196,62),T(161,52,'perd 3 électrons',10.5),cou(252,'Al',(2,8),'ion Al^{3+}','octet, comme le néon'),Ln(342,14,342,136,M,1),cou(430,'S',(2,8,6),'atome S','6 électrons de valence'),A(486,62,556,62),T(521,52,'gagne 2 électrons',10.5),cou(618,'S',(2,8,8),'ion S^{2−}','octet, comme l\'argon')))
at=lambda x,y,s:T(x,y+7,s,21,b=1)
def bl(x1,y1,x2,y2): return Ln(x1,y1,x2,y2,B,2.8)
def nl(x,y,h=1): return Ln(x-8,y,x+8,y,O,2.8) if h else Ln(x,y-8,x,y+8,O,2.8)
fig(8,'ls','lsSvgCours',S(146,at(40,50,'H'),at(100,50,'O'),at(160,50,'H'),bl(52,50,86,50),bl(114,50,148,50),nl(100,30),nl(100,70),T(100,112,'eau H_{2}O',13,b=1),T(100,129,'2 doublets liants, 2 non liants',11.5),
 at(290,50,'C'),at(350,50,'C'),bl(302,46,338,46),bl(302,54,338,54),at(250,18,'H'),at(250,82,'H'),at(390,18,'H'),at(390,82,'H'),bl(261,26,279,40),bl(261,75,279,60),bl(379,26,361,40),bl(379,75,361,60),T(320,112,'éthène C_{2}H_{4}',13,b=1),T(320,129,'liaison double C=C',11.5),
 at(490,50,'N'),at(540,50,'N'),bl(501,44,529,44),bl(501,50,529,50),bl(501,56,529,56),nl(474,50,0),nl(556,50,0),T(515,112,'diazote N_{2}',13,b=1),T(515,129,'liaison triple',11.5),
 Ln(585,40,605,40,B,2.8),T(612,44,'doublet liant',12,'start'),Ln(585,62,605,62,O,2.8),T(612,66,'doublet non liant',12,'start') if 0 else T(612,66,'non liant',12,'start')))

# ---------------------------------------------------------------- 9. Son
def hp(x,y): return Pa(f'M{x} {y-9} L{x+10} {y-9} L{x+26} {y-26} L{x+26} {y+26} L{x+10} {y+9} L{x} {y+9} Z',K,1.4,L)
q=''; random.seed(2)
for i in range(420):
    x=random.uniform(80,400); d=.5+.5*math.cos((x-80)/53*2*math.pi*.5*1.0)
    if random.random()<.12+.88*d**2: q+=C(x,random.uniform(20,82),1.7,K,K,.2)
fig(9,'sp','spSvgCours',S(122,hp(40,50),q,Re(76,16,328,70,'none',G,1),T(58,96,'haut-parleur',11.5),A(180,8,300,8,O,1.8,8),T(310,12,'propagation',11.5,'start'),T(80+53*2*1,100,'air comprimé',11) if 0 else T(240,102,'zones où l\'air est tour à tour comprimé et dilaté',12),T(240,118,'chaque molécule vibre sur place, la vibration avance',12,i=1),hp(480,50),Re(516,16,150,70,W,G,1),T(591,46,'vide',14,b=1),T(591,64,'aucune molécule',12),T(591,102,'pas de milieu matériel : pas de son',12)))
def sinu(x,y,w,a,N,f=lambda t:math.sin(t)): return Po([(x+i*w/240,y-a*f(i/240*N*2*math.pi)) for i in range(241)],B,2)
fig(9,'ps','psSvgCours',S(158,A(60,140,60,10,K,1.3,7),A(60,76,420,76,K,1.3,7),T(68,14,'tension (mV)',12,'start'),T(420,93,'*t* (ms)',12),sinu(60,76,320,46,3.2),Ln(60,30,420,30,G,.8,'3 3'),AA(185,22,285,22,O,1.6),Ln(185,16,185,34,O,1),Ln(285,16,285,34,O,1),T(235,16,'*T*',15,c=O,b=1),AA(85,76,85,31,V,1.6),T(91,70,'*A*',14,'start',V,1),Ln(160,73,160,79),*[Ln(60+100*i,72,60+100*i,80)+T(60+100*i+4,94,str(5*i),11) for i in (1,2,3)],T(450,50,'période *T* = 5 ms',13.5,'start'),T(450,72,'fréquence *f* = 1/*T* = 200 Hz',13.5,'start'),T(450,94,'amplitude *A* : écart entre',13.5,'start'),T(450,111,'le maximum et la moyenne',13.5,'start'),T(240,154,'enregistrement d\'un signal sonore périodique',12,i=1)))
f1=lambda t:math.sin(t); f2=lambda t:.62*math.sin(t)+.4*math.sin(2*t+.6)+.22*math.sin(4*t); f3=lambda t:.55*math.sin(t)+.35*math.sin(3*t)+.3*math.sin(5*t+.4)
def osc(x,t,f): return A(x,92,x,16,K,1.1,6)+A(x,56,x+200,56,K,1.1,6)+sinu(x,56,186,28,3,f)+AA(x+62,98,x+124,98,O,1.3,5)+Ln(x+62,30,x+62,102,G,.7,'2 3')+Ln(x+124,30,x+124,102,G,.7,'2 3')+T(x+93,113,'*T*',13,c=O)+T(x+96,12,t,13,b=1)
fig(9,'tb','tbSvgCours',S(134,osc(20,'diapason',f1),osc(255,'guitare',f2),osc(490,'trompette',f3),T(350,131,'même période *T*, donc même hauteur ; formes différentes, donc timbres différents',12.5,i=1)))
Xd=lambda d:30+d*4.3
fig(9,'sl','slSvgCours',S(100,Re(Xd(0),40,Xd(85)-Xd(0),18,'#dcefe6',K,1),Re(Xd(85),40,Xd(120)-Xd(85),18,OF,K,1),Re(Xd(120),40,Xd(140)-Xd(120),18,'#e59a8a',K,1),*[Ln(Xd(d),58,Xd(d),63)+T(Xd(d),76,str(d),11.5) for d in range(0,141,20)],T(Xd(140)+6,54,'*L* (dB)',12,'start'),T(Xd(42),53,'pas de risque',12),T(Xd(102),53,'danger selon la durée',12),T(Xd(130),53,'lésions',12),*[A(Xd(d),24,Xd(d),38,K,1.1,5)+T(Xd(d),18,t,11.5) for d,t in ((30,'chuchotement'),(60,'conversation'),(85,'seuil : 85 dB'),(105,'concert'),(130,'avion au décollage'))],T(350,97,'quand *I* double, *L* augmente de 3 dB : la durée d\'exposition sans danger est divisée par 2',12,i=1)))

# ---------------------------------------------------------------- 10. Lumière
fig(10,'ls','lsSvgCours',S(72,C(60,32,18,OF,K,1.4),T(60,64,'Soleil',12),C(400,32,9,BF,K,1.4),T(400,64,'Terre',12),C(600,32,5,L,K,1.4),T(600,64,'Lune',12),A(82,32,386,32,O,1.6,8),A(412,32,592,32,O,1.6,8),T(235,24,'1,50 × 10^{11} m : 500 s, soit 8 min 20 s',12.5),T(502,24,'3,84 × 10^{8} m : 1,28 s',12.5),T(320,64,'Δ*t* = *d* / *c*',13)))
SP=['#6a1fb0','#2b3fd0','#1b9ad6','#22a84a','#d8c21a','#ea8a1c','#c9271c']
def prism(x,blanc,c1=K):
    q=Po([(x+110,100),(x+150,20),(x+190,100),(x+110,100)],K,1.5,'#f2f2f2')+Re(x,58,28,16,L,K,1.3)+A(x+28,68,x+80,66,c1,2,7)+Ln(x+78,66,x+130,60,c1,2)
    if blanc:
        for i,cc in enumerate(SP[::-1]): q+=Ln(x+130,60,x+170+i*.8,60+i*1.7,cc,1)+Ln(x+170+i*.8,60+i*1.7,x+262,76+i*6.4,cc,2)
    else: q+=Ln(x+130,60,x+170,60,c1,2)+Ln(x+170,60,x+262,76,c1,2)+C(x+262,76,3,c1,c1)
    return q+Ln(x+264,44,x+264,116,K,2.6)+T(x+264,38,'écran',11.5)
fig(10,'pr','prSvgCours',S(134,prism(20,1),T(18,92,'lumière blanche',12,'start'),T(290,80,'rouge',12,'start'),T(290,118,'violet',12,'start'),T(150,131,'polychromatique : spectre continu',12.5,i=1),prism(380,0,R),T(378,92,'laser rouge',12,'start'),T(510,131,'monochromatique : un seul point',12.5,i=1)))
Xl=lambda l:60+(l-300)*.9
fig(10,'wl','wlSvgCours',S(66,Re(Xl(300),14,90,22,W,K,1.2,0,'4 3'),Re(Xl(400),14,360,22,L,K,1.4),Re(Xl(800),14,90,22,W,K,1.2,0,'4 3'),T(Xl(350),30,'ultraviolet',12),T(Xl(850),30,'infrarouge',12),T(Xl(600),30,'domaine visible : du violet au rouge',13,b=1),*[Ln(Xl(l),36,Xl(l),41)+T(Xl(l),54,str(l),11.5) for l in range(300,901,100)],T(Xl(900)+14,54,'λ (nm)',12,'start'),T(Xl(350),8,'invisible',11,i=1),T(Xl(850),8,'invisible',11,i=1)))
def pl_(l,T_): return 1/((l/1000)**5*(math.exp(14388/(l/1000*T_))-1))
def corps(x,cs):
    X=lambda l:x+(l-200)*.17; q=Re(X(400),20,X(800)-X(400),100,L,'none',0)+T(X(600),32,'visible',11)+A(x,120,x,12,K,1.3,7)+A(x,120,x+270,120,K,1.3,7)+T(x+6,14,'intensité lumineuse',12,'start')+T(x+270,136,'λ (nm)',12)+T(X(400),134,'400',11)+T(X(800),134,'800',11)
    m=max(pl_(l,cs[-1][0]) for l in range(200,1700,10))
    for T_,c,d in cs: q+=Po([(X(l),120-88*pl_(l,T_)/m*(1 if T_>5000 else 5.2)) for l in range(200,1700,20)],c,2.2,'none',d)
    return q,X
q,X=corps(50,[(3773,O,'6 3'),(6273,B,'')])
fig(10,'hb','hbSvgCours',S(142,q,T(X(820),46,'6 000 °C',12.5,'start',B,1),T(X(960),74,'3 500 °C (échelle agrandie)',12.5,'start',O,1),T(400,44,'Plus la surface est chaude, plus le',13,'start'),T(400,62,'maximum d\'intensité se décale vers le',13,'start'),T(400,80,'violet et plus le spectre est lumineux.',13,'start')))
Xh=lambda l:60+(l-400)*1.6
fig(10,'rs','rsSvgCours',S(134,A(60,108,60,10,K,1.3,7),A(60,108,420,108,K,1.3,7),T(68,14,'intensité lumineuse',12,'start'),T(424,124,'λ (nm)',12,'start'),*[Po([(Xh(l)-4,108),(Xh(l),108-h),(Xh(l)+4,108)],K,1.8)+T(Xh(l)+(6 if l==405 else 0),102-h,str(l),12,b=1) for l,h in ((405,32),(436,46),(546,76),(579,40))],*[Ln(Xh(l),108,Xh(l),112)+T(Xh(l),124,str(l),11) for l in (400,500,600)],T(460,52,'Au spectrophotomètre, chaque raie',13,'start'),T(460,70,'devient un pic. Ces quatre pics',13,'start'),T(460,88,'permettent d\'identifier le mercure.',13,'start')))

# ---------------------------------------------------------------- 11. Mole
def mol(x,y,k=1): return C(x-17*k,y+13*k,11*k,W,K,1.3)+C(x+17*k,y+13*k,11*k,W,K,1.3)+C(x,y,17*k,RF,K,1.3)+T(x,y+5*k,'O',14*k)+T(x-19*k,y+18*k,'H',11*k)+T(x+19*k,y+18*k,'H',11*k)
fig(11,'em','emSvgCours',S(92,mol(80,32),T(80,82,'*m*(H_{2}O)',13),T(140,44,'=',18),C(185,40,17,RF),T(185,45,'O',14),T(185,82,'2,67 × 10^{−26} kg',11.5),T(238,46,'+',18),C(290,40,11,W),T(290,44,'H',11),T(290,82,'1,67 × 10^{−27} kg',11.5),T(343,46,'+',18),C(395,40,11,W),T(395,44,'H',11),T(395,82,'1,67 × 10^{−27} kg',11.5),T(448,46,'=',18),T(545,45,'3,00 × 10^{−26} kg',14,b=1),w=620))
random.seed(5)
fig(11,'sc','scSvgCours',S(118,Be(40,34,44,44,.6,BF),Re(24,78,76,20,L,K,1.4,3),T(62,93,'1,0 g',13,b=1),T(62,114,'échantillon',12),C(62,62,5,'none',K,1),Ln(66,58,150,18,G,1,'4 3'),Ln(66,66,150,96,G,1,'4 3'),C(180,56,42,W,K,1.5),*semis(180,56,36,11,lambda a,b,i:h2o(a,b,i*1.7),15),T(180,114,'*N* molécules d\'eau',12),T(300,60,'*N* =',15,'start'),Ln(338,55,452,55,K,1.2),T(395,48,'1,0 × 10^{−3} kg',13),T(395,72,'3,00 × 10^{−26} kg',13),T(462,60,'= 3,3 × 10^{22} molécules',14,'start',b=1)))
def paq(x,y): return Po([(x,y),(x+20,y-8),(x+40,y),(x+20,y+8),(x,y)],K,1.2,W)+Po([(x,y),(x,y+20),(x+20,y+28),(x+20,y+8),(x,y)],K,1.2,L)+Po([(x+40,y),(x+40,y+20),(x+20,y+28),(x+20,y+8),(x+40,y)],K,1.2,M)
fig(11,'pq','paquetsCours',S(122,Be(24,20,52,66,.75,BF),T(50,104,'180 g d\'eau',13),T(60,119,'6,02 × 10^{24} molécules',11),A(96,56,150,56),T(123,46,'on regroupe',11),*[paq(166+(i%5)*46,28+(i//5)*36) for i in range(10)],T(280,112,'10 paquets : *n* = 10 mol',13,b=1),A(404,56,458,56),T(431,46,'on ouvre',11),Re(470,14,120,78,W,K,1.4,6),*[h2o(486+i*17.5,28+j*17,i+j) for i in range(6) for j in range(4)],T(530,109,'1 paquet = 1 mol (18 g d\'eau)',13),T(530,122,'',5),T(600,50,'6,02 × 10^{23}',13,'start',b=1),T(600,67,'molécules',12.5,'start')))

# ---------------------------------------------------------------- 12. Transformation chimique
def ch4(x,y): return ''.join(C(x+a,y+b,6,W,K,1.1) for a,b in ((-12,-12),(12,-12),(-12,12),(12,12)))+C(x,y,10,'#8a8a8a',K,1.2)
def o2(x,y): return C(x-7,y,8.5,RF,K,1.2)+C(x+7,y,8.5,RF,K,1.2)
def co2(x,y): return C(x-15,y,8.5,RF,K,1.2)+C(x+15,y,8.5,RF,K,1.2)+C(x,y,10,'#8a8a8a',K,1.2)
def eaum(x,y): return C(x-8,y+7,6,W,K,1.1)+C(x+8,y+7,6,W,K,1.1)+C(x,y,8.5,RF,K,1.2)
fig(12,'ba','baSvgCours',S(112,ch4(90,36),T(140,41,'+',18),o2(190,24),o2(190,48),A(240,36,310,36),co2(370,36),T(420,41,'+',18),eaum(465,20),eaum(465,48),T(90,78,'CH_{4}',14),T(190,78,'2 O_{2}',14),T(370,78,'CO_{2}',14),T(465,78,'2 H_{2}O',14),T(140,104,'1 C, 4 H, 4 O',13,b=1),T(275,104,'=',15),T(418,104,'1 C, 4 H, 4 O',13,b=1),C(545,20,7,'#8a8a8a'),T(560,24,'carbone C',12.5,'start'),C(545,42,6,W),T(560,46,'hydrogène H',12.5,'start'),C(545,64,7,RF),T(560,68,'oxygène O',12.5,'start')))
def barres(x,t,v):
    Y=lambda n_:108-n_*26; q=T(x+105,12,t,13,b=1)+A(x,108,x,18,K,1.2,6)+Ln(x,108,x+210,108)+T(x+6,24,'*n* (mol)',11,'start')
    for i in (1,2,3): q+=Ln(x-3,Y(i),x,Y(i))+T(x-6,Y(i)+4,str(i),11,'end')
    for i,(nm,a) in enumerate(zip(('CH_{4}','O_{2}','CO_{2}','H_{2}O'),v)): q+=(Re(x+16+i*48,Y(a),30,a*26,BF if i<2 else OF,K,1.2) if a else T(x+31+i*48,103,'0',12))+T(x+31+i*48,124,nm,12)
    return q
fig(12,'li','liSvgCours',S(130,barres(40,'état initial',(1,3,0,0)),A(262,66,316,66),barres(340,'état final',(0,1,1,2)),T(568,38,'1/1 &lt; 3/2 :',13,'start'),T(568,56,'CH_{4} est limitant',13,'start',b=1),T(568,82,'il reste 1 mol',13,'start'),T(568,99,'de O_{2} en excès',13,'start')))
def en(x,t,s,l1,l2,tm):
    q=T(x+85,14,t,13,b=1)+Re(x+45,34,80,46,L,K,1.4,5)+T(x+85,54,'système',12.5)+T(x+85,70,'chimique',12.5)
    for a in (-1,1):
        xo,xi=x+85+a*84,x+85+a*44; q+=A(xi,57,xo,57,O,2.4,9) if s else A(xo,57,xi,57,B,2.4,9)
    return q+T(x+85,97,l1,12)+T(x+85,113,l2,12,i=1)
fig(12,'en','enSvgCours',S(134,en(16,'exothermique',1,'l\'énergie sort','la température extérieure augmente',1),en(232,'endothermique',0,'l\'énergie entre','la température extérieure diminue',0),A(470,108,470,16,K,1.3,7),A(470,108,680,108,K,1.3,7),T(476,14,'Δθ (°C)',12,'start'),Po([(470,108),(570,40),(665,40)],K,2.2),Ln(570,40,570,108,G,1,'3 3'),T(570,122,'0,40 g',11.5),T(520,122,'',8),T(690,132,'masse de magnésium',11.5,'end'),T(484,70,'limitant',12,'start') if 0 else '',T(533,98,'Mg limitant',11),T(626,30,'acide limitant',11.5)))
def poste(x,nb,t,des,l): return Re(x,6,158,112,W,G,1.1,7)+C(x+16,22,10,O,O)+T(x+16,27,str(nb),13,c=W,b=1)+T(x+32,27,t,13,'start',b=1)+des+T(x+79,111,l,11.5)
def bal(x,y): return Pa(f'M{x-14} {y-22} Q{x} {y-40} {x+14} {y-22} Z',K,1.2,OF)+Pa(f'M{x-22} {y-22} L{x+22} {y-22} L{x+16} {y-14} L{x-16} {y-14} Z',K,1.3,W)+Re(x-28,y-14,56,18,L,K,1.4,3)+Re(x-15,y-10,30,10,W,K,1)
rfl=lambda x:C(x,78,14,W,K,1.4)+Pa(f'M{x-13} 82 A14 14 0 0 0 {x+13} 82 Z',K,1,OF)+Re(x-4,56,8,9,W,K,1.2)+Re(x-7,34,14,22,W,K,1.3)+Ln(x-2,32,x-2,64,K,.8)+Ln(x+2,32,x+2,64,K,.8)+Pa(f'M{x-20} 80 L{x-16} 96 L{x+16} 96 L{x+20} 80',K,1.4,'none')
ent=lambda x:Pa(f'M{x-18} 42 L{x+18} 42 L{x+18} 54 L{x+3} 62 L{x+3} 68 L{x-3} 68 L{x-3} 62 L{x-18} 54 Z',K,1.3,W)+Ln(x-17,50,x+17,50,O,3)+Pa(f'M{x-5} 66 L{x-5} 70 L{x-20} 96 L{x+20} 96 L{x+5} 70 L{x+5} 66',K,1.4)+Pa(f'M{x-15} 87 L{x-20} 96 L{x+20} 96 L{x+15} 87 Z',K,.8,BF)
pla=lambda x:Re(x-20,38,40,58,W,K,1.4)+Ln(x-20,86,x+20,86,G,1,'3 2')+Ln(x-20,46,x+20,46,G,1,'3 2')+E(x-9,62,4,3,K)+E(x+9,62,4,3,K)+E(x-9,76,4,3,K)
fig(12,'st','stSvgCours',S(124,poste(4,1,'Prélèvement',bal(83,90),'masse ou volume mesurés'),A(163,62,176,62),poste(180,2,'Transformation',rfl(259),'chauffage à reflux'),A(339,62,352,62),poste(356,3,'Isolement',ent(435),'produit séparé du reste'),A(515,62,528,62),poste(532,4,'Analyse',pla(611),'identité et pureté')))

# ---------------------------------------------------------------- 13. Transformation physique
def etat(x,pts,t,l,l2): return Re(x,6,96,72,W,K,1.5,6)+''.join(C(x+a,6+b,6.4,BF,K,1.2) for a,b in pts)+T(x+48,94,t,13.5,b=1)+T(x+48,109,l,12)+T(x+48,123,l2,11.5,i=1)
so=[(22+i*13.4,64-j*13.4) for i in range(5) for j in range(4)]; so=[(a,b) for a,b in so]
random.seed(9); lq=[(12+i*14.2+random.uniform(-2,2),64-j*13+random.uniform(-2.5,2.5)) for j in range(3) for i in range(6)]+[(20,25)]
gz=[(18,16),(74,22),(44,40),(20,58),(80,60)]
fig(13,'mi','miSvgCours',S(128,etat(60,so,'solide','serrées et ordonnées','elles vibrent'),etat(302,lq,'liquide','serrées et désordonnées','elles glissent'),etat(544,gz,'gaz','dispersées et désordonnées','elles se déplacent vite'),A(170,40,288,40,O,1.6,8),T(229,32,'fusion',12.5),A(412,40,530,40,O,1.6,8),T(471,32,'vaporisation',12.5)))
fig(13,'se','seSvgCours',S(84,T(250,48,'H_{2}O (s)  →  H_{2}O (ℓ)',22),T(146,76,'même formule : l\'espèce ne change pas',12.5,'end') if 0 else '',T(170,14,'état initial : solide',12.5),Ln(200,18,216,30,G,1),T(340,14,'état final : liquide',12.5),Ln(336,18,322,30,G,1),T(250,76,'même formule de chaque côté : l\'espèce chimique ne change pas',12.5,i=1),w=500))
def niv(x,t,up,l,q_):
    ys=(92,58,24); q=T(x+150,12,t,13,b=1)
    for y,s in zip(ys,('solide','liquide','gaz')): q+=Ln(x+60,y,x+240,y,K,1.8)+T(x+52,y+4,s,12.5,'end')
    for a,b,xx,nm in ((0,1,92,l[0]),(1,2,92,l[1]),(0,2,196,l[2])):
        y1,y2=(ys[a],ys[b]) if up else (ys[b],ys[a]); q+=A(x+xx,y1,x+xx,y2+(2 if up else -2),O if up else B,2.4,8)+T(x+xx+7,(ys[a]+ys[b])/2+(4 if b-a==1 else 21),nm,11.5,'start')
    return q+T(x+150,112,q_,12.5)
fig(13,'ee','eeSvgCours',S(118,A(24,100,24,14,K,1.3,7),f'<g transform="rotate(-90 14 58)">{T(14,58,"énergie de l’espèce",11.5)}</g>',niv(20,'endothermique : *Q* &gt; 0',1,('fusion','vaporisation','sublimation'),'l\'espèce reçoit de l\'énergie'),niv(370,'exothermique : *Q* &lt; 0',0,('solidification','liquéfaction','condensation'),'l\'espèce cède de l\'énergie')))
fig(13,'mm','mmSvgCours',S(122,Re(40,26,130,88,L,K,1.6,8),Re(54,30,102,72,W,K,1.3,4),Re(55,52,100,49,BF,'none',0),Ln(54,52,156,52),*[Re(70+i*28,56+(i%2)*10,18,16,W,K,1.2,2) for i in range(3)],Re(34,18,142,10,M,K,1.3,2),Ln(128,2,128,80,K,2.2),C(128,82,4,R),T(105,96,'eau + glace',11),T(190,46,'calorimètre : système isolé,',13,'start'),T(190,64,'aucun échange avec l\'extérieur',13,'start'),T(410,30,'eau tiède : cède de l\'énergie, *Q*_{1} &lt; 0',13,'start'),T(410,54,'glace : reçoit de l\'énergie, *Q*_{2} &gt; 0',13,'start'),Re(410,70,150,30,OF,O,1.4,5),T(485,91,'*Q*_{1} + *Q*_{2} + … = 0',14,b=1)))

# ---------------------------------------------------------------- 14. Réfraction
def dio(x,t,m1,m2,i1,i2,c1,c2,l):
    cx,cy=x+100,74; p=lambda a,r,s:(cx+s*r*math.sin(math.radians(a)),cy-s*r*math.cos(math.radians(a))); a=p(i1,62,-1); a=(cx-62*math.sin(math.radians(i1)),cy-62*math.cos(math.radians(i1))); b=(cx+62*math.sin(math.radians(i2)),cy+62*math.cos(math.radians(i2)))
    s=math.radians
    q=Re(x+10,8,180,66,c1,'none',0)+Re(x+10,74,180,66,c2,'none',0)+Ln(x+10,74,x+190,74,K,1.5)+Ln(cx,8,cx,140,G,1.1,'5 4')
    q+=A(*a,(a[0]+cx)/2+4,(a[1]+cy)/2+4*(cy-a[1])/(cx-a[0]),R,2.2,9)+Ln(*a,cx,cy,R,2.2)+Ln(cx,cy,*b,R,2.2)+A(cx,cy,(b[0]+cx)/2+4,(b[1]+cy)/2+4*(b[1]-cy)/(b[0]-cx),R,2.2,9)
    q+=Pa(f'M{cx} {cy-26} A26 26 0 0 0 {n(cx-26*math.sin(s(i1)))} {n(cy-26*math.cos(s(i1)))}',K,1.2)+Pa(f'M{cx} {cy+26} A26 26 0 0 0 {n(cx+26*math.sin(s(i2)))} {n(cy+26*math.cos(s(i2)))}',K,1.2)
    q+=T(cx-34*math.sin(s(i1/2))-2,cy-34*math.cos(s(i1/2)),'*i*_{1}',12.5)+T(cx+36*math.sin(s(i2/2))+2,cy+40*math.cos(s(i2/2)),'*i*_{2}',12.5)
    return q+T(x+186,24,m1,12,'end')+T(x+16,134,m2,12,'start')+T(cx,157,t,13,b=1)+T(cx,173,l,12)
fig(14,'sn','snSvgCours',S(180,dio(60,'*n*_{2} &gt; *n*_{1}','air, 1,00','eau, 1,33',40,28.9,W,BF,'le rayon se rapproche de la normale'),dio(400,'*n*_{2} &lt; *n*_{1}','eau, 1,33','air, 1,00',30,41.7,BF,W,'le rayon s\'écarte de la normale')))

# ---------------------------------------------------------------- 15. Lentilles
def lent(x,y,h): return AA(x,y+h,x,y-h,K,1.8,9)
def axe(x1,x2,y): return A(x1,y,x2,y,G,1.1,6)
def ray(p,c=B,w=1.7,at=None):
    q=''
    for i in range(len(p)-1):
        (a,b),(d,e)=p[i],p[i+1]; q+=Ln(a,b,d,e,c,w); L_=math.hypot(d-a,e-b); u=.55; q+=A(a+(d-a)*(u-4/L_),b+(e-b)*(u-4/L_),a+(d-a)*u+3*(d-a)/L_,b+(e-b)*u+3*(e-b)/L_,c,w,8)
    return q
def l3(x,t,r,l): return axe(x,x+200,62)+lent(x+100,62,42)+r+''.join(Ln(x+a,58,x+a,66)+T(x+a+b_,y_,s_,13) for a,b_,y_,s_ in ((50,0,80,'F'),(150,8,54,"F'")))+T(x+108,78,'O',13)+T(x+100,12,t,13,b=1)+T(x+100,122,l,12,i=1)
fig(15,'lr','lrSvgCours',S(128,l3(10,'par le centre optique O',ray([(30,34.5),(110,62),(190,89.5)]),'non dévié'),l3(250,"parallèle à l'axe",ray([(265,40),(350,40),(436,77.8)]),"émerge en passant par F'"),l3(490,'par le foyer objet F',ray([(510,49.4),(590,88.4),(680,88.4)]) if 0 else ray([(506,48),(590,81.8),(680,81.8)]),"émerge parallèle à l'axe")))
# image : f=80, OA=140, AB=40 -> OA'=186.7, A'B'=53.3
ox,oy,f0=250,66,80; OA=150; AB=42; OAp=1/(1/f0-1/OA); ABp=AB*OAp/OA
bx,by=ox-OA,oy-AB; ix,iy=ox+OAp,oy+ABp
fig(15,'ib','ibSvgCours',S(148,axe(40,520,oy),lent(ox,oy,62),A(bx,oy,bx,by,K,2.6,9),A(ix,oy,ix,iy,K,2.6,9),ray([(bx,by),(ox,by),(ix,iy)],B),ray([(bx,by),(ox,oy),(ix,iy)],O),Ln(bx,by,ox,iy,V,1.7,'7 3')+Ln(ox,iy,ix,iy,V,1.7,'7 3'),*[Ln(ox+s_*f0,oy-4,ox+s_*f0,oy+4)+T(ox+s_*f0,oy+18,l,13) for s_,l in ((-1,'F'),(1,"F'"))],T(ox-12,oy+18,'O',13),T(bx-10,oy+16,'A',14),T(bx-10,by+2,'B',14),T(ix+12,oy-6,"A'",14),T(ix+14,iy+4,"B'",14),T(170,by-6,'①',13,c=B),AA(bx,140,ox,140,G,1,5),T((bx+ox)/2,136,'OA',12),AA(ox,140,ix,140,G,1,5),T((ix+ox)/2,136,"OA'",12),T(540,34,"image réelle et renversée",13,'start'),T(540,54,"|γ| = A'B'/AB = OA'/OA",12.5,'start'),w=700).replace('①',''))
def oeil(x,t,far,l1,l2):
    cx=x+215; q=T(x+150,12,t,13,b=1)+C(cx,68,46,W,K,1.6)+Pa(f'M{cx+40} 45 A46 46 0 0 1 {cx+40} 91',K,4)
    bomb=5 if far else 10; q+=E(cx-32,68,bomb,20,BF,K,1.4)+Ln(cx-46,34,cx-41,50,K,3)+Ln(cx-46,102,cx-41,86,K,3)
    e=[(x+10,54),(x+10,82)] if far else [(x+70,68)]*2
    q+=''.join(Po([a,(cx-32,b),(cx+46,68)],O,1.5) for a,b in zip(e,((54,82) if far else (56,80))))
    if not far: q+=C(x+70,68,3.5,K)+T(x+62,60,'objet',12,'end')
    else: q+=T(x+50,46,'objet éloigné',12)
    return q+T(x+150,128,l1,12.5)+T(x+150,144,l2,12.5,i=1)
fig(15,'ey','eySvgCours',S(150,oeil(20,'œil au repos',1,'cristallin peu bombé','l\'image se forme sur la rétine'),oeil(360,'œil qui accommode',0,'cristallin plus bombé : *f\'* diminue','l\'image se forme encore sur la rétine'),T(287,72,'rétine',11.5,'start') if 0 else ''))

# ---------------------------------------------------------------- 16. Nucléaire
def isot(x,a,N,nm): return noy(x,46,6,N,8)+nz(x-4,112,str(a),'6','C',22)+T(x,132,f'6 protons, {N} neutrons',12.5)
fig(16,'nu','nuSvgCours',S(138,isot(110,12,6,''),isot(300,13,7,''),isot(490,14,8,''),C(592,34,8,RF),T(592,38,'+',13,b=1),T(606,38,'proton',12.5,'start'),C(592,58,8,W),T(606,62,'neutron',12.5,'start'),T(596,100,'même *Z* : isotopes',12.5,b=1)))
def gr(x,y,r,N=30): return C(x,y,r,'#fafafa',K,1.4)+''.join(semis(x,y,r+3,N,lambda a,b,i:C(a,b,4.4,RF if i%5<2 else W,K,.9),8.4))
random.seed(8)
fig(16,'de','>Il se désintègre en azote 14',S(100,noy(110,42,6,8,7),T(110,94,'carbone 14 : noyau père (instable)',12.5),A(166,42,240,42),noy(300,42,7,7,7,3),T(300,94,'azote 14 : noyau fils',12.5),T(362,48,'+',18),el(410,42),A(420,42,476,42,K,1.4,7),T(430,94,'électron émis',12.5),T(500,40,'un neutron du noyau',12.5,'start'),T(500,56,'devient un proton',12.5,'start')))
fig(16,'fi','>noyau d\'hélium (fusion)',S(124,T(170,12,'fission (centrale nucléaire)',13,b=1),C(20,60,5,W),A(28,60,58,60,K,1.4,6),T(28,46,'neutron',11),gr(98,60,34,44),T(98,110,'uranium 235',12),A(140,60,184,60),gr(222,36,19,12),gr(222,82,22,17),*[C(262,60+d,5,W)+A(270,60+d,296,60+d*1.7,K,1.2,5) for d in (-16,0,16)],T(312,48,'3 neutrons',11,'middle') if 0 else T(256,121,'2 noyaux + 3 neutrons',12),Ln(388,16,388,116,M,1),T(545,12,'fusion (Soleil)',13,b=1),*[C(430+a,60+b,7,RF)+T(430+a,64+b,'+',11,b=1) for a,b in ((-16,-16),(16,-16),(-16,16),(16,16))],T(430,110,'4 hydrogène 1',12),A(466,60,520,60),noy(560,60,2,2,9),T(560,110,'hélium 4',12),T(596,65,'+',16),C(622,50,5,K),C(622,72,5,K),Ln(619,50,625,50,W,1.2),Ln(622,47,622,53,W,1.2),Ln(619,72,625,72,W,1.2),Ln(622,69,622,75,W,1.2),T(646,110,'2 positons',12)))
def nat(x,t,a,b,l): return Re(x,4,222,92,W,G,1.1,6)+T(x+111,22,t,13,b=1)+a+A(x+92,50,x+130,50)+b+T(x+111,88,l,12)
fig(16,'na','>éléments chimiques différents',S(100,nat(4,'physique',h2o(26,40,.3)+h2o(50,46,2.2)+h2o(30,63,4)+h2o(56,66,1),h2o(148,36,.4)+h2o(202,38,2)+h2o(158,64,4)+h2o(206,66,1),'mêmes espèces, état différent'),nat(239,'chimique',ch4(262,50)+o2(304,40)+o2(304,60),co2(400,40)+eaum(386,60)+eaum(420,60),'espèces différentes, mêmes éléments'),nat(474,'nucléaire',gr(524,50,20,14),gr(630,48,17,10)+noy(670,54,2,2,5.4),'éléments différents')))

# ---------------------------------------------------------------- 17. Électricité
def rnd(x,y,s,f=W): return C(x,y,13,f,K,1.6)+T(x,y+5,s,14,b=1)
def res(x,y,w,l,v=0): return (Re(x-9,y-w/2,18,w,W,K,1.6) if v else Re(x-w/2,y-9,w,18,W,K,1.6))+(T(x+15,y+5,l,14,'start') if v else T(x,y-14,l,14))
fig(17,'me','>valeur négative',S(128,T(150,12,'mesurer une tension : en dérivation',13,b=1),Ln(40,86,260,86,K,1.6),res(150,86,56,''),Pa('M92 86 L92 46 L208 46 L208 86',K,1.6),rnd(150,46,'V'),T(130,40,'V',12,'end',O,1),T(170,40,'COM',12,'start',O,1),C(92,86,3,K),C(208,86,3,K),T(92,103,'A',14),T(208,103,'B',14),A(200,112,102,112,B,2,8),T(150,108,'*U*_{AB}',13,c=B) if 0 else T(222,117,'*U*_{AB}',14,'start',B),T(530,12,'mesurer une intensité : en série',13,b=1),Ln(390,60,680,60,K,1.6),rnd(470,60,'A'),T(450,50,'A',12,'end',O,1),T(490,50,'COM',12,'start',O,1),res(590,60,56,''),A(404,60,424,60,B,2.2,10),T(412,48,'*I*',14,c=B),T(530,100,'le courant entre par A et sort par COM',12.5,i=1)))
fig(17,'ci','ciSvgCours',S(172,Pa('M60 30 L330 30 L330 150 L60 150 Z M200 30 L200 150',K,1.6),rnd(60,90,'G'),T(42,76,'+',14),T(42,112,'−',14),res(200,90,46,'*R*_{1}',1),res(330,90,46,'*R*_{2}',1),C(200,30,4.5,K),C(200,150,4.5,K),T(200,20,'A (nœud)',13,b=1),T(200,169,'B (nœud)',13,b=1),A(110,30,136,30,B,2.4,11),T(122,20,'*I*',14,c=B),A(200,44,200,62,B,2.4,11),T(188,58,'*I*_{1}',14,'end',B),A(330,44,330,62,B,2.4,11),T(344,58,'*I*_{2}',14,'start',B),A(94,132,94,48,O,1.8,8),T(100,94,'*U*_{G}',14,'start',O),A(178,122,178,70,O,1.8,8),T(172,112,'*U*_{1}',14,'end',O),Pa('M150 116 A18 18 0 1 1 164 98',G,1.2) if 0 else '',T(420,36,'Loi des nœuds au nœud A :',13,'start'),T(440,58,'*I* = *I*_{1} + *I*_{2}',15,'start',b=1),T(420,92,'Loi des mailles (générateur et *R*_{1}) :',13,'start'),T(440,114,'*U*_{G} = *U*_{1}',15,'start',b=1),T(420,140,'La flèche d\'une tension pointe vers la',12.5,'start',i=1),T(420,156,'première lettre de son symbole.',12.5,'start',i=1)))
def rep2(x,xl,yl,t): return A(x,124,x,14,K,1.4,7)+A(x,124,x+220,124,K,1.4,7)+T(x+6,18,yl,13,'start')+T(x+222,140,xl,13,'end')+T(x+138,12,t,13,b=1)
fig(17,'oh','ohSvgCours',S(146,rep2(50,'*I* (mA)','*U* (V)','conducteur ohmique'),Ln(50,124,230,34,B,2.4),*[C(50+a*36,124-a*18,3.6,K) for a in range(1,5)],Ln(50,52,194,52,G,1,'3 3'),Ln(194,52,194,124,G,1,'3 3'),T(45,56,'4',12,'end'),T(194,138,'40',12),T(176,96,'pente : *R*',12.5,'start') if 0 else T(106,116,'*U* = *R* × *I*',13,'start'),T(282,66,'*R* = 4 / 0,040',13,'start'),T(282,84,'= 100 Ω',13,'start'),rep2(420,'*I* (mA)','*U* (V)','point de fonctionnement'),Ln(420,124,625,44,B,2.4),Ln(420,46,630,64,O,2.4,),C(584,60,5,K),T(590,82,'P',15,'start',b=1),Ln(420,60,584,60,G,1,'3 3'),Ln(584,60,584,124,G,1,'3 3'),T(415,65,'4,3',12,'end'),T(584,138,'280',12),T(446,40,'pile',12.5,'start',O),T(470,116,'conducteur ohmique',12.5,'start',B)))
Rt=lambda t:100*math.exp(-t*.035)
Xt=lambda t:60+t*3.4; Yr=lambda r:122-r*1.0
fig(17,'th','thSvgCours',S(146,A(60,122,60,10,K,1.4,7),A(60,122,350,122,K,1.4,7),T(68,16,'*R* (Ω)',13,'start'),T(352,138,'*T* (°C)',13),Po([(Xt(t),Yr(Rt(t))) for t in range(0,81,2)],B,2.4),*[Ln(Xt(t),119,Xt(t),125)+T(Xt(t),138,str(t),11.5) for t in (20,40,60)],*[Ln(57,Yr(r),63,Yr(r))+T(53,Yr(r)+4,str(r),11.5,'end') for r in (50,100)],A(60,Yr(49.7),Xt(20)-3,Yr(49.7),O,1.6,7),A(Xt(20),Yr(49.7)+3,Xt(20),119,O,1.6,7),C(Xt(20),Yr(49.7),4,K),T(390,44,'1. On mesure *R* = 50 Ω à l\'ohmmètre.',13,'start'),T(390,66,'2. On lit la température sur la courbe',13,'start'),T(390,84,'d\'étalonnage : *T* = 20 °C.',13,'start'),T(390,108,'Quand *T* augmente, *R* diminue.',13,'start',i=1)))

# ---------------------------------------------------------------- insertion dans les pages
def fin_div(t,i):
    p=0
    for m in re.compile(r'<div\b|</div>').finditer(t,i):
        p+=1 if m[0]!='</div>' else -1
        if p==0: return m.end()
VIDES={'br','img','input','hr','meta','link','path','line','rect','circle','ellipse','polygon','polyline','use','stop','image','source'}
def fin_bloc(t,i):
    """fin de l'enfant direct de <section> qui contient la position i"""
    a=t.rfind('<section',0,i); a=t.index('>',a)+1; p=0
    for m in re.compile(r'<!--.*?-->|<(/?)([a-zA-Z][\w-]*)([^>]*?)(/?)>',re.S).finditer(t,a):
        if not m[2] or m[4] or m[2].lower() in VIDES: continue
        p+=-1 if m[1] else 1
        if p==0 and m.end()>i: return m.end()
def pose_dans(k,racine,F=F,niv='2nde'):
    f=f'{racine}/chapitre{k}-{niv}.html'; s=open(f).read(); s=re.sub(r'\n?[ \t]*<!--schema:\w+-->.*?<!--/schema-->','',s,flags=re.S)
    a=s.index('id="panelCours"')
    for (kk,cle),(anc,svg) in F.items():
        if kk!=k: continue
        if anc[0]=='>':
            i=s.find(anc[1:],a); assert i>0,(k,cle,anc)
        else:
            i=s.find(f'id="{anc}"',a); assert i>0,(k,cle,anc)
        if anc[0]=='>' and niv=='2nde': e=re.compile(r'</p>|</div>').search(s,i).end()
        elif niv=='2nde':
            z=max(s.rfind('<div class="anim-zone"',0,i),s.rfind('<div class="ch16-stage"',0,i),s.rfind('<div',0,i) if anc=='paquetsCours' else -1); e=fin_div(s,z)
        else: e=fin_bloc(s,i)
        s=s[:e]+f'\n    <!--schema:{cle}{k}--><div class="print-only">{svg}</div><!--/schema-->'+s[e:]
    open(f,'w').write(s)
if __name__=='__main__':
    r=os.environ.get('REPO',os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
    for k in range(1,18): pose_dans(k,r)
    print(len(F),'schémas')
