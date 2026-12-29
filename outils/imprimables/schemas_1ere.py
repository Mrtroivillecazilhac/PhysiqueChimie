# Schémas imprimés des cours de 1ère spé : version fixe des animations de chaque page.
# Même principe que schemas.py (2nde). Usage : python3 schemas_1ere.py
import os, math, random
from dessin import *
import schemas as S2
from schemas import gt, Be, h2o, ch4, o2, co2, eaum, fl, bal, rfl, ent, pla, poste, noy, ray, axe, lent, sinu, semis, C as C
F={}
def fig(k,cle,ancre,svg): F[(k,cle)]=(ancre,svg)
S=S  # svg
TT=lambda x,y,s,z=13:T(x,y,s,z,b=1)
I=lambda x,y,s,z=12:T(x,y,s,z,i=1)
def fiole(x,y,niv=1,f=BF,c=''):
    """fiole jaugée, (x,y) = centre du fond ; niv 0 à 1, 1 = trait de jauge"""
    q=''
    if niv>=1: q+=Pa(f'M{x-4} {y-52} L{x-4} {y-34} C{x-24} {y-28} {x-26} {y} {x-20} {y} L{x+20} {y} C{x+26} {y} {x+24} {y-28} {x+4} {y-34} L{x+4} {y-52} Z','none',0,f)
    elif niv>0: q+=Pa(f'M{x-22} {y-16} C{x-24} {y-6} {x-22} {y} {x-20} {y} L{x+20} {y} C{x+22} {y} {x+24} {y-6} {x+22} {y-16} Z',K,.8,f)
    return q+Pa(f'M{x-4} {y-72} L{x-4} {y-34} C{x-24} {y-28} {x-26} {y} {x-20} {y} L{x+20} {y} C{x+26} {y} {x+24} {y-28} {x+4} {y-34} L{x+4} {y-72}',K,1.6)+Ln(x-7,y-52,x+7,y-52,R,1.8)
def pip(x,y,h=70): return E(x,y-h,6,8,O,K,1.2)+Pa(f'M{x-2} {y-h+8} L{x-2} {y-42} Q{x-7} {y-38} {x-7} {y-30} Q{x-7} {y-22} {x-2} {y-18} L{x-1} {y} L{x+1} {y} L{x+2} {y-18} Q{x+7} {y-22} {x+7} {y-30} Q{x+7} {y-38} {x+2} {y-42} L{x+2} {y-h+8} Z',K,1.3,BF)+Ln(x-5,y-50,x+5,y-50,R,1.8)
def pts(x,y,w,h,N,s=1,r=2.4,c=K):
    random.seed(s); P_=[]
    for _ in range(5000):
        if len(P_)>=N: break
        a,b=x+random.uniform(5,w-5),y+random.uniform(5,h-5)
        if all(math.hypot(a-p,b-q)>r*2.6 for p,q in P_): P_.append((a,b))
    return ''.join(C(a,b,r,c,K,.6) for a,b in P_)

# ---------------------------------------------------------------- 1. Composition d'un système
fig(1,'pq','paquetsCours',S2.F[(11,'pq')][1])
fig(1,'at','atomesCours',S(100,Re(60,8,76,84,BF,K,1.8,3),T(67,24,'8',13,'start'),TT(98,56,'O',30),T(98,72,'oxygène',10.5),TT(98,87,'16,0',14),*[Ln(a,b,170,b,G,1)+T(176,b+4,t,13,'start') for a,b,t in ((78,20,'numéro atomique *Z*'),(116,46,'symbole de l\'élément'),(118,82,'masse molaire atomique, en g/mol'))],A(410,60,452,60),bal(510,74),T(510,90,'16,0 g',12,b=1),T(570,48,'1 mole d\'atomes O',13,'start'),T(570,66,'a une masse de 16,0 g',13,'start')))
fig(1,'mo','moleculesCours',S(100,co2(70,34),TT(70,68,'CO_{2}',14),T(130,40,'=',18),C(175,34,10,'#8a8a8a'),T(175,68,'12,0',13),T(215,40,'+',18),C(255,34,8.5,RF),T(255,68,'16,0',13),T(295,40,'+',18),C(335,34,8.5,RF),T(335,68,'16,0',13),T(380,40,'=',18),T(400,40,'*M*(CO_{2}) = 44,0 g/mol',15,'start',b=1),T(255,92,'on additionne les masses molaires de tous les atomes',12,i=1)))
def bala(x,h,m,nm,M_): return Pa(f'M{x-20} 58 Q{x} {58-h*2} {x+20} 58 Z',K,1.2,OF)+Pa(f'M{x-28} 58 L{x+28} 58 L{x+20} 66 L{x-20} 66 Z',K,1.3,W)+Re(x-36,66,72,24,L,K,1.4,3)+TT(x,83,m)+TT(x,14,nm)+T(x,106,M_,12)
fig(1,'ba','balancesCours',S(112,bala(90,8,'9,00 g','eau H_{2}O','*M* = 18,0 g/mol'),bala(270,12,'29,3 g','sel NaCl','*M* = 58,5 g/mol'),bala(450,24,'171 g','sucre C_{12}H_{22}O_{11}','*M* = 342 g/mol'),T(545,44,'même quantité :',13,'start'),T(545,62,'*n* = 0,500 mol,',13,'start',b=1),T(545,80,'masses différentes',13,'start')))
def cyl(x,nm,m,r,c): return Pa(f'M{x-32} 22 L{x-32} 94 L{x+32} 94 L{x+32} 22',K,1.6)+Re(x-32,46,64,8,O,K,1.2)+Ln(x,46,x,28,K,2)+pts(x-30,56,60,36,11,3,r,c)+TT(x,14,nm)+T(x,110,m,12)
fig(1,'ga','gazCours',S(118,cyl(90,'H_{2}','2,0 g',2.4,W),cyl(210,'O_{2}','32,0 g',4,RF),cyl(330,'CO_{2}','44,0 g',4.6,M),Ln(44,50,380,50,R,1,'4 3'),T(386,54,'24,0 L',13,'start',R,1),T(460,44,'1 mole de chaque gaz,',13,'start'),T(460,62,'à 20 °C et 1 013 hPa :',13,'start'),T(460,80,'même volume, masses différentes',13,'start',b=1)))
def con(x,lv,N,t,l): return Be(x,26,76,70,lv,BF)+pts(x+2,96-70*lv,72,70*lv,N,5)+TT(x+38,14,t)+T(x+38,112,l,12)
fig(1,'co','concentrationCours',S(118,con(70,.4,12,'départ','0,050 mol ; 0,25 L'),T(108,0,'',5),con(300,.4,24,'*n* double','*C* est multipliée par 2'),con(530,.8,12,'*V* double','*C* est divisée par 2')))
fig(1,'di','dilutionCours',S(126,fiole(80,96,1,'#5b8fc9'),TT(80,14,'solution mère'),T(80,114,'*C*_{m} = 0,10 mol/L',12),A(120,66,180,66),pip(225,100),T(225,14,'pipette jaugée',13,b=1),T(225,114,'*V*_{m} = 20,0 mL',12),A(270,66,330,66),T(300,56,'+ eau',11.5),fiole(380,96,1,'#dbe7f4'),TT(380,14,'solution fille'),T(380,114,'*V*_{f} = 100,0 mL',12),T(470,40,'*F* = 100,0 / 20,0 = 5,0',14,'start',b=1),T(470,64,'*C*_{f} = 0,10 / 5,0 = 0,020 mol/L',13,'start'),T(470,86,'*n*_{f} = *n*_{m} = 2,0 mmol',13,'start'),T(470,104,'(le soluté est conservé)',12,'start',i=1)))
def etp(i,d,l1,l2): x=60+i*116; return Re(x-54,4,108,142,W,M,1,5)+C(x-42,17,9,O,O)+T(x-42,21.5,str(i+1),12,c=W,b=1)+d+T(x,124,l1,11)+T(x,138,l2,11)
fig(1,'pro','protocoleCours',S(150,etp(0,Be(48,60,40,42,.5,'#5b8fc9')+f'<g transform="rotate(-62 40 38)">{Re(24,26,34,24,BF,K,1.3,2)}</g>'+Pa('M56 44 Q62 56 62 74',B,2),'verser dans','un bécher'),etp(1,Be(158,64,38,38,.6,'#5b8fc9')+pip(177,96,66),'prélever *V*_{m}','à la pipette'),etp(2,fiole(292,104,.4,'#5b8fc9')+gt(0,-54,pip(292,92,56)) if 0 else fiole(292,104,.4,'#5b8fc9')+Ln(292,20,292,36,B,3)+T(300,30,'pipette',10,'start'),'transférer','dans la fiole'),etp(3,fiole(408,104,.4,BF)+A(376,76,376,96,O,1.6,6)+T(416,44,'aux 2/3',11,'start'),'eau distillée','puis agiter'),etp(4,fiole(524,104,1,BF)+T(536,56,'trait',11,'start',R)+T(536,68,'de jauge',11,'start',R) if 0 else fiole(524,104,1,BF)+A(566,52,536,52,R,1.4,6),'compléter','jusqu\'au trait'),etp(5,f'<g transform="rotate(180 640 66)">{fiole(640,102,1,BF)}{Re(634,24,12,8,K,K,1)}</g>'+Pa('M668 40 A34 34 0 0 1 668 92',O,1.8)+A(668,90,662,97,O,1.6,7),'boucher et','retourner')))

# ---------------------------------------------------------------- 2. Spectrophotométrie
fig(2,'cu','cuveCours',S(112,Re(30,34,72,40,L,K,1.4,4),T(66,52,'lumière',11.5),T(66,66,'*λ* = 520 nm',11.5),A(102,54,212,54,V,7,16),T(158,38,'intensité forte',11.5),Re(214,18,64,76,'#dcb6e2',K,1.6),AA(214,104,278,104),T(290,108,'*ℓ*',14,'start'),T(246,12,'solution',12),A(278,54,382,54,V,2.4,9),T(330,38,'intensité faible',11.5),Re(384,34,66,40,L,K,1.4,4),T(417,52,'détecteur',11.5),TT(417,67,'A = 0,51',12),T(480,34,'*A* augmente si :',13,'start'),T(490,54,'la concentration *C* augmente',13,'start'),T(490,72,'l\'épaisseur *ℓ* augmente',13,'start'),T(480,96,'*A* = 0 : rien n\'est absorbé',12,'start',i=1)))
Xs=lambda l:50+(l-400)*.85
g=lambda l:78*math.exp(-((l-520)/(38 if l<520 else 46))**2)
q=''
CO=['magenta','rouge','jaune','vert','cyan','bleu']; CC=['#eec0e2','#f2b8ae','#f7ecaa','#bfe0bf','#bde6ee','#b9cfee']
for i in range(6):
    a0,a1=math.radians(-90+i*60-30),math.radians(-90+i*60+30); x0,y0,r=560,64,56
    q+=Pa(f'M{x0} {y0} L{n(x0+r*math.cos(a0))} {n(y0+r*math.sin(a0))} A{r} {r} 0 0 1 {n(x0+r*math.cos(a1))} {n(y0+r*math.sin(a1))} Z',K,1,CC[i])
    am=(a0+a1)/2; q+=T(x0+36*math.cos(am),y0+36*math.sin(am)+4,CO[i],11)
fig(2,'sp','spectreCours',S(142,A(50,112,50,14,K,1.4,7),A(50,112,410,112,K,1.4,7),T(56,18,'*A*',14,'start'),T(410,128,'*λ* (nm)',12),Po([(Xs(l),112-g(l)) for l in range(400,741,5)],B,2.4),Ln(Xs(520),34,Xs(520),112,R,1.2,'4 3'),T(Xs(520)+8,30,'*λ*_{max} ≈ 520 nm : absorbe le vert',12,'start',R),*[Ln(Xs(l),109,Xs(l),115)+T(Xs(l),128,str(l),11) for l in (400,500,600,700)],q,A(560,84,560,46,K,2,8),T(626,22,'on suit la flèche :',12,'start') if 0 else '',T(560,136,'absorbe le vert, paraît rouge-violet (magenta)',12,i=1)).replace('rouge-violet (magenta)','magenta'))
Xc=lambda c:60+c*44; Ya=lambda a:122-a*88
fig(2,'eta','etalonnageCours',S(144,A(60,122,60,12,K,1.4,7),A(60,122,390,122,K,1.4,7),T(66,18,'*A*',14,'start'),T(392,140,'*C* (10^{−4} mol·L^{−1})',12,'end'),Ln(60,122,Xc(7),Ya(1.19),B,2.2),*[Ln(Xc(c)-5,Ya(c*.17),Xc(c)+5,Ya(c*.17),K,1.6)+Ln(Xc(c),Ya(c*.17)-5,Xc(c),Ya(c*.17)+5,K,1.6) for c in (1.2,3.6,4.1,5,6.5)],A(60,Ya(.51),Xc(3)-3,Ya(.51),R,1.7,7),A(Xc(3),Ya(.51)+3,Xc(3),119,R,1.7,7),C(Xc(3),Ya(.51),4,R,R),T(54,Ya(.51)+4,'0,51',12,'end',R),T(Xc(3),138,'3,0',12,c=R,b=1),T(430,40,'Croix : solutions étalons.',13,'start'),T(430,62,'1. On mesure *A* = 0,51',13,'start'),T(430,82,'2. On lit *C* = 3,0 × 10^{−4} mol·L^{−1}',13,'start'),T(430,106,'La droite passe par l\'origine.',12,'start',i=1)))

