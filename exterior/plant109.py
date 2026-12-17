"""Comparative gland and rod connections for the four Weir dual air pumps."""
from math import cos,sin,tau
from fittings import Parts
from skin import zone


def build(q,nav,batches,deck):
    for name,x,s,_,_,dims,rise in nav['aux49']:
        if name!='DualAir':continue
        assert dims['bore']==36 and dims['stroke']==21
        gland=Parts(batches,'Gland109',zone(s),(x,s,q.levels['ER']+rise))
        joint=Parts(batches,'Coupling109',zone(s),gland.origin)
        low,high=1.06,1.81  # Faces of the two castings in aux49.
        mid=(low+high)/2
        assert (high-low-dims['stroke']*.0254)/2>.068+.036
        for y in (-.568,.568):
            def turn(part,material,u,v,z,Z,r,n=12):
                part.rod(material,(u,y+v,z),(u,y+v,Z),r,True,n)
            for face,direction in [(low,1),(high,-1)]:
                def band(u,v,a,b,r,m,n=16):
                    z,Z=sorted((face+direction*a,face+direction*b))
                    turn(gland,m,u,v,z,Z,r,n)
                band(0,0,0,.021,.164,'port')
                band(0,0,.021,.045,.112,'buff')
                band(0,0,.045,.068,.086,'iron')
                for i in range(6):
                    a=i*tau/6
                    band(.136*cos(a),.136*sin(a),.021,.043,.014,'buff',6)
                for u in (-.27,.27):
                    band(u,0,0,.052,.051,'port',10)
            # Existing continuous rod remains the core. Sleeve the piston end.
            turn(joint,'iron',0,0,mid,high-.05,.073,16)
            for sign in (-1,1):
                z=mid+sign*.013
                turn(joint,'buff',0,0,z-.012,z+.012,.121,16)
                for i in range(4):
                    a=tau*(i+.5)/4
                    z=mid+sign*.030
                    turn(joint,'iron',.098*cos(a),.098*sin(a),z-.006,z+.006,.011,6)
