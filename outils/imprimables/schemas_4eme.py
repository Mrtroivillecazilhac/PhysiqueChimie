# Schémas imprimés des cours de 4ème : version fixe de chaque animation (mêmes situations, mêmes valeurs).
# Même principe que schemas.py : une fonction fig(chapitre, clé, ancre, svg) par schéma, ancre = id du svg animé du Cours.
# Usage : python3 schemas_4eme.py   (réécrit les blocs <!--schema:clé--> dans les pages)
import os, math, random
from dessin import *
from schemas import pose_dans
F={}
def fig(k,cle,ancre,svg,l=1): F[(k,cle)]=(ancre,svg.replace('data-print-width="1.00"',f'data-print-width="{l:.2f}"'))  # l : largeur imprimée (1 = toute la ligne)
cos,sin,pi=math.cos,math.sin,math.pi
D='#4a4a4a'; J='#f6e3a1'; JF='#fdf5dc'

# ---------- outils ----------
COUL={'O':(R,W),'H':(W,K),'N':(B,W),'C':(D,W)}
def at(x,y,r,e,l=1): f,c=COUL[e]; return C(x,y,r,f,K,1.2)+(T(x,y+r*.36,e,r*1.05,c=c,b=1) if l else '')
def mol(nom,x,y,r=9,a=0,l=1):
    M_={'O2':[('O',-.85,0),('O',.85,0)],'H2':[('H',-.62,0),('H',.62,0)],'N2':[('N',-.85,0),('N',.85,0)],'C':[('C',0,0)],'CO2':[('O',-1.7,0),('O',1.7,0),('C',0,0)],
        'H2O':[('H',-1.02,.78),('H',1.02,.78),('O',0,0)],'CH4':[('H',-1.15,-.85),('H',1.15,-.85),('H',-1.15,.85),('H',1.15,.85),('C',0,0)]}[nom]
    return ''.join(at(x+(p*cos(a)-q*sin(a))*r,y+(p*sin(a)+q*cos(a))*r,r*(.68 if e=='H' else 1),e,l) for e,p,q in M_)
def soleil(x,y,r): return ''.join(Ln(x+(r+4)*cos(i*pi/6),y+(r+4)*sin(i*pi/6),x+(r+10)*cos(i*pi/6),y+(r+10)*sin(i*pi/6),K,1.3) for i in range(12))+C(x,y,r,J)
def terre(x,y,r): return C(x,y,r,BF,B,1.6)+Pa(f'M{n(x-r*.5)} {n(y-r*.35)} q{n(r*.4)} {n(-r*.35)} {n(r*.7)} {n(-r*.1)} q{n(r*.1)} {n(r*.4)} {n(-r*.35)} {n(r*.4)} Z M{n(x-r*.2)} {n(y+r*.25)} q{n(r*.45)} {n(-r*.1)} {n(r*.4)} {n(r*.25)} q{n(-r*.2)} {n(r*.35)} {n(-r*.4)} {n(r*.1)} Z',V,1,'#cfe3d6')
def nuit(x,y,r,cote=1): return Pa(f'M{x} {y-r} A{r} {r} 0 0 {1 if cote>0 else 0} {x} {y+r} Z',K,.8,M)
def balance(x,y,t,w=96): return Re(x-w/2,y,w,5,L,K,1.2,2)+Pa(f'M{x-w*.4} {y+5} L{x+w*.4} {y+5} L{x+w*.47} {y+30} L{x-w*.47} {y+30} Z',K,1.3,W)+Re(x-30,y+9,60,17,L,K,1,2)+T(x,y+22,t,12.5,b=1)
def flamme(x,y,h): return Pa(f'M{x} {y} C{n(x-h*.45)} {y} {n(x-h*.3)} {n(y-h*.5)} {x} {n(y-h)} C{n(x+h*.3)} {n(y-h*.5)} {n(x+h*.45)} {y} {x} {y} Z',O,1.4,OF)
def loupe(x,y,r,s,x0=None,y0=None): return (Ln(x0,y0,x-r*.55,y-r*.83,G,1,'4 3')+Ln(x0,y0,x-r*.55,y+r*.83,G,1,'4 3') if x0 else '')+C(x,y,r,W,K,1.6)+s
def bonhomme(x,y,h,mx=None,my=None):
    q=C(x,y-h*.88,h*.11,W,K,1.5)+Ln(x,y-h*.77,x,y-h*.4,K,2)+Ln(x,y-h*.4,x-h*.12,y,K,2)+Ln(x,y-h*.4,x+h*.12,y,K,2)+Ln(x,y-h*.68,x-h*.16,y-h*.42,K,2)
    return q+Ln(x,y-h*.68,mx if mx is not None else x+h*.16,my if my is not None else y-h*.42,K,2)
def voiture(x,y): return Pa(f'M{x-24} {y-5} v-8 q1 -4 7 -5 l7 -9 h16 l8 9 q9 1 10 6 v7 Z',K,1.4,BF)+C(x-12,y-5,5.5,W,K,1.6)+C(x+13,y-5,5.5,W,K,1.6)
def ballon(x,y,r): return C(x,y,r,W,K,1.5)+Po([(x+r*.36*cos(-pi/2+i*2*pi/5),y+r*.36*sin(-pi/2+i*2*pi/5)) for i in range(6)],K,1,D)+''.join(Ln(x+r*.36*cos(-pi/2+i*2*pi/5),y+r*.36*sin(-pi/2+i*2*pi/5),x+r*.92*cos(-pi/2+i*2*pi/5),y+r*.92*sin(-pi/2+i*2*pi/5),K,1.1) for i in range(5))
def oeil(x,y): return Pa(f'M{x-15} {y} Q{x-7} {y-12} {x+9} {y-13} Q{x+19} {y-11} {x+19} {y} Q{x+19} {y+11} {x+9} {y+13} Q{x-7} {y+12} {x-15} {y} Z',K,1.5,W)+Pa(f'M{x-9} {y-7} Q{x-3} {y} {x-9} {y+7}',B,3.5)+Pa(f'M{x-18} {y-6} Q{x-7} {y-18} {x+12} {y-18}',K,1.6)
def oreille(x,y): return Pa(f'M{x-7} {y-3} Q{x-8} {y-18} {x+4} {y-19} Q{x+16} {y-18} {x+15} {y-3} Q{x+13} {y+5} {x+8} {y+8} Q{x+5} {y+17} {x-3} {y+18} Q{x-7} {y+16} {x-5} {y+8} Z M{x-1} {y-3} Q{x-1} {y-11} {x+5} {y-11} Q{x+10} {y-10} {x+8} {y-3}',K,1.6,W)
def cadre(x,y,w,h,t): return Re(x,y,w,h,W,G,1.1,7)+T(x+w/2,y+17,t,13,b=1)
def alea(N,x,y,w,h,d,g=1):
    random.seed(g); P=[]
    for _ in range(20000):
        if len(P)>=N: break
        p=(x+random.random()*w,y+random.random()*h)
        if all(math.hypot(p[0]-q[0],p[1]-q[1])>d for q in P): P.append(p)
    return P
bille=lambda x,y,r=4.5,f=B: C(x,y,r,f,K,.9)

VC='#7fbf8f'
# ---------- modèles boules et tiges ----------
CO={'H':(W,K,11),'C':(D,W,14),'O':(R,W,14),'N':(B,W,14),'Cl':(VC,K,14)}
def boule(x,y,e,k=1): f,c,r=CO[e]; return C(x,y,r*k,f,K,1.3)+T(x,y+4.6*k,e,13*k,c=c,b=1)
def modele(x,y,atomes,liens,k=1):
    q=''
    for a,b,o in liens:
        (_,x1,y1),(_,x2,y2)=atomes[a],atomes[b]; l=math.hypot(x2-x1,y2-y1); nx,ny=-(y2-y1)/l,(x2-x1)/l
        for d in ({1:(0,),2:(-3.4,3.4),3:(-5,0,5)}[o]): q+=Ln(x+(x1+nx*d)*k,y+(y1+ny*d)*k,x+(x2+nx*d)*k,y+(y2+ny*d)*k,K,3 if o==1 else 2.2)
    return q+''.join(boule(x+a*k,y+b*k,e,k) for e,a,b in atomes)
MO={'H2O':([('O',0,-8),('H',-27,14),('H',27,14)],[(0,1,1),(0,2,1)]),
    'O2':([('O',-20,0),('O',20,0)],[(0,1,2)]),
    'CO2':([('C',0,0),('O',-40,0),('O',40,0)],[(0,1,2),(0,2,2)]),
    'CH4':([('C',0,0),('H',0,-33),('H',0,33),('H',-33,0),('H',33,0)],[(0,i,1) for i in (1,2,3,4)]),
    'NH3':([('N',0,-8),('H',-31,6),('H',31,6),('H',0,25)],[(0,1,1),(0,2,1),(0,3,1)])}
m_=lambda n_,x,y,k=1: modele(x,y,*MO[n_],k)

