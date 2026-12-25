"""Starboard opening by the racquets stair and forward uptake. Study 369."""
from forward299 import CROSS, STBD, HALF, height
from rooms326 import ROOMS

NAME='Starboard recess · use unknown'
STATION=27.40
A=CROSS[1]
B=next(r[4] for r in ROOMS if r[0]=='D-43')
L,R=3.02,STBD[0]
# D plate, centre line to the breaks between the broad and narrow shafts.
WEBS=(-1.82,0,1.82)

def build(nav,area,block,base,top,floor,cover):
    from core363 import GAP
    nav['rooms369']=[(NAME,A,B,L,R)]
    nav['starts369']=[('RETURN369',NAME,4.22,STATION,1.5708)]
    nav['routes369']=[[(6.05,26.38,'d'),(6.05,STATION,'d'),(4.22,STATION,'d'),(4.22,28.25,'d')]]
    # Gentlemen's WC supplies the inboard face, D-43 the aft partition.
    area('d',A,B,L,R)
    floor(L,R,A,B)
    cover(L,R,A,B)
    block('chalk',R-HALF,R+HALF,STATION-GAP/2,STATION+GAP/2,lambda s:base(s)+2.04,top)

def outfit(q,nav,batches,deck):
    from fittings import Parts
    from core363 import GAP
    from math import cos,sin,tau
    def z(x,s):return deck(x,s,'d')+height(q,s)-q.levels['d']
    jamb=Parts(batches,'Recess369','bridge',(0,0,0))
    # Carry the skirting around the three returns. Stop before both jambs.
    for h,w,H in [(0,.023,.115),(.115,.032,.014)]:
        for x,u,v in [(L+.05,A+.04,B-.04),(R-.05,A+.04,STATION-GAP/2-.015),
                      (R-.05,STATION+GAP/2+.015,B-.04)]:
            jamb.girder('deck',(x,-u,z(x,u)+h+H/2),(x,-v,z(x,v)+h+H/2),w,H,True)
        for s in (A+.05,B-.05):
            jamb.girder('deck',*((x,-s,z(x,s)+h+H/2) for x in (L+.06,R-.06)),w,H,True)

    # The boiler casing is wider than the shell. Use the existing funnel's
    # 1:6 axis and published ellipse as an adjustable fit inside the casing.
    # No through-deck opening or passage is created by this internal section.
    shell=Parts(batches,'Uptake369','bridge',(0,0,0))
    axis=q.funnels[0]
    datum=deck(0,axis,'d')-q.levels['d']+8.25
    low=z(0,axis)+.065
    high=deck(0,axis,'C')-.25
    rx,rs=19*.3048/2,24.5*.3048/2*(1+1/36)**.5
    def loop(h,f):
        return [((rx+f)*cos(i*tau/32),-(axis+(h-datum)/6)+(rs+f)*sin(i*tau/32),h) for i in range(32)]
    def band(one,two):
        shell.add('iron',one+two,[(i,(i+1)%32,32+(i+1)%32,32+i) for i in range(32)],True)
    band(loop(low,0),loop(high,0))
    for h in (low+.08,(low+high)/2,high-.08):
        band(loop(h-.025,.014),loop(h+.025,.014))
        band(loop(h-.025,0),loop(h-.025,.014))
        band(loop(h+.025,.014),loop(h+.025,0))
    nav['uptake369']=[low,high,axis,datum,rx,rs,list(WEBS)]
    # Stiffening frames for the four cells at either end of the casing.
    # Dimensions estimated. No fan motors located on the D level.
    frames=Parts(batches,'Trunks369','bridge',(0,0,0))
    a,b,c,d=nav['trunks363']
    cuts=(-3.04,*WEBS,3.02)
    for u,v in ((a,b),(c,d)):
        for l,r in zip(cuts,cuts[1:]):
            for h in (low+.14,high-.14):
                for x in (l+.066,r-.066):
                    frames.box('iron',x,-(u+v)/2,h,.052,v-u-.08,.066,True)
                for s in (u+.066,v-.066):
                    frames.box('iron',(l+r)/2,-s,h,r-l-.184,.052,.066,True)
