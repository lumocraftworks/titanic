"""Partial cargo inspection spaces. Fitted ribs follow the control waterlines.
Stations and elevations use fixed ship coordinates rather than promenade sheer.
"""
from math import ceil
from fittings import Parts
from skin import zone
from loft import Curve,ROWS

def build(ctx):
    q,nav,box,batches,deck,face=ctx
    nav['cargo37']=[]
    # no, floor, fore and aft working limits, half centre exclusion,
    # underside above walking surface, lower hatch estimate, inspection track
    for no,k,a,b,inner,H,u,v,offset,r,lane in q.cargo37:
        z=q.levels[k]
        def breadth(s,h):
            return Curve([(t,f(s) if start<s<end else 0) for t,start,end,f in ROWS])(z+h-q.keel)-.28
        t=Parts(batches,'Hold'+str(no),zone((a+b)/2),(0,0,z))
        def wall(points,m='chalk'):
            t.add(m,[(x,-s,h) for x,s,h in points],[(0,1,2,3)])
        def beam(A,B,w,h,m='iron'):
            t.girder(m,(A[0],-A[1],A[2]),(B[0],-B[1],B[2]),w,h,True)
        nav['cargo37'].append([no,k,a,b,inner,H,u,v,offset,r])
        n=ceil((b-a)/1.8288)
        frames=[a+(b-a)*j/n for j in range(n+1)]
        stations=sorted(set(frames+[u,v]))
        for hand in (-1,1):
            def pt(x,s,h):return hand*x,s,h
            def side(s,h):return pt(breadth(s,h),s,h)
            for U,V in zip(stations,stations[1:]):
                minwidth=min(breadth(U,0),breadth(V,0))
                assert minwidth>lane+.35,(no,U,minwidth)
                L=inner+.30 if inner else -.005
                nav['areas'].append([k,U,V,*sorted([hand*L,hand*(minwidth-.27)])])
                wall([pt(inner,U,0),side(U,0),side(V,0),pt(inner,V,0)],'deck')
                # Horizontal hatch cover study, distinguished by an inset and rim.
                wall([pt(inner,U,H),side(U,H),side(V,H),pt(inner,V,H)])
                for h,j in [(0,H*.47),(H*.47,H)]:
                    wall([side(U,h),side(V,h),side(V,j),side(U,j)])
                if inner:
                    h=q.crew37['height'] if k=='Cargo' else 0
                    wall([pt(inner,U,h),pt(inner,V,h),pt(inner,V,H),pt(inner,U,H)])
            for S in [a,b]:
                wall([pt(inner,S,0),side(S,0),side(S,H),pt(inner,S,H)])
            for S in frames:
                for h,j in [(0,H*.47),(H*.47,H)]:
                    beam(side(S,h),side(S,j),.086,.12)
                if not u<S<v:
                    beam(pt(inner,S,H-.095),side(S,H-.095),.105,.17)
                    beam(pt(inner,S,H-.197),side(S,H-.197),.16,.028)
                X=breadth(S,H-.12)
                beam(pt(X-.83,S,H-.22),pt(breadth(S,H-1),S,H-1),.081,.12)
            for U,V in zip(frames,frames[1:]):
                h=H*.47
                beam(side(U,h),side(V,h),.095,.127)
            if offset or hand==1:
                x=offset*hand
                t.box('deck',x,-(u+v)/2,H-.042,2*r,v-u,.036,True)
                for d in [-1,1]:
                    t.box('iron',x+d*r,-(u+v)/2,H-.18,.081,v-u,.18,True)
                for S in [u,v]:t.box('iron',x,-S,H-.18,2*r,.09,.18,True)
                for j in range(1,7):t.box('iron',x,-u-(v-u)*j/7,H-.064,2*r,.029,.025,True)
            nav['lowerPaths'].append([[hand*lane,S,k] for S in [a+.54,(a+b)/2,b-.54]])
        if not inner:nav['lowerPaths'].append([[-lane,a+.54,k],[lane,a+.54,k]])
        for edge in [a,b]:nav['obstacles'].append([k,edge-.02,edge+.02,-15,15])
    equipment(ctx)

def equipment(ctx):
    q,nav,box,batches,deck,face=ctx
    # Only use outboard wall space. Keep the door swing and route clear.
    for hand in [-1,1]:
        def part(name,x,s,k):
            return Parts(batches,name,zone(s),(hand*x,s,deck(x,s,k)))
        # Racked baggage, with separate boards, feet, bands and handles.
        for s in [7.72,9.38]:
            t=part('Baggage',7.94,s,'g')
            nav['obstacles'].append(['g',s-.73,s+.73,*sorted([hand*7.45,hand*8.43])])
            for j in range(3):
                z=.1+.63*j
                t.box('deck',0,0,z,.94,1.47,.05,True)
                t.box('port',0,0,z+.05,.67,1.12,.38,True)
                t.box('deck',0,0,z+.43,.69,1.14,.05,True)
                for sign in [-1,1]:
                    t.box('iron',0,.38*sign,z+.05,.711,.041,.448,True)
                    t.box('buff',sign*.35,0,z+.29,.046,.19,.037,True)
            for dx in [-.44,.44]:
                for dy in [-.7,.7]:t.rod('iron',(dx,dy,0),(dx,dy,1.93),.029,True)
        for s in [132.1,133.63,137.57,139.09]:
            t=part('Workshop',12.98,s,'i')
            nav['obstacles'].append(['i',s-.73,s+.73,*sorted([hand*12.55,hand*13.38])])
            if hand<0:
                # Oil tanks along the outboard side in the comparative section.
                t.rod('iron',(0,0,.12),(0,0,1.59),.358,True,24)
                for h in [.14,.86,1.54]:t.rod('port',(0,0,h),(0,0,h+.058),.372,True,24)
                t.pipe('iron',[(0,0,1.59),(0,0,1.88),(.25,0,1.88)],.045,True)
                t.box('iron',0,0,0,.75,.82,.13,True)
            else:
                t.box('deck',0,0,.84,.76,1.45,.079,True)
                t.box('port',0,0,.18,.69,1.39,.047,True)
                for dx in [-.297,.297]:
                    for dy in [-.62,.62]:t.box('iron',dx,dy,0,.055,.055,.84,True)
                t.rod('iron',(-.16,.43,.92),(-.16,.43,1),.119,True,16)
                for dx in [-.3,-.12]:t.box('iron',dx,.43,.992,.055,.16,.122,True)
                t.rod('buff',(-.35,.43,1.02),(-.07,.43,1.02),.022,True)
