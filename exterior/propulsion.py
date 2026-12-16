"""Three fixed screws. See docs/sprint09.md for measured and trial inputs."""
from math import cos,sin,atan2,tau,pi
from fittings import Parts

class SteeringParts(Parts):
    """Continue the shell paint line through the exposed steering assembly."""
    def __init__(self,q,batches,name,origin):
        super().__init__(batches,name,'stern',origin)
        self.line=q.water-origin[2]

    def add(self,m,points,faces,near=False):
        # Clip crossing faces at the exact draft without capping the paint
        # boundary. Preserve the original winding and the fitting's LOD.
        lo=min(p[2] for p in points)
        hi=max(p[2] for p in points)
        if hi<=self.line or lo>=self.line:
            return super().add('red' if hi<=self.line else 'hull',points,faces,near)
        for face in faces:
            for paint,sign in [('red',-1),('hull',1)]:
                poly=[]
                a=points[face[-1]]
                for i in face:
                    b=points[i]
                    if (a[2]-self.line)*(b[2]-self.line)<0:
                        t=(self.line-a[2])/(b[2]-a[2])
                        poly.append(tuple(u+t*(v-u) for u,v in zip(a,b)))
                    if sign*(b[2]-self.line)>=0:
                        poly.append(b)
                    a=b
                if len(poly)>=3:
                    super().add(paint,poly,[range(len(poly))],near)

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
    # The stern frame wraps the turbine screw aperture. Use the solid
    # aperture scantling, with estimated radii at the heel and head.
    cfg=q.steering
    frame=SteeringParts(q,batches,'SternFrame',(0,cfg['axis'],q.keel))
    depth,beam=[inch*.0254 for inch in cfg['frameIn']]
    y=.32+depth/2
    outline=[(8.7,.35),(4.15,.35),(2.4,.40),(1.42,.52),(.88,.72),(y,1.12),
             (y,6.56),(1.02,6.92),(1.72,7.1),(2.74,7.19),(4.85,7.2)]
    rows=[]
    for i,(u,h) in enumerate(outline):
        a,z=outline[max(0,i-1)]
        b,H=outline[min(i+1,len(outline)-1)]
        k=.5*depth/((b-a)**2+(H-z)**2)**.5
        rows.append([(j*beam/2,u-f*(H-z)*k,h+f*(b-a)*k)
                     for j,f in [(-1,1),(1,1),(1,-1),(-1,-1)]])
    frame.sweep('red',rows)
    frame.box('red',0,y,6.5,beam,.4572,7.4)
    frame.rod('red',(0,0,.59),(0,0,.93),.32,n=24)
    frame.box('red',0,.34,.58,.37,.72,.29)
    # Six bearing stations on a common axis.

    d=SteeringParts(q,batches,'Gudgeons',(0,q.steering['axis'],q.keel))
    for h in q.rudderBands:
        d.box('red',0,.36,h-.225,.35,.76,.45)
        d.rod('red',(0,0,h-.31),(0,0,h+.31),.404,n=24)
        for j in [-1,1]:
            d.rod('red',(0,0,h+j*.31),(0,0,h+j*.38),.425,True,24)
        # Pin runs through the bearing. Its ends are concealed by the stock.
        d.rod('red',(0,0,h-.45),(0,0,h+.45),q.steering['pintleIn']*.0127,True,16)
        for j in [-1,1]:
            d.box('red',j*.174,-.37,h-.25,.085,.74,.5)
            for k in range(2):
                d.rod('red',(j*.207,-.44-.18*k,h),(j*.25,-.44-.18*k,h),.041,True,6)

def rudder(q,batches,profile):
    # Stock + five castings. The stock head finishes inside the hull.
    cfg=q.steering
    axis=cfg['axis']
    rad=.0127*cfg['stockIn']
    width=cfg['widthIn']*.0254
    foot=cfg['foot']
    d=SteeringParts(q,batches,'Rudder',(0,axis,foot))
    # Clip inside the counter. The full 78 ft 8 in dimension on this trial
    # datum would rise through the bench on P. No interior steering engine.
    d.rod('red',(0,0,0),(0,0,min(cfg['heightIn']*.0254,-5-foot)),rad,n=32)
    # Piecewise linear aft edge of the old profile, sampled at all corners
    # as well as the four adjustable section boundaries.
    scale=(width-rad)/(max(s for s,z in profile)-axis)
    edge=[(z-foot,(s-axis)*scale) for s,z in reversed(profile)]
    joints=cfg['jointHeights']
    def chord(h):
        for (a,l),(b,r) in zip(edge,edge[1:]):
            if a<=h<=b:return l+(r-l)*(h-a)/(b-a)
        raise ValueError(h)
    for low,high in zip([edge[0][0]]+joints,joints+[edge[-1][0]]):
        def ring(h):
            c=chord(h)
            # Taper the trailing edge and sink the leading edge into the stock.
            return [(x,-c*f,h) for x,f in [(-.155,0),(-.155,.48),(-.058,1),
                                             (.058,1),(.155,.48),(.155,0)]]
        d.sweep('red',[ring(z) for z in [low]+[z for z,_ in edge if low<z<high]+[high]])
    fittings=SteeringParts(q,batches,'Detail.RudderJoint',(0,axis,foot))
    for h in joints:
        for side in [-1,1]:
            def point(f,z):return side*(.155-.097*max(0,f-.48)/.52),-f*chord(h),z
            for a,b in [(.075,.48),(.48,.96)]:
                fittings.girder('red',point(a,h),point(b,h),.05,.105,True)
            for k in range(6):
                x,y,z=point(.12+.16*k,h)
                fittings.rod('red',(x,y,z),(x+side*.057,y,z),.0254*(3.5-.3*k)/2,True,6)