# ---------------------------------------------------------------- 3. Oxydoréduction
fig(3,'et','etSvgCours',S(112,C(90,52,26,OF),TT(90,57,'M',16),T(90,98,'réducteur',13),C(330,52,26,BF),TT(330,57,'Y^{2+}',16),T(330,98,'oxydant',13),Pa('M112 34 Q210 -14 306 32',O,2.2),A(304,30.5,311,36,O,2.2,9),*[C(195+i*30,18,9,K)+T(195+i*30,22,'e^{−}',10,c=W) for i in (0,1)],T(210,62,'2 électrons transférés',12.5),T(400,36,'M cède 2 e^{−} : il devient M^{2+}',13,'start'),T(410,54,'(oxydation)',12,'start',i=1),T(400,78,'Y^{2+} capte 2 e^{−} : il devient Y',13,'start'),T(410,96,'(réduction)',12,'start',i=1)))
fig(3,'cp','>Le passage du réducteur',S(86,Re(150,26,80,34,BF,K,1.5,6),TT(190,48,'Ox',16),Re(450,26,80,34,OF,K,1.5,6),TT(490,48,'Red',16),A(232,34,448,34,B,2.2,9),A(448,52,232,52,O,2.2,9),T(340,26,'réduction : gain de *n* e^{−}',13,c=B),T(340,72,'oxydation : perte de *n* e^{−}',13,c=O)))
def lg(y,i,t,e): return C(22,y-4,9,O,O)+T(22,y,str(i),12,c=W,b=1)+T(40,y,t,13,'start')+T(330,y,e,14.5,'start')
fig(3,'de','stepEqCours',S(112,lg(20,1,'élément manganèse Mn','MnO_{4}^{−} ⇌ Mn^{2+}'),lg(46,2,'oxygène : on ajoute H_{2}O','MnO_{4}^{−} ⇌ Mn^{2+} + *4 H_{2}O*'.replace('*','')),lg(72,3,'hydrogène : on ajoute H^{+}','MnO_{4}^{−} + 8 H^{+} ⇌ Mn^{2+} + 4 H_{2}O'),lg(98,4,'charge : on ajoute e^{−}','MnO_{4}^{−} + 8 H^{+} + 5 e^{−} ⇌ Mn^{2+} + 4 H_{2}O')))
fig(3,'eb','ebSvgCours',S(118,T(150,20,'Al ⇌ Al^{3+} + 3 e^{−}',14.5),T(300,20,'× 2',14.5,b=1,c=O),T(470,20,'2 Al ⇌ 2 Al^{3+} + 6 e^{−}',14.5),A(330,15,370,15),T(150,46,'Cu^{2+} + 2 e^{−} ⇌ Cu',14.5),T(300,46,'× 3',14.5,b=1,c=O),A(330,41,370,41),T(470,46,'3 Cu^{2+} + 6 e^{−} ⇌ 3 Cu',14.5),T(610,34,'autant libérés',12),T(610,49,'que captés',12),Ln(90,60,560,60,K,1),TT(330,84,'2 Al + 3 Cu^{2+} → 2 Al^{3+} + 3 Cu',16),I(330,108,'les 6 électrons ne figurent pas dans l\'équation finale')))

# ---------------------------------------------------------------- 4. Avancement
def jet(x,y,N,f,l): return ''.join(C(x+i*17,y,7,f,K,1.1) for i in range(N))
def etat4(x,t,a,b): return TT(x+50,14,t)+''.join((jet(x,36+j*24,k,f,'') if k else T(x+4,41+j*24,'0',12,'start')) for j,(k,f) in enumerate(((a,OF),(b,BF),(b,M))))
fig(4,'av','introStage',S(118,T(20,41,'A',14,b=1),T(20,65,'B',14,b=1),T(20,89,'C',14,b=1),etat4(50,'*x* = 0',6,0),etat4(280,'*x* = 2 mol',4,2),etat4(510,'*x* = 6 mol',0,6),Ln(220,20,220,96,M,1),Ln(450,20,450,96,M,1),I(350,112,'A → B + C, avec *n*_{0}(A) = 6 mol : à chaque pas, 1 mol de A disparaît, 1 mol de B et 1 mol de C apparaissent'.replace('*',''),12)))
def tab_(y,cs,b=0,f=None): return (Re(20,y-17,660,25,f,'none',0) if f else '')+''.join(T(x,y,c,13,b=b) for x,c in zip((100,240,370,500,620),cs))+Ln(20,y+8,680,y+8,M,.9)
fig(4,'ta','tableDemoStage',S(134,tab_(20,('état du système','avancement','A        +','2 B        →','C'),1,L),tab_(46,('initial','*x* = 0','5','8','0')),tab_(72,('en cours','*x*','5 − *x*','8 − 2*x*','*x*')),tab_(98,('final','*x*_{f} = *x*_{max} = 4','1','0','4')),T(350,126,'5 − *x* = 0 donne *x* = 5 ; 8 − 2*x* = 0 donne *x* = 4 : la plus petite valeur est *x*_{max}, donc B est limitant',12.5)))
fig(4,'li','limitingRoot',S(112,T(140,27,'si A limitant : *n*_{0}(A)/2',13,'end'),Re(150,12,4*60,22,OF,K,1.3),T(400,28,'4 mol',13,'start'),T(140,59,'si B limitant : *n*_{0}(B)/1',13,'end'),Re(150,44,3*60,22,BF,K,2),T(340,60,'3 mol : la plus petite valeur',13,'start',b=1),Ln(330,6,330,82,R,1.4,'4 3'),Ln(150,82,560,82),*[Ln(150+i*60,79,150+i*60,85)+T(150+i*60,99,str(i),11.5) for i in range(7)],T(570,86,'*x* (mol)',12,'start'),T(560,26,'2 A + B → P',14,'start',b=1),T(560,60,'*x*_{max} = 3 mol',14,'start',R,1)))
def stt(x,t,a,b,l): return TT(x+60,14,t)+(''.join(Re(x+i*24,24,16,14,OF,K,1.1,3) for i in range(a)) if a else T(x+8,36,'0',13))+(jet(x+8,58,b,BF,'') if b else T(x+8,62,'0',13))+T(x+60,86,l,12,i=1)
fig(4,'st','atStage',S(222,T(82,36,'I_{2}',14,'end'),T(82,62,'S_{2}O_{3}^{2−}',14,'end'),stt(110,'état initial',2,4,'2/1 = 4/2 : stœchiométrique'),A(262,48,312,48),stt(350,'état final',0,0,'aucun réactif ne reste'),T(500,44,'*n*_{0}(I_{2}) / 1 = *n*_{0}(S_{2}O_{3}^{2−}) / 2',13.5,'start'),T(500,66,'les deux sont limitants',13,'start'),
 gt(0,104,Re(20,3,660,28,L,'none',0)+''.join(Ln(20,3+i*28,680,3+i*28,G,1) for i in range(5))+''.join(Ln(x,3,x,115,M,1) for x in (20,150,280,380,480,580,680))+''.join(T(x,22+j*28,c,13,b=(j==0)) for j,li in enumerate((('état du système','avancement','I_{2}   +','2 S_{2}O_{3}^{2−}   →','2 I^{−}   +','S_{4}O_{6}^{2−}'),('initial','*x* = 0','2','4','0','0'),('en cours','*x*','2 − *x*','4 − 2*x*','2*x*','*x*'),('final','*x*_{max} = 2','0','0','4','2'))) for x,c in zip((85,215,330,430,530,630),li)))).replace('>avancement<','>*x* (mmol)<'.replace('*','')))
fig(4,'ex','excessRoot',S(74,T(130,24,'acide éthanoïque',13,'end'),Ln(140,10,140,30,R,3),T(148,25,'0,050 mol',13,'start'),T(130,56,'eau (250 mL)',13,'end'),Re(140,42,360,20,BF,K,1.3),T(508,57,'13,9 mol : « excès »',13,'start',b=1),T(300,25,'l\'eau est environ 280 fois plus abondante',12.5,'start',i=1)))

# ---------------------------------------------------------------- 5. Titrages
def erl(x,y,f,s=1): return Pa(f'M{x-20*s} {y-14*s} L{x-27*s} {y} L{x+27*s} {y} L{x+20*s} {y-14*s} Z',K,.8,f)+Pa(f'M{x-7*s} {y-52*s} L{x-7*s} {y-38*s} L{x-27*s} {y} L{x+27*s} {y} L{x+7*s} {y-38*s} L{x+7*s} {y-52*s}',K,1.7)+Ln(x-9*s,y-52*s,x+9*s,y-52*s,K,1.7)
leg_=lambda y,x1,t,s='':Ln(x1,y,380,y,G,1)+T(386,y+4,t,13,'start',b=1)+(T(386,y+19,s,12,'start') if s else '')
fig(5,'se','setupSvg',S(216,Re(150,206,150,6,K),Ln(165,206,165,14,K,3),Re(165,54,82,5,L,K,1.2),Re(240,48,18,16,L,K,1.4,2),Re(243,24,12,104,BF,K,1.5),Ln(243,10,243,24,K,1.5),Ln(255,10,255,24,K,1.5),*[Ln(255,24+i*10,251 if i%5 else 248,24+i*10,K,.9) for i in range(11)],Pa('M243 128 L247 138 L251 138 L255 128 Z',K,1.2,BF),Ln(238,133,262,133,R,3),erl(249,192,OF),Re(212,192,74,14,L,K,1.5,3),Re(241,186,16,4.5,K,K,1,2),
 leg_(30,256,'burette graduée','réactif titrant B : *C*_{B} connue, on lit *V*_{B}'),leg_(76,256,'','') if 0 else '',leg_(68,258,'pince et potence') if 0 else Ln(258,58,380,68,G,1)+T(386,72,'potence et pince',13,'start',b=1),Ln(262,133,380,106,G,1)+T(386,110,'robinet',13,'start',b=1),Ln(264,176,380,142,G,1)+T(386,146,'erlenmeyer',13,'start',b=1)+T(386,161,'réactif titré A : *V*_{A} connu, *C*_{A} à déterminer',12,'start'),Ln(258,188,380,184,G,1)+T(386,188,'barreau aimanté',13,'start',b=1),Ln(286,200,380,206,G,1)+T(386,210,'agitateur magnétique',13,'start',b=1)))
Xv=lambda v_:70+v_*9; Yn=lambda m:138-m*110
fig(5,'gr','graphSvg',S(160,Re(70,28,180,110,'#f3f3f3','none',0),A(70,138,70,14,K,1.4,7),A(70,138,450,138,K,1.4,7),T(76,18,'*n* (mmol)',12,'start'),T(452,155,'*V*_{B} (mL)',12),Ln(250,28,250,138,R,1.3,'4 3'),T(250,155,'*V*_{E} = 20',12,c=R,b=1),Po([(70,Yn(.5)),(250,138),(430,138)],O,2.6),Po([(70,138),(250,137),(430,Yn(1))],B,2.6,'none','7 3'),Po([(70,138),(250,Yn(1)),(430,Yn(1))],V,1.8,'none','2 3'),T(100,Yn(.5)-6+24,'I_{2}',14,'start',O,1) if 0 else T(112,Yn(.5)+10,'I_{2}',14,'start',O,1),T(372,Yn(.55),'S_{2}O_{3}^{2−}',14,'start',B,1),T(258,24,'I^{−}',14,'start',V,1),*[T(64,Yn(m)+4,t,11,'end') for m,t in ((.5,'0,50'),(1,'1,00'))],T(160,50,'S_{2}O_{3}^{2−} limitant',12.5),T(312,54,'I_{2} limitant',12.5),T(490,48,'Avant *V*_{E} : il reste du diiode.',13,'start'),T(490,74,'À *V*_{E} : plus aucun des deux',13,'start',b=1),T(490,90,'réactifs.',13,'start',b=1),T(490,116,'Après *V*_{E} : le titrant s\'accumule.',13,'start')))
def ere(x,f,t,l1,l2): return TT(x,14,t)+erl(x,92,f,1.15)+T(x,110,l1,12.5)+T(x,126,l2,12.5)
fig(5,'mi','microSvg',S(134,ere(120,'#c98a4b','avant l\'équivalence','il reste I_{2}','solution colorée'),ere(350,W,'à l\'équivalence','ni I_{2} ni S_{2}O_{3}^{2−}','la solution devient incolore'),ere(580,W,'après l\'équivalence','S_{2}O_{3}^{2−} en excès','solution incolore'),A(190,66,270,66),A(430,66,510,66)))

