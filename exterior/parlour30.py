"""B-51–56 study. See docs/sprint30.md. Positive station aft."""
from fittings import Parts
from skin import zone

# Register the inner partitions to the two ends of the private promenade.
SIT,FORE,AFTER=68.45,71.97,75.18
LIGHTS=(65.47,67.99,69.54,72.67,74.08,75.65,78.84)
ALLEY=4.62
CORE=3.30

def rooms(q,nav,area,solid,box):
    _,start,end,wall,lobby,_=q.privateB
    nav['parlours']=[]
    nav['bDoors']=[]
    nav['bOpen']=[]
    solid('B',start,end,-CORE,CORE,2.62)
    area('B',59.75,start,-lobby,lobby)
    # Keep the underside of A open above the centre flight.
    a,run,w,landing,_=q.grand['forward']
    foot=a+landing+run
    for k in [-1,1]:box('shell','chalk',k*(w+lobby)/2,(59.75+foot)/2,2.54,lobby-w,foot-59.75,.08)
    box('shell','chalk',0,(foot+start)/2,2.54,2*lobby,start-foot,.08)
    for side in (-1,1):
        tag='port' if side<0 else 'starboard'
        sit,fore,aft=['B-'+str(n+(side<0)) for n in (51,53,55)]
        def bounds(l,r):return sorted((side*l,side*r))
        def room(label,a,b,l,r,kind):
            nav['parlours'].append([label,a,b,*bounds(l,r),kind])
        area('B',start,end,*bounds(CORE,wall))
        box('shell','chalk',side*(CORE+wall)/2,(start+end)/2,2.54,wall-CORE,end-start,.08)
        room(sit+' sitting room',start,SIT,ALLEY,wall,'P')
        room(fore+' bedroom',SIT,FORE,ALLEY,wall,'C')
        room(aft+' bedroom',AFTER,end,ALLEY,wall,'C')
        room(tag+' suite alley',start,end,CORE,ALLEY,'R')
        room(tag+' suite bath',FORE,AFTER,ALLEY,6.37,'S')
        room(tag+' dressing passage',FORE,AFTER,6.37,7.73,'R')
        room(fore+' wardrobe',FORE,(FORE+AFTER)/2,7.73,wall,'S')
        room(aft+' wardrobe',(FORE+AFTER)/2,AFTER,7.73,wall,'S')
        def run(axis,t,lo,hi,gaps=()):
            def piece(a,b,lintel=False):
                if b-a<.001:return
                u,v,l,r=(a,b,t-.05,t+.05) if axis=='x' else (t-.05,t+.05,a,b)
                if lintel:
                    box('shell','chalk',side*(l+r)/2,(u+v)/2,2.12,r-l,v-u,.5)
                else:solid('B',u,v,*bounds(l,r),2.62)
            edge=lo
            for centre,w,label,mode in gaps:
                assert edge<=centre-w/2 and centre+w/2<=hi
                piece(edge,centre-w/2)
                if mode=='window':
                    # Keep the continuous collision sill but cut through the lining.
                    solid('B',centre-w/2,centre+w/2,*bounds(t-.05,t+.05),.82)
                    box('shell','chalk',side*t,centre,2.18,.10,w,.44)
                    edge=centre+w/2
                    continue
                piece(centre-w/2,centre+w/2,True)
                x,s=(t,centre) if axis=='x' else (centre,t)
                if mode!='lobby':
                    nav['bDoors' if mode=='leaf' else 'bOpen'].append(['B',s,side*x,w,label,axis])
                edge=centre+w/2
            piece(edge,hi)
        run('x',lobby,59.75,start,[(61.86,1.75,tag,'lobby')])
        run('s',start,0,wall,[(3.96,1.14,tag+' alley entrance','open')])
        run('x',wall,start,end,sorted([(66.8,.862,sit+' promenade','existing')]+
                                     [(u,.72,'','window') for u in LIGHTS]))
        run('x',ALLEY,start,end,[(66.05,.89,sit,'leaf'),(69.51,.89,fore,'leaf'),(77.88,.89,aft,'leaf')])
        run('s',SIT,ALLEY,wall,[(6.93,.86,sit+' connecting','leaf')])
        for t,label in [(FORE,fore),(AFTER,aft)]:
            run('s',t,ALLEY,wall,[(7.05,.84,label+' dressing passage','open')])
        run('x',6.37,FORE,AFTER,[(73.54,.81,tag+' suite bath','leaf')])
        run('x',7.73,FORE,AFTER,[(72.77,.79,fore+' wardrobe','leaf'),(74.37,.79,aft+' wardrobe','leaf')])
        run('s',(FORE+AFTER)/2,7.73,wall)

