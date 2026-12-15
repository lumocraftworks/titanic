"""Second-class passenger circuit. All dimensions in metres, +x starboard."""
def rooms(q,nav,wall,solid,area,box):
    key='secondRooms'
    nav[key]=[]
    cfg=q.secondClass
    for level,name,title in [('B','smoke','Smoking room'),('C','library','Library')]:
        a,b,w,door=cfg[name]
        def pair(end):
            return [(hand*door,1.48,title+' '+end+(' port' if hand<0 else ' starboard')) for hand in [-1,1]]
        wall(level,a,-w,w,pair('forward'),group=key)
        wall(level,b,-w,w,pair('aft') if level=='C' else (),group=key)
        for hand in [-1,1]:
            wall(level,w*hand,a,b,axis=True)
            if level=='C':
                solid('C',175.9,b,*sorted([hand*6,hand*w]),2.71)
        box('shell','chalk',0,(a+b)/2,q.levels[level]+2.55,2*w,b-a,.095)
    a,b,w,door=cfg['saloon']
    low,x=cfg['service']
    z=q.levels['j']
    def deck(start,end,l,r):
        area('j',start,end,l,r)
        box('shell','deck',(l+r)/2,(start+end)/2,z-.13,r-l,end-start,.13)
    deck(a,157.9,-w,w)
    deck(164.6,b,-w,w)
    deck(b,179.65,-2.9,2.9)
    area('j',179.6,181,-2.62,2.62)
    area('j',161.5,164.6,-3,3)
    wall('j',a,-w,w,[(x,1.4,'Saloon service lobby')],group=key)
    wall('j',b,-w,w,[(0,1.72,'After saloon lobby')],group=key)
    wall('j',164.6,-3,3,[(0,1.68,'Forward saloon lobby')],group=key)
    deck(low,a,-4.88,3.88)
    wall('j',low,-4.88,3.88)
    for X in [-4.88,3.88]:wall('j',X,low,a,axis=True)
    box('shell','chalk',-.5,(low+a)/2,z+2.68,8.76,a-low,.09)
    for hand in [-1,1]:
        deck(157.9,164.6,*sorted([hand*2.9,hand*w]))
        wall('j',3*hand,157.9,164.6,[(door,1.52,'Dining '+('port' if hand<0 else 'starboard'))],True,key)
        wall('j',hand*w,a,b,axis=True)
        wall('j',hand*2.9,b,179.65,axis=True)
        box('shell','chalk',hand*(3+w)/2,(a+b)/2,z+2.68,w-3,b-a,.09)
    for u,v in [(a,157.9),(164.6,179.65)]:
        box('shell','chalk',0,(u+v)/2,z+2.68,6,v-u,.09)
    # The stair back divides the forward dining bay from the half landing.
    nav['obstacles'].append(['j',157.82,157.98,-3,3])