# ---------------------------------------------------------------- 6. Ondes
def bat(x,y): return Pa(f'M{x-13} {y-4} L{x+13} {y-4} L{x+9} {y+3} L{x-9} {y+3} Z',K,1.2,W)+Ln(x,y-4,x,y-22,K,1.4)+Pa(f'M{x+1} {y-21} L{x+11} {y-7} L{x+1} {y-7} Z',K,1,OF)
def eau6(y,c,t):
    f=lambda x:y-(15*math.exp(-((x-c)/20)**2) if c else 0)
    return Po([(130+i*4,f(130+i*4)) for i in range(94)],B,2.2)+bat(250,f(250))+bat(450,f(450))+T(118,y+4,t,12.5,'end')
fig(6,'ba','webBoatSvg',S(132,eau6(30,None,'avant'),eau6(74,250,'plus tard'),eau6(118,450,'encore plus tard'),Ln(250,6,250,124,G,.9,'3 3'),Ln(450,6,450,124,G,.9,'3 3'),A(290,58,350,58,O,1.8,8),T(610,36,'Chaque bateau',12.5),T(610,52,'monte et redescend',12.5),T(610,74,'au même endroit :',12.5),T(610,96,'pas de transport',12.5,b=1),T(610,112,'de matière.',12.5,b=1)))
cor=Po([(40+i*3,46-26*math.exp(-((40+i*3-170)/26)**2)) for i in range(87)],B,1.4,'none','3 2')+''.join(C(44+i*18,46-26*math.exp(-((44+i*18-170)/26)**2),4.2,OF) for i in range(15))
xs=[]; x=390
while x<650: xs.append(x); x+=8 if 490<x<540 else 17
fig(6,'ch','webChainSvg',S(122,TT(170,12,'onde transversale (corde)') if 0 else TT(170,120,''),TT(170,84,'transversale (corde)'),cor,A(170,44,170,22,O,2.2,8) if 0 else AA(212,18,212,50,O,2),T(220,30,'perturbation',11.5,'start',O),A(130,64,220,64,B,1.8,8),T(228,68,'propagation',11.5,'start',B),TT(520,84,'longitudinale (ressort)'),*[C(a,40,4.2,OF) for a in xs],*[Ln(a+4,40,b_-4,40,G,1) for a,b_ in zip(xs,xs[1:])],AA(492,20,548,20,O,2),T(558,24,'perturbation',11.5,'start',O),A(480,64,570,64,B,1.8,8),T(578,68,'propagation',11.5,'start',B),I(170,102,'perturbation perpendiculaire à la propagation'),I(520,102,'perturbation parallèle à la propagation')).replace('viewBox="0 0 700 122"','viewBox="0 0 700 108"'))
def bos(y,c,t): return Po([(60+i*4,y-20*math.exp(-((60+i*4-c)/16)**2)) for i in range(91)],B,2.2)+T(50,y,t,13,'end')
fig(6,'de','webDelaySvg',S(120,bos(36,140,'*t*_{A}'),bos(78,320,'*t*_{B}'),Ln(140,8,140,96,G,1,'4 3'),Ln(320,8,320,96,G,1,'4 3'),TT(140,8,'') if 0 else T(130,12,'A',14,'end',b=1),T(332,50,'B',14,'start',b=1),AA(140,98,320,98),T(230,114,'*d* = 8 m',13),T(470,34,'retard : Δ*t* = *t*_{B} − *t*_{A} = 2,0 s',13.5,'start'),T(470,62,'célérité : *v* = *d* / Δ*t*',13.5,'start'),T(470,84,'*v* = 8 / 2,0 = 4,0 m·s^{−1}',13.5,'start',b=1)))
fig(6,'ra','webRaceSvg',S(80,*[T(150,18+i*24,t,13,'end')+Re(160,6+i*24,w,16,f,K,1.2)+T(168+w,19+i*24,v_,12.5,'start') for i,(t,w,f,v_) in enumerate((('air',24,W,'environ 340 m·s^{−1} : 1 km en 2,9 s'),('eau',105,BF,'environ 1 500 m·s^{−1} : 0,67 s'),('acier',350,M,'5 000 m·s^{−1} : 0,20 s')))]))
def ond(x,t,xl,lab,sub):
    return TT(x+140,12,t)+A(x,122,x,22,K,1.3,7)+A(x,74,x+290,74,K,1.3,7)+T(x+6,28,'élongation',11.5,'start')+T(x+292,66,xl,12,'end')+sinu(x,74,250,30,2.5,math.cos)+AA(x+100,36,x+200,36,O,1.7)+Ln(x+100,32,x+100,44,O,1)+Ln(x+200,32,x+200,44,O,1)+T(x+150,31,lab,15,c=O,b=1)+AA(x+100,73,x+100,45,V,1.5)+T(x+97,64,'*A*',13,'end',V,1)+T(x+140,134,sub,12,i=1)
fig(6,'dp','webDpSpace',S(140,ond(20,'photo à un instant donné','position *x*','*λ*','en espace : longueur d\'onde *λ*'.replace('*','')),ond(380,'enregistrement en un point','temps *t*','*T*','en temps : période T')))
def cre(y,d,t): return Po([(130+i*2,y-16*math.cos((130+i*2-190-d)/100*2*math.pi)) for i in range(171)],B,2)+C(190+d,y-16,5,O)+T(118,y+4,t,12.5,'end')
fig(6,'on','webOneSvg',S(118,cre(34,0,'instant *t*'),cre(84,100,'instant *t* + *T*'),Ln(190,18,190,108,G,1,'3 3'),Ln(290,18,290,108,G,1,'3 3'),AA(190,110,290,110,O,1.7),T(300,115,'*λ*',14,'start',O,1),T(510,40,'Pendant une période *T*,',13,'start'),T(510,58,'la crête avance de *λ* :',13,'start'),T(510,86,'*v* = *λ* / *T*',15,'start',b=1)))
sq=lambda t:.7 if (t%(2*math.pi))<1.6 else -.35
fig(6,'si','webSineSvg',S(104,A(40,56,300,56,K,1.2,6),A(40,96,40,14,K,1.2,6),sinu(40,56,240,28,3),TT(170,12,'périodique et sinusoïdale'),A(390,56,650,56,K,1.2,6),A(390,96,390,14,K,1.2,6),sinu(390,56,240,28,3,lambda t:.62*math.sin(t)+.4*math.sin(2*t+.6)+.22*math.sin(4*t)),TT(520,12,'périodique, non sinusoïdale'),T(300,74,'*t*',13),T(650,74,'*t*',13),AA(100,90,180,90,O,1.4,5),T(140,102,'',5),T(188,95,'*T*',13,'start',O),AA(470,90,550,90,O,1.4,5),T(558,95,'*T*',13,'start',O)))

# ---------------------------------------------------------------- 7. Lentilles
def img(ox,oy,k,xa,h,f,rays=1,lab=1,L_=130):
    """k = unités par cm ; xa<0 ; renvoie svg et (ix,iy)"""
    xi=1/(1/f+1/xa); g=xi/xa; bx,by=ox+xa*k,oy-h; ix,iy=ox+xi*k,oy-h*g; q=lent(ox,oy,58)
    q+=A(bx,oy,bx,by,K,2.6,9)
    for s_,l in ((-1,'F'),(1,"F'")): q+=Ln(ox+s_*f*k,oy-4,ox+s_*f*k,oy+4)+(T(ox-f*k,oy+17,l,13) if s_<0 else T(ox+f*k+9,oy-7,l,13))
    q+=T(ox-11,oy+17,'O',13)+T(bx-10,oy+15,'A',13)+T(bx-10,by+2,'B',13)
    return q,(bx,by,ix,iy,xi,g)
q,(bx,by,ix,iy,xi,gm)=img(250,62,11,-7.5,22,5)
fig(7,'ra','webRaysSvg',S(158,axe(60,470,62),q,ray([(bx,by),(250,by),(ix,iy)],B),ray([(bx,by),(250,62),(ix,iy)],O),Ln(bx,by,250,iy,V,1.7,'7 3')+Ln(250,iy,ix,iy,V,1.7,'7 3'),A(ix,62,ix,iy,K,2.6,9),T(ix+12,56,"A'",13),T(ix+14,iy+4,"B'",13),C(250,132,3,K)+A(250,132,bx,132,G,1.4,7),T((250+bx)/2,150,'*x*_{A} = −7,5 cm',12.5),A(250,132,ix,132,G,1.4,7),T((250+ix)/2,150,"*x*_{A'} = +15 cm",12.5),T(500,30,'*f\'* = 5,0 cm',13,'start'),T(500,54,"1/*x*_{A'} = 1/5,0 + 1/(−7,5)",13,'start'),T(500,74,"*x*_{A'} = 15 cm",13,'start',b=1),T(500,100,"γ = 15/(−7,5) = −2,0",13,'start'),T(500,118,'renversée, deux fois plus grande',12,'start',i=1),T(478,58,'*x*',13)))
def mp(x,t,xe,l): 
    ec=x+100+xe; q=TT(x+100,12,t)+axe(x,x+215,60)+lent(x+80,60,36)+Po([(x+8,60),(x+80,32),(x+80+100,60)],O,1.4)+Po([(x+8,60),(x+80,88),(x+180,60)],O,1.4)+C(x+8,60,3,K)
    if xe>80: q+=Ln(x+180,60,ec,60+(ec-x-180)*.28,O,1.4)+Ln(x+180,60,ec,60-(ec-x-180)*.28,O,1.4)
    return q+Ln(ec,28,ec,92,K,3.4)+T(ec,106,'écran',11.5)+T(x+100,122,l,12.5,i=1)
fig(7,'fo','webFocusSvg',S(128,mp(5,'écran trop près',48,'image floue'),mp(240,'mise au point',80,'image nette'),mp(465,'écran trop loin',108,'image floue')))
q1,(b1,y1,i1,j1,_,_)=img(150,64,7.6,-10.5,24,5.6); q2_,(b2,y2,i2,j2,_,_)=img(560,64,12,-3.6,20,6)
fig(7,'ex','webExpSvg',S(172,TT(170,12,'objet avant F : image réelle'),TT(530,12,'objet entre F et O : effet loupe'),Ln(350,16,350,166,M,1),gt(0,20,axe(40,320,64)+q1+ray([(b1,y1),(150,y1),(i1,j1)],B)+ray([(b1,y1),(150,64),(i1,j1)],O)+A(i1,64,i1,j1,K,2.6,9)+T(i1+10,58,"A'",13)+T(i1+12,j1+4,"B'",13)+axe(400,690,64)+q2_.replace(T(b2-10,y2+2,'B',13),T(b2-10,y2+13,'B',13))+Ln(b2,y2,560,y2,B,1.7)+A(560,y2,662,y2+102*20/72,B,1.7,8)+A(b2,y2,656,64+96*20/43.2,O,1.7,8)+Ln(560,y2,i2,j2,B,1.2,'5 4')+Ln(b2,y2,i2,j2,O,1.2,'5 4')+A(i2,64,i2,j2,K,2.2,9,'5 3')+T(i2-11,80,"A'",13)+T(i2-11,j2+6,"B'",13)),I(170,152,'renversée (γ &lt; 0), visible sur un écran'),T(170,168,"*x*_{A'} &gt; 0",12.5),I(530,152,'droite (γ &gt; 0), plus grande, virtuelle'),T(530,168,"*x*_{A'} &lt; 0",12.5)))

# ---------------------------------------------------------------- 8. Couleurs
def tri(x,y,cs,ns,ms,ce,cf,mf,ef):
    r=50; P3=[(x,y-29),(x-32,y+27),(x+32,y+27)]
    q=''.join(f'<circle cx="{a}" cy="{b}" r="{r}" fill="{c}" fill-opacity="{ef}" stroke="{K}" stroke-width="1.2"/>' for (a,b),c in zip(P3,cs))
    q+=T(x,y-53,ns[0],13,c=cf,b=1)+T(x-54,y+44,ns[1],13,c=cf,b=1)+T(x+54,y+44,ns[2],13,c=cf,b=1)
    return q+T(x-29,y-7,ms[0],10.5,c=mf)+T(x+30,y-7,ms[1],10,c=mf)+T(x,y+49,ms[2],10.5,c=mf)+T(x,y+13,ce,11.5,c=mf,b=1)
