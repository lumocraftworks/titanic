"""Sorting work at G Deck. Preserve the cases, clear passages and door travel."""
from math import tau,cos,sin
from fittings import Parts
from mail617 import R

# Two catalogued Sea Post facing slips from Titanic measure 5 × 3⅛ in.
SLIP=(.127,.079375)


def packet(d,u,v,z,h):
    # Layer edges, a facing slip and a single loop of twine. No identity
    # or text assigned to the illustrative bundles.
    for j in range(4):
        offset=.0015*(-1)**j
        d.box('chalk',u+offset,v-offset,z+(h-.001)*j/4,.158,.095,(h-.001)/4,True)
    d.box('chalk',u,v,z+h-.001,*SLIP,.001,True)
    # Close the tie against the underside. The lower run stays above the desk.
    low,high=z+.0018,z+h+.0015
    d.pipe('buff',[(u,v,low),(u,v-.049,low),(u,v-.049,high),(u,v,high),
                   (u,v+.049,high),(u,v+.049,low),(u,v,low)],.0017,True,6)


def liner(d,v):
    # Suspend inside the existing ellipse. Preserve the open mouth and
    # leave the middle hoop bare as a comparison. The stand and ties
    # represent a period practice. The fitted hoop is not a bag gauge.
    rings=[]
    for h,r,tuck in ((.087,.46,.11),(.139,.79,.08),(.32,.93,.07),(.64,.89,.065),(.86,1,.025),(.89,1,.0)):
        row=[]
        for i in range(24):
            a=tau*i/24
            g=r*R*(1+tuck*sin(5*a+v+h))
            row.append((g*cos(a),v+g*sin(a),h))
        rings.append(row)
    # Join the two faces at the lip and close both bottoms.
    rings.extend([[(x*.973,v+(y-v)*.973,h+.005*(h<.88)) for x,y,h in row] for row in reversed(rings[:])])
    d.sweep('deck',rings,True)
    for i in range(8):
        a=tau*i/8
        u,t=cos(a),sin(a)
        d.rod('iron',(u*(R-.012),v+t*(R-.012),.875),(u*(R+.009),v+t*(R+.009),.875),.010,True,8)
        d.pipe('buff',[(u*(R-.01),v+t*(R-.01),.875),(u*.268,v+.248*t,.92),
                       (u*.29,v+.27*t,.90),(u*(R+.006),v+t*(R+.006),.875)],.004,True,6)


def fit(w):
    z=lambda x,s:w.deck(x,s,'g')
    stand=Parts(w.batches,'OpenBag621','well',(7.98,14.10,z(7.98,14.10)))
    for v in (-.57,.57):liner(stand,v)
    # The large transverse case has a working lip on its after side.
    d=Parts(w.batches,'Letters621','bridge',(8.61,17.22,z(8.61,17.22)))
    for j,x in enumerate((-.89,-.46,0,.38,.98)):
        packet(d,x,-.230,.936,.042+.014*(j%3))
    for col,row in ((0,0),(2,1),(3,3),(4,0),(5,2),(7,3),(9,1),(11,2)):
        packet(d,(col-5.5)*.231,.11,.958+row*.174,.056)
    d=Parts(w.batches,'Letters621','well',(7.23,13.12,z(7.23,13.12)))
    for i in range(4):
        packet(d,-.07,-.44+.28*i,.903,.05+.008*i)
    w.nav['post621']=[
        [[x,s,'g'] for x,s in path] for path in [
            [(4.88,18.65),(6,18.65),(6,20),(7.74,20),(7.74,18.23),(8.61,18.23),
             (9.42,18.23),(9.42,20),(7.74,20)],
            [(8.61,18.23),(6.90,18.23),(6.90,16.14),(8.95,16.14),(8.95,14.67),
             (8.95,13.53)],
            [(4.88,18.65),(4.11,18.65),(4.11,12.70),(6.68,12.70)]]]
