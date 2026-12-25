"""Study 372. Auxiliary generating flat, no assumed landing or pantry door."""

FORE, AFT, HALF = 144.06, 146.95, 3.10
PITCH = 1.48
BORES = (.2286, .3048)
STROKE = .127

def install(q,nav,box,batches,deck):
    from fittings import Parts
    from dining_profile import height
    # Keep both foundations rigid on one flat. The existing pantry wall
    # closes its aft side. The forward access arrangement remains open to study.
    s=(FORE+AFT)/2
    z=deck(0,s,'d')+height(vars(q),s)-q.levels['d']
    t=Parts(batches,'AuxFlat372','after',(0,s,z))
    length=AFT-FORE
    t.box('deck',0,0,-.115,2*HALF,length,.115,True)
    for side in (-1,1):
        t.box('chalk',side*(HALF-.04),0,0,.08,length,2.23,True)
        t.box('iron',side*PITCH,0,-.26,2.56,.14,.145,True)
    # Temporary open inspection gap at the forward edge, no invented leaf.
    for side in (-1,1):
        t.box('chalk',side*1.76,length/2-.04,0,2.52,.08,2.23,True)
    nav['aux372']=dict(flat=[FORE,AFT,-HALF,HALF],z=z,sets=[],bores=BORES,stroke=STROKE)
    for x in (-PITCH,PITCH):
        nav['aux372']['sets'].append([x,s+.17])
        p=Parts(batches,'AuxSet372','after',(x,s+.17,z))
        p.box('port',0,0,0,2.34,1,.14,True)
        p.box('iron',.48,0,.14,1.22,.70,.90,True)
        p.box('port',.48,0,1.04,1.30,.76,.06,True)
        for i,bore in enumerate(BORES):
            u=.18+.57*i
            r=bore/2+.044
            p.rod('iron',(u,0,1.10),(u,0,1.10+STROKE+.24),r,True,12)
            p.rod('port',(u,0,1.467),(u,0,1.51),r+.025,True,12)
            p.rod('port',(u,.35,.66),(u,.378,.66),.157,True,10)
        # Continuous axis and flanged coupling. No pole count implied.
        for a,b,r,m in [(-1.11,-.12,.068,'iron'),(-1.02,-.49,.48,'iron'),
                        (-1.06,-1.02,.50,'port'),(-.49,-.45,.50,'port'),
                        (-.318,-.25,.16,'buff')]:
            p.rod(m,(a,0,.66),(b,0,.66),r,True,16)
        p.box('iron',-.755,0,.14,.60,.66,.18,True)
