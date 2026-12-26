"""Study 386. Single-room details from the B Deck comparison, fig. 108."""
from fittings import Parts
from detail33 import turn

def child(p,name):
    return Parts(p.batches,name,p.section,p.origin,p.axis[:2])

def rack(part,name,inventory,D,walls):
    p=child(part,'Rack386')
    # Reading fitting on the exposed headpost, away from the rack.
    (x,s),=[r[2:4] for r in inventory if r[:2]==[name,'Sofa']]
    side=1 if (x-p.origin.x)*p.left.x+(s-p.origin.y)*p.left.y>0 else -1
    v=side*(D-.04)
    p.rod('buff',(.945,v,1.048),(.945,v,1.246),.012,True,7)
    turn(p,'buff',.945,v,[(1.135,.018),(1.155,.043),(1.184,.024),(1.209,.029)],8)
    turn(p,'chalk',.945,v,[(1.198,.034),(1.268,.085),(1.305,.027)],10)
    turn(p,'buff',.945,v,[(1.261,.086),(1.275,.086),(1.307,.019),(1.324,.012)],10)
    # Anchor on a continuous partition. Reject light openings and the
    # recessed pair whose transverse bulkhead lies beyond the bed's reach.
    if name in ('B-9','B-10','B-38','B-39'):return
    u0,v0=p.origin[:2] if p.axis.x else p.origin[:2][::-1]
    mounts=[]
    for level,a,b,l,r,*_ in walls:
        if level!='B':continue
        if not p.axis.x:a,b,l,r=l,r,a,b
        if b-a<.1 and l<u0-.71 and r>u0+.71 and D<abs((a+b)/2-v0)<.61:
            mounts.append(b if b<v0 else a)
    wall,=mounts
    inward=side*(p.left.y if p.axis.x else p.left.x)
    y=(wall-v0)*inward
    assert -.56<y<-.44,name
    def box(x,d,z,w,t,h,m='deck'):
        p.box(m,x,side*(y+d),z,w,t,h,True)
    for x in (-.68,0,.68):
        box(x,.014,1.552,.041,.036,.338)
        box(x,.172,1.662,.04,.316,.034)
        p.girder('deck',(x,side*(y+.023),1.569),(x,side*(y+.243),1.671),.025,.023,True)
        box(x,.318,1.686,.031,.034,.187)
    box(0,.166,1.696,1.394,.329,.025)
    box(0,.318,1.858,1.394,.036,.028)
    for x in (-.68,.68):
        box(x,.166,1.858,.031,.321,.028)
    # Narrow crossed strips. Each diagonal ends on a rail or post.
    def lattice(span,point):
        for rise in (-1,1):
            for i in range(-2,round(span/.065)+1):
                a=max(0,i*.065)
                b=min(span,(i+2)*.065)
                if b-a<.008:continue
                def z(x):return 1.789+rise*(x-(i+1)*.065)*1.1
                corners=[point(x,z(x)+dz) for x,dz in ((a,-.003),(b,-.003),(b,.003),(a,.003))]
                # Explicit triangles keep both visible sides independent of
                # Blender's normal and quad diagonal choices at export.
                p.add('buff',corners+corners,[(0,1,2),(0,2,3),(6,5,4),(7,6,4)],True)
    lattice(1.36,lambda x,z:(x-.68,side*(y+.318),z))
    for x in (-.68,.68):
        lattice(.315,lambda d,z:(x,side*(y+d),z))
    # Shallow pocket beneath the foot half of the gallery.
    box(-.326,.034,1.004,.232,.061,.016,'iron')
    for x in (-.438,-.214):
        box(x,.039,1.018,.011,.084,.109,'iron')
    for z in (1.052,1.105):
        box(-.326,.074,z,.224,.012,.012,'iron')
    for i in (-1,0,1):box(-.326+i*.056,.07,1.014,.009,.012,.102,'iron')

def settee(part,L,D):
    p=child(part,'Settee386')
    for side in (-1,1):
        x=side*(L-.034)
        # Rolled arm with a scroll returning toward the seat front.
        p.sweep('deck',[[(x+dx,v,z+dz) for dx,dz in
                ((-.026,-.022),(-.026,.022),(.026,.022),(.026,-.022))]
            for v,z in ((.028-D,.881),(.101-D,.835),(-.05,.702),(.061,.665),
                        (D-.074,.705),(D-.044,.703),(D-.025,.676),(D-.036,.654))],True)
        p.rod('buff',(x-.028,D-.057,.677),(x+.028,D-.057,.677),.019,True,8)
        p.box('deck',x,.012-D,.624,.048,.051,.258,True)
    p.box('deck',0,D-.034,.239,2*L-.083,.038,.052,True)

def cabinet(part,L,D,back,name):
    p=child(part,'Cabinet387' if name in ('B-7','B-8','B-9','B-10') else 'Cabinet386')
    for j in (-1,1):
        for z in (.256,.656):
            p.box('buff',j*(L-.09),D-.028,z-.023,.042,.012,.046,True)
        # Bonnet on the existing rising spindle.
        p.rod('buff',(j*.12,-.173,1.042),(j*.12,-.173,1.067),.021,True,7)
        if back:
            p.box('deck',j*(L-.092),.16-D,1.175,.021,.019,.655,True)
    if back:
        for z in (1.177,1.799):
            p.box('deck',0,.16-D,z,2*L-.198,.019,.022,True)
        p.box('deck',0,.086-D,1.889,2*L-.051,.174,.023,True)