def fit(nav,batches,deck):
    from cabins26 import bedstead,upholstered
    nav['bFixtures']=[]
    for hand in [-1,1]:
        def item(name,x,s,w,h,axis=(1,0)):
            nav['obstacles'].append(['B',s-h/2,s+h/2,hand*x-w/2,hand*x+w/2])
            nav['bFixtures'].append([name,x*hand,s,w,h])
            return Parts(batches,'Parlour.'+name,zone(s),(hand*x,s,deck(x,s,'B')),axis)
        # Fireplace on the forward wall. Keep the cross route to the promenade.
        t=item('Mantel',7.27,64.94,1.69,.49)
        t.box('deck',0,0,.02,1.58,.32,1.16,True)
        t.box('iron',0,-.17,.03,.95,.037,.79,True)
        for j in [-1,1]:
            t.box('chalk',j*.62,-.14,0,.15,.14,1.16,True)
            for z in [0,1.07]:t.box('chalk',j*.62,-.14,z,.19,.17,.09,True)
        t.box('deck',0,0,1.16,1.68,.47,.075,True)
        for j in range(-5,6):t.rod('iron',(j*.073,-.215,.06),(j*.073,-.215,.34),.014,True)
        t.rod('iron',(-.44,-.211,.33),(.44,-.211,.33),.018,True)
        t=item('Settee',8.45,67.91,1.86,.77)
        t.box('deck',0,-.285,.23,1.82,.16,.71,True)
        for j in [-1,1]:
            t.box('deck',j*.415,.044,.26,.81,.63,.19,True)
            t.box('deck',j*.853,0,.22,.13,.72,.43,True)
            for k in [-1,1]:t.rod('deck',(j*.77,k*.26,0),(j*.77,k*.26,.3),.039,True)
        t=item('TeaTable',5.76,67.46,.86,.86)
        for z,r,h in [(0,.31,.055),(.055,.068,.61),(.665,.42,.052)]:
            t.rod('deck',(0,0,z),(0,0,z+h),r,True,24)
        for x,s in [(5.03,67.46),(5.77,68.11),(5.2,65.05)]:
            t=item('Chair',x,s,.49,.49)
            t.box('deck',0,0,.401,.47,.46,.07,True)
            for j in [-1,1]:
                for k in [-1,1]:t.box('deck',j*.2,k*.2,0,.038,.038,.92 if k<0 else .41,True)
            upholstered(t,-1)
        for a,b in [(SIT,FORE),(AFTER,79.84)]:
            for s in [a+.68,b-.68]:
                t=item('Bed',8.45,s,2.07,1.02,(-hand,0))
                bedstead(t)
                t.box('deck',0,0,.25,2,.98,.13,True)
                t.box('chalk',0,0,.38,1.96,.96,.17,True)
                t.box('chalk',.26,0,.55,1.39,.97,.076,True)
                t.box('chalk',-.71,0,.55,.41,.74,.12,True)
            t=item('Washstand',5.61,b-.42,1.27,.62)
            t.box('deck',0,0,.04,1.21,.55,.77,True)
            t.box('chalk',0,0,.81,1.26,.61,.046,True)
            t.rod('chalk',(0,0,.85),(0,0,.96),.21,True,20)
            for j in [-1,1]:
                t.pipe('buff',[(j*.15,-.24,.85),(j*.15,-.24,1.08),(j*.15,-.12,1.08)],.015,True)
                for z in [.22,.48]:t.box('deck',j*.293,.278,z,.53,.037,.22,True)
        for s in [72.77,74.37]:
            t=item('Wardrobe',9.19,s,.59,1.34)
            for z in [.15,.53,1.91]:t.box('deck',0,0,z,.58,1.32,.055,True)
            t.rod('buff',(0,-.65,1.76),(0,.65,1.76),.018,True)
            for j in range(-2,3):
                v=j*.19
                t.pipe('deck',[(0,v,1.76),(0,v,1.59),(-.21,v,1.49),(.21,v,1.49),(0,v,1.59)],.013,True)
        t=item('Tub',5.12,73.12,.71,1.71)
        t.box('chalk',0,0,.12,.71,1.7,.06,True)
        for j in [-1,1]:
            t.box('chalk',0,j*.82,.18,.7,.06,.39,True)
            t.box('chalk',j*.32,0,.18,.06,1.7,.39,True)
        t.pipe('buff',[(0,.83,.55),(0,.83,.71),(0,.59,.71)],.021,True)
        t=item('WC',5.45,74.68,.51,.69)
        t.box('chalk',0,-.24,.35,.49,.17,.47,True)
        for z,r,h in [(0,.12,.27),(.27,.21,.156),(.426,.226,.042)]:
            t.rod('deck' if z>.4 else 'chalk',(0,.077,z),(0,.077,z+h),r,True,16)