fig(8,'ad','webAddSvg',S(162,tri(110,81,('#ff9c90','#9fe0a4','#a4bdf5'),('rouge','vert','bleu'),('jaune','magenta','cyan'),'blanc',K,K,.55),T(240,34,'rouge + vert = jaune',13.5,'start'),T(240,56,'vert + bleu = cyan',13.5,'start'),T(240,78,'rouge + bleu = magenta',13.5,'start'),T(240,100,'rouge + vert + bleu = blanc',13.5,'start',b=1),T(470,34,'Couleurs complémentaires',13.5,'start',b=1),T(470,56,'(leur somme donne du blanc) :',12.5,'start'),T(470,78,'jaune et bleu',13.5,'start'),T(470,98,'cyan et rouge',13.5,'start'),T(470,118,'magenta et vert',13.5,'start')))
Xe=lambda l:50+(l-400)*1.2; gs=lambda l,m,s_:76*math.exp(-((l-m)/s_)**2)
fig(8,'ey','webEyeSvg',S(134,A(50,104,50,14,K,1.3,7),A(50,104,430,104,K,1.3,7),*[Po([(Xe(l),104-gs(l,m,s_)) for l in range(400,701,5)],c,2.2,'none',d) for m,s_,c,d in ((445,32,B,'2 3'),(535,45,V,'7 3'),(600,48,R,''))],T(Xe(445),22,'cônes « bleu »',11.5,c=B),T(Xe(527),22,'« vert »',11.5,c=V),T(Xe(610),22,'« rouge »',11.5,c=R),Ln(Xe(575),30,Xe(575),104,K,1.4,'4 3'),T(Xe(575),132,'575 nm',11.5,b=1),*[T(Xe(l),119,str(l),11) for l in (400,500,600,700)],T(440,119,'*λ* (nm)',12,'start'),T(480,40,'Une radiation de 575 nm stimule',13,'start'),T(480,58,'les cônes « rouge » et « vert » :',13,'start'),T(480,80,'on perçoit du jaune.',13,'start',b=1)))
RVB=(('R','#c9271c'),('V','#1f8a3a'),('B','#2b4fd0'))
def rvb(x,y,x2,y2,ks,dy=14,lab=1): return ''.join(A(x,y+i*dy,x2,y2+i*dy,c,2.2,8)+(T(x-8,y+i*dy+4,l,11.5,'end',c,1) if lab else '') for i,(l,c) in enumerate(RVB) if l in ks)
def obj(x,t,f,ab,di,tr,l): 
    q=TT(x+95,12,t)+Re(x+90,24,18,64,f,K,1.5)+rvb(x+22,34,x+88,42,'RVB')
    for i,(k,c) in enumerate(RVB):
        if k in di: q+=''.join(A(x+88,50+i*4,x+88-40*math.cos(a),50+i*4+40*math.sin(a),c,1.4,6,'4 2') for a in (-.95,.75,1.15))
        if k in tr: q+=A(x+108,42+i*14,x+170,42+i*14,c,2.2,8)+T(x+176,46+i*14,k,11.5,'start',c,1)
    return q+T(x+95,114,l,12)
fig(8,'in','webIntSvg',S(120,obj(5,'feuille rouge (opaque)',RF,'VB','R','','absorbe V et B, diffuse R'),obj(240,'filtre rouge',RF,'VB','','R','absorbe V et B, transmet R'),obj(475,'objet noir','#444444','RVB','','','absorbe tout')))
fig(8,'su','webSubSvg',S(122,rvb(40,34,140,34,'RVB',16),T(88,22,'lumière blanche',12),Re(150,18,16,64,'#a9dcea',K,1.5),T(158,12,'filtre cyan',12),T(158,96,'absorbe R',12,b=1),rvb(172,34,270,34,'VB',16,0),Re(280,18,16,64,'#f6eda0',K,1.5),T(288,12,'filtre jaune',12),T(288,96,'absorbe B',12,b=1),rvb(302,34,390,34,'V',16,0),T(398,54,'V : on voit du vert',13,'start',b=1),T(538,36,'cyan + jaune = vert',13,'start'),T(538,56,'cyan + magenta = bleu',13,'start'),T(538,76,'magenta + jaune = rouge',13,'start'),T(538,96,'les trois = noir',13,'start',b=1),I(215,116,'chaque filtre absorbe sa couleur complémentaire')))
def pc(x,t,ks,di,l): return TT(x+150,12,t)+rvb(x+40,26,x+128,44,ks)+C(x+160,60,26,'#f6eda0',K,1.5)+T(x+160,64,'jaune',12)+''.join(A(x+188,52+i*12,x+262,30+i*12,c,2.2,8)+T(x+268,34+i*12,k,11.5,'start',c,1) for i,(k,c) in enumerate(RVB) if k in di)+T(x+150,108,l,12.5,b=1)
fig(8,'pc','webPcSvg',S(116,pc(10,'éclairé en lumière blanche','RVB','RV','il diffuse R et V : il paraît jaune'),pc(360,'éclairé en lumière bleue','B','','il absorbe B : il paraît noir')))

# ---------------------------------------------------------------- 9. Structure et polarité
def lw(x,y,s,h,z=19,d=17):
    """symbole avec, dans l'ordre haut, droite, bas, gauche : 0 rien, 1 électron, 2 doublet"""
    q=TT(x,y+z*.35,s,z)
    for v_,(a,b) in zip(h,((0,-1),(1,0),(0,1),(-1,0))):
        xx,yy=x+a*d,y+b*d
        if v_==1: q+=C(xx,yy,2.6,K)
        if v_==2: q+=Ln(xx-(7 if b else 0),yy-(7 if a else 0),xx+(7 if b else 0),yy+(7 if a else 0),O,2.6)
    return q
lia=lambda x1,x2,y,n_=1:''.join(Ln(x1,y+dy,x2,y+dy,B,2.4) for dy in ((0,) if n_==1 else (-3.5,3.5) if n_==2 else (-6,0,6)))
fig(9,'la','webLaSvg',S(92,*[lw(70+i*105,32,s,h)+T(70+i*105,72,t,12)+T(70+i*105,87,l,11.5,i=1) for i,(s,h,t,l) in enumerate((('H',(0,1,0,0),'1 électron','1 liaison'),('C',(1,1,1,1),'4 électrons','4 liaisons'),('N',(2,1,1,1),'5 électrons','3 liaisons'),('O',(2,1,1,2),'6 électrons','2 liaisons'),('F',(2,1,2,2),'7 électrons','1 liaison')))],C(560,24,2.6,K),T(572,28,'électron célibataire',12,'start'),Ln(552,48,567,48,O,2.6),T(572,52,'doublet non liant',12,'start')))
def mol9(x,y): return ''
fig(9,'mo','webMolSvg',S(112,lw(50,44,'H',(0,1,0,0)),lw(100,44,'O',(2,1,2,1)),lw(150,44,'H',(0,0,0,1)),A(180,44,215,44),TT(245,50,'H',19),lia(256,276,44),lw(290,44,'O',(2,0,2,0)),lia(303,323,44),TT(335,50,'H',19),T(190,100,'eau H_{2}O : les électrons célibataires s\'associent en doublets liants',12) if 0 else T(200,100,'les électrons célibataires forment les liaisons',12,i=1),
 lw(420,44,'N',(2,0,0,0)),TT(385,50,'H',19),lia(394,410,44),TT(455,50,'H',19),lia(430,446,44),Ln(420,56,420,68,B,2.4),TT(420,86,'H',19),T(420,108,'NH_{3}',13,b=1),
 lw(515,44,'O',(2,0,0,2)),lia(527,545,44,2),TT(557,50,'C',19),lia(569,587,44,2),lw(599,44,'O',(2,2,0,0)),T(557,108,'CO_{2}',13,b=1),lw(662,44,'N',(0,0,0,2),19,16),lia(673,689,44,3),lw(700,44,'N',(0,2,0,0),19,15),T(681,108,'N_{2}',13,b=1)).replace('viewBox="0 0 700 112"','viewBox="0 0 724 112"'))
fig(9,'io','webIonSvg',S(124,lw(80,52,'N',(0,0,0,0)),*[TT(80+a,52+b+7,'H',19) for a,b in ((0,-40),(0,40),(-40,0),(40,0))],lia(52,69,52),lia(91,109,52),Ln(80,24,80,41,B,2.4),Ln(80,63,80,80,B,2.4),T(94,42,'⊕',15,'start',R,1),T(150,34,'ion ammonium NH_{4}^{+}',13,'start',b=1),T(150,54,'autour de N : 4 liaisons = 4 électrons',12.5,'start'),T(150,72,'N isolé : 5 électrons',12.5,'start'),T(150,92,'un de moins : charge +',13,'start',R,1),
 Ln(385,10,385,112,M,1),lw(430,52,'O',(2,0,2,2)),lia(443,461,52),TT(474,59,'H',19),T(444,42,'⊖',15,'start',B,1),T(505,34,'ion hydroxyde HO^{−}',13,'start',b=1),T(505,54,'autour de O : 3 doublets',12.5,'start'),T(505,70,'et 1 liaison = 7 électrons',12.5,'start'),T(505,88,'O isolé : 6 électrons',12.5,'start'),T(505,108,'un de plus : charge −',13,'start',B,1)))
fig(9,'lc','>case <strong>rectangulaire',S(84,TT(100,46,'H^{+}',20),Re(83,17,20,8,W,R,1.8),T(100,76,'0 électron : il en manque 2',12.5),TT(400,40,'B',19),Re(390,14,20,8,W,R,1.8),lia(372,389,33),TT(360,40,'H',19),lia(411,428,33),TT(441,40,'H',19),Ln(400,46,400,56,B,2.4),T(400,72,'H',19,b=1),T(470,40,'6 électrons autour de B :',12.5,'start'),T(470,58,'il en manque 2 pour l\'octet',12.5,'start')))
def coin(x1,y1,x2,y2,w=4): # liaison vers l'avant
    a=math.atan2(y2-y1,x2-x1)+math.pi/2; return Pa(f'M{n(x1)} {n(y1)} L{n(x2+w*math.cos(a))} {n(y2+w*math.sin(a))} L{n(x2-w*math.cos(a))} {n(y2-w*math.sin(a))} Z',K,.6,K)
def hac(x1,y1,x2,y2):
    q='';a=math.atan2(y2-y1,x2-x1)+math.pi/2
    for i in range(1,7): t=i/6; w=.6+3.6*t; X_,Y_=x1+(x2-x1)*t,y1+(y2-y1)*t; q+=Ln(X_+w*math.cos(a),Y_+w*math.sin(a),X_-w*math.cos(a),Y_-w*math.sin(a),K,1.2)
    return q
def geo(x,c,ls,nl_,t,l,ex):
    y=50; q=''
    for a,d,ty,s in ls:
        r=math.radians(a); x1,y1,x2,y2=x+11*math.cos(r),y-11*math.sin(r),x+30*math.cos(r),y-30*math.sin(r); q+=(Ln(x1,y1,x2,y2,K,1.8) if ty=='-' else coin(x1,y1,x2,y2) if ty=='v' else hac(x1,y1,x2,y2) if ty=='h' else Ln(x1-2.8*math.sin(r),y1-2.8*math.cos(r),x2-2.8*math.sin(r),y2-2.8*math.cos(r),K,1.8)+Ln(x1+2.8*math.sin(r),y1+2.8*math.cos(r),x2+2.8*math.sin(r),y2+2.8*math.cos(r),K,1.8)+''.join((lambda t:(lambda X,Y:Ln(X-5*math.sin(t),Y-5*math.cos(t),X+5*math.sin(t),Y+5*math.cos(t),O,2.4))(x+40*math.cos(r)+11.5*math.cos(t),y-40*math.sin(r)-11.5*math.sin(t)))(r+u) for u in (-1.05,1.05)))+T(x+39*math.cos(r),y-39*math.sin(r)+5,s,14,b=1)
    for a in nl_:
        r=math.radians(a); X_,Y_=x+17*math.cos(r),y-17*math.sin(r); q+=Ln(X_-7*math.sin(r),Y_-7*math.cos(r),X_+7*math.sin(r),Y_+7*math.cos(r),O,2.6)
    return q+T(x,y+5.5,c,16,b=1)+T(x,110,t,12.5,b=1)+T(x,125,l,11.5)+T(x,139,ex,11.5,i=1)
