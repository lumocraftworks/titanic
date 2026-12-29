"""Study 52. Stagger the store ladders inside the peak bulkheads."""
from math import ceil
from lower36 import Wing

# Axis, upper landing, stations from C down to G, levels, half breadth.
UPPER_A=(round(-22.6292-12*.3048,4),3.20)
ENDS={'L':(-1.22,-.21,[-27.58,-27.12,-26.85],'LEfg',1.86),
      'C':(.49,-.55,[216.6,215.04,213.48],'CNhi',1.09)}

# Study 526. X210, the store above the forepeak tank. Keep the forward
# locker face and the watertight Orlop solid. Scuttle fit is inferred.
PEAK526=(-.48,-1.40,-26.85,1.38,-27.75) # axis, approach, station, room half breadth, turn

def panels(a,b,l,r,x,s):
    for u,v in [(a,min(b,s-.47)),(max(a,s+.47),b)]:
        if v>u:yield u,v,l,r
    u,v=max(a,s-.47),min(b,s+.47)
    if v>u:
        yield u,v,l,x-.47
        yield u,v,x+.47,r

def build(q,nav,box,batches,deck,face):
    # Study 445. The collision bulkhead steps six 24-inch frames forward
    # over the chain locker. Lower A retains the fitted inquiry station.
    upper,half=UPPER_A
    axis,port,scuttle,span,turn=PEAK526
    nav['peak445']=[upper,half]
    paths=nav['paths52']=[]
    lifts=nav['lifts52']=[]
    for key,(X,U,stations,levels,w) in ENDS.items():
        fore=key=='L'
        x,u=X,U
        name='Forepeak' if fore else 'Afterpeak'
        paths.append([[1.28,-27.945,key],[u,-27.945,key],[u,stations[0],key]] if fore else
                     [[u,215.78,key],[u,stations[0],key]])
        for i,s in enumerate(stations):
            x,u=X,U
            # 523. Keep the F and G landings ahead of the chain locker.
            # The F opening is centred approximately over the G store mark.
            if fore and i==2:x,u=.32,-.69
            hi,k=levels[i:i+2]
            split=fore and i==0
            if split:
                # Retain the C scuttle, with a second aperture to starboard.
                # This small D landing represents only the tested access area.
                mid=Wing((q,nav,box,batches,deck,face),'U',1,q.levels['L']-q.levels['U']-.09)
                a,b=s-.69,s+.69
                mid.area(a,b,-w,w)
                for m,n,l,r in panels(a,b,-w,w,-X,s):
                    mid.piece(m,n,l,r,-.085,.085,'deck')
                for j in [-w,w]:mid.side(j,a,b)
                for j in [a,b]:mid.end(j,-w,w)
                ladder(q,nav,box,'U',hi,X,s,U)
                paths.append([[X,s,'U'],[X,s-.36,'U'],[-U,s-.36,'U'],[-U,s,'U']])
                hi,x,u='U',-X,-U
            wing=Wing((q,nav,box,batches,deck,face),k,1,2.25)
            t=stations[i+1] if i<2 else s+(1 if fore else -1)
            a,b=min(s,t)-.69,max(s,t)+.69
            if fore and i>=1:
                # Seal the landing walls against the 85 mm deck above.
                wing.head=q.levels[hi]-q.levels[k]-.085
                a,b=-28.22,upper
            if split:
                assert t+.47<upper-.037
                b=upper
                wing.head=q.levels['U']-q.levels['E']-.085
            wing.area(a,b,-w,w)
            opening=.32 if fore and i==1 else X
            centre=t if i<2 else b+1
            if fore and i==2:
                opening,centre=axis,scuttle
            for m,n,l,r in panels(a,b,-w,w,opening,centre):
                wing.piece(m,n,l,r,-.085,.085,'deck')
            for j in [-w,w]:wing.side(j,a,b)
            wing.end(a,-w,w)
            # The aft end of the E landing meets the fitted upper A panel.
            # Leave the existing D deck division for separate registration.
            breadth=half if split else w
            wing.end(b,-breadth,breadth)
            lifts.append([name+' '+wing.d,k,hi,x,s,u])
            lead=-.69 if fore and i>=1 else U
            if fore and i==2:
                # Walk forward around the new scuttle. Crossing its rim
                # directly from the F ladder would leave the visitor unsupported.
                paths.append([[x,s,k],[x,turn,k],[port,turn,k],[port,scuttle,k]])
            else:
                paths.append([[x,s,k],[lead,s,k],[lead,t,k]])
            ladder(q,nav,box,k,hi,x,s,u)
    # Preserve the order of all prior shortcuts and ladder records.
    lifts.append(['Forepeak D','U','L',ENDS['L'][0],ENDS['L'][2][0],ENDS['L'][1]])

    # The first seven records keep their indices. A short dry inspection
    # landing on the Orlop flat now opens forward into the store.
    k='Peak'
    a,b=-28.22,upper
    def storebox(section,*args):
        assert section=='shell'
        box('peak526',*args)
    store=Wing((q,nav,storebox,batches,deck,face),k,1,q.levels['g']-q.levels[k]-.085)
    from store628 import survey
    survey(nav)
    store.piece(a,b,-span,span,-.085,.085,'deck')
    lifts.append(['Forepeak Orlop',k,'g',axis,scuttle,port])
    paths.append([[axis,scuttle,k],[axis,turn,k],[.82,turn,k],[.82,scuttle,k]])
    ladder(q,nav,storebox,k,'g',axis,scuttle,port)

def ladder(q,nav,box,k,hi,x,s,u):
    nav['obstacles'].append([hi,s-.47,s+.47,x-.47,x+.47])
    z=q.levels[k]
    rise=q.levels[hi]-z
    back=x+(.36 if x>u else -.36)
    # 628. Bound the 90 mm rungs as well as the narrower stringers.
    reach=.046 if k=='Peak' else .03
    nav['obstacles'].append([k,s-.41,s+.41,back-reach,back+reach])
    for j in [-.365,.365]:
        box('shell','iron',back,s+j,z,.055,.052,rise+.89)
        box('shell','iron',x,s+j,z+rise+.83,.74,.046,.046)
    count=ceil(rise/.29)
    for j in range(1,count+1):
        box('shell','iron',back,s,z+j*rise/count-.04,.09,.73,.04)
