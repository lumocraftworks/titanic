"""Firing faces only. Nominal furnace bore and comparative fit in sprint92."""
from math import sin,cos,pi
from fittings import Parts
from skin import zone
from gauges96 import instruments


def front(q,batches,x,mid,v,receiver):
    # Face the fireman, reversing the local horizontal axis at the far end.
    sign=1 if v>0 else -1
    def face(name):
        return Parts(batches,name,zone(mid),(x,mid-v,q.levels['ER']),(sign,0))
    instruments(face,receiver)
    d=face('Furnace92')
    bore=45*.0254/2
    for u in (-1.27,0,1.27):
        # Form the circular seat, without the previous ring of bolt heads.
        d.rod('port',(u,0,.82),(u,.134,.82),bore+.035,True,24)
        d.rod('iron',(u,.134,.82),(u,.153,.82),bore,True,24)
        # Separate upper fire and lower ashpit doors with a horizontal sill.
        d.box('port',u,.165,.798,1.081,.036,.044,True)
        for hand in [-1,1]:
            ring=[(u+.512*cos(j*pi/12),.82+hand*(.032+.475*sin(j*pi/12)))
                  for j in range(13)]
            if hand<0:ring.reverse()
            d.sweep('port',[[(X,y,H) for X,H in ring] for y in [.178,.152]],True)
            h=.82+hand*.217
            d.box('iron',u-.386,.192,h-.041,.247,.034,.082,True)
            d.rod('iron',(u-.483,.187,h-.091),(u-.483,.187,h+.091),.033,True)
            # Separate folding pulls within the existing 240 mm allowance.
            for dx in [.184,.334]:
                d.box('iron',u+dx,.202,h-.013,.026,.052,.026,True)
            d.box('buff',u+.259,.223,h-.015,.18,.029,.03,True)
            for k in [-1,0,1]:
                d.box('iron',u-.046,.181,h+k*.062-.014,.237,.012,.028,True)

    # Enclose the exposed tube ends with a shoulder returning to the uptake.
    d=face('Smokebox92')
    def course(z,r,back,fwd):
        return [(-r,back,z),(r,back,z),(r,fwd,z),(-r,fwd,z)]
    d.sweep('iron',[course(1.59,1.808,-.066,.094),course(1.83,1.808,-.066,.158),
                    course(3.10,1.693,-.18,.158),course(3.66,1.408,-abs(v)*.35,.067),
                    course(4.19,1.34,-abs(v)*.35,-abs(v)*.35+.577)],True)
    for k in [-1,0,1]:
        u=k*1.097
        d.box('port',u,.17,1.878,1.063,.034,1.157,True)
        for h in [2.04,2.865]:
            d.box('iron',u-.419,.196,h-.037,.251,.027,.074,True)
            d.rod('iron',(u-.513,.192,h-.083),(u-.513,.192,h+.083),.026,True)
            d.box('iron',u+.474,.202,h-.03,.164,.034,.06,True)