fig(9,'ge','webGeoSvg',S(172,gt(0,10,geo(65,'C',((90,0,'-','H'),(200,0,'-','H'),(-35,0,'v','H'),(-75,0,'h','H')),(),'tétraédrique','4 liaisons','CH_{4}, 109°')+geo(205,'N',((205,0,'-','H'),(-28,0,'v','H'),(-75,0,'h','H')),(90,),'pyramidale','3 liaisons, 1 doublet','NH_{3}')+geo(345,'O',((-38,0,'-','H'),(218,0,'-','H')),(55,125),'coudée','2 liaisons, 2 doublets','H_{2}O')+geo(485,'C',((90,0,'=','O'),(210,0,'-','H'),(-30,0,'-','H')),(),'triangulaire','3 atomes liés','CH_{2}O, 120°')+geo(625,'C',((0,0,'=','O'),(180,0,'=','O')),(),'linéaire','2 atomes liés','CO_{2}, 180°')),I(350,167,'une liaison double compte comme un seul doublet pour prévoir la géométrie')))
CH=[(('H',2.2),),(('Li',1.0),('Be',1.6),('B',2.0),('C',2.6),('N',3.0),('O',3.4),('F',4.0)),(('Na',.9),('Mg',1.3),('Al',1.6),('Si',1.9),('P',2.2),('S',2.6),('Cl',3.2))]
def gris(v_): a=int(250-(v_-.9)*24); return f'#{a:02x}{a:02x}{a:02x}'
q=''.join(Re(60+j*36,14+i*30,34,28,gris(v_),K,.9)+T(77+j*36,27+i*30,s,12,b=1)+T(77+j*36,39+i*30,f'{v_:.1f}'.replace('.',','),9.5) for i,r in enumerate(CH) for j,(s,v_) in enumerate(r))
fig(9,'bp','webBpSvg',S(132,q,A(60,112,310,112,O,2,9),T(185,126,'χ augmente',12,c=O),A(44,104,44,14,O,2,9),f'<g transform="rotate(-90 34 60)">{T(34,60,"χ augmente",12,c=O)}</g>',TT(420,58,'H',24),Ln(436,50,504,50,K,2.4),TT(524,58,'Cl',24),E(488,50,11,6,OF,O,1.6),T(478,68,'doublet liant',11.5),T(420,28,'+q',15,c=R,b=1),T(526,28,'−q',15,c=B,b=1),T(420,80,'χ = 2,2',12.5),T(526,80,'χ = 3,2',12.5),T(473,104,'le chlore, plus électronégatif, attire le doublet',12.5,i=1),T(473,122,'la liaison H−Cl est polarisée',12.5,b=1)))
fig(9,'mp','webMpSvg',S(122,TT(80,58,'O',21),TT(150,58,'C',21),TT(220,58,'O',21),lia(92,138,51,2),lia(162,208,51,2),T(80,32,'−q',13,c=B),T(150,32,'+2q',13,c=R),T(220,32,'−q',13,c=B),T(150,80,'G^{+} et G^{−} confondus au centre',12.5),TT(150,104,'CO_{2} : apolaire',14),Ln(330,10,330,110,M,1),TT(430,40,'O',21),TT(386,82,'H',21),TT(474,82,'H',21),Ln(420,44,396,66,B,2.4),Ln(440,44,464,66,B,2.4),T(454,30,'−2q',13,'start',B),T(368,80,'+q',13,'end',R),T(492,80,'+q',13,'start',R),C(430,75,3.6,R,R),T(414,38,'G^{−}',12,'end',B),T(438,79,'G^{+}',12,'start',R),T(430,104,'H_{2}O : polaire',14,b=1),T(540,40,'G^{−} est sur l\'atome O,',12.5,'start'),T(540,58,'G^{+} entre les deux H :',12.5,'start'),T(540,76,'ils ne sont pas confondus.',12.5,'start')))

# ---------------------------------------------------------------- 10. Cohésion
def cat(x,y,r=8): return C(x,y,r,OF)+T(x,y+4.5,'+',13,b=1)
def ani(x,y,r=11): return C(x,y,r,BF)+T(x,y+4.5,'−',13,b=1)
def res_(x,y,N,M_): return ''.join((cat if (i+j)%2 else ani)(x+i*21,y+j*21) for i in range(N) for j in range(M_))
fig(10,'so','>cohésion du solide ionique',S(110,res_(70,14,7,4),T(133,106,'chlorure de sodium NaCl',12,i=1),cat(270,20),T(286,24,'cation Na^{+}',13,'start'),ani(270,48),T(286,52,'anion Cl^{−}',13,'start'),T(400,24,'Chaque ion est entouré d\'ions',13,'start'),T(400,42,'de charge opposée : ils s\'attirent.',13,'start'),T(400,70,'Autant de charges + que de charges − :',13,'start'),T(400,88,'le solide est électriquement neutre.',13,'start')))
def dm(x,y): return E(x,y,24,13,W)+T(x-13,y+4,'−q',10.5,c=B)+T(x+13,y+4,'+q',10.5,c=R)
fig(10,'ic','icSvgCours',S(124,TT(110,14,'van der Waals'),dm(62,44),dm(160,44),Ln(87,44,135,44,O,2,'4 3'),T(110,80,'entre toutes les molécules',12),T(110,98,'la plus faible',12.5,b=1),TT(350,14,'liaison hydrogène'),T(278,50,'O',17,b=1),Ln(288,44,312,44,B,2.4),T(322,50,'H',17,b=1),Ln(334,44,374,44,O,2.2,'4 3'),T(394,50,'O',17,b=1),Ln(379,35,379,53,K,2.4),T(278,28,'−q',11,c=B),T(322,28,'+q',11,c=R),Ln(384,58,404,58,K,2.2) if 0 else '',T(350,80,'H lié à F, O ou N, et doublet de F, O ou N',12),T(350,98,'plus forte',12.5,b=1),TT(590,14,'interaction ionique'),cat(560,44,12),ani(620,44,14),Ln(573,44,605,44,O,2.2,'4 3'),T(590,80,'entre ions de charges opposées',12),T(590,98,'la plus forte',12.5,b=1),A(60,114,640,114,G,1.6,8)))
def sol(x,y,f,neg): # ion solvaté
    q=f(x,y)
    for a in [i*math.pi/2.5 for i in range(5)]:
        X_,Y_=x+25*math.cos(a),y+25*math.sin(a); q+=f'<g transform="rotate({n(math.degrees(a)+(-90 if neg==0 else 90))} {n(X_)} {n(Y_)})">{h2o(X_,Y_,math.pi if 0 else 0)}</g>'
    return q
random.seed(12)
fig(10,'ds','dsSvgCours',S(140,TT(110,14,'1. dissociation'),res_(40,40,4,3),A(118,62,140,62),cat(156,42),ani(176,72),cat(152,92),T(110,122,'l\'eau sépare les ions',12),T(110,137,'du solide',12),TT(350,14,'2. solvatation'),sol(305,62,cat,0),sol(395,62,lambda x,y:ani(x,y,10),1),T(350,122,'les molécules d\'eau',12),T(350,137,'entourent chaque ion',12),TT(590,14,'3. dispersion'),Be(530,28,120,78,.9,'#f1f6fb'),*[(cat if i%2 else ani)(a,b,7) for i,(a,b) in enumerate(((548,50),(580,46),(612,56),(636,48),(556,78),(588,72),(616,88),(640,80),(572,95),(600,98)))],T(590,122,'les ions se répartissent',12),T(590,137,'dans toute la solution',12)))
def tens(x,y,a,l=30):
    r=math.radians(a); q='';px,py=x+5*math.cos(r),y+5*math.sin(r)
    P_=[(px,py)]
    for i in range(1,6): P_.append((px+l*i/5*math.cos(r)+(3 if i%2 else -3)*math.sin(r),py+l*i/5*math.sin(r)-(3 if i%2 else -3)*math.cos(r)))
    return Po(P_,O,1.6)+C(x,y,5,BF,K,1.2)
fig(10,'sa','>extrémité <strong>lipophile',S(118,C(58,46,18,BF),T(58,50,'CO_{2}^{−}',11.5),Po([(74+i*14,46+(6 if i%2 else -6)) for i in range(10)],O,2.6),T(60,82,'tête hydrophile',12.5),T(60,98,'(attirée par l\'eau)',11.5,i=1),T(180,82,'chaîne carbonée lipophile',12.5,'middle'),T(180,98,'(attirée par les graisses)',11.5,i=1),C(420,56,19,'#f3e3a8',K,1.3),T(420,60,'graisse',11),*[tens(420+48*math.cos(math.radians(a)),56+48*math.sin(math.radians(a)),a+180,26) for a in range(0,360,30)],T(500,40,'Les chaînes entrent dans la graisse,',13,'start'),T(500,58,'les têtes restent dans l\'eau :',13,'start'),T(500,76,'la graisse est entraînée.',13,'start',b=1)).replace('viewBox="0 0 700 118"','viewBox="0 0 740 118"'))
def amp(x,h1,f1,f2,N1,N2,t):
    c=f'M{x-6} 22 L{x-6} 32 C{x-34} 40 {x-30} 72 {x-4} 100 L{x-4} 118 L{x+4} 118 L{x+4} 100 C{x+30} 72 {x+34} 40 {x+6} 32 L{x+6} 22'
    top=Pa(f'M{x-25} 46 L{x+25} 46 Q{x+27} 56 {x+22} 68 L{x-22} 68 Q{x-27} 56 {x-25} 46 Z',K,.8,f1); bot=Pa(f'M{x-22} 68 L{x+22} 68 Q{x+16} 86 {x+4} 100 L{x+4} 112 L{x-4} 112 L{x-4} 100 Q{x-16} 86 {x-22} 68 Z',K,.8,f2)
    return top+bot+Pa(c,K,1.7)+Re(x-4,14,8,8,L,K,1.2)+Ln(x-10,110,x+10,110,R,3)+pts(x-18,48,36,18,N1,4,2.6)+pts(x-12,70,24,18,N2,4,2.6)+T(x,136,t,12.5,b=1)
fig(10,'le','leSvgCours',S(142,amp(90,0,W,BF,0,6,'avant agitation'),A(140,68,200,68),T(170,58,'on agite',11.5),T(170,84,'on dégaze',11.5),amp(250,0,OF,BF,8,0,'après décantation'),Ln(276,56,320,46,G,1),T(326,42,'cyclohexane (*d* = 0,78) : phase du dessus',13,'start'),T(326,58,'le diiode y est bien plus soluble',12,'start',i=1),Ln(268,82,320,88,G,1),T(326,86,'eau (*d* = 1,00) : phase du dessous',13,'start'),T(326,102,'elle a perdu presque tout le diiode',12,'start',i=1),C(600,120,2.6,K),T(608,124,'diiode I_{2}',12,'start'),T(326,128,'On ouvre le robinet : l\'eau s\'écoule en premier.',12.5,'start')))

# ---------------------------------------------------------------- 11. Forces et champs
def ch(x,y,s,r=6): return C(x,y,r,RF if s=='+' else BF,K,1)+T(x,y+4,s,11.5,b=1)
fig(11,'el','elecCours',S(136,TT(110,14,'par frottement'),Re(30,62,160,16,'#f7f0d8',K,1.3,3),Re(78,36,64,24,L,K,1.3,8),T(110,30,'laine',11.5),*[ch(90+i*20,48,'+') for i in range(3)],*[ch(50+i*30,70,'−') for i in range(5)],A(152,40,152,60,B,1.6,7),T(158,48,'e^{−}',12,'start',B),T(110,100,'charges opposées',12.5),T(110,116,'des électrons passent',11.5,i=1),T(110,130,'de la laine à la règle',11.5,i=1),
 TT(350,14,'par contact'),Re(268,46,70,16,'#f7f0d8',K,1.3,3),*[ch(280+i*16,54,'−') for i in range(3)],C(360,54,20,W,K,1.4),*[ch(360+a,54+b,'−') for a,b in ((8,-9),(8,9))],A(330,36,356,30,B,1.6,7),T(344,28,'e^{−}',12,c=B),T(350,100,'charges de même signe',12.5),T(350,116,'des électrons passent',11.5,i=1),T(350,130,'sur la boule',11.5,i=1),
 TT(590,14,'par influence'),Re(498,46,66,16,'#f7f0d8',K,1.3,3),*[ch(510+i*16,54,'−') for i in range(3)],C(606,54,22,W,K,1.4),*[ch(592,54+b,'+') for b in (-9,9)],*[ch(620,54+b,'−') for b in (-9,9)],A(600,26,624,26,B,1.6,7),T(634,30,'e^{−}',12,'start',B),T(590,100,'boule neutre, mais attirée',12.5),T(590,116,'sans contact, les électrons',11.5,i=1),T(590,130,'s\'éloignent de la règle',11.5,i=1)))
def fo2(x,a,b,at,t,l,c1,c2):
    q=TT(x+100,14,t)+Ln(x+10,56,x+190,56,G,1,'4 3')+C(x+50,56,15,c1)+C(x+150,56,11 if a=='' else 15,c2)+(T(x+50,61,a,15,b=1)+T(x+150,61,b,15,b=1) if a else '')
    d=1 if at else -1; xa,xb=x+50+(17 if at else -17),x+150-(17 if at else -17)
    q+=A(xa,56,xa+d*30,56,B,2.6,9)+A(xb,56,xb-d*30,56,O,2.6,9)
    return q+Ve(x+(74 if at else 6),44 if at else 40,'F','B/A',B,14)+Ve(x+(110 if at else 168),44 if at else 40,'F','A/B',O,14)+T(x+50,88,'A',13)+T(x+150,88,'B',13)+T(x+100,108,l,12.5,i=1)
