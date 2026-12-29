"""Reserve bunker entrances by bulkhead D. Wilding, Exhibit 4-a and Plate V.
The two forward doors are ordinary hinged leaves, separate from the centre lift.
"""
from doors29 import leaves, record
from fittings import Parts

BOX=2.48
AXIS=1.74
HALF=.52
HEIGHT=2.03
SEAM=21.82

def end(wall,pt,side,s,h,j,inner):
    # Cut the existing Hold3 end lining, following its sloping outer panel.
    if h>=HEIGHT:
        wall([pt(inner,s,h),side(s,h),side(s,j),pt(inner,s,j)])
    else:
        A,B=AXIS-HALF,AXIS+HALF
        top=min(j,HEIGHT)
        wall([pt(inner,s,h),pt(A,s,h),pt(A,s,top),pt(inner,s,top)])
        # Interpolate along the existing chord to keep its shared outer edge.
        def hull(z):
            x=abs(side(s,h)[0])+(abs(side(s,j)[0])-abs(side(s,h)[0]))*(z-h)/(j-h)
            return pt(x,s,z)
        wall([pt(B,s,h),side(s,h),hull(top),pt(B,s,top)])
        if j>HEIGHT:
            wall([pt(inner,s,HEIGHT),hull(HEIGHT),side(s,j),pt(inner,s,j)])


def box_front(q,nav,batches,a,b,inner,H):
    # Do not disturb the pipe tunnel's side casing, centreline lifts or guides.
    assert a==q.crew37['end'] and q.levels['Pipe']==q.levels['Cargo']
    no,k,_,limit,_,_,*_=q.cargo37[2]
    assert no==3 and k=='Cargo' and SEAM<limit<a
    t=Parts(batches,'ReserveFrame521','bridge',(0,0,q.levels['Pipe']))
    # Close the two existing lift recesses over the 4.00 m swept plates.
    # The aft cheek clears the 63.5 mm projecting bar by another 36.5 mm.
    for station in (a,b):
        t.box('iron',0,-station,4.09,2*inner,.36,.04)
        t.box('iron',0,-station-.125,H,2*inner,.05,4.09-H)
        for sign in (-1,1):
            t.box('iron',sign*(inner-.02),-station,H,.04,.20,4.09-H)
    t.box('iron',0,-a+.19,H,2*inner,.02,.07)
    nav['reserve521']=[]
    for hand in (-1,1):
        def bounds(l,r):return sorted((hand*l,hand*r))
        def slab(l,r,u,v,z,h,m='chalk'):
            t.box(m,hand*(l+r)/2,-(u+v)/2,z,r-l,v-u,h)
        # Between both gates the old narrow floor remains in the middle.
        slab(inner,BOX,a,b,-.08,.08,'deck')
        slab(inner,BOX,a,b,H,.07,'iron')
        l,r=AXIS-HALF,AXIS+HALF
        slab(l,r,limit,a,-.08,.08,'deck')
        slab(l,r,limit,a,HEIGHT,H-HEIGHT)
        for left,right in [(inner,l),(r,BOX)]:
            slab(left,right,limit,a+.04,0,H)
            nav['obstacles'].append(['Pipe',limit,a+.04,*bounds(left,right)])
        # The two rebates are forward of the moving straps. Clear width .89 m.
        for side in (-1,1):
            c=AXIS+side*.4825
            slab(c-.0375,c+.0375,a-.09,a-.065,0,1.99,'iron')
        slab(AXIS-.445,AXIS+.445,a-.09,a-.065,1.935,.095,'iron')
        # Narrow the navigable throat at both jambs.
        for left,right in [(0,AXIS-.49),(AXIS+.49,15)]:
            nav['obstacles'].append(['Cargo',limit-.02,limit+.02,*bounds(left,right)])
        nav['areas'].append(['Pipe',SEAM-.03,a+.36,*bounds(AXIS-.28,AXIS+.28)])
        x=hand*AXIS
        path=[[0,(a+b)/2,'Pipe'],[x,(a+b)/2,'Pipe'],[x,21.30,k],[hand*1.63,20.91,k],[hand*1.63,9.14,k]]
        nav['reserve521'].append(path)



def doors(q,nav,batches):
    # Append after study 520 so earlier feedback IDs remain stable.
    nav['lowerPaths'].extend(nav['reserve521'])
    for j,side,link in [(-1,'port','X1858'),(1,'starboard','X1859')]:
        x,s=j*AXIS,q.crew37['end']
        d=Parts(batches,'Reserve521','bridge',(x,s,q.levels['Pipe']),(-j,0))
        record(d,.94,1.96,'No. 3 reserve coal · '+side,'public')
        leaves[-1].update(level='Pipe',across='Cargo',turn=j,gate521=link)
        nav['leaves'].append(leaves[-1])
        # Fit the pull and straps to both faces, hinged away from the tunnel.
        d.box('port',0,0,.012,.94,.052,1.948,True)
        for sign in (-1,1):
            for h in (.18,1.73):
                d.box('iron',0,sign*.034,h,.91,.026,.082,True)
                for x in (-.39,0,.39):
                    d.rod('iron',(x,sign*.047,h+.041),(x,sign*.053,h+.041),.016,True)
            d.rod('buff',(.33,0,.97),(.33,sign*.1,.97),.026,True)
            d.rod('buff',(.33,sign*.1,.97),(.18,sign*.1,.97),.025,True)
