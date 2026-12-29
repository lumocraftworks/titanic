"""D Deck third-class medical rooms. Plate IV and the plan reproduced in
The Bonds of Service, p. 13. All fitting profiles and clearances estimated.
"""
from fittings import Parts
from joinery import door
from doors29 import leaves
from math import cos,sin,tau

# Centre door between the two rooms. Opens to starboard into surgery.
CENTRE=200.52
ROUGH=.84
WAIT='Third-class waiting room'
SURGERY='Third-class surgery'

def partition(bulk,panel,rear,t,w,h,z):
    for edge in (-w,w):bulk('V',edge,rear,t,.074)
    a,b=CENTRE-ROUGH/2,CENTRE+ROUGH/2
    bulk('V',0,rear,a,.074)
    bulk('V',0,b,t,.074)
    panel(0,a,b,.074,z+2.12,h-2.12)

def interior(q,nav,batches,deck):
    # Append only the new assembly. Keep both published hall IDs.
    base=deck(0,CENTRE,'V')
    door(Parts(batches,'AfterAccess','stern',(0,CENTRE,base),(0,-1)),ROUGH-.06,2.04)
    leaves[-1].update(kind='public',label='Waiting room to surgery',level='V',turn=-1,gate608='X1872')
    nav['leaves'].append(leaves[-1])
    items=nav['medical608']=[]
    def part(name,x,s,w,l):
        items.append([name,x,s,w,l])
        nav['obstacles'].append(['V',s-l/2,s+l/2,x-w/2,x+w/2])
        return Parts(batches,'Medical608','stern',(x,s,deck(x,s,'V')))
    def box(p,m,x,s,z,w,l,h):
        p.box(m,x,-s,z,w,l,h,True)
    # L bench on the two outside walls, leaving the hall door free.
    for end,x,s,w,l in [(True,-1.10,199.287,2.004,.486),
                        (False,-2.401,200.30,.512,1.68)]:
        p=part('Waiting bench',x,s,w,l)
        for j in range(4):
            k=(j-1.5)/4
            if end:box(p,'deck',0,l*k,.428,w,l/4-.008,.035)
            else:box(p,'deck',w*k,0,.428,w/4-.008,l,.035)
        for j in (-1,1):
            for k in (-1,1):
                box(p,'deck',j*(w/2-.061),k*(l/2-.056),-.018,.058,.058,.446)
        if end:box(p,'deck',0,.196,.342,w,.034,.086)
        else:box(p,'deck',.19,0,.342,.034,l,.086)
    # Forward transverse examination couch. Keep the walking lane by
    # the centre door clear of the projected cabinet and basin.
    p=part('Couch',.838,199.308,1.50,.536)
    for j in (-1,1):
        for k in (-1,1):
            box(p,'deck',j*.68,k*.206,-.012,.063,.063,.630)
        box(p,'deck',0,j*.218,.496,1.40,.044,.116)
    box(p,'deck',0,0,.612,1.50,.536,.038)
    p.sweep('port',[[(a*x,b*y,h) for x,y in
                     ((1,.89),(.96,1),(-.96,1),(-1,.89),(-1,-.89),(-.96,-1),(.96,-1),(1,-.89))]
                    for a,b,h in ((.725,.25,.650),(.731,.256,.676),(.731,.256,.737),(.711,.236,.756))],True)
    # The reconstruction marks CB. Reserve the adjacent narrower part
    # together with it. Height, subdivisions and use remain uncertain.
    p=part('Cabinet',2.135,199.48,1.008,.90)
    box(p,'deck',0,0,-.018,.952,.848,.13)
    box(p,'deck',0,0,.112,.984,.874,.80)
    box(p,'chalk',0,0,.912,1.008,.90,.042)
    for x in (-.463,-.06,.463):box(p,'deck',x,.442,.15,.04,.016,.725)
    # Square fitting in the after starboard corner. A washbasin is
    # plausible. Do not treat its water supply or shape as documented.
    p=part('Possible basin',2.289,200.845,.553,.552)
    box(p,'deck',0,0,-.012,.513,.512,.795)
    box(p,'chalk',0,0,.783,.553,.552,.05)
    p.sweep('chalk',[[(r*cos(j*tau/16),r*sin(j*tau/16),z) for j in range(16)]
                      for r,z in ((.128,.833),(.197,.924),(.176,.924),(.078,.842))],True)
    p.pipe('buff',[(0,-.226,.833),(0,-.226,1.016),(0,-.121,1.016),(0,-.121,.986)],.014,True,6)

def jamb(fixed,leaf,w,h):
    # Move the actual hinge with the pin. The port leaf swings towards
    # its raised face, the starboard and centre leaves away from it.
    pivot=.105 if leaf['x']<0 else -.038
    if leaf['us']:leaf['hingeX']=leaf['x']+leaf['us']*pivot
    else:leaf['hingeStation']=leaf['s']-leaf['ux']*pivot
    fixed.box('iron',0,0,0,w+.06,.14,.008,True)
    for j in (-1,1):
        fixed.box('chalk',j*(w/2+.046),0,0,.046,.12,h+.024,True)
    fixed.box('chalk',0,0,h+.024,w+.138,.12,.070,True)
    return pivot