fig(11,'in','interCours',S(130,fo2(10,'','',1,'gravitation','toujours attractive',BF,L),fo2(245,'+','−',1,'signes opposés','attraction',RF,BF),fo2(480,'+','+',0,'même signe','répulsion',RF,RF),I(350,126,'les deux forces ont toujours la même valeur ; si *d* double, cette valeur est divisée par 4'.replace('*',''))))
Xd=lambda d:380+d*56; Yg=lambda g_:112-g_*9
fig(11,'di','distCours',S(134,C(60,64,34,BF,K,1.5),T(60,96,'',5),T(60,112,'Terre',12.5),T(178,130,'direction et sens du champ : vers le centre (longueurs non à l\'échelle)',11,i=1),C(60,64,2.4,K),*[C(60+34*d,64,3.4,K)+A(60+34*d,64,60+34*d-l,64,O,2.6,8) for d,l in ((1,31),(2,8+6),(3,9))],Ln(60,64,250,64,G,1,'4 3'),Ve(66,54,'𝒢','',O,14) if 0 else '',T(98,52,'9,8 N/kg',12,'start',b=1),T(132,84,'2,5',12,b=1),T(166,84,'1,1',12,b=1),T(98,60,'',5),T(130,116,'*d* = 2 *R*_{T}',11.5) if 0 else '',A(380,112,380,12,K,1.4,7),A(380,112,650,112,K,1.4,7),T(386,16,'champ (N·kg^{−1})',12,'start'),T(652,130,'*d* / *R*_{T}',12),Po([(Xd(1+i/20),Yg(9.8/(1+i/20)**2)) for i in range(71)],B,2.2),*[C(Xd(d),Yg(9.8/d**2),4,K)+Ln(Xd(d),109,Xd(d),115)+T(Xd(d),128,str(d),11.5) for d in (1,2,3,4)],T(Xd(1)+10,30,'9,8',12.5,'start',b=1),T(Xd(2)+6,84,'2,5',12.5,'start',b=1),T(500,40,'deux fois plus loin :',12.5,'start'),T(500,56,'champ 4 fois plus petit',12.5,'start')))
def rad(x,s): 
    q=''
    for i in range(12):
        a=i*math.pi/6; c,s_=math.cos(a),math.sin(a); q+=Ln(x+12*c,66+12*s_,x+52*c,66+52*s_,K,1.2)
        q+=A(x+28*c,66+28*s_,x+36*c,66+36*s_,K,1.2,7) if s=='+' else A(x+36*c,66+36*s_,x+28*c,66+28*s_,K,1.2,7)
    return q+ch(x,66,s,11)
fig(11,'ca','carteCours',S(146,rad(110,'+'),T(110,142,'charge + : lignes divergentes',12.5),rad(330,'−'),T(330,142,'charge − : lignes convergentes',12.5),Re(500,16,8,104,RF,K,1.3),Re(640,16,8,104,BF,K,1.3),*[T(490,28+i*22,'+',14,b=1)+T(660,28+i*22,'−',14,b=1)+Ln(508,24+i*22,640,24+i*22,K,1.2)+A(560,24+i*22,584,24+i*22,K,1.2,8) for i in range(5)],Ve(596,18,'E','',O,15) if 0 else '',T(574,142,'condensateur plan : champ uniforme',12.5)))

# ---------------------------------------------------------------- 12. Fluides
def bte(x,N,r,t,l1,l2,fl_=0,s=2,gz=1):
    q=Re(x,20,130,70,W,K,1.8)+TT(x+65,13,t)
    if gz:
        random.seed(s); P_=[]
        while len(P_)<N:
            a,b=x+random.uniform(10,120),20+random.uniform(9,61)
            if all(math.hypot(a-p,b-q_)>12 for p,q_ in P_): P_.append((a,b))
        for a,b in P_:
            q+=C(a,b,r,OF,K,1)
            if fl_:
                an=random.uniform(0,6.28)
                while not(x+4<a+24*math.cos(an)<x+126 and 24<b+24*math.sin(an)<86): an=random.uniform(0,6.28)
                q+=A(a+5*math.cos(an),b+5*math.sin(an),a+(5+fl_)*math.cos(an),b+(5+fl_)*math.sin(an),R,1.2,5)
    else: q+=Re(x+1,42,128,47,BF,'none',0)+''.join(C(x+8+i*11.6+(j%2)*4,50+j*11,5,BF,K,.9) for i in range(10) for j in range(4))+''
    return q+T(x+65,106,l1,12)+T(x+65,121,l2,12)
fig(12,'mi','microCours',S(126,bte(20,9,4.5,'gaz','entités éloignées :','compressible',8),bte(195,9,4.5,'gaz chauffé','entités plus rapides :','pression plus grande',17),bte(370,16,4.5,'gaz ajouté','plus de chocs :','pression plus grande',8,3),bte(545,0,0,'liquide','entités presque au contact :','incompressible',0,2,0)))
fig(12,'fo','forceCours',S(118,Re(170,14,10,90,M,K,1.4),pts(30,16,136,86,34,6,3,OF),pts(184,16,130,86,10,8,3,OF),T(98,114,'air de la cabine : *P* élevée',12),T(252,114,'air extérieur : *P* faible',12),A(180,46,300,46,R,3,11),A(170,76,122,76,B,3,11),Ve(262,38,'F','int',R,15),Ve(98,68,'F','ext',B,15),T(360,30,'Chaque force pressante est :',13,'start'),T(370,50,'perpendiculaire à la paroi ;',13,'start'),T(370,68,'dirigée du fluide vers la paroi ;',13,'start'),T(370,86,'de valeur *F* = *P* × *S*.',13,'start',b=1),T(360,108,'En altitude, *F*_{int} &gt; *F*_{ext} : le hublot doit résister.',12.5,'start',i=1)))
fig(12,'pr','profCours',S(148,Pa('M80 20 L420 20 L420 132 L80 132 Z','none',0,'#e4eefa'),Pa('M290 132 L290 58 Q300 40 330 40 L420 40 L420 132 L394 132 L394 62 L330 62 L330 132 Z',K,1.2,M),Ln(80,20,420,20,B,2),A(56,140,56,8,K,1.5,8),T(44,16,'*z*',14),Ln(52,20,60,20),T(46,30,'*z*_{A} = 0',12,'end') if 0 else T(48,40,'0',12,'end') if 0 else '',C(180,20,4,K),T(190,14,'A',14,'start',b=1),Ln(56,92,394,92,G,1,'4 3'),T(48,96,'−10 m',12,'end'),T(48,30,'0',12,'end'),C(180,92,4,K),T(190,86,'B',14,'start',b=1),C(362,92,4,K),T(372,86,'C',14,'start',b=1),AA(180,26,180,86,G,1.2,6),T(186,60,'10 m',12,'start'),T(450,34,'*P*_{A} = 1,0 × 10^{5} Pa',13,'start'),T(450,56,'*P*_{B} = *P*_{A} + ρ × *g* × 10',13,'start'),T(450,76,'*P*_{B} ≈ 2,0 × 10^{5} Pa',13,'start',b=1),T(450,104,'C est à la même profondeur que B :',13,'start'),T(450,122,'*P*_{C} = *P*_{B}, même sous un rocher.',13,'start',b=1)))
def ser(y,w,N,p,v_): return Re(40,y,170,36,W,K,1.6)+pts(42,y+1,w-4,34,N,3,2.8,OF)+Re(40+w,y+1,8,34,K,K,1)+Re(48+w,y+15,160-w+40,6,L,K,1.1)+T(40,y+51,v_+' ;  '+p,12.5,'start',b=1)
fig(12,'ma','marioCours',S(140,ser(8,150,18,'*P* = 1,0 × 10^{5} Pa','*V* = 60 mL'),ser(76,75,18,'*P* = 2,0 × 10^{5} Pa','*V* = 30 mL'),A(300,118,300,12,K,1.4,7),A(300,118,470,118,K,1.4,7),T(306,16,'*P*',13,'start'),T(472,134,'*V*',13),Po([(300+v_*2.2,118-1500/v_) for v_ in range(17,71,2)],B,2.2),C(300+66,68,3.6,K),C(300+132,93,3.6,K),A(520,118,520,12,K,1.4,7),A(520,118,680,118,K,1.4,7),T(526,16,'*P*',13,'start'),T(682,134,'1/*V*',13),Ln(520,118,660,32,B,2.2),C(570,87.3,3.6,K),C(620,56.6,3.6,K),T(410,40,'courbe',11.5),T(610,96,'droite par l\'origine',11.5) if 0 else T(640,92,'droite',11.5)))

# ---------------------------------------------------------------- 13. Mouvement
fx=lambda u:(30+300*u,112-88*math.sin(math.pi*u*.9))
a_=fx(.18); b1,b2,b3=fx(.62),fx(.42),fx(.28); d_=fx(.185); th=math.atan2(d_[1]-a_[1],d_[0]-a_[0]); ux,uy=math.cos(th),math.sin(th)
fig(13,'vi','vitCours',S(134,Po([fx(i/40) for i in range(41)],G,1.2,'none','4 4'),*[Ln(*a_,*b,G,1.1)+C(*b,3.6,W) for b in (b1,b2,b3)],T(b1[0]+6,b1[1]-6,'M_{i+1}',13,'start'),Ln(a_[0]-24*ux,a_[1]-24*uy,a_[0]+96*ux,a_[1]+96*uy,R,1.1,'6 3'),A(a_[0],a_[1],a_[0]+62*ux,a_[1]+62*uy,O,2.8,10),C(*a_,4.2,K),T(a_[0]-8,a_[1]+2,'M_{i}',13,'end'),Ve(a_[0]+30,a_[1]-36,'v','i',O,15,'end'),T(a_[0]+92,12,'tangente',12,'start',R),T(380,40,'Plus la durée entre M_{i} et M_{i+1} est courte,',13,'start'),T(380,58,'plus le vecteur M_{i}M_{i+1} se rapproche',13,'start') if 0 else T(380,58,'plus le segment M_{i}M_{i+1} se rapproche',13,'start'),T(380,76,'de la tangente à la trajectoire en M_{i}.',13,'start')))
def dvv(x,t,p,o,v1,v2,l):
    q=TT(x+100,13,t); 
    for i,(a,b) in enumerate(p): q+=C(x+a,b,3.4,K)
    (a,b),(c,d)=p[1],p[2]; (e,g_)=(x+c+v1[0],d+v1[1]); (h,k_)=(x+c+v2[0],d+v2[1])
    q+=A(x+a,b,x+a+v1[0],b+v1[1],B,2.4,8)+A(x+c,d,h,k_,B,2.4,8)+A(x+c,d,e,g_,G,1.6,7,'4 3')+A(e,g_,h,k_,O,2.8,9)
    return q+l
fig(13,'dv','dvCours',S(148,dvv(10,'mouvement curviligne',((16,96),(52,70),(100,54),(152,58)),0,(48,-20),(52,8),Ve(68,48,'v','i−1',B,13)+Ve(130,82,'v','i',B,13)+T(10+104,30,'',5)+Ve(170,38,'Δv','',O,14)),
 T(120,118,'Δ*v* va de la pointe de *v*_{i−1} (reporté)',12) if 0 else I(120,122,'du bout de v(i−1) reporté au bout de v(i)') if 0 else '',T(120,124,'pointillés : premier vecteur reporté en M_{i}',12,i=1),
 TT(360,13,'il accélère'),*[C(270+a,46,3.4,K) for a in (0,22,58,108,172)],A(292,46,322,46,B,2.4,8),A(328,46,372,46,B,2.4,8),Ve(296,36,'v','i−1',B,13),Ve(346,36,'v','i',B,13),A(330,84,360,84,G,1.6,7,'4 3') if 0 else A(330,78,376,78,B,2.4,8)+A(330,92,360,92,G,1.6,7,'4 3')+A(360,92,376,92,O,2.8,8),Ve(382,96,'Δv','',O,14),T(360,124,'variation dans le sens du mouvement',12,i=1),
 TT(590,13,'il freine'),*[C(500+a,46,3.4,K) for a in (0,64,114,150,172)],A(564,46,608,46,B,2.4,8),A(614,46,642,46,B,2.4,8),Ve(570,36,'v','i−1',B,13),Ve(616,36,'v','i',B,13),A(570,78,598,78,B,2.4,8),A(570,92,614,92,G,1.6,7,'4 3'),A(614,100,598,100,O,2.8,8),Ve(620,106,'Δv','',O,14),T(590,124,'variation opposée au mouvement',12,i=1)))
