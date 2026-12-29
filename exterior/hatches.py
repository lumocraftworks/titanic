"""Cargo openings. Read gives transverse and longitudinal dimensions in feet."""
from math import cos, sin, pi
from fittings import Parts

FT=.3048
H=2.5*FT
# width, length, transverse hatch beams, streaming section
SPEC=[(14,12,0,'bow'),(20,16.5,3,'well'),(20,12,2,'well'),
      (9,6.5,1,'after'),(18,12,2,'stern'),(18,10,1,'stern')]

def install_hatches(q,p,routes,batches,deck,box):
    for i,(w,l,count,sec) in enumerate(SPEC,1):
        a,b=w*FT/2,l*FT/2
        s=q.hatchStations[i-1]
        # No. 4 and 5 start against houses, No. 6 ends at the poop.
        s+=b if i in (4,5) else -b if i==6 else 0
        if i<=3:
            key=['B.No1','C.No2','C.Bunker'][i-1]
            p['hatches_y_width_length_height'][key]=[-s,2*a,2*b,H]
        for side in ([-1,1] if i==4 else [0]):
            x=side*(6.12+a)
            level='B' if i in (1,4) else 'W' if i<4 else 'C'
            if i>=4:routes['obstacles'].append([level,s-b,s+b,x-a,x+a])
            if side:
                routes['obstacles'].append(['C',s-b,s+b,x-a,x+a])
                box('shell','chalk',x,s,q.levels['C'],2*a,2*b,-q.levels['C']-.016)
                # Short inboard return against the galley stores hatch.
                box('shell','chalk',side*6.06,s,0,.12,2*b,2.74)
                routes['obstacles'].append(['B',s-b,s+b,side*6.06-.06,side*6.06+.06])
            origin=x,s,deck(x,s,level)
            d=Parts(batches,f'Hatch{i}',sec,origin)
            f=Parts(batches,f'Detail.Hatch{i}',sec,origin)
            def rim(z,extra):
                points=[]
                for j,(u,v) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]):
                    if (i in (4,5) and v==1) or (side and u==-side) or (i==6 and v==-1):
                        points.append((u*(a+extra),v*(b+extra),z))
                    else:
                        for k in range(7):
                            t=(j+k/6)*pi/2
                            points.append((u*(a-FT)+(FT+extra)*cos(t),
                                           v*(b-FT)+(FT+extra)*sin(t),z))
                return points
            if i==1:
                from hood580 import cover
                cover(d,f,a,b,H,deck,s)
                continue
            if i==2:
                from hatch546 import cover
                cover(d,f,a,b,H)
                continue
            d.sweep('iron',[rim(-.09,0),rim(H-.006,0)])
            d.sweep('port',[rim(H-.055,.035),rim(H,.035)],True)
            boards(d,f,a,b,count,i,side)

def boards(d,f,a,b,count,i,side):
    span=(2*b-.2)/(count+1)
    n=round((2*a-.24)/.26)
    pitch=(2*a-.24)/n
    for k in range(count+1):
        y=-b+.1+(k+.5)*span
        if k:d.box('iron',0,y-span/2,H,2*a-.24,.06,.073,True)
        for j in range(n):
            x=(j-(n-1)/2)*pitch
            if abs(x)<.53:
                for m in range(4):
                    d.box('deck',x+(m-1.5)*pitch/4,y,H,pitch/6,span-.07,.075,True)
                for m in range(-5,6):
                    f.box('deck',x,y+m*span/12,H+.025,pitch,.036,.048,True)
            else:d.box('deck',x,y,H,pitch-.009,span-.072,.076,True)
    if i in (2,3):
        d.box('iron',0,-b-.03,H-.115,2*a-.6,.065,.08,True)
    for sign in [-1,1]:
        for end,r in [(False,b),(True,a)]:
            if end and ((i==5 and sign==1) or (i==6 and sign==-1)):continue
            inverse=i==4 and (sign==1 if end else sign==-side)
            total=round((2*r-.7)/(.39 if i in (2,3) else .63))
            for j in range(total+1):
                t=(r-.35)*(2*j/total-1)
                def pos(delta,h):
                    u=sign*((b if end else a)+(-delta if inverse else delta))
                    return (t,u,h) if end else (u,t,h)
                z=H+.28 if inverse else H-.27
                if not inverse:
                    f.girder('port',pos(.083,H-.091),pos(.127,H-.032),.066,.067,True)
                    f.rod('iron',pos(.081,H-.073),pos(.15,H-.073),.016,True,6)
                f.girder('iron',pos(0,z),pos(.084,z+(-.18 if inverse else .18)),.053,.05,True)
        if i in (2,3):
            for x in [-a*.55,a*.55]:
                f.pipe('port',[(x+t,sign*(b+.055),H-.1+h) for t,h in
                       [(-.075,0),(-.075,.2),(0,.25),(.075,.2),(.075,0)]],.022,True)
