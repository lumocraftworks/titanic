"""Open dynamo frame, in the axial coordinates of study 123."""
from math import cos, sin, tau
from fittings import Parts

def field(dynamo):
    t=Parts(dynamo.batches,'Field132',dynamo.section,dynamo.origin,(0,1))
    dynamo_frame=Parts(dynamo.batches,"Dynamo",dynamo.section,dynamo.origin,(0,1))
    def band(m,a,b,inner,outer,n=40,angle=0,width=tau):
        # Annular strip with end caps only on the individual pole sectors.
        vertices=[]
        faces=[]
        closed=width==tau
        for i in range(n+int(not closed)):
            u=angle+width*(i/n-.5)
            for x,r in [(a,inner),(b,inner),(b,outer),(a,outer)]:
                vertices.append((x,r*cos(u),1.36+r*sin(u)))
        for i in range(n):
            start=4*i
            end=(start+4)%len(vertices)
            for j in range(4):
                k=(j+1)%4
                faces.append((start+j,start+k,end+k,end+j))
        if not closed:
            faces.extend([(3,2,1,0),tuple(range(n*4,n*4+4))])
        (dynamo_frame if closed else t).add(m,vertices,faces,True)
    # Keep the original yoke and rim outside dimensions, clear the bore.
    band('port',-1.99,-.67,1.048,1.16)
    band('port',-.67,-.50,1.048,1.20)
    t.rod('iron',(-1.98,0,1.36),(-.595,0,1.36),.661,True,40)
    # Ten main poles are recorded. Interpole spacing and coil packs inferred.
    for i in range(10):
        u=i*tau/10
        band('iron',-1.96,-.58,.732,1.049,4,u,.213)
        band('buff',-1.93,-.603,.765,1.018,6,u,.359)
        band('port',-1.97,-.562,.684,.738,6,u,.408)
        v=u+tau/20
        band('iron',-1.96,-.566,.684,1.049,2,v,.078)
        band('buff',-1.93,-.603,.765,1.018,2,v,.127)
