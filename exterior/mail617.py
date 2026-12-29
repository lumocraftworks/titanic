"""No. 3 mail hold. Small working sample, not a complete cargo inventory."""
from math import cos,sin,pi,tau
from fittings import Parts

# Trial cut from a comparative 48 inch girth. Cloth is gathered at the
# neck. A 40 kg regulatory limit does not specify the amount of fill.
GIRTH=48*.0254
R=GIRTH/tau


def sack(t,i,side,registered):
    # Local negative Y is aft. Face the tag into the working lane.
    phase=i*2.39996
    H=.715+.028*sin(phase)
    rows=[]
    for z,r in [(0,.78),(.047,.93),(.18,1),(.39,.97),(.62,.99),
                (.78,.87),(.91,.62),(.98,.31),(1,.25),(1.09,.48)]:
        ring=[]
        for j in range(14):
            a=j*tau/14
            pleat=sin(5*a+phase+.3*z)
            scale=r*R*(1+(.145 if z>.89 else .044)*pleat+.02*sin(3*a+phase-z))
            x=scale*cos(a)+.009*sin(phase)*z*(1-z)
            y=scale*sin(a)+.011*sin(phase)*z
            h=z*H+(.011*pleat if z>1 else .006*pleat*sin(pi*z))
            ring.append((x,y,h))
        rows.append(ring)
    # Turn the lip inward before closing the tied throat, retaining the folds.
    rows.append([(x*.91,y*.91,h-.004) for x,y,h in rows[-1]])
    rows.append([(x*.48,y*.48,H+.009) for x,y,h in rows[-1]])
    t.sweep('deck',rows,True)
    # Fitted cinch and round seal, with a tied block label. No
    # despatch offices are attributed to these illustrative sacks.
    y=.011*sin(phase)
    t.rod('iron',(0,y,H-.009),(0,y,H+.008),.063,True,12)
    t.rod('port',(side*.061,y,H),(side*.074,y,H),.019,True,10)
    x=side*.202
    for d in [-1,1]:
        t.rod('iron',(side*.07,y,H),(x,y+d*.037,H-.022),.003,True,6)
    t.box('chalk',x,y,H-.145,.007,.104,.131,True)
    if registered:
        # Article XXIV §4. The F belongs on the label of the containing sack.
        x+=side*.0045
        t.box('iron',x,y-side*.023,H-.121,.002,.012,.085,True)
        for h,w in [(.048,.047),(.084,.033)]:
            t.box('iron',x,y+side*(w/2-.017),H-h,.002,w,.012,True)


def build(q,nav,batches):
    base=q.levels['Mail']
    bags=[]
    for x,first,n,side in [(8.34,15.94,12,-1),(5.70,16.18,5,1)]:
        for j in range(n):
            s=round(first+.46*j,3)
            i=len(bags)
            t=Parts(batches,'Mail617','bridge',(x,s,base))
            sack(t,i,side,i==3)
            bags.append([x,s])
        nav['obstacles'].append(['Mail',first-.22,s+.22,x-.22,x+.22])
    # Continue around the after end of the flight and use the existing
    # baggage-room leaf. No opening in the hatch or the specie-room wall.
    paths=[[[4.88,14.92,'Mail'],[6.90,14.92,'Mail'],[6.90,17.32,'Mail'],
            [6.90,19.94,'Mail'],[2.40,19.94,'Mail'],[2.40,17.32,'Mail'],
            [-4.02,17.32,'Baggage']],
           [[7.5,20.75,'Mail'],[6.90,20.75,'Mail'],[6.90,17.32,'Mail'],
            [6.32,17.32,'Mail'],[6.32,14.92,'Mail'],[4.88,14.92,'Mail']]]
    nav['mail617']=dict(paths=paths,bags=bags)
