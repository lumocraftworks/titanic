"""Three fixed screws. See docs/sprint09.md for measured and trial inputs."""
from math import cos,sin,atan2,tau,pi
from fittings import Parts

def propulsion(q,batches):
    for sign in [-1,0,1]:
        station,offset,rise,diameter,pitch,area,hand=q.screws['wing' if sign else 'centre']
        if sign:hand*=sign
        radius=diameter*.3048/2
        d=Parts(batches,'Screw.'+{-1:'P',0:'C',1:'S'}[sign],'stern',(sign*offset,station,q.keel+rise))
        hub=.235*radius
        # Axial distance positive forwards, with a conical after cap.
        d.rod('red',(0,station-(210 if sign else 217)+.04,0),(0,.68,0),hub*.91,n=32)
        d.sweep('buff',[[(r*hub*cos(tau*i/32),y,r*hub*sin(tau*i/32)) for i in range(32)]
                       for y,r in [(-1.8,.04),(-.78,.89),(-.66,1),(.68,1),(.82,.91)]])
        # Scale developed chord integral to one third of the reported blade area.
        table=[(.19,.46),(.25,.53),(.35,.71),(.50,.9),(.65,1),(.78,.94),
               (.88,.78),(.95,.54),(.985,.31),(.998,.12),(1,.012)]
        integral=sum((b-a)*(u+v)*.5 for (a,u),(b,v) in zip(table,table[1:]))
        scale=area*.3048**2/(3*radius*integral)
        for j in range(3):
            phase=tau*j/3
            rows=[]
            for f,c in table:
                r=f*radius
                beta=atan2(pitch*.3048,tau*r)
                row=[]
                for i in range(20):
                    a=i*tau/20
                    chord=.5*scale*c*cos(a)
                    thick=(.012+.118*(1-f))*sin(a)*(1-.24*cos(a))
                    angle=phase+hand*(.16*f*f+(chord*cos(beta)-thick*sin(beta))/r)
                    y=chord*sin(beta)+thick*cos(beta)-.185*f
                    row.append((r*sin(angle),y,r*cos(angle)))
                rows.append(row)
            d.sweep('buff',rows)
            if sign:
                for k in range(8):
                    a=phase+.32*cos(k*pi/4)
                    def bolt(r):return (r*sin(a),.44*sin(k*pi/4),r*cos(a))
                    d.rod('iron',bolt(hub*.97),bolt(hub+.077),.055,True,6)
    # Four bands read off the side elevation. Keep the pin axes concentric.
    d=Parts(batches,'Gudgeons','stern',(0,221.14,q.keel))
    for h in q.rudderBands:
        d.rod('red',(0,0,h-.43),(0,0,h+.43),.404,n=20)
        for j in [-1,1]:
            d.box('red',j*.208,-.57,h-.32,.115,1.17,.64)
            for k in range(3):
                d.rod('red',(j*.24,-.45-.27*k,h),(j*.3,-.45-.27*k,h),.058,True,6)