def bal13(x0): return [(x0+i*30,100-(4*70*(i/7)*(1-i/7))) for i in range(8)]
bp=bal13(40)
fig(13,'so','forCours',S(130,Po([(40+i*5.25,100-(4*70*(i/40)*(1-i/40))) for i in range(41)],G,1.1,'none','4 4'),*[C(a,b,3.6,K) for a,b in bp],A(bp[2][0],bp[2][1],bp[2][0]+30,bp[2][1]-14,B,2.2,8),Ve(bp[2][0]+2,bp[2][1]-18,'v','',B,14),A(bp[5][0],bp[5][1],bp[5][0],bp[5][1]+48,R,2.8,9),Ve(bp[5][0]+8,bp[5][1]+46,'P','',R,15),Ln(20,108,280,108,K,1.4),A(330,30,330,80,R,2.8,9),Ve(340,60,'ΣF','',R,15),A(400,30,400,66,O,2.8,9),Ve(410,56,'Δv','',O,15),T(366,100,'même direction, même sens',12.5,i=1),T(466,38,'La balle n\'est soumise qu\'à son poids :',13,'start'),T(466,56,'le vecteur variation de vitesse est',13,'start'),T(466,74,'vertical, vers le bas, à la montée',13,'start'),T(466,92,'comme à la descente.',13,'start')))
def cha(y,m,vs,ds,dv,l):
    c_=60+ds[-1]; q=Ln(40,y+16,400,y+16,K,1.4)+Re(c_-20,y-4,40,12,L if m==1 else M,K,1.4,2)+C(c_-12,y+12,4,W)+C(c_+12,y+12,4,W)+A(c_+20,y+2,c_+60,y+2,R,2.6,9)
    return q+''.join(C(60+d,y+26,3,K) for d in ds)+T(c_,y-10,l,12.5,b=1)+A(480,y+4,480+dv,y+4,O,2.8,9)
fig(13,'ma','masCours',S(126,cha(24,1,0,(0,10,40,90,160,250),80,'*m* = 0,50 kg'),cha(84,2,0,(0,5,20,45,80,125),40,'*m* = 1,0 kg'),Ve(376,30,'F','',R,14),Ve(251,90,'F','',R,14),Ve(500,18,'Δv','',O,14),Ve(500,78,'Δv','',O,14),T(575,34,'0,40 m·s^{−1}',13,'start',b=1),T(575,94,'0,20 m·s^{−1}',13,'start',b=1),T(480,122,'même force, même durée : *m* × 2, Δ*v* ÷ 2',12.5,'middle') if 0 else T(560,120,'même force : masse × 2, variation ÷ 2',12,i=1)))

# ---------------------------------------------------------------- 14. Énergie
fig(14,'ec','c14EcCours',S(112,*[Re(80+i*180,92-h,70,h,f,K,1.4)+T(115+i*180,86-h,t,13,b=1)+T(115+i*180,107,l,12.5) for i,(h,t,l,f) in enumerate(((17,'50 kJ','1 000 kg ; 10 m·s^{−1}',L),(34,'100 kJ','2 000 kg ; 10 m·s^{−1}',BF),(68,'200 kJ','1 000 kg ; 20 m·s^{−1}',OF)))],Ln(60,92,540,92),T(560,46,'masse × 2 :',13,'start'),T(560,62,'*E*_{c} × 2',13,'start',b=1),T(560,82,'vitesse × 2 :',13,'start'),T(560,98,'*E*_{c} × 4',13,'start',b=1)))
th=math.atan2(66,260); ca_,sa_=math.cos(th),math.sin(th); px,py=170,40+ (170-40)*66/260
fig(14,'te','c14TeCours',S(142,Po([(40,40),(300,106),(40,106),(40,40)],K,1.5,L),T(32,40,'A',14,'end',b=1),T(308,110,'B',14,'start',b=1),AA(30,46,30,104,G,1.1,5),T(24,80,'5,0 m',12,'end') if 0 else T(46,100,'5,0 m',12,'start'),T(236,80,'20 m',12,'start'),f'<g transform="rotate({n(math.degrees(th))} {px} {n(py)})">{Re(px-16,py-14,32,14,OF)}</g>',A(px+3,py-7,px+3,py+50,R,2.6,9),A(px+3,py-7,px+3+48*sa_,py-7-48*ca_,B,2.6,9),A(px+3,py-7,px+3-34*ca_,py-7-34*sa_,V,2.6,9),Ve(px+11,py+46,'P','',R,14),Ve(px+24,py-44,'R','',B,14),Ve(px-52,py-28,'f','',V,14),T(370,24,'travail du poids : + 1 962 J (moteur)',13,'start'),T(370,44,'travail de la réaction : 0 J (perpendiculaire)',13,'start'),T(370,64,'travail des frottements : − 800 J (résistant)',13,'start'),Ln(370,72,640,72),T(370,90,'Δ*E*_{c} = + 1 162 J : la luge va plus vite en B',13,'start',b=1),T(170,134,'luge et passager : 40 kg',12,i=1)))
fig(14,'pa','c14PaCours',S(152,Ln(40,110,260,110,K,1.3),T(44,20,'A',14,'end',b=1),T(236,126,'B',14,b=1),C(54,18,3.6,K),C(231,108,3.6,K),Ln(54,18,231,108,K,2.2),Pa('M54 18 C102 20 95 100 146 70 183 44 190 104 231 108',B,2.2,'none','7 3'),Pa('M54 18 C80 110 139 120 132 66 124 20 183 20 175 74 171 108 205 110 231 108',O,2.2,'none','2 3'),AA(26,20,26,108,G,1.2,6),T(20,68,'10 m',12,'end') if 0 else T(32,82,'10 m',12,'start'),*[T(x,18,t,13,b=1) for x,t in ((410,'longueur'),(510,'poids'),(620,'frottements'))],*[(Ln(350,36+i*24,374,36+i*24,c,2.4,d)+T(410,41+i*24,a,13)+T(510,41+i*24,'+ 4 905 J',13)+T(620,41+i*24,b,13)) for i,(a,b,c,d) in enumerate((('22 m','− 880 J',K,''),('27 m','− 1 080 J',B,'7 3'),('37 m','− 1 480 J',O,'2 3')))],Ln(350,98,680,98,M,1),T(510,116,'ne change pas :',12),T(510,131,'conservative',12,b=1),T(620,116,'change :',12),T(620,131,'non conservative',12,b=1),T(145,147,'système de 50 kg, frottements de 40 N',12,i=1)))
fig(14,'ep','c14EpCours',S(128,A(60,120,60,8,K,1.5,8),T(48,14,'*z*',14),Ln(56,112,330,112,K,1.5),T(48,116,'0',12.5,'end'),Re(180,72,90,6,M,K,1.2),Ln(190,78,190,112,K,2),Ln(260,78,260,112,K,2),Pa('M108 24 L132 24 L128 44 L112 44 Z',K,1.3,OF),T(120,20,'2,0 kg',11.5),Ln(60,44,140,44,G,1,'4 3'),T(52,48,'1,60 m',12,'end') if 0 else T(66,40,'1,6 m',11.5,'start'),AA(150,46,150,110,B,1.6),T(156,96,'*z*',13,'start',B),T(276,80,'table : 0,80 m',12,'start'),T(400,34,'origine au sol : *E*_{p} = 2,0 × 9,81 × 1,6 = 31 J',13,'start'),T(400,58,'origine sur la table : *E*_{p} = 2,0 × 9,81 × 0,80 = 16 J',12.5,'start'),T(400,86,'*E*_{p} dépend de l\'origine choisie,',13,'start'),T(400,104,'mais sa variation n\'en dépend pas.',13,'start',b=1)).replace('viewBox="0 0 700 128"','viewBox="0 0 730 128"'))
fig(14,'em','c14EmCours',S(116,*[Re(a,96-h,54,h,f,K,1.4)+T(a+27,108,l,13) for a,h,f,l in ((60,40,RF,'*E*_{c}'),(170,39,BF,'*E*_{p}'))],T(142,80,'+',18),T(252,80,'=',18),Re(280,96-39,54,39,BF,K,1.4),Re(280,17,54,40,RF,K,1.4),T(307,108,'*E*_{m}',13),T(87,50,'20,0 J',12.5,b=1),T(197,51,'19,6 J',12.5,b=1),T(307,12,'39,6 J',12.5,b=1),Ln(44,96,360,96),T(400,40,'Mouvement : énergie cinétique.',13,'start'),T(400,60,'Altitude : énergie potentielle.',13,'start'),T(400,84,'Énergie mécanique : la somme des deux.',13,'start',b=1)))

# ---------------------------------------------------------------- 15. Organique
at=lambda x,y,s:T(x,y+6,s,17,b=1)
fig(15,'mo','molCours',S(136,*[Ln(a,b,c,d,G,4) for a,b,c,d in ((70,66,120,52),(120,52,170,66),(170,66,204,48),(70,66,38,48),(70,66,44,92),(70,66,82,98),(120,52,108,20),(120,52,134,22))],*[C(a,b,8,W) for a,b in ((38,48),(44,92),(82,98),(108,20),(134,22),(204,48))],C(70,66,13,'#666666'),C(120,52,13,'#666666'),C(170,66,12.5,RF),T(120,124,'éthanol, modèle éclaté',12.5,i=1),
 T(330,40,'C_{2}H_{6}O',15,b=1),T(330,58,'formule brute',12),T(330,92,'CH_{3}−CH_{2}−OH',15,b=1),T(330,110,'semi-développée',12),
 at(480,56,'C'),Ln(480,44,480,24,K,2),Ln(469,62,450,74,K,2),coin(490,62,508,78),hac(484,68,490,90),T(480,124,'4 liaisons simples :',12),T(480,12,'',5),T(530,60,'109°',12.5,'start'),at(620,60,'C'),Ln(616,48,616,28,K,2),Ln(624,48,624,28,K,2),at(620,14,'O'),Ln(609,68,590,82,K,2),Ln(631,68,650,82,K,2),T(655,56,'120°',12.5,'start'),T(620,124,'liaison C=O : plane',12)).replace('4 liaisons simples :','tétraédrique'))
def zig(x,y,N,d=26): return Po([(x+i*d,y+(0 if i%2 else 14)) for i in range(N)],K,2.2)+''.join(C(x+i*d,y+(0 if i%2 else 14),3.4,K) for i in range(N))
fig(15,'sq','>Un squelette peut aussi',S(92,zig(70,28,4),TT(110,66,'linéaire'),T(110,84,'butane',12.5,i=1),zig(310,28,3),Ln(336,28,336,4,K,2.2),C(336,4,3.4,K),TT(336,66,'ramifié'),T(336,84,'2-méthylpropane',12.5,i=1),Re(546,12,34,34,'none',K,2.2),*[C(a,b,3.4,K) for a in (546,580) for b in (12,46)],TT(563,66,'cyclique'),T(563,84,'cyclobutane',12.5,i=1)))
def grp(x,t,s,a,b,ex): return TT(x,10,t)+gt(0,4,s)+T(x,100,a,12.5)+T(x,117,ex,12,i=1)
dbl=lambda x,y1,y2:Ln(x-3,y1,x-3,y2,K,2)+Ln(x+3,y1,x+3,y2,K,2)
fig(15,'fa','famCours',S(122,grp(90,'alcool',Re(82,38,50,28,OF,O,1.6,6)+at(55,52,'R')+Ln(64,52,82,52,K,2)+T(106,58,'O−H',16,b=1),'groupe hydroxyle','','éthanol'),
 grp(265,'aldéhyde',Re(247,15,30,65,OF,O,1.6,6)+at(262,68,'C')+dbl(262,42,58)+at(262,30,'O')+Ln(273,68,284,68,K,2)+at(294,68,'H')+Ln(236,68,251,68,K,2)+at(226,68,'R'),'groupe carbonyle','','éthanal'),
 grp(430,'cétone',Re(415,15,30,65,OF,O,1.6,6)+at(430,68,'C')+dbl(430,42,58)+at(430,30,'O')+Ln(441,68,456,68,K,2)+at(468,68,"R'")+Ln(404,68,419,68,K,2)+at(394,68,'R'),'groupe carbonyle','','propanone'),
 grp(620,'acide carboxylique',Re(587,15,97,65,OF,O,1.6,6)+at(602,68,'C')+dbl(602,42,58)+at(602,30,'O')+Ln(613,68,630,68,K,2)+at(655,68,'O−H')+Ln(576,68,591,68,K,2)+at(566,68,'R'),'groupe carboxyle','','acide éthanoïque')))
fig(15,'no','nomCours',S(150,Re(40,54,262,30,L,G,1.2,8),*[at(a,69,s) for a,s in ((66,'CH_{3}'),(132,'CH'),(206,'CH'),(274,'CH_{3}'))],Ln(88,69,114,69,K,2),Ln(150,69,188,69,K,2),Ln(224,69,252,69,K,2),Re(184,8,44,26,OF,O,1.6,6),at(206,21,'OH'),Ln(206,34,206,56,K,2),Re(106,106,52,26,BF,B,1.6,6),at(132,119,'CH_{3}'),Ln(132,82,132,106,K,2),*[T(a,50 if a!=206 else 50,s,12,c=R,b=1) for a,s in ((58,'4'),(122,'3'),(192,'2'),(284,'1'))],TT(520,40,'3-méthyl butan-2-ol',19).replace(' butan','butan'),Ln(436,50,506,50,B,2.4),Ln(512,50,560,50,G,2.4),Ln(566,50,602,50,O,2.4),T(470,68,'préfixe',12.5,c=B),T(536,68,'racine',12.5),T(588,68,'suffixe',12.5,c=O),T(520,94,'on numérote depuis la droite :',12.5),T(520,111,'le carbone qui porte −OH a le numéro 2',12.5),T(520,128,'(et non 3 dans l\'autre sens)',12,i=1)))