# ================================================================ 1. Composition de l'air et masse volumique
def cloche(x,niv,ox,gaz):
    """cornue de mercure reliée à une cloche ; niv = hauteur du mercure dans la cloche"""
    q=Re(x+126,92,110,30,M,K,1.4,2)                                   # cuve à mercure
    q+=Re(x+154,122-30-niv+4,54,26+niv,M,'none',0)+Pa(f'M{x+154} 116 L{x+154} 40 Q{x+154} 24 {x+181} 24 Q{x+208} 24 {x+208} 40 L{x+208} 116',K,1.7)+Ln(x+154,96-niv,x+208,96-niv,K,1)
    q+=''.join(C(a,b,2.4,B,B,.5) for a,b in alea(gaz[0],x+160,34,42,54-niv,7,5))+''.join(C(a,b,2.6,W,R,1.3) for a,b in alea(gaz[1],x+160,34,42,54-niv,11,11))
    q+=Pa(f'M{x+20} 62 Q{x+18} 90 {x+44} 90 Q{x+70} 90 {x+69} 62 Z','none',0,M)+(Pa(f'M{x+20} 62 L{x+69} 62 L{x+69} 67 L{x+20} 67 Z',R,.8,'#d9695f') if ox else '')
    q+=Pa(f'M{x+58} 40 Q{x+44} 30 {x+30} 38 Q{x+16} 48 {x+20} 66 Q{x+24} 90 {x+44} 90 Q{x+66} 90 {x+69} 66 Q{x+71} 54 {x+80} 54 L{x+100} 60 Q{x+112} 64 {x+112} 80 L{x+112} 108 Q{x+112} 114 {x+120} 114 L{x+172} 114 Q{x+177} 114 {x+177} 108 L{x+177} 60 L{x+184} 60 L{x+184} 112 Q{x+184} 121 {x+174} 121 L{x+118} 121 Q{x+105} 121 {x+105} 110 L{x+105} 82 Q{x+105} 69 {x+97} 66 L{x+80} 61',K,1.5)
    return q+flamme(x+44,118,22)+Re(x+28,118,32,6,L,K,1.1,1)
LAV=S(160,T(120,13,'Au début',13.5,b=1),cloche(4,0,0,(26,7)),T(48,140,'mercure chauffé',12),T(185,140,'cloche : 0,8 L d\'air',12),
 A(262,70,318,70),T(290,60,'12 jours',12.5,i=1),T(440,13,'Après 12 jours',13.5,b=1),cloche(326,12,1,(26,0)),T(370,140,'couche rouge : oxyde',12),T(370,155,'de mercure',12),T(512,140,'volume diminué de 0,14 L',12),
 T(582,46,'gaz restant :',12.5,'start'),T(582,62,'éteint la flamme',12.5,'start'),T(582,82,'« azote »',13,'start',b=1))
def eprouv(x,niv,ob):
    y0=124; q=Re(x+1,y0-niv,38,niv,BF,'none',0)+Pa(f'M{x-4} 14 L{x} 18 L{x} {y0} L{x+40} {y0} L{x+40} 14',K,1.6)+Ln(x-12,y0,x+52,y0,K,3)+Ln(x,y0-niv,x+40,y0-niv,B,1.6)
    q+=''.join(Ln(x+40,y0-i*12,x+(30 if i%2 else 25),y0-i*12,K,.9)+(T(x+46,y0-i*12+4,str(i*5),11,'start') if i%2==0 else '') for i in range(1,9))
    return q+(Re(x+8,y0-27,24,26,M,K,1.4,2) if ob else '')
MV=S(150,Re(56,48,24,30,M,K,1.4,2),balance(68,79,'39,5 g',104),T(68,142,'1. peser l\'objet : *m*',12.5),eprouv(210,48,0),T(238,142,'2. lire *V*_{eau} = 20 mL',12.5),A(292,72,338,72),T(315,62,'immerger',12,i=1),eprouv(366,60,1),T(396,142,'3. lire *V*_{eau + objet} = 25 mL',12.5),
 T(500,46,'*V*_{objet} = 25 − 20 = 5 mL',13.5,'start'),T(500,72,'*ρ* = 39,5 / 5 = 7,9 g/mL',13.5,'start',O,1),T(500,96,'l\'objet est en fer',13,'start',b=1))
def bec(x,v,m,h,N): 
    return Re(x+1,96-h,88,h-1,BF,'none',0)+Ln(x,96-h,x+90,96-h,B,1.2)+Pa(f'M{x-4} 22 L{x} 26 L{x} 96 L{x+90} 96 L{x+90} 26 L{x+94} 22',K,1.6)+''.join(C(a,b,2.3,K,K,.5) for a,b in alea(N,x+6,99-h,78,h-12,6,N))+Pa(f'M{x+30} 95 Q{x+44} 89 {x+60} 95 Z',K,1,W)+T(x+45,14,f'{v} mL d\'eau',13.5,b=1)+T(x+45,114,f'{m} g de sel dissous',12.5)+T(x+45,131,f'{m} / 0,0{v} = 360 g/L',12.5,c=O,b=1)
SEL=S(138,bec(40,25,9,20,8),bec(230,50,18,40,16),bec(420,75,27,60,24),T(620,44,'petit dépôt visible :',12.5),T(620,61,'solution saturée',13,b=1),T(620,88,'la masse dissoute est',12.5),T(620,105,'proportionnelle au volume',12.5))

