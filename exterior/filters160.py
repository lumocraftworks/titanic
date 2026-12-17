"""Main feed filters, Titanic works photograph in study 160."""
from math import sin,cos,tau

def filter_set(d):
    # Local -Y faces aft into the operating aisle. End covers are seated.
    axis=.94
    def axial(m,a,b,r,x=0,z=axis,n=40):
        d.rod(m,(x,a,z),(x,b,z),r,True,n)
    # Plate VIII gives a rounded forward end and flat removable aft face.
    # A short dished head and its seam replace the former flat forward cap.
    axial('iron',.616,-.828,.39)
    axial('port',.631,.58,.424)
    rings=[]
    for y,r in [(.61,.39),(.68,.377),(.766,.342),(.843,.268),(.90,.169),(.926,.066)]:
        rings.append([(r*cos(i*tau/32),y,axis-r*sin(i*tau/32)) for i in range(32)])
    d.sweep('iron',rings,True)
    axial('port',.93,.91,.067,n=16)
    axial('port',-.807,-.85,.445)
    axial('buff',-.85,-.877,.446)
    axial('iron',-.877,-.896,.344)
    axial('port',-.896,-.908,.312)
    # Circumferential studs on the removable plate.
    for i in range(28):
        a=tau*(i+.5)/28
        x,z=.398*cos(a),axis+.398*sin(a)
        axial('iron',-.877,-.889,.032,x,z,10)
        axial('port',-.889,-.917,.025,x,z,6)
        axial('buff',-.917,-.929,.015,x,z,8)
    # Lifting eye, pierced through the plate plane.
    d.pipe('buff',[(.054*cos(tau*i/24),-.861,axis+.471+.054*sin(tau*i/24))
                   for i in range(25)],.021,True,8)
    # Two saddles carry the shell above the inspection floor.
    for y in [-.626,.45]:
        d.box('iron',0,y,0,.739,.145,.06,True)
        d.box('port',0,y,.06,.556,.093,.611,True)
        for side in [-1,1]:
            u=side*.319
            d.rod('buff',(u,y,.06),(u,y,.096),.024,True,6)
            d.girder('iron',(side*.234,y,.075),(side*.338,y,.793),.068,.056,True)
    # The works view shows transverse valve bodies and top handwheels.
    for y in [-.47,.34]:
        def up(m,z,h,r):
            d.rod(m,(0,y,z),(0,y,h),r,True,18)
        up('port',1.274,1.369,.159)
        up('buff',1.369,1.397,.18)
        up('iron',1.397,1.693,.149)
        up('port',1.693,1.724,.17)
        up('iron',1.724,1.791,.058)
        up('buff',1.791,1.883,.021)
        up('port',1.836,1.877,.043)
        d.pipe('port',[(.137*cos(tau*i/20),y+.137*sin(tau*i/20),1.856)
                       for i in range(21)],.014,True)
        for i in range(5):
            a=tau*i/5
            d.rod('iron',(0,y,1.856),(.137*cos(a),y+.137*sin(a),1.856),.01,True)
        for side in [-1,1]:
            def branch(m,a,b,r,v=0,h=0,n=16):
                d.rod(m,(side*a,y+v,1.553+h),(side*b,y+v,1.553+h),r,True,n)
            branch('iron',.074,.387,.117)
            branch('port',.351,.391,.153)
            for i in range(8):
                a=tau*i/8
                branch('buff',.391,.414,.014,.131*cos(a),.131*sin(a),6)
