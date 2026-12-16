"""Small rounded profiles. Local u,v coordinates in metres, z above finished floor."""
from math import cos,sin,pi,tau
from fittings import Parts

def turn(t,material,u,v,profile,n=24):
    t.sweep(material,[[(u+r*cos(j*tau/n),v+r*sin(j*tau/n),z) for j in range(n)]
                      for z,r in profile],True)

def seat(t,m,u,v,z,w,d,h,r=.052,edge=.009):
    def ring(dz,inset):
        return [(u+sx*(w/2-r)+(r-inset)*cos(a),v+sy*(d/2-r)+(r-inset)*sin(a),z+dz)
                for j,(sx,sy) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)])
                for a in [(j+i/4)*pi/2 for i in range(5)]]
    t.sweep(m,[ring(0,edge),ring(edge,0),ring(h-edge,0),ring(h,edge)],True)

def lamp_room(q,nav,box):
    a,l,r,x,w=q.lamp
    z=q.levels['L']
    nav['areas'].append(['L',a+.24,0,l+.25,r-.27])
    box('shell','deck',(l+r)/2,a/2,z-.11,r-l,-a,.11)
    box('shell','chalk',(l+r)/2,a,z,r-l,.08,-z)
    box('shell','chalk',l,a/2,z,.08,-a,-z)
    nav['obstacles'].extend([['L',a,a+.55,l,r],['L',a,0,l,l+.5],['L',a,0,r-.045,r+.045]])
    nav['lampShelves']=[a+.3,l+.27]

def stock(q,batches,deck):
    a,l,r,x,w=q.lamp
    for cx,s,axis,length in [((l+r)/2,a+.3,(-1,0),r-l-.23),(l+.27,(a+.56)/2,(0,1),-a-.7)]:
        t=Parts(batches,'LampRack','well',(cx,s,deck(cx,s,'L')),axis)
        for u in [-length/2+.036,0,length/2-.036]:
            for v in [-.19,.19]:t.box('deck',u,v,0,.058,.054,2.26,True)
        for z in [.11,.82,1.53,2.24]:
            seat(t,'deck',0,0,z,length,.465,.042,.028,.006)
            t.rod('buff',(-length/2,.22,z+.124),(length/2,.22,z+.124),.011,True)
        for i in range(3):
            for j in [-1,1]:
                for k in range(1,4 if length>2 else 2):
                    u=j*(k-.5)*length/(6 if length>2 else 2)
                    z=.152+.71*i
                    def lathe(m,*pairs):turn(t,m,u,0,[(z+h,r) for h,r in pairs],16)
                    lathe('buff',(0,.132),(.015,.143),(.049,.143),(.069,.113),(.105,.104))
                    lathe('chalk',(.105,.094),(.133,.11),(.259,.11),(.304,.082))
                    lathe('iron',(.301,.125),(.323,.135),(.35,.115),(.41,.067),(.46,.067),(.47,.083))
                    for du in [-.116,.116]:
                        t.rod('buff',(u+du,0,z+.063),(u+du,0,z+.31),.011,True)
                    t.pipe('iron',[(u+.117*cos(k*pi/12),0,z+.327+.265*sin(k*pi/12)) for k in range(13)],.008,True)
