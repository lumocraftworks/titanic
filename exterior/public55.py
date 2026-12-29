"""Moving public-room screens. Sources and assumptions in Study 55."""
from fittings import Parts
from officers import wheel_door
from doors29 import record, leaves
from dining_profile import height
from passage import branches
from skin import zone

def panel(d,w,h,glass,slide):
    # A single pane or solid field shared by both faces. The pulls sit on
    # the meeting edge and follow the panel when it moves.
    for hand in (-1,1):
        d.box('deck',hand*(w/2-.039),0,.024,.078,.068,h-.024,True)
    rail=.61 if glass else .84
    for z in (.024,rail,h-.09):
        d.box('deck',0,0,z,w-.15,.074,.09,True)
    d.box('deck',0,0,.114,w-.15,.035,rail-.114,True)
    d.box('glass' if glass else 'deck',0,0,rail+.09,w-.15,.016 if glass else .035,h-rail-.18,True)
    if slide:
        d.box('deck',0,0,h-.42,w-.15,.04,.036,True)
        d.box('deck',0,0,rail+.09,.034,.04,h-rail-.18,True)
    for face in (-1,1):
        for z in (.135,rail-.039,rail+.098,h-.123):
            d.box('deck',0,face*.025,z,w-.15,.021,.024,True)
        u=w/2-.065
        d.box('buff',u,face*.038,.88,.065,.012,.255,True)
        for z in (.92,1.09):
            d.rod('buff',(u,face*.042,z),(u,face*.095,z),.018,True)
        d.rod('buff',(u,face*.095,.92),(u,face*.095,1.09),.017,True)
    if not slide:
        for z in (.19,.99,h-.28):
            d.rod('iron',(-w/2,0,z),(-w/2,0,z+.105),.014,True)

def fit(q,nav,batches,deck):
    def opening(gate,row,mode='single',glass=False,hand=1,toward=1,h=2.09):
        level,s,x,width,label,axis=row
        ux,us=(1,0) if axis=='s' else (0,1)
        slide=mode=='slide'
        gap=.006
        w=(width-.12-gap)/2 if mode!='single' else width-.12
        for sign in ((1,-1) if mode!='single' else (hand,)):
            offset=0 if mode=='single' else -sign*(w+gap)/2
            # B screen rolls along the café face. A panels run outside.
            stand=.138 if slide else 0
            X=x+ux*offset+us*stand
            S=s+us*offset+ux*stand
            z=deck(X,S,level)
            if level in ('d','j'):z+=height(vars(q),S)-q.levels[level]
            family='Screen55' if slide else 'Glazed55' if glass else 'Panel55'
            d=Parts(batches,family,zone(s),(X,S,z),(ux*sign,us*sign))
            record(d,w,h,label,'public')
            leaves[-1].update(level=level,gate55='X%03d'%gate,turn=toward*sign*(us-ux))
            if slide:leaves[-1]['slide']=width/2+.016
            panel(d,w,h,glass,slide)

    # Keep the opening centres tied to the same controls as the bulkheads.
    rows=nav['passenger']+nav['publicA']+nav['barService']+nav['restaurantService']+nav['secondRooms']+nav['serviceD']
    def at(i,**options):
        opening(i,rows[i-338],**options)
    assert len(rows)==60 and rows[367-338][4]=='Smoking room port'
    for i in (367,368,376,377,378,379):
        at(i,glass=True,hand=-1 if i in (367,376,378) else 1)
    at(357,mode='pair',glass=True,toward=-1)
    at(358,mode='pair',glass=True,toward=-1)
    at(359,mode='slide',glass=True)
    for i in range(370,376):
        at(i,toward=-1)
    for i in (344,345,348,349,361,365,390,391,392,393,394,396,397):
        # 618. Both alley leaves swing aft on the inboard jamb in 14b.
        at(i,toward=-1 if i in (361,365,390,392,393,396) else 1,hand=-1 if i in (344,390) else 1)
    for i in (352,355,363,364,382,385,386,387,388):
        at(i,mode='pair',glass=i<380,toward=-1 if i in (352,355,364,382,385) else 1)
    for inner,x,a,b in branches(q):
        if inner not in ('w','k','N') or b-a>2:continue
        code={'w':862,'k':866+int(x>0),'N':871}[inner]
        # The two narrow approaches at N leave no room for the leaves
        # in the alleys. Swing into the stair lobby (fitted).
        opening(code,(inner,(a+b)/2,x,b-a,'Stewards’ stair' if inner=='w' else 'After stair lobby','x'),
                toward=-1 if code==867 else 1 if x>0 or code==866 else -1,h=2.04)
        leaves[-1]['across']='E'
    for j,side in enumerate((-1,1)):
        _,end,x,w=q.court
        opening(788+j,('A',end,side*x,w,'Verandah café','s'),'slide',True)
        opening(775-j,('T',28.32,wheel_door(side),.84,'Pilot room' if j else 'Chart room','s'),hand=-side,h=1.99)
        opening(772+j,('T',25.425,side*2.99,.99,'Wheelhouse','x'),toward=-side,h=1.99)
        opening(780+j,('T',162.595,side*3.05,1.89,'Second-class stair head','x'),'pair',toward=side,h=1.95)
        opening(803+j,('C',182.85,side*12.015,1.19,'After well return','s'),hand=-side,toward=-1,h=2.06)
        opening(244+13*j,('A',27.41,side*11.925,1.25,'Forward screen','s'),hand=side,toward=-1)
        opening(801+j,('L',0,side*q.wellStairs['fore']['doorX'],q.wellStairs['fore']['doorWidth'],'Third-class forward entrance','s'),hand=-side,toward=-1,h=2.0)
        for gate,k,s,x,w in [(798,'B',181.155,3.0,1.35),(805,'C',q.libraryDoors[0],8.85,1.18),
                             (807,'C',q.libraryDoors[1],8.85,1.18),(809,'C',181.72,7.25,1.2)]:
            opening(gate+j,(k,s,side*x,w,'Second-class landing','x'),toward=side,h=2.04)
