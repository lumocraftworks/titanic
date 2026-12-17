"""Read's windlass controls, cable compressors and securing arrangements."""
from math import cos,sin,tau
from fittings import Parts

def wheel(p,x,y,h,r):
    p.pipe('iron',[(x+r*cos(i*tau/24),y+r*sin(i*tau/24),h)
                   for i in range(25)],.017,True)
    p.rod('iron',(x,y,h-.042),(x,y,h+.028),.055,True,12)
    for i in range(6):
        u,v=x+r*cos(i*tau/6),y+r*sin(i*tau/6)
        p.rod('iron',(x,y,h),(u,v,h),.015,True)
        p.rod('port',(u,v,h+.012),(u,v,h+.021),.013,True,8)

def controls(d,side,deck,nav):
    # Clutch wheel over the dog housing. The brake controller is by No. 1.
    clutch=Parts(d.batches,'Detail.Dog99','bow',d.origin)
    wheel(clutch,0,0,1.081,.307)
    for j in [-1,1]:
        clutch.box('port',j*.232,0,.936,.159,.096,.052,True)
        clutch.rod('iron',(j*.164,0,.96),(j*.304,0,.96),.041,True)
    X=side*1.07
    Y=17.04
    p=Parts(d.batches,'Detail.NapierBrake','bow',(X,-Y,deck(X,-Y,'B')))
    p.box('iron',0,0,-.038,.48,.426,.112,True)
    p.box('port',0,0,.074,.39,.28,.49,True)
    p.box('iron',0,0,.56,.42,.32,.071,True)
    for x in [-.154,.154]:
        for y in [-.126,.126]:
            p.rod('port',(x,y,.628),(x,y,.657),.023,True,6)
    p.rod('iron',(0,0,.63),(0,0,.832),.046,True,12)
    wheel(p,0,0,.823,.187)
    p.girder('iron',(0,0,.67),(.12,-.074,.67),.022,.015,True)
    # Jointed link meets the aft edge of the windlass bed.
    dz=d.origin.z-p.origin.z
    p.rod('port',(0,.14,.244),(0,3.46,.244+dz),.034,True,12)
    for y,z in [(.3,.244),(3.075,.244+dz)]:
        p.rod('iron',(0,y-.094,z),(0,y+.094,z),.063,True,12)
        p.rod('port',(-.078,y,z),(.078,y,z),.025,True)
    p.girder('iron',(0,3.46,.244+dz),(side*.23,3.94,.27+dz),.072,.079,True)
    nav['obstacles'].extend([['W',-17.26,-16.82,X-.24,X+.24],
                             ['W',-20.57,-19.42,X-.067,X+.067],
                             ['W',-17.61,-17.25,X-.067,X+.067]])
    # Only the straight reach between the two joints is low enough.
    nav.setdefault('stepOvers',[]).append([X,18.515,.905,.067,.35])

def compressor(batches,side,lead,t,nav):
    X,Y,Z=lead(t)
    p=Parts(batches,'Compressor99','bow',(X,-Y,Z),(1,-side*.65/10.31))
    # Raised horizontal link. Leave its vertical neighbours a central slot.
    p.box('iron',0,0,-.42,.686,.945,.119,True)
    for j in [-1,1]:
        u=j*.245
        p.box('port',u,0,-.308,.102,.884,.235,True)
        for y in [-.391,.391]:
            p.rod('iron',(u,y,-.079),(u,y,-.031),.036,True,6)
        p.box('iron',j*.171,.173,-.119,.055,.16,.251,True)
        p.box('iron',j*.17,.172,.104,.066,.178,.045,True)
        p.rod('iron',(j*.051,0,-.199),(j*.131,0,-.199),.112,True,16)
        p.girder('iron',(j*.091,-.284,-.155),(j*.091,.21,-.069),.071,.048,True)
    p.rod('port',(-.31,0,-.208),(.414,0,-.208),.041,True,12)
    p.rod('port',(-.245,.174,.094),(.246,.174,.094),.024,True)
    p.box('iron',0,.171,.146,.389,.115,.026,True)
    u=side*.36
    p.rod('iron',(u-.046,0,-.208),(u+.046,0,-.208),.126,True,20)
    p.rod('port',(u,.15,-.31),(u,.15,.307),.032,True)
    p.box('iron',u,.15,-.32,.111,.125,.05,True)
    p.girder('iron',(u,.15,.084),(side*.175,.15,.107),.04,.054,True)
    p.pipe('buff',[(u+.042*cos(a),.15+.042*sin(a),-.295+i*.19/96)
                   for i in range(97) for a in [tau*i/16]],.011,True,6)
    wheel(p,u,.15,.318,.146)
    nav['obstacles'].append(['W',-Y-.49,-Y+.49,*sorted([X-side*.345,X+side*.523])])
    # Inboard strop, open tensioning frame and hook at the hawse end.
    def at(y,h=-.203):
        return (X-side*.318+.064*side*y,Y+y,lead(t+y)[2]+h)
    sl=Parts(batches,'Strop99','bow',(0,0,0))
    sl.rod('iron',at(.05,-.49),at(.05,-.19),.067,True)
    sl.rod('port',at(.05),at(.71),.027,True)
    for j in [-1,1]:
        sl.pipe('iron',[at(.63),at(.69,-.203+j*.062),at(1.09,-.203+j*.062),at(1.15)],.018,True)
    sl.rod('port',at(1.06),at(1.41),.025,True)
    for i in range(8):
        sl.pipe('iron',[(x+(.043*cos(a) if i%2 else 0),y,z+(0 if i%2 else .043*cos(a)))
                        for j in range(17) for a in [tau*j/16]
                        for x,y,z in [at(1.46+i*.131+.089*sin(a),-.176+.016*i)]],.019,True,6)
    sl.pipe('iron',[at(2.43,-.06),lead(t+2.56),lead(t+2.67)],.026,True)

def clamps(a):
    # Upper shank, throat, starboard arm. No port arm clamp.
    p=Parts(a.batches,'Clamp99','bow',a.origin)
    for x,y,z,w in [(0,1.79,.424,.216),(0,-.47,.372,.211),(.856,-.643,.434,.201)]:
        p.box('iron',x,y,z-.033,2*w+.084,.112,.066,True)
        for side in [-1,1]:
            u=x+w*side
            p.rod('port',(u,y,-.057),(u,y,z+.084),.031,True)
            p.rod('iron',(u,y,z+.031),(u,y,z+.071),.051,True,6)
            p.box('iron',u,y,-.073,.154,.162,.065,True)