# ---------------------------------------------------------------- 16. Synthèse
fig(16,'st','c16StCoursSvg',S2.F[(12,'st')][1])
def epr(x,y): return Re(x-9,y-58,18,58,W,K,1.5)+Re(x-8,y-34,16,33,BF,'none',0)+Ln(x-9,y-34,x+9,y-34)+Ln(x-16,y,x+16,y,K,3)+''.join(Ln(x+3,y-10-i*8,x+9,y-10-i*8,K,1) for i in range(6))
fig(16,'pr','c16PrCoursSvg',S(120,TT(110,14,'solide'),bal(110,86),T(110,106,'on pèse une masse *m*',12.5),TT(350,14,'liquide'),bal(300,86),T(350,64,'ou',13),epr(400,90),T(350,106,'une masse *m* ou un volume *V*',12.5),TT(590,14,'soluté'),fiole(550,98,1),pip(632,98,66),T(590,116,'un volume de solution *V*_{solution}',12.5)))
fig(16,'df','>Le liquide le plus volatil',S(216,T(94,84,'colonne',13,'end',b=1),T(94,100,'à distiller',13,'end',b=1),T(80,162,'mélange',13,'end',b=1),T(80,178,'à séparer',13,'end',b=1),Pa('M96 176 A24 24 0 1 0 128 176',K,1.8) if 0 else C(112,172,24,W,K,1.7)+Pa('M89 178 A24 24 0 0 0 135 178 Z',K,1,OF),Re(84,190,56,14,L,K,1.4,3),Re(105,140,14,12,W,K,1.3),Re(102,54,20,86,W,K,1.6),*[Ln(102,60+i*10,110,66+i*10,K,1.2)+Ln(122,65+i*10,114,71+i*10,K,1.2) for i in range(7)],Re(105,34,14,20,W,K,1.3),Ln(112,8,112,44,R,2),C(112,44,3,R,R),Pa('M119 40 L142 40 L228 108',K,1.8),Pa('M119 48 L138 48 L222 116',K,1.8),Pa('M150 36 L232 100 L218 118 L136 54 Z',K,1.3,'none'),A(236,122,214,108,B,1.6,7),A(140,36,128,20,B,1.6,7),Pa('M225 112 L236 128 L236 142',K,1.6),erl(236,196,BF),
 *[Ln(a,b,290,c,G,1)+T(296,c+4,t,13,'start',b=1)+(T(296,c+18,s,12,'start') if s else '') for a,b,c,t,s in ((114,16,20,'thermomètre','il indique la température des vapeurs en haut de la colonne'),(222,96,86,'réfrigérant à eau','il liquéfie les vapeurs'),(258,186,150,'distillat','l\'espèce la plus volatile, recueillie en premier'))]))
fig(16,'yi','c16YiCoursSvg',S(96,Re(60,14,54,64,BF,K,1.5),T(87,94,'maximum attendu',12),TT(87,50,'1,00 mol',11),Re(210,14,54,64,'none',G,1.2,0,'4 3'),Re(210,14+64*.35,54,64*.65,OF,K,1.5),T(237,94,'réellement obtenu',12),TT(237,62,'0,65 mol',11),AA(276,15,276,35,R,1.4,5),T(284,30,'perte',12,'start',R),T(390,40,'η = 0,65 / 1,00 = 0,65',15,'start',b=1),T(390,64,'le rendement est de 65 %',13,'start')))

# ---------------------------------------------------------------- 17. Combustion
def prop(x,y): return ''.join(C(x+a,y+b,5,W,K,1) for a,b in ((-26,-8),(-26,8),(-14,-13),(-14,13),(0,-13),(0,13),(26,-8),(26,8)) ) + ''.join(C(x+a,y,8.5,'#8a8a8a',K,1.1) for a in (-14,0,14))
fig(17,'eq','c17EqCoursSvg',S(118,prop(60,36),T(108,41,'+',18),*[o2(144+(i%3)*32,(24 if i<3 else 48)) for i in range(5)],A(252,36,300,36),*[co2(340+i*56,36) for i in range(3)],T(492,41,'+',18),*[eaum(524+i%2*34,20+(i//2)*28) for i in range(4)],T(60,78,'C_{3}H_{8}',14),T(176,78,'5 O_{2}',14),T(396,78,'3 CO_{2}',14),T(541,78,'4 H_{2}O',14),TT(118,106,'3 C, 8 H, 10 O'),T(276,106,'=',15),TT(468,106,'3 C, 8 H, 6 + 4 = 10 O'),C(610,20,7,'#8a8a8a'),T(622,24,'C',12.5,'start'),C(610,42,6,W),T(622,46,'H',12.5,'start'),C(610,64,7,RF),T(622,68,'O',12.5,'start')))
fig(17,'he','c17HeCoursSvg',S(128,Re(70,20,110,40,BF,K,1.7,3),Ln(54,26,70,26,K,3),Ln(180,26,196,26,K,3),T(125,45,'casserole et eau',12),*[fl(95+i*30,98,1) for i in range(3)],Ln(70,102,180,102,K,2),T(125,120,'système : combustible et O_{2}',12),A(222,98,222,30,O,3.4,12),T(232,48,'l\'eau reçoit',12.5,'start'),T(232,64,'cette énergie',12.5,'start'),T(232,96,'le système cède : *Q* &lt; 0',12.5,'start',b=1),T(420,20,'Exemple : 50 g de méthane (*n* = 3,13 mol)',13,'start'),T(420,46,'*Q* = *n* × *E*_{comb} = 3,13 × (−800) = −2 500 kJ',12.5,'start'),T(420,70,'*Q* = −*m* × PC = −0,050 × 50 000 = −2 500 kJ',12.5,'start'),T(420,96,'même résultat (PC en kJ·kg^{−1})',12,'start',i=1)))
def atm(x,t,l1,l2): return TT(x+150,14,t)+Re(x+20,22,260,24,'#eef3f9',G,1,6)+T(x+150,39,'CO_{2} dans l\'atmosphère',12)+T(x+150,130,l1,12.5,b=1)+T(x+150,146,l2,12)
fig(17,'ca','c17StCoursSvg',S(152,atm(20,'combustible fossile','le CO_{2} s\'accumule','carbone enfoui depuis des millions d\'années'),fl(120,86,1.1),T(140,80,'combustion',12,'start'),A(120,58,120,48,O,2.4,8),Re(70,96,200,20,M,K,1.2,4),T(170,110,'gisement (pétrole, gaz)',12),A(100,96,110,84,O,2,7),
 Ln(350,16,350,148,M,1),atm(370,'agrocombustible','le CO_{2} circule','il a été capté par les plantes récemment'),fl(470,86,1.1),T(488,80,'combustion',12,'start'),A(470,58,470,48,O,2.4,8),A(600,48,600,84,V,2.4,8),T(610,68,'photosynthèse',12,'start'),Re(560,90,80,24,'#d9ecd9',K,1.2,6),T(600,106,'plantes',12),A(558,102,482,92,O,2,7)))

# ---------------------------------------------------------------- 18. Énergie électrique
fig(18,'cm','cmSvgCours',S(94,Re(50,24,300,36,'#f7f0e6',K,1.6,18),*[C(76+i*36+(j*14),35+j*14,5,BF)+Ln(73.5+i*36+j*14,35+j*14,78.5+i*36+j*14,35+j*14,K,1.2) for i in range(7) for j in (0,1)],Ln(200,14,200,72,R,1.8,'5 3'),T(200,10,'section',12,c=R),A(110,76,50,76,B,1.8,8),T(80,92,'sens des électrons',12) if 0 else T(116,80,'électrons',12,'start',B),A(260,76,330,76,O,1.8,8),T(252,80,'courant *I*',12,'end',O) if 0 else T(338,80,'courant *I*',12,'start',O),T(430,34,'*I* = *Q* / Δ*t*',16,'start',b=1),T(430,58,'Exemple : 6 C en 2,0 s',13,'start'),T(430,76,'*I* = 6 / 2,0 = 3,0 A',13,'start')))
def rnd(x,y,s,f=W): return C(x,y,13,f,K,1.6)+T(x,y+5,s,14,b=1)
fig(18,'cp','cpSvgCours',S(150,Pa('M80 26 L250 26 L250 128 L80 128 Z',K,1.6),Re(60,36,40,82,'#f7f7f7',O,1.4,4,'5 3'),C(80,60,13,W,K,1.6)+Ln(80,47,80,73,K,1.4),Re(71,84,18,26,W,K,1.6),T(56,64,'*E*',14,'end'),T(56,102,'*r*',14,'end'),Pa('M80 32 L128 32 L128 122 L80 122',K,1.3),rnd(128,76,'V'),rnd(250,76,'A'),Re(166,17,50,18,W,K,1.6),A(168,44,212,8,K,1.4,7),T(228,14,'rhéostat',11.5,'start'),A(332,124,332,14,K,1.4,7),A(332,124,540,124,K,1.4,7),T(338,18,'*U* (V)',13,'start'),T(540,142,'*I* (A)',13),Ln(332,44,520,44,G,2,'6 4'),Ln(332,44,520,92,B,2.6),T(326,48,'*E*',14,'end'),T(526,48,'source idéale : *U* = *E*',13,'start'),T(526,92,'source réelle :',13,'start'),T(526,109,'*U* = *E* − *r* × *I*',13,'start',b=1),I(165,146,'cadre en pointillés : source réelle')))
fig(18,'ea','eaSvgCours',S(110,A(60,82,60,8,K,1.3,7),A(60,82,300,82,K,1.3,7),T(66,12,'*P*',14,'start'),T(302,96,'*t*',13),Re(60,34,180,48,OF,K,1.5),T(54,39,'500 W',12,'end'),T(150,62,'*E* = *P* × Δ*t*',14,b=1),AA(60,92,240,92,G,1,5),T(150,106,'Δ*t* = 2 h',12),T(330,34,'500 W pendant 2 h :',13,'start'),T(330,54,'*E* = 0,500 kW × 2 h = 1,0 kWh',13,'start',b=1),T(330,74,'*E* = 500 × 7 200 = 3,6 × 10^{6} J',13,'start')))
fig(18,'pc','pcSvgCours',S(124,Pa('M40 24 L150 24 L150 74 L40 74 Z',K,1.3,L),T(95,46,'*P*_{entrée}',13),T(95,63,'100 W',12.5,b=1),Re(150,16,90,66,W,K,1.7,6),T(195,53,'convertisseur',12),Pa('M240 24 L340 24 L340 16 L362 41.5 L340 67 L340 59 L240 59 Z',K,1.3,'#dcefe6'),T(294,39,'*P*_{exploitable}',12.5),T(294,54,'70 W',12.5,b=1),Pa('M187 82 L187 98 L180 98 L194.5 114 L209 98 L202 98 L202 82 Z',K,1.3,RF),T(218,104,'*P*_{dégradée} = 30 W (chaleur)',12.5,'start'),T(420,40,'100 = 70 + 30',14,'start'),T(420,64,'η = 70 / 100 = 0,70, soit 70 %',14,'start',b=1)))

# ---------------------------------------------------------------- 19. Lumière
def phot(x,y,l,N,c,w=60): return Po([(x+i*w/60,y-12*math.exp(-((i-30)/14)**2)*math.sin(i/60*N*2*math.pi)) for i in range(61)],c,2)+A(x+w,y,x+w+16,y,c,2,7)
fig(19,'ph','>Unité adaptée',S(124,*[T(150,28+i*32,t,13,'end')+phot(165,24+i*32,0,N,c)+phot(265,24+i*32,0,N,c)+T(390,28+i*32,l,13,'start')+T(520,28+i*32,e,13,'start',b=1) for i,(t,N,c,l,e) in enumerate((('infrarouge',3,R,'*λ* = 1 000 nm','*E* = 1,24 eV'),('visible (orangé)',5,O,'*λ* = 600 nm','*E* = 2,07 eV'),('ultraviolet',9,B,'*λ* = 300 nm','*E* = 4,14 eV')))],I(350,119,'plus la longueur d\'onde est petite, plus chaque photon transporte d\'énergie')))

if __name__=='__main__':
    r=os.environ.get('REPO',os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
    for k in range(1,20): S2.pose_dans(k,r,F,'1ere')
    print(len(F),'schémas')
