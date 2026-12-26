"""White Star 004, starboard inner singles and stewardess by the uptake."""
from math import cos, sin, tau

LIMITS=(30.85,33.95,37.05,40.15,43.25,46.10)
ALLEY, BACK, GAP=6.18,3.65,.725
ROOMS=tuple((name,a,b,round(a+2.45,2) if name else 45.48)
            for name,a,b in zip((11,12,14,15,None),LIMITS,LIMITS[1:]))

def install(ctx):
    from lower36 import Wing
    from berths416 import furnish
    w=Wing(ctx,'E',1,2.6232)
    # The D floor gives a continuous overhead. Match the breaks in the
    # adjacent graded passage slab without adding a second ceiling.
    w.area(LIMITS[0],LIMITS[-1],BACK,ALLEY)
    cuts=sorted(set([*LIMITS,*(s for s,_ in w.q.sheer+w.q.passage['profile']
                               if LIMITS[0]<s<LIMITS[-1])]))
    w.nav['obstacles'].append(['E',LIMITS[0],LIMITS[-1],BACK-.037,BACK+.037])
    for a,b in zip(cuts,cuts[1:]):
        for left,right in ((BACK,4.915),(4.915,ALLEY)):
            w.piece(a,b,left,right,-.085,.085,'deck')
        w.piece(a,b,BACK-.037,BACK+.037,0,w.head)
    for s in LIMITS:w.end(s,BACK,ALLEY-.041)
    for n,a,b,t in ROOMS:
        label=w.room(a,b,BACK,ALLEY,'E-'+str(n) if n else 'Stewardess',
                     [(6.85,51.95),(6.85,t),(4.83,t),(4.83,a+.80)])
        w.opening(t,ALLEY,True,-1,label,GAP)
    # White Star's caption allows a second place on request. Show the
    # normal single setting, as for the inner cabins of study 326.
    frames=[(n,1,5.36,a+.08,1,False) for n,a,_,_ in ROOMS if n]
    furnish(w.q,w.nav,w.batches,w.deck,frames=frames,study=437)
    w.nav['frames437']=w.nav['fit437']
    w.nav['fit437']=[[name,'Berth',x,s,width,length]
                     for name,_,x,s,width,length,_,_ in w.nav['frames437']]
    for n,a,b,_ in ROOMS:
        if n:outfit(w,'E-'+str(n),a,b)

def outfit(w,name,a,b):
    from fittings import Parts
    from craft34 import cushion
    from mirrors220 import plate
    def base(x,s):return w.deck(x,s,'E')+w.z(s)-w.q.levels['E']
    def item(kind,left,right,front,back,axis):
        x,s=(left+right)/2,(front+back)/2
        w.nav['fit437'].append([name,kind,x,s,right-left,back-front])
        w.nav['obstacles'].append(['E',front,back,left,right])
        return Parts(w.batches,'Inner437','bridge',(x,s,base(x,s)),axis)
    def legs(t,x,y,h):
        for u in (-x,x):
            for v in (-y,y):
                X,S=(t.origin+t.axis*u+t.left*v)[:2]
                z=base(X,S)-t.origin.z-.002
                t.rod('deck',(u,v,z),(u,v,h),.023,True,6)
    # Stippled rectangle interpreted as a settee, as in the D inner bank.
    t=item('Settee',3.710,4.225,a+.060,a+1.890,(0,1))
    legs(t,.825,.185,.16)
    t.box('deck',0,0,.135,1.80,.477,.191,True)
    cushion(t,'deck',0,0,.326,1.773,.481,.115)
    cushion(t,'deck',0,-.186,.441,1.811,.126,.357)
    for u in (-.866,.866):
        t.rod('deck',(u,-.186,.60),(u,.203,.545),.032,True,8)
        t.rod('deck',(u,.184,.24),(u,.184,.545),.022,True,6)
    # W.B. Single bowl. The plan's hot and cold note ends on D Deck.
    t=item('Washstand',3.719,4.261,b-.884,b-.094,(0,1))
    legs(t,.31,.20,.116)
    t.box('deck',0,0,.104,.74,.498,.628,True)
    for u in (-.18,.18):t.box('deck',u,.244,.148,.321,.021,.53,True)
    t.box('chalk',0,0,.732,.79,.542,.054,True)
    t.sweep('chalk',[[(r*cos(j*tau/16),.72*r*sin(j*tau/16),z) for j in range(16)]
                     for r,z in ((.157,.782),(.241,.844),(.248,.865),(.223,.873),(.122,.813),(.035,.802))],True)
    t.rod('iron',(0,0,.799),(0,0,.807),.021,True,8)
    t.box('deck',0,-.22,.786,.715,.076,1.024,True)
    t.box('iron',0,-.171,1.124,.623,.021,.625,True)
    plate(t,-.1605,1.124,.623,.625,'E inner washstand')
    # D.T. faces aft. W is the small comparative recess beside the entrance.
    t=item('Dressing table',4.525,5.235,a+.070,a+.460,(-1,0))
    legs(t,.304,.15,.642)
    t.box('deck',0,0,.737,.71,.39,.048,True)
    t.box('deck',0,0,.598,.684,.316,.136,True)
    t.rod('buff',(0,.158,.673),(0,.19,.673),.021,True,8)
    t=item('Wardrobe',5.45,6.06,b-.270,b-.060,(1,0))
    legs(t,.25,.058,.068)
    t.box('deck',0,-.018,.041,.586,.167,1.794,True)
    t.box('deck',0,-.007,1.835,.610,.196,.051,True)
    t.box('deck',0,.071,.155,.557,.016,1.591,True)
    t.rod('buff',(.198,.079,.95),(.198,.102,.95),.013,True,8)