g=''.join((at(20+(i%20)*14,14+(i//20)*14,5,'N',0) if i<78 else C(20+(i%20)*14,14+(i//20)*14,5,'#f2a08e',K,1.2) if i<99 else Re(15+(i%20)*14,9+(i//20)*14,10,10,W,K,1.6)) for i in range(100))
fig(1,'ac','acSvgCours',S(94,g,T(153,90,'100 molécules d\'air (un point par molécule)',12,i=1),at(326,16,6,'N',0),T(340,20,'diazote N_{2} : 78 %',13,'start'),C(326,40,6,'#f2a08e',K,1.2),T(340,44,'dioxygène O_{2} : 21 %, indispensable à la respiration',13,'start'),Re(320,58,12,12,W,K,1.6),T(340,68,'autres gaz : 1 %',13,'start'),w=680))
def flot(x,nm,rho,y,h,f,ok,w=26):
    return Pa(f'M{x} 24 L{x} 96 L{x+110} 96 L{x+110} 24',K,1.6)+Re(x+1,44,108,51,BF,'none',0)+Ln(x,44,x+110,44,B,1.3)+Re(x+55-w/2,y,w,h,f,K,1.3,2)+T(x+55,14,nm,13.5,b=1)+T(x+55,113,f'ρ = {rho} kg/L',12.5)+T(x+55,130,'flotte' if ok else 'coule',13,c=V if ok else R,b=1)
fig(1,'vm','vmSvgCours',S(136,flot(30,'Bois','0,60',34,26,OF,1),flot(200,'Huile','0,92',37,7,J,1,106),flot(370,'Aluminium','2,70',69,26,L,0),flot(540,'Fer','7,87',69,26,M,0),T(85,78,'eau : 1,00',11.5,c=B),T(255,70,'eau',11.5,c=B)))
fig(1,'lv','lvSvgCours',LAV)
fig(1,'mv','mvSvgCours',MV)
fig(1,'ls','lsSvgCours',SEL)

# ================================================================ 2. Atomes et molécules
def atl(x,e,nom,coul,n_):
    f,c,r=CO[e]; L_=[(0,1),(0,-1),(1,0),(-1,0)] if n_==4 else [(-.87,.5),(.87,.5),(0,-1)] if n_==3 else [(-.8,.6),(.8,.6)] if n_==2 else [(1,0)]
    return ''.join(Ln(x,44,x+a*32,44+b*32,K,3) for a,b in L_)+C(x,44,18,f,K,1.4)+T(x,50,e,17,c=c,b=1)+T(x,94,nom,13.5,b=1)+T(x,111,coul,12.5)+T(x,128,f'{n_} liaison'+('s' if n_>1 else ''),12.5,c=O,b=1)
ATO=S(134,atl(70,'H','hydrogène','blanc',1),atl(210,'O','oxygène','rouge',2),atl(350,'N','azote','bleu',3),atl(490,'C','carbone','noir',4),atl(630,'Cl','chlore','vert',1))
def mo_(x,n_,f,nom,ex): return m_(n_,x,46)+T(x,108,f,18,b=1)+T(x,127,nom,13)+T(x,143,ex,12,i=1)
MOL=S(148,mo_(80,'O2','O_{2}','dioxygène','l\'air qu\'on respire'),mo_(235,'H2O','H_{2}O','eau','le verre d\'eau'),mo_(420,'CO2','CO_{2}','dioxyde de carbone','les bulles d\'un soda'),mo_(610,'CH4','CH_{4}','méthane','la gazinière'))
LIRE=S(100,T(110,62,'H_{2}O',52,b=1),Po([(110,78),(110,90),(176,90)],O,1.4),T(182,94,'indice 2 : deux atomes d\'hydrogène',13,'start',O),Ln(150,30,176,22,B,1.4),T(182,26,'pas d\'indice après O : un seul atome d\'oxygène',13,'start',B),m_('H2O',560,48,1.1))
at_=lambda e,x,y: boule(x,y,e,.72)
VR=[('C',26,30),('H',66,24),('H',100,40),('H',24,68),('H',98,84),('O',62,56),('O',130,62),('O',60,94),('O',26,102)]
def pan(x,w,t): return Re(x,18,w,118,W,G,1.1,7)+T(x+w/2,12,t,13.5,b=1)
TRA=S(176,pan(1,196,'1. Les réactifs'),m_('CH4',50,76,.72),m_('O2',142,54,.72),m_('O2',142,100,.72),A(203,77,241,77),
 pan(247,176,'2. Les atomes séparés'),*[at_(e,258+a,18+b) for e,a,b in VR],A(429,77,467,77),
 pan(473,226,'3. Les produits'),m_('CO2',534,77,.72),m_('H2O',640,52,.72),m_('H2O',640,104,.72),
 T(99,155,'1 méthane + 2 dioxygène',12.5),T(335,155,'les liaisons se cassent',12.5),T(586,155,'1 dioxyde de carbone + 2 eau',12.5),T(350,173,'les mêmes atomes du début à la fin : 1 C, 4 H et 4 O',13,c=O,b=1))
def flacon(x,t,g):
    q=T(x,13,t,13.5,b=1)+Pa(f'M{x-21} 118 L{x-31} 140 Q{x-34} 147 {x-27} 147 L{x+27} 147 Q{x+34} 147 {x+31} 140 L{x+21} 118 Z',B,1,BF)+Pa(f'M{x-6} 78 L{x-6} 92 L{x-31} 138 Q{x-35} 148 {x-27} 148 L{x+27} 148 Q{x+35} 148 {x+31} 138 L{x+6} 92 L{x+6} 78',K,1.6)
    q+=(Pa(f'M{x-6} 80 L{x-4} 72 Q{x-24} 60 {x-20} 42 Q{x-16} 24 {x} 24 Q{x+16} 24 {x+20} 42 Q{x+24} 60 {x+4} 72 L{x+6} 80 Z',R,1.5,RF)+''.join(C(a,b,2.4,W,K,.9) for a,b in alea(14,x-24,122,48,20,6,4)) if g else Pa(f'M{x-6} 80 Q{x-9} 66 {x+2} 64 Q{x+17} 62 {x+15} 73 Q{x+13} 79 {x+6} 80 Z',R,1.5,RF))
    return q+balance(x,149,'232,9 g',104)
fig(2,'mc','mcSvgCours',S(184,flacon(170,'avant',0),flacon(470,'pendant la réaction',1),A(262,120,378,120),T(320,110,'réaction',12.5,i=1),T(320,140,'masse conservée',13,c=O,b=1),T(190,66,'poudre',12,'start'),T(212,134,'eau',12,'start'),T(500,46,'gaz formé, retenu par le ballon',12,'start'),T(512,134,'bulles de gaz : un signe observable',12,'start')))
fig(2,'at','atSvgCours',ATO)
fig(2,'mo','moSvgCours',MOL)
fig(2,'li','>Le <strong>symbole</strong> indique',LIRE)
fig(2,'re','reSvgCours',TRA)

# ================================================================ 3. Les combustions
TRI=S(168,Po([(170,16),(270,146),(70,146),(170,16)],O,3,OF),flamme(156,118,40),flamme(186,118,36),flamme(170,122,60),'<g transform="rotate(-52.4 106 78)">'+T(106,74,'combustible',14,b=1)+'</g><g transform="rotate(52.4 234 78)">'+T(234,74,'comburant',14,b=1)+'</g>',T(170,163,'source de chaleur',14,b=1),
 T(340,24,'Pour éteindre, on supprime un seul côté :',13.5,'start',b=1),*[T(340,52+i*28,a,13,'start')+A(534,48+i*28,560,48+i*28,K,1.4,7)+T(568,52+i*28,b,13,'start',O,1) for i,(a,b) in enumerate((('couvercle sur une poêle en feu','le comburant'),('eau des pompiers','la chaleur'),('robinet de gaz fermé','le combustible')))],T(340,146,'combustible : bois, cire, essence, gaz, charbon…',12.5,'start',i=1))
def boug(x,y,h,al): return Re(x-9,y-h,18,h,JF,K,1.4,2)+Ln(x,y-h,x,y-h-6,K,1.6)+(flamme(x,y-h-3,26) if al else Pa(f'M{x} {y-h-8} q-7 -9 0 -16 q7 -8 0 -16',G,1.3))
def bocal(x,al,ox,N): 
    fond=[p for p in alea(60,x+7,24,96,86,12,7) if not(x+38<p[0]<x+72 and p[1]>38)]
    return Pa(f'M{x} 116 L{x} 30 Q{x} 14 {x+16} 14 L{x+94} 14 Q{x+110} 14 {x+110} 30 L{x+110} 116',K,1.7)+''.join(C(a,b,3,'#f2a08e' if i<ox else W,R if i<ox else M,1.1) for i,(a,b) in enumerate(fond[:N]))+Ln(x-14,117,x+124,117,K,2)+boug(x+55,116,34,al)
BOU=S(142,bocal(90,1,8,24),T(145,136,'la bougie brûle',12.5),A(228,66,296,66),T(262,56,'quelques secondes',11.5,i=1),bocal(320,0,3,24),T(375,136,'la flamme s\'éteint',12.5),C(470,42,3.6,'#f2a08e',R,1.1),T(482,46,'dioxygène',13,'start'),C(470,66,3.6,W,M,1.1),T(482,70,'autres gaz',13,'start'),T(464,98,'le dioxygène est consommé :',13,'start'),T(464,115,'c\'est un réactif',13,'start',b=1))
def flac(x,liq,t1,t2,fus=0,etat=0):
    q=Pa(f'M{x} 100 L{x} 112 Q{x} 118 {x+6} 118 L{x+74} 118 Q{x+80} 118 {x+80} 112 L{x+80} 100 Z','none',0,liq) if liq else ''
    q+=Pa(f'M{x+22} 18 L{x+22} 34 Q{x} 40 {x} 54 L{x} 112 Q{x} 118 {x+6} 118 L{x+74} 118 Q{x+80} 118 {x+80} 112 L{x+80} 54 Q{x+80} 40 {x+58} 34 L{x+58} 18',K,1.7)+(Ln(x,100,x+80,100,B if liq==BF else G,1.1) if liq else '')
    if fus: q+=Ln(x+40,4,x+40,60,K,1.6)+Re(x+36,58,8,24,D,K,1.2,2)+(soleil(x+40,76,7) if etat else '')
    else: q+=Re(x+20,10,40,9,OF,K,1.4,2)
    return q+T(x+40,135,t1,12.5)+T(x+40,151,t2,12.5)
FUS=S(156,flac(60,'','le fusain incandescent','brille dans le dioxygène',1,1),A(178,72,228,72),flac(262,BF,'on ajoute','de l\'eau de chaux'),A(376,72,426,72),T(401,62,'on agite',12,i=1),flac(462,'#d9d9d9','l\'eau de chaux','se trouble'),T(566,64,'présence de',13,'start'),T(566,81,'dioxyde de carbone',13,'start',b=1))
FUS=FUS.replace(f'fill="#d9d9d9"','fill="#cfcfcf"')
def verre(x,y,b_=0,f=''): return (Pa(f'M{x-20} {y+18} L{x+20} {y+18} L{x+18} {y+34} L{x-18} {y+34} Z','none',0,f) if f else '')+(Pa(f'M{x-18} {y} L{x-24} {y+50} M{x+24} {y+50} L{x+18} {y} Z M{x-18} {y} L{x+18} {y}',K,1.7)+''.join(C(x+a,y+b,1.9,BF,B,1) for a,b in ((-14,12),(-6,20),(4,10),(12,18),(-12,28),(10,32),(0,30),(-17,40),(16,42))) if b_ else '')
def verred(x,y,f): return Re(x-17,y+28,34,20,f,'none',0)+Pa(f'M{x-22} {y} L{x-18} {y+49} L{x+18} {y+49} L{x+22} {y}',K,1.7)+Ln(x-19.5,y+29,x+19.5,y+29,G,1)
coup=lambda x,y,f: Pa(f'M{x-30} {y} Q{x} {y+22} {x+30} {y} Z',K,1.5,W)+Pa(f'M{x-18} {y} Q{x} {y-14} {x+18} {y} Z',K,1.2,f)
BRI=S(156,verre(80,8,1),flamme(80,94,30),Re(68,100,24,34,OF,K,1.4,3)+Re(72,94,16,7,M,K,1.2),T(92,151,'verre froid : de la buée se dépose',12.5),
 T(330,16,'test de l\'eau',13.5,b=1),coup(270,76,W),A(308,72,346,72),T(327,60,'+ buée',12,i=1),coup(384,76,'#7fa3d6'),T(270,112,'poudre blanche',12),T(384,112,'poudre bleue',12,b=1),T(330,136,'sulfate de cuivre anhydre',12.5),
 T(580,16,'test du dioxyde de carbone',13.5,b=1),verred(522,42,BF),A(556,72,598,72),verred(636,42,'#cfcfcf'),T(522,112,'limpide',12),T(636,112,'trouble',12,b=1),T(580,136,'eau de chaux',12.5))
FI=lambda x,c: Re(x-7,72,14,52,M,K,1.4)+Re(x-24,124,48,8,L,K,1.4,2)+(Re(x-9,98,18,12,W,K,1.4) if c else Re(x-9,98,18,12,M,K,1.4)+C(x,104,3.6,K))
def fbl(x): return Pa(f'M{x-7} 72 Q{x-13} 48 {x} 16 Q{x+13} 48 {x+7} 72 Z',B,1.6,BF)+Pa(f'M{x-4} 72 Q{x-6} 58 {x} 44 Q{x+6} 58 {x+4} 72 Z',B,1.3,W)
def fj(x): return Pa(f'M{x-7} 72 Q{x-20} 50 {x-6} 30 Q{x} 22 {x-2} 10 Q{x+18} 28 {x+12} 48 Q{x+14} 60 {x+7} 72 Z',O,1.6,J)+''.join(C(x+a,b,1.8,K,K,.5) for a,b in ((-4,4),(6,2),(1,-3+4),(10,8),(-9,10)))
INC=S(158,FI(90,0),fbl(90),T(90,150,'arrivée d\'air ouverte',12.5),T(130,30,'Combustion complète',13.5,'start',b=1),T(130,52,'flamme bleue',13,'start'),T(130,76,'produits :',13,'start'),T(130,94,'dioxyde de carbone',13,'start'),T(130,112,'eau',13,'start'),
 Ln(330,8,330,150,M,1),FI(420,1),fj(420),T(420,150,'arrivée d\'air fermée',12.5),T(462,30,'Combustion incomplète',13.5,'start',b=1),T(462,52,'flamme jaune, dioxygène en défaut',13,'start'),T(462,76,'il se forme aussi :',13,'start'),T(462,94,'carbone (suie noire)',13,'start'),T(462,112,'monoxyde de carbone CO (toxique)',13,'start',R,1))
def laine(x,y,f): return ''.join(Pa(f'M{x-26} {y-4+i%4*-4} q{8+i} {-18+i*2} {20} {-4-i%3*3} t{24-i} {6-i%5*2}',f,1.4) for i in range(8))
MAS=S(170,T(165,13,'La bougie',13.5,b=1),Re(141,48,16,28,JF,K,1.4,2)+Re(173,48,16,28,JF,K,1.4,2)+flamme(149,48,20)+flamme(181,48,20),balance(165,77,'masse −',130),A(130,56,100,30,G,1.4,7),A(200,56,230,30,G,1.4,7),T(62,26,'vapeur d\'eau',12.5),T(276,26,'dioxyde de carbone',12.5),T(165,130,'les produits sont des gaz',12.5),T(165,146,'qui s\'échappent dans l\'air',12.5),
 Ln(350,8,350,150,M,1),T(535,13,'La laine de fer',13.5,b=1),laine(535,74,D),balance(535,77,'masse +',130),A(460,34,500,54,R,1.6,8),T(430,28,'dioxygène de l\'air',12.5),T(535,130,'le fer se combine au dioxygène',12.5),T(535,146,'et le produit reste sur le support',12.5),T(350,166,'si on compte tous les réactifs et tous les produits, la masse se conserve',13,c=O,b=1))
fig(3,'tf','tfSvgCours',TRI)
fig(3,'bb','bbSvgCours',BOU)
fig(3,'fu','fuSvgCours',FUS)
fig(3,'br','brSvgCours',BRI)
fig(3,'vi','viSvgCours',INC)
fig(3,'ma','maSvgCours',MAS)

# ================================================================ mis de côté : Univers (page univers-4eme.html, non liée)
cx,cy,r=190,82,46
fig('univers','em','emSvgCours',S(156,T(150,12,'Rotation : 24 h',13.5,b=1),*[A(22,y,104,y,O,1.6,7) for y in (46,70,94,118)],T(63,34,'lumière du Soleil',12),terre(cx,cy,r),nuit(cx,cy,r),bonhomme(cx-r-.1,cy,0.1),
 ''.join(f'<g transform="translate({n(cx+r*cos(a))} {n(cy+r*sin(a))}) rotate({n(math.degrees(a)+90)})">{bonhomme(0,0,20)}</g>' for a in (pi*.9,-pi*.14)),T(cx-24,144,'jour',13),T(cx+24,144,'nuit',13),Pa(f'M{cx+66} {cy+26} A72 72 0 0 0 {cx+66} {cy-22}',K,1.5)+A(cx+67,cy-20,cx+62,cy-34,K,1.5,8),
 T(520,12,'Révolution : 1 an',13.5,b=1),C(520,88,62,'none',K,1.3,'5 4'),soleil(520,88,15),T(520,126,'Soleil',12),terre(582,88,9),terre(520+62*cos(-2),88+62*sin(-2),9),A(577,62,566,47,K,1.6,8),T(596,92,'Terre',12,'start'),Ln(536,88,572,88,G,1,'3 3'),T(450,92,'150 000 000 km',12,'end'),T(450,108,'du Soleil',12,'end')))
NO=['nouvelle lune','premier croissant','premier quartier','gibbeuse croissante','pleine lune','gibbeuse décroissante','dernier quartier','dernier croissant']
def lune(x,y,r,k):
    a=k*pi/4; c=cos(a); br=1 if sin(a)>=0 else 0; se=1-br if c>0 else br
    if k==0: return C(x,y,r,M,K,1.2)
    if k==4: return C(x,y,r,W,K,1.2)
    return C(x,y,r,M,K,1.2)+Pa(f'M{x} {y-r} A{r} {r} 0 0 {br} {x} {y+r} A{n(max(.01,abs(c)*r))} {r} 0 0 {se} {x} {y-r} Z',K,.8,W)
q=C(150,100,64,'none',K,1.2,'5 4')+terre(150,100,15)+T(150,130,'Terre',12)
for k in range(8):
    a=k*pi/4; x,y=150+64*cos(a),100-64*sin(a)
    q+=C(x,y,11,M,K,1.2)+Pa(f'M{n(x)} {n(y-11)} A11 11 0 0 1 {n(x)} {n(y+11)} Z',K,.8,W)+C(x-11*cos(a),y+11*sin(a),2.6,R,R,.5)+T(150+86*cos(a),104-86*sin(a),str(k+1),13,b=1)
q+=''.join(A(322,y,276,y,O,1.6,7) for y in (52,76,100,124,148))+T(300,36,'Soleil',12.5)+T(40,26,'vue de dessus',12.5,i=1)
for k in range(8):
    x,y=392+(k%4)*84,46+(k//4)*88; no=NO[k].split(' ')
    q+=lune(x,y,20,k)+T(x-30,y-16,str(k+1),13,b=1)+T(x,y+34,no[0],12)+T(x,y+48,no[1],12)
fig('univers','mp','mpSvgCours',S(206,q,T(518,14,'vue depuis la Terre',12.5,i=1),T(150,204,'point rouge : toujours la même face vers la Terre',12),Ln(344,10,344,186,M,1),A(238,82,229,58,K,1.4,7)))
PL=[('Mercure',4,D),('Vénus',6,OF),('Terre',6.5,BF),('Mars',5,RF),('Jupiter',15,'#eadfce'),('Saturne',12,JF),('Uranus',9,BF),('Neptune',9,'#b9cde6')]
q=Pa('M0 40 A60 60 0 0 1 0 130 Z',K,1.3,J)+T(2,150,'Soleil',12.5,'start',b=1)
for i,(nm,rr,f) in enumerate(PL):
    R_=[100,150,204,258,330,412,494,572][i]; a=[-.22,.18,-.1,.13,-.09,.075,-.07,.05][i]; x=R_*cos(a)+40; y=85+R_*sin(a); da=min(.42,66/R_)
    q+=Pa(f'M{n(40+R_*cos(-da))} {n(85+R_*sin(-da))} A{R_} {R_} 0 0 1 {n(40+R_*cos(da))} {n(85+R_*sin(da))}',G,1)
    if nm=='Saturne': q+=E(x,y,22,5,'none',K,1.6)
    yt=y-rr-9 if a<0 else y+rr+17; lw=len(nm)*7.4; q+=Re(x-lw/2,yt-10,lw,13,W,'none',0)
    q+=C(x,y,rr,f,K,1.3)+T(x,y-rr-9 if a<0 else y+rr+17,nm,12.5,b=1)
fig('univers','ss','ssSvgCours',S(182,q,T(350,178,'planètes dans l\'ordre depuis le Soleil ; distances et tailles non respectées',12,i=1)))
random.seed(5)
def spir(x,y,R_,N,k=.62,rot=0,d=1.1): 
    s=''
    for i in range(N):
        u=math.sqrt((i+1)/N); a=u*5.2+(i%2)*pi; m=R_*.16
        p=u*R_*cos(a)+random.uniform(-m,m); q_=u*R_*sin(a)*k+random.uniform(-m,m)*k
        s+=C(x+p*cos(rot)-q_*sin(rot),y+p*sin(rot)+q_*cos(rot),d,K,'none',0)
    return s+E(x,y,R_*.14,R_*.14*k,J,K,.6)
fig('univers','us','usSvgCours',S(158,Re(4,22,196,112,W,G,1.1,7),soleil(102,78,9),*[E(102,78,a,a*.55,'none',G,1) for a in (32,50,70,90)],C(134,78,3.5,D),C(66,59,4,OF),C(150,106,4,BF),C(14,72,6,'#eadfce'),T(102,14,'Système solaire',13.5,b=1),T(102,152,'autour d\'une étoile : le Soleil',12),
 A(206,78,244,78),Re(252,22,196,112,W,G,1.1,7),spir(350,78,78,420,.54),C(385,88,3.5,J,R,1.6),Ln(388,91,404,118,R,1.1),T(406,129,'Soleil',12,c=R),T(350,14,'Notre galaxie : la Voie lactée',13.5,b=1),T(350,152,'100 000 al de diamètre',12),
 A(454,78,492,78),Re(500,22,196,112,W,G,1.1,7),*[spir(x,y,rr,46,.5,a,.7) for x,y,rr,a in ((530,46,15,.4),(580,38,11,2),(632,48,16,.9),(676,40,10,.2),(548,86,12,1.4),(664,86,14,2.4),(530,116,11,.7),(580,118,14,.1),(640,118,12,1.2),(682,116,8,2))],spir(602,80,20,90,.62,0,.8),T(598,14,'Univers',13.5,b=1),T(598,152,'un très grand nombre de galaxies',12)))
def dist(y,o,nm,val,un,tr): return terre(40,y,12)+o+T(40,y+29,'Terre',12)+T(230,y+29,nm,12)+AA(58,y,206,y,K,1.3,7)+T(132,y-8,val,13,b=1)+T(300,y-3,un,13.5,'start',O,1)+T(300,y+15,tr,12.5,'start')
et=lambda x,y,s=13: Pa(f'M{x} {y-s} L{x+s*.27} {y-s*.27} L{x+s} {y} L{x+s*.27} {y+s*.27} L{x} {y+s} L{x-s*.27} {y+s*.27} L{x-s} {y} L{x-s*.27} {y-s*.27} Z',K,1.3,J)
fig('univers','au','auSvgCours',S(186,dist(24,C(230,24,8,L,K,1.3),'Lune','400 000 km','le kilomètre convient','la lumière met un peu plus d\'une seconde'),dist(84,soleil(230,84,11),'Soleil','150 000 000 km','1 unité astronomique (1 ua)','la lumière met environ 8 minutes'),dist(144,et(230,144),'étoile','95 000 milliards de km','10 années-lumière (10 al)','la lumière met 10 ans : on voit l\'étoile telle qu\'elle était il y a 10 ans')))

# ================================================================ 4. Mouvements
def para(x,y,f,l,g=0):
    c=M if g else K; return Pa(f'M{x-17} {y-20} Q{x-16} {y-38} {x} {y-38} Q{x+16} {y-38} {x+17} {y-20} Q{x+8} {y-25} {x} {y-20} Q{x-8} {y-25} {x-17} {y-20} Z',c,1.3,W if g else f)+''.join(Ln(x+d,y-20,x,y-5,c,.9) for d in (-17,0,17))+(bonhomme(x,y+13,20) if not g else C(x,y-3,2.5,W,c,1.2)+Ln(x,y,x,y+12,c,1.6))+('' if g else T(x,y-26,l,12.5,b=1))
sol_=lambda x,y: Ln(x,y,x+320,y,K,1.8)+''.join(Ln(x+8+i*20,y,x+i*20,y+8,G,1) for i in range(16))
fig(4,'rm','rmSvgCours',S(214,cadre(1,1,340,210,'Référentiel : sol'),para(90,70,OF,'A',1),para(90,106,OF,'A',1),para(90,150,OF,'A'),*[C(122,y,3.5,O) for y in (70,106,150)],*[T(132,y+4,t,12,'start') for y,t in ((70,'*t*_{1}'),(106,'*t*_{2}'),(150,'*t*_{3}'))],para(262,134,BF,'B'),A(262,152,262,168,B,1.8,7),A(90,168,90,178,O,1.8,7),sol_(11,184),'',T(200,60,'A occupe des positions',12.5,'start'),T(200,76,'de plus en plus basses :',12.5,'start'),T(200,92,'en mouvement',13,'start',O,1),
 '<g transform="translate(358 0)">',cadre(1,1,340,210,'Référentiel : parachutiste B'),para(90,100,OF,'A'),C(122,100,3.5,O),T(132,104,'*t*_{1}, *t*_{2}, *t*_{3}',12,'start'),para(262,84,BF,'B'),sol_(11,184),A(176,178,176,148,V,2,8),T(186,168,'le sol monte',12.5,'start',V),T(171,40,'A reste à la même place par rapport à B : immobile',12,b=1),'</g>'))
crb=[(480+i*2,62-26*sin(i*.075+.7)*(1-i*.003)+i*.08) for i in range(101)]
fig(4,'tr','trSvgCours',S(136,T(110,14,'rectiligne',13.5,b=1),Ln(20,76,200,76,O,2),*[C(20+i*36,76,4,O) for i in range(6)],'',T(110,130,'une portion de droite',12.5),T(340,14,'circulaire',13.5,b=1),C(340,68,40,'none',O,2),*[C(340+40*cos(i*pi/6),68+40*sin(i*pi/6),4,O) for i in range(12)],C(340,68,2.5,K),T(340,130,'un cercle, ou une portion de cercle',12.5),T(580,14,'curviligne',13.5,b=1),Po(crb,O,2),*[C(*crb[i*10],4,O) for i in range(11)],T(580,130,'une portion de courbe',12.5)))
wh=''.join(C(560+48*cos(a),76+48*sin(a),4.5,L,K,1.3)+A(560+48*cos(a),76+48*sin(a),560+48*cos(a)-34*sin(a),76+48*sin(a)+34*cos(a),O,2.4,9) for a in [i*pi/3-.5 for i in range(6)])
fig(4,'sv','svSvgCours',S(164,T(170,14,'Trajectoire rectiligne',13.5,b=1),Ln(20,86,320,86,K,1.6),voiture(120,86),A(112,48,182,48,O,2.8,10),T(192,53,'*v*',17,'start',O),Ln(50,80,50,96),Ln(290,80,290,96),T(50,112,'A',14,b=1),T(290,112,'B',14,b=1),AA(60,107,280,107),T(170,126,'distance *d* parcourue pendant la durée *t*',12.5),T(170,152,'direction : la droite (AB) ; sens : de A vers B',12.5,b=1),
 T(560,14,'Trajectoire non rectiligne',13.5,b=1),C(560,76,48,'none',K,1.4),wh,C(560,76,2.5,K),T(538,152,'la direction de la vitesse change à chaque instant',12.5,b=1)))
def mvt(y,t,f,d,v): 
    P=[150+300*f(i/6) for i in range(7)]
    return T(10,y+4,t,13.5,'start',b=1)+Ln(140,y,462,y,G,1)+''.join(C(p,y,4.2,O) for p in P)+''.join(Pa(f'M{n(a+1)} {y+7} Q{n((a+b)/2)} {y+15} {n(b-1)} {y+7}',B,1.2) for a,b in zip(P,P[1:]))+T(480,y-3,d,12.5,'start')+T(480,y+13,v,12.5,'start')
fig(4,'mt','mtSvgCours',S(146,T(300,12,'même durée entre deux positions successives, déplacement vers la droite →',12,i=1),mvt(40,'accéléré',lambda u:.12*u+.88*u*u,'la distance augmente :','la vitesse augmente'),mvt(84,'décéléré (ralenti)',lambda u:1.88*u-.88*u*u,'la distance diminue :','la vitesse diminue'),mvt(126,'uniforme',lambda u:u,'la distance reste la même :','la vitesse reste constante')))

# ================================================================ 5. Interactions
fig(5,'ai','aiSvgCours',S(196,cadre(1,1,340,192,'Action de contact'),Ln(20,150,322,150,K,1.6),Pa('M128 34 L136 112',K,15)+Pa('M128 34 L136 112',W,12)+Pa('M127 110 L148 110 Q160 116 166 123 Q170 132 160 133 L128 133 Z',K,1.4,OF),ballon(188,126,23),A(166,126,262,126,R,3,11),A(166,126,70,126,B,3,11),C(166,126,3.5,W),T(262,96,'action du pied',12.5,c=R),T(262,112,'sur le ballon',12.5,c=R),T(66,96,'action du ballon',12.5,c=B),T(66,112,'sur le pied',12.5,c=B),T(171,176,'Le pied et le ballon sont en interaction.',12.5,b=1),
 '<g transform="translate(358 0)">',cadre(1,1,340,192,'Action à distance'),'<clipPath id="ai5"><rect x="2" y="26" width="338" height="132"/></clipPath><g clip-path="url(#ai5)">',C(171,250,140,BF,B,1.6),'</g>',Ln(171,64,171,158,G,1,'3 3'),ballon(171,46,15),A(171,46,171,92,R,3,10),A(171,158,171,113,B,3,10),T(148,40,'action de la Terre',12.5,'end',R),T(148,56,'sur le ballon',12.5,'end',R),T(238,100,'action du ballon',12.5,'start',B),T(238,115,'sur la Terre',12.5,'start',B),T(110,150,'Terre',13,b=1),T(171,178,'Mêmes valeurs, sens opposés.',12.5,b=1),'</g>'))
def livre(x): return Re(x-60,56,120,26,W,K,1.5,2)+Ln(x-54,64,x+58,64,M,1)+Ln(x-54,70,x+58,70,M,1)+Ln(x-54,76,x+58,76,M,1)+Re(x-80,83,160,8,L,K,1.4)+Ln(x-66,91,x-66,118,K,3)+Ln(x+66,91,x+66,118,K,3)
fig(5,'fm','fmSvgCours',S(150,T(100,14,'Action localisée',13.5,b=1),Pa('M8 132 L62 92',K,13)+Pa('M8 132 L62 92',W,10)+E(66,88,12,9,W,K,1.4),C(104,62,28,W,K,1.5)+Pa('M76 62 Q104 48 132 62 M92 37 Q108 62 92 87',K,1),A(80,79,160,22,R,3,11),C(80,79,4,O),Ln(83,83,118,112,K,1),T(122,118,'point d\'application',12.5,'start'),T(168,34,'force de la main',12.5,'start',R),T(168,50,'sur le ballon',12.5,'start',R),T(110,144,'petite zone de contact',12.5,b=1),
 T(510,14,'Action répartie',13.5,b=1),livre(390),*[A(336+i*18,82,336+i*18,50,R,1.6,6) for i in range(7)],A(482,72,528,72,K,1.6,8),T(505,60,'modélisée par',11.5,i=1),livre(612),A(612,82,612,24,R,3,11),C(612,82,4,O),'',T(640,36,'une seule',12.5,'start',R),T(640,51,'flèche',12.5,'start',R),T(510,144,'toute la surface de contact',12.5,b=1)))
pom=lambda x,y: C(x,y,6,RF,K,1.3)
q=''
for a in (-pi/2,pi*5/6,pi/6): q+=Ln(540,96,540+98*cos(a),96+88*sin(a),G,1,'3 3')
for a in (-pi/2,pi*5/6,pi/6): q+=pom(540+78*cos(a),96+78*sin(a))+A(540+78*cos(a),96+78*sin(a),540+44*cos(a),96+44*sin(a),R,2.6,9)
fig(5,'gi','giSvgCours',S(176,T(150,14,'Le Soleil et la Terre',13.5,b=1),soleil(60,86,24),terre(244,86,12),A(244,86,186,86,R,3,11),A(60,86,118,86,B,3,11),T(60,138,'Soleil',12.5),T(244,118,'Terre',12.5),T(220,58,'force du Soleil',12.5,c=R),T(220,72,'sur la Terre',12.5,c=R),T(140,120,'force de la Terre',12.5,c=B),T(140,135,'sur le Soleil',12.5,c=B),T(150,166,'même direction, sens contraires',12.5,b=1),
 '<g transform="translate(-20 -4)">',T(540,172,'chaque objet est attiré vers le centre de la Terre',12.5,b=1),q,terre(540,96,42),C(540,96,3,K),'</g>',T(400,30,'La Terre et un objet',13.5,b=1)))
def ast(x,t,g_,P_,L_): return T(x+90,14,t,13.5,b=1)+Ln(x+20,146,x+160,146,K,1.6)+Re(x+74,40,32,32,BF,K,1.4,3)+T(x+66,60,'70 kg',12.5,'end')+A(x+90,56,x+90,56+L_,R,3,min(10,L_*.7))+C(x+90,56,3.2,W)+T(x+114,62,'*P*',15,'start',R)+T(x+90,164,f'*P* = 70 × {g_} = {P_} N',13,b=1)
fig(5,'wf','wfSvgCours',S(172,ast(20,'Terre : *g* = 9,8 N/kg','9,8','686',80),ast(260,'Mars : *g* = 3,7 N/kg','3,7','259',30),ast(500,'Lune : *g* = 1,6 N/kg','1,6','112',13)))

# ================================================================ 6. Énergie
def pic(x,t,d): return d+T(x,92,t,12.5,b=1)
noy=''.join(C(638+4.7*math.sqrt(i+.5)*1.35*cos(i*2.4),46+4.7*math.sqrt(i+.5)*1.35*sin(i*2.4),4.6,R if i%5<2 else L,K,.9) for i in range(20))
fig(6,'ef','efSvgCours',S(114,pic(56,'cinétique',voiture(50,66)+A(80,54,108,54,R,2.4,8)+Ln(14,67,104,67)),pic(174,'de position',Ln(136,72,212,72)+Pa('M150 72 L150 16 L200 16 M150 28 L162 16',K,2)+Ln(190,16,190,30)+Re(180,30,20,14,OF,K,1.3)+AA(208,46,208,71,B,1.3,6)),pic(290,'chimique',Pa('M290 34 Q280 26 270 32 Q260 44 268 60 Q278 74 290 68 Q302 74 312 60 Q320 44 310 32 Q300 26 290 34 Z M290 34 Q290 24 296 20',K,1.5,RF)),pic(406,'thermique',flamme(396,66,34)+flamme(416,66,30)+flamme(406,66,52)+Ln(384,70,428,62,K,3)+Ln(384,62,428,70,K,3)),pic(522,'lumineuse',soleil(522,44,17)),pic(638,'nucléaire',noy),*[T(x,108,t,11.5) for x,t in ((56,'objet en mouvement'),(174,'objet en hauteur'),(290,'aliments, combustibles'),(406,'feu, chaleur'),(522,'Soleil, lampe'),(638,'noyau d\'uranium'))]))
def st(x,t,f,h): return Re(x,34,50,50,W,K,1.4,9)+Re(x+3,84-h-2,44,h,f,'none',0,5)+T(x+25,100,t,12)
vi=(Pa('M428 84 L430 36 L434 36 L436 84 Z',K,1.2,W)+''.join(Pa(f'M432 36 L{n(432+24*cos(a)+3*sin(a))} {n(36+24*sin(a)-3*cos(a))} L{n(432+24*cos(a))} {n(36+24*sin(a))} Z',K,1.8) for a in (-pi/2,pi/6,5*pi/6))+C(432,36,2.6,K)
 +soleil(478,38,8)+Pa('M472 80 L480 60 L512 60 L504 80 Z M476 70 L508 70 M494 60 L488 80',K,1.4,BF)+Ln(490,80,490,85,K,2)
 +Re(536,42,18,42,BF,B,1)+Pa('M554 38 L561 38 L570 84 L554 84 Z',K,1.3,L)+Pa('M561 42 Q574 58 578 84',B,2.2)
 +Pa('M616 84 L616 44',V,2.4)+''.join(Pa(f'M616 {y} q{8*s} -13 {17*s} -8 q{-4*s} 10 {-17*s} 8 Z',V,1.2,'#cfe3d6') for y,s in ((78,1),(70,-1),(60,1),(53,-1)))
 +Pa('M656 84 L661 58 L675 58 L680 84 Z',K,1.3,OF)+''.join(C(668+d,y,rr,W,G,1.1) for d,y,rr in ((-2,50,5),(4,40,6),(-3,28,7))))
fig(6,'es','esSvgCours',S(128,Re(1,1,298,124,W,R,1.3,7),T(150,18,'Non renouvelables',13.5,c=R,b=1),st(20,'pétrole',D,18),st(88,'gaz',BF,22),st(156,'charbon',G,28),st(224,'uranium',J,20),T(150,117,'stocks limités',12.5,i=1),
 Re(391,1,308,124,W,V,1.3,7),T(546,18,'Renouvelables',13.5,c=V,b=1),vi,*[T(x,100,t,11) for x,t in ((426,'éolien'),(488,'solaire'),(552,'hydraulique'),(616,'biomasse'),(668,'géothermie'))],T(546,117,'sans limite de durée à l\'échelle humaine',12.5,i=1),
 T(346,58,'sources',12.5),T(346,73,'d\'énergie',12.5)))
def chaine(y,en,cv,u,d_):
    k=50; hu=k*u/500; hd=k*d_/500; y0=y-k/2; yu,yd=y-30,y+32
    rb=lambda a,b,h,f: Pa(f'M250 {n(a-h/2)} C290 {n(a-h/2)} 290 {n(b-h/2)} 330 {n(b-h/2)} L330 {n(b-h/2-5)} L{n(342+h*.2)} {n(b)} L330 {n(b+h/2+5)} L330 {n(b+h/2)} C290 {n(b+h/2)} 290 {n(a+h/2)} 250 {n(a+h/2)} Z',K,1.1,f)
    return Re(20,y0,150,k,BF,K,1.1)+rb(y0+hu/2,yu,hu,'#cfe3d6')+rb(y0+k-hd/2,yd,hd,OF)+E(210,y,50,34,W,K,1.6)+''.join(T(210,y+5+(i-(len(cv)-1)/2)*16,l,13.5,b=1) for i,l in enumerate(cv))+T(88,y-4,'énergie '+en,12.5)+T(88,y+13,'500 J',13.5,b=1)+T(366,yu+5,f'énergie électrique (utile) : **{u} J'.replace('**',''),13,'start')+T(366,yd+5,f'énergie dissipée : {d_} J',13,'start')+T(560,y+5,f'500 = {u} + {d_}',14,'start',O,1)
fig(6,'ec','ecSvgCours',S(240,chaine(60,'chimique',['pile'],400,100),chaine(180,'nucléaire',['centrale','nucléaire'],165,335)))
def cave(x,P_,t_,h,f): return Ln(x-24,30,x,30,K,1.6)+Pa(f'M{x} 30 L{x} 106 L{x+130} 106 L{x+130} 30 L{x+176} 30',K,1.8)+Re(x+1,105-h,128,h,BF,'none',0)+Ln(x,105-h,x+130,105-h,B,1.3)+Pa(f'M{x+90} 92 L{x+90} 14 L{x+156} 14 L{x+156} 26',K,5)+Pa(f'M{x+90} 92 L{x+90} 14 L{x+156} 14 L{x+156} 26',W,2.4)+Re(x+72,88,36,17,f,K,1.4,3)+T(x+44,20,P_,14,b=1)+T(x+65,124,'cave vidée en '+t_,13,b=1)
fig(6,'pc','pcSvgCours',S(132,cave(40,'250 W','12,0 s',56,L),cave(300,'1000 W','3,0 s',56,OF),T(596,54,'même énergie',12.5),T(596,70,'à convertir : 3000 J',12.5),T(596,94,'puissance × 4 :',13),T(596,112,'4 fois plus vite',13,c=O,b=1)))

# ================================================================ 7. Circuit électrique
def pile(x,y): return Re(x-5,y-4,10,8,W,'none',0)+Ln(x-13,y-4,x+13,y-4,K,2)+Ln(x-6,y+4,x+6,y+4,K,4.5)+T(x-19,y-3,'+',14)+T(x-19,y+13,'−',14)
def lampe(x,y,etat=1,r=12):
    d=r*.707; q=''.join(Ln(x+(r+3)*cos(a),y+(r+3)*sin(a),x+(r+8)*cos(a),y+(r+8)*sin(a),O,1.6) for a in [i*pi/4+pi/8 for i in range(8)]) if etat==1 else ''
    q+=C(x,y,r,J if etat==1 else W,R if etat==2 else K,1.7)
    if etat==2: return q+''.join(Ln(x+s*d,y+t*d,x+s*3,y+t*3,R,1.7) for s in (-1,1) for t in (-1,1))
    return q+Ln(x-d,y-d,x+d,y+d,K,1.5)+Ln(x-d,y+d,x+d,y-d,K,1.5)
def amp(x,y): return C(x,y,12,W,K,1.7)+T(x,y+5,'A',14,b=1)
cir=lambda x,y,w,h: Re(x,y,w,h,'none',K,1.6)
fc=lambda x,y,s=1: Po([(x-5*s,y-5),(x+5*s,y),(x-5*s,y+5),(x-5*s,y-5)],O,1,O)
def mini(x,t,mid,on,l): return T(x+72,13,t,13,b=1)+cir(x+22,40,112,72)+mid+pile(x+22,76)+lampe(x+134,76,1 if on else 0)+(fc(x+52,40)+fc(x+80,112,-1) if on else '')+T(x+76,140,l,12.5,c=V if on else R,b=1)
ouv=lambda x: Re(x-13,36,26,8,W,'none',0)+C(x-13,40,2.5,K)+C(x+13,40,2.5,K)+Ln(x-13,40,x+10,26,K,2)
fer=lambda x: C(x-13,40,2.5,K)+C(x+13,40,2.5,K)+Ln(x-13,40,x+13,40,K,2.6)
dio=lambda x,s: Re(x-9,33,18,14,W,'none',0)+Ln(x-9,40,x+9,40,K,1.6)+Po([(x-9*s,31),(x+9*s,40),(x-9*s,49),(x-9*s,31)],K,1.5,L)+Ln(x+9*s,31,x+9*s,49,K,2.4)
fig(7,'ec','ecSvgCours',S(148,mini(8,'Boucle fermée',fer(86),1,'la lampe brille'),mini(184,'Boucle ouverte',ouv(262),0,'la lampe est éteinte'),mini(360,'Diode, sens passant',dio(438,1),1,'la lampe brille'),mini(536,'Diode, autre sens',dio(614,-1),0,'la lampe est éteinte')))
def ser(x,g_): return cir(x+22,36,122,74)+pile(x+22,74)+lampe(x+66,36,2 if g_ else 1)+lampe(x+112,36,0 if g_ else 1)+T(x+66,67,'L_{1}',13)+T(x+112,67,'L_{2}',13)+('' if g_ else fc(x+84,110,-1))
def der(x,g_): return cir(x+22,36,122,74)+Ln(x+84,36,x+84,110,K,1.6)+C(x+84,36,2.8,K)+C(x+84,110,2.8,K)+pile(x+22,74)+lampe(x+84,74,2 if g_ else 1)+lampe(x+144,74,1)+T(x+58,79,'L_{1}',13)+T(x+118,79,'L_{2}',13)+fc(x+54,36)+fc(x+114,36)
fig(7,'ct','ctSvgCours',S(146,ser(4,0),T(87,140,'une seule boucle',12.5),ser(178,1),T(261,140,'L_{1} grillée : L_{2} s\'éteint',12.5,c=R,b=1),T(174,13,'En série',14,b=1),Ln(348,6,348,136,M,1),der(356,0),T(439,140,'deux boucles',12.5),der(530,1),T(613,140,'L_{1} grillée : L_{2} brille',12.5,c=V,b=1),T(526,13,'En dérivation',14,b=1)))
fig(7,'es','esSvgCours',S(176,T(110,14,'Court-circuit',13.5,b=1),cir(40,42,140,78),pile(40,81),lampe(180,81,0),Ln(108,42,108,120,R,4.5),flamme(108,92,34),T(110,146,'bornes reliées par un',12),T(110,161,'très bon conducteur : incendie',12),
 T(350,14,'Électrocution',13.5,b=1),Pa('M250 44 L306 44 L318 58',K,4),bonhomme(352,128,92,318,60),Ln(262,130,440,130,K,1.6),Pa('M322 62 L350 66 L350 92 L343 124',O,2.2,'none','5 3'),Po([(410,44),(436,88),(384,88),(410,44)],K,1.8,J),Pa('M412 54 L402 73 L410 73 L406 84 L418 67 L410 67 Z',K,.8,K),T(350,146,'le courant traverserait',12),T(350,161,'le corps : danger de mort',12),
 T(590,14,'Surintensité',13.5,b=1),*[Re(x,40,46,58,W,K,1.5,4)+Re(x+14,48,18,36,D,K,1,2)+Re(x+16,50 if o else 68,14,14,OF if o else RF,K,1,2)+T(x+23,113,'fermé' if o else 'ouvert',12.5,c=V if o else R,b=1) for x,o in ((520,1),(614,0))],T(543,33,'*I* ≤ 20 A',12.5),T(637,33,'*I* &gt; 20 A',12.5),T(590,146,'le disjoncteur ouvre le circuit',12),T(590,161,'si *I* dépasse le seuil',12)))
fig(7,'ci','ciSvgCours',S(160,T(160,14,'En série',14,b=1),cir(52,42,216,84),pile(52,84),amp(110,42),lampe(180,42),amp(268,84),T(110,72,'*I*_{1} = 3 A',13),T(248,89,'*I*_{2} = 3 A',13,'end'),fc(146,42),fc(160,126,-1),T(160,152,'loi d\'unicité : *I*_{1} = *I*_{2}',13.5,c=O,b=1),
 T(530,14,'En dérivation',14,b=1),cir(392,42,250,84),Ln(530,42,530,126,K,1.6),C(530,42,3,K),C(530,126,3,K),pile(392,84),amp(452,42),amp(530,68),lampe(530,102,1,9),amp(642,68),lampe(642,102,1,9),T(452,72,'*I* = 5 A',13),T(550,73,'*I*_{1} = 3 A',13,'start'),T(660,73,'*I*_{2}',13,'start'),T(660,90,'= 2 A',13,'start'),fc(492,42),fc(588,42),T(530,152,'loi d\'additivité : *I* = *I*_{1} + *I*_{2}, soit 5 = 3 + 2',13.5,c=O,b=1)))

# ================================================================ 8. Signaux
rays=lambda x,y,r1,r2,L_: ''.join(A(x+r1*cos(a),y+r1*sin(a),x+r2*cos(a),y+r2*sin(a),G,1.2,6) for a in L_)
fig(8,'ls','lsSvgCours',S(140,T(160,14,'Source primaire',13.5,b=1),rays(72,58,16,38,[i*pi/4+.5 for i in range(8) if i not in (0,1)]),C(72,58,12,J,K,1.5),Pa('M57 50 Q72 36 87 50 Z',K,1.4,L),Re(69,70,6,46,L,K,1.2),Ln(20,117,300,117),A(86,60,262,76,O,2.2,9),oeil(282,78),T(72,133,'réverbère',12.5),T(282,58,'',12),T(200,133,'il émet sa propre lumière',12.5,b=1),
 T(540,14,'Objet diffusant',13.5,b=1),soleil(392,42,12),T(392,76,'Soleil',12.5),A(412,48,476,72,O,2.2,9),rays(500,82,20,40,[-2.0,-1.3,-.7,.9,1.7,2.5]),C(500,82,16,L,K,1.5),C(495,78,3,M,G,.8),C(506,88,2.4,M,G,.8),A(520,82,634,82,O,2.2,9),oeil(654,82),T(462,116,'Lune',12.5),T(526,134,'elle renvoie une partie de la lumière reçue du Soleil',12,b=1)),.9)
fig(8,'lp','lpSvgCours',S(66,'<g transform="translate(0 -14)">',terre(60,40,17),T(60,76,'Terre',12.5),et(560,40,17),T(560,76,'étoile',12.5),A(538,40,84,40,O,2.4,11),T(310,30,'rayon lumineux : la lumière se propage en ligne droite',12.5),*[Ln(84+i*113.5,54,84+i*113.5,62) for i in range(5)],Ln(84,58,538,58),T(311,76,'4 années-lumière (4 al) : la lumière met 4 ans pour arriver',13,b=1),'</g>',w=640))
AR=['#e0605a','#ee9a55','#f3d269','#8fc584','#73b3d6','#7a93d2','#a07fc6']
on=lambda x0,x1,y,lam,c: Po([(x0+i*(x1-x0)/160,y-9*sin(2*pi*(i*(x1-x0)/160)/lam)) for i in range(161)],c,1.8)
fig(8,'rt','rtSvgCours',S(84,Re(20,28,220,30,RF,K,1.2),*[Re(240+i*220/7,28,220/7,30,c,'none',0) for i,c in enumerate(AR)],Re(240,28,220,30,'none',K,1.2),Re(460,28,220,30,'#e6dcf1',K,1.2),T(130,48,'infrarouge (IR)',13.5,b=1),T(350,48,'visible',13.5,b=1),T(570,48,'ultraviolet (UV)',13.5,b=1),on(50,210,12,54,R),on(270,430,12,30,O),on(490,650,12,15,'#7a5ba6'),
 T(130,78,'invisible pour l\'œil : télécommande',12.5),T(350,78,'détecté par l\'œil : ampoule',12.5),T(570,78,'invisible pour l\'œil : Soleil, lampe UV',12.5)),.92)
random.seed(3)
def cloche(x,y): return Ln(x,y-30,x,y-22,K,1.6)+C(x,y+19,4,L,K,1.3)+Pa(f'M{x-18} {y+15} Q{x-12} {y+8} {x-12} {y-6} Q{x-11} {y-22} {x} {y-22} Q{x+11} {y-22} {x+12} {y-6} Q{x+12} {y+8} {x+18} {y+15} Z',K,1.5,J)
air=''
for i in range(300):
    x=random.uniform(0,1); u=x+.02*sin(2*pi*5*x); air+=C(84+u*196,random.uniform(34,86),1.3,D,'none',0)
fig(8,'sp','spSvgCours',S(134,T(180,14,'Dans l\'air',13.5,b=1),cloche(48,62),Re(74,28,216,64,'none',K,1.3,5),air,oreille(316,60),AA(74,102,290,102),T(182,118,'distance *d* parcourue pendant la durée *t*',12.5),T(48,100,'cloche',12.5),T(318,100,'oreille',12.5),
 T(540,14,'Dans le vide',13.5,b=1),cloche(418,62),Re(444,28,176,64,W,K,1.3,5,'5 4'),T(532,65,'aucun milieu matériel',12.5,i=1),Re(642,56,24,30,W,K,1.5,6)+C(654,44,14,W,K,1.5)+Re(645,38,18,12,M,K,1.2,5)+Re(645,86,7,13,W,K,1.3,2)+Re(656,86,7,13,W,K,1.3,2),T(526,118,'le son ne se propage pas : l\'astronaute n\'entend rien',12.5,b=1)))
lg=lambda f: 60+580*math.log10(f/20)/3
fig(8,'sf','sfSvgCours',S(158,*[Re(x,22,200,60,W,G,1,5)+Ln(x+8,52,x+192,52,M,1)+Po([(x+10+i*180/200,52-21*sin(2*pi*nn*i/200)) for i in range(201)],B,1.8)+T(x+100,14,t,13.5,b=1) for x,nn,t in ((20,2,'son grave'),(250,5,'son moyen'),(480,14,'son aigu'))],
 A(50,112,668,112,K,1.6,9),*[Ln(lg(f),107,lg(f),117)+T(lg(f),132,t,12.5) for f,t in ((20,'20 Hz'),(200,'200 Hz'),(2000,'2 000 Hz'),(20000,'20 000 Hz'))],T(350,102,'la fréquence augmente, le son devient plus aigu',12.5),T(350,152,'sons audibles par l\'oreille humaine : de 20 Hz à 20 000 Hz',12.5,i=1)))
def chn(y,a,b_,c,l,f): return T(10,y+5,l,13.5,'start',b=1)+''.join(Re(x,y-17,w,34,g_,K,1.4,17)+T(x+w/2,y+5,t,13) for x,w,t,g_ in ((130,120,a,BF),(300,150,b_,W),(500,120,c,OF)))+A(252,y,298,y)+A(452,y,498,y)+T(410,y+32,f,12.5)
fig(8,'it','itSvgCours',S(138,T(190,14,'émetteur',13,i=1),T(375,14,'milieu de transmission',13,i=1),T(560,14,'récepteur',13,i=1),chn(42,'voix','air','oreille','Signal sonore','courtes distances : le son s\'affaiblit en s\'éloignant'),chn(102,'phare','air','bateau','Signal lumineux','longues distances, et bien plus rapide que le son')))

# ================================================================ Compléments (animations-complements-4eme.js)
_e=.58; _x=lambda m: 60+m*2.6
fig(4,'vy','vySvgCours',S(128,Ln(40,64,660,64,K,1.8),voiture(110,64),A(136,46,186,46,O,2.8,10),T(196,51,'10 m/s',13,'start'),Re(346,14,14,28,D,K,1.2,4),C(353,21,4.5,R),C(353,35,4.5,W),Ln(353,42,353,64,K,2),voiture(560,64),A(586,46,636,46,O,2.8,10),*[Ln(x,70,x,80)+T(x,96,t,13) for x,t in ((60,'0 m'),(353,'200 m'),(646,'400 m'))],
 T(206,82,'20 s',13,c=O,b=1),T(353,113,'arrêt : 10 s',13,c=R,b=1),T(500,82,'20 s',13,c=O,b=1),T(530,122,'*v* = 400 / (20 + 10 + 20) = 8 m/s',13.5,b=1),T(150,122,'au compteur : 10 m/s, puis 0, puis 10 m/s',12.5)))
_da=lambda y,k,r,f: T(70,y+15,f'{k} km/h',13.5,'end',b=1)+Re(84,y,r*9,20,J,K,1.2)+Re(84+r*9,y,f*9,20,RF,K,1.2)+T(84+r*4.5,y+15,f'{r} m',12.5)+T(84+r*9+f*4.5,y+15,f'{f} m',12.5)+T(94+(r+f)*9,y+15,f'{r+f} m',13.5,'start',b=1)
fig(4,'da','daSvgCours',S(118,Re(84,4,14,14,J,K,1.1),T(104,16,'distance de réaction (1 s)',12.5,'start'),Re(290,4,14,14,RF,K,1.1),T(310,16,'distance de freinage (route sèche)',12.5,'start'),_da(30,30,8,5),_da(60,50,14,14),_da(90,80,22,35)))
def _bu(x,y,t,f): return E(x,y,44,18,f,K,1.4)+T(x,y+4.5,t,13,b=1)
def _li(x1,y1,x2,y2,d):
    l=math.hypot(x2-x1,y2-y1); a=l and 36/l; ux,uy=(x2-x1)/l,(y2-y1)/l; c,da=(R,'5 4') if d else (B,'')
    k=lambda: 1/math.sqrt((ux/46)**2+(uy/20)**2); q=k(); p=(x1+ux*q,y1+uy*q,x2-ux*q,y2-uy*q); mx,my=(p[0]+p[2])/2,(p[1]+p[3])/2
    return A(mx,my,p[2],p[3],c,1.8,8,da)+A(mx,my,p[0],p[1],c,1.8,8,da)
def _doi(x,t,n_,L_): return Re(x,2,220,186,W,G,1.1,7)+T(x+110,180,t,12.5,i=1)+''.join(_li(x+110,86,x+a,b,d) for _,a,b,d in L_)+_bu(x+110,86,n_,J)+''.join(_bu(x+a,b,o,RF if d else BF) for o,a,b,d in L_)
fig(5,'di','diSvgCours',S(216,_doi(4,'livre posé sur une table','livre',[('table',52,24,0),('Terre',168,24,1)]),_doi(240,'ballon en l\'air (sans l\'air)','ballon',[('Terre',168,24,1)]),_doi(476,'cerf-volant dans le vent','cerf-volant',[('air',52,24,0),('fil',52,146,0),('Terre',168,24,1)]),
 AA(150,205,196,205,B,1.8,8),T(204,210,'action de contact',12.5,'start'),A(405,205,428,205,R,1.8,8,'5 4')+A(405,205,382,205,R,1.8,8,'5 4'),T(436,210,'action à distance',12.5,'start')))
vol=lambda x,y,r=12: C(x,y,r,BF,B,1.7)+T(x,y+5,'V',14,c=B,b=1)
mot=lambda x,y,r=12: C(x,y,r,W,K,1.7)+T(x,y+5,'M',13.5,b=1)
fig(7,'tn','tnSvgCours',S(196,T(170,14,'En série',14,b=1),cir(66,66,226,84),pile(66,108),Po([(66,88),(24,88),(24,130),(66,130)],B,1.3),vol(24,109),Po([(100,66),(100,34),(160,34),(160,66)],B,1.3),vol(130,34),lampe(130,66,1),Po([(206,66),(206,34),(266,34),(266,66)],B,1.3),vol(236,34),mot(236,66),T(24,146,'9 V',13,b=1),T(130,100,'3,5 V',13,b=1),T(236,100,'5,5 V',13,b=1),fc(184,66),fc(170,150,-1),T(170,184,'loi d\'additivité : 9 = 3,5 + 5,5',13.5,c=O,b=1),
 T(530,14,'En dérivation',14,b=1),cir(400,40,250,110),Ln(520,40,520,150,K,1.6),C(520,40,3,K),C(520,150,3,K),pile(400,95),Po([(400,75),(358,75),(358,117),(400,117)],B,1.3),vol(358,96),Po([(520,66),(476,66),(476,124),(520,124)],B,1.3),vol(476,95),lampe(520,95,1),Po([(650,66),(606,66),(606,124),(650,124)],B,1.3),vol(606,95),mot(650,95),T(358,133,'9 V',13,b=1),T(476,140,'9 V',13,b=1),T(606,140,'9 V',13,b=1),fc(460,40),fc(588,40),T(530,184,'loi d\'unicité : 9 V aux bornes de chaque branche',13.5,c=O,b=1)))
_on=lambda x,y,c,s: ''.join(Pa(f'M{x+s*i*9} {y-15+i*2} Q{x+s*(i*9+8)} {y} {x+s*i*9} {y+15-i*2}',c,2) for i in range(3))
fig(8,'eo','eoSvgCours',S(132,bonhomme(70,104,84),Pa('M600 104 L594 40 L612 18 L690 8 L690 104 Z',K,1.5,L),Ln(20,104,690,104,K,1.6),_on(150,42,O,1),A(186,42,570,42,O,2.2,9),T(370,34,'aller : 510 m en 1,5 s',13,c=O,b=1),_on(560,76,B,-1),A(530,76,110,76,B,2.2,9),T(330,95,'retour : 510 m en 1,5 s',13,c=B,b=1),T(70,122,'cri',12.5),T(645,122,'falaise',12.5),T(350,126,'340 × 3 = 1 020 m parcourus en 3 s, donc la falaise est à 1 020 / 2 = 510 m',13,b=1)))

if __name__=='__main__':
    r=os.environ.get('REPO',os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
    for k in range(1,9): pose_dans(k,r,F,'4eme')
    print(len(F),'schémas')
