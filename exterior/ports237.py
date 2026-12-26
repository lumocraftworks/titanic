"""Studies 237 and 244. Cut registered screens and surveyed side lights."""
from math import sin, cos, tau
from skin import zone
from fittings import Parts

def ring(d,m,a,b,r,bore):
    # Hollow retaining ring, with the same face stations as the former disc.
    rows=[[(R*cos(i*tau/20),y,R*sin(i*tau/20)) for i in range(20)]
          for R,y in [(r,a),(r,b),(bore,b),(bore,a)]]
    d.add(m,sum(rows,[]),[(j+i,j+(i+1)%20,(j+20)%80+(i+1)%20,(j+20)%80+i)
                         for j in range(0,80,20) for i in range(20)],True)

def schedule(q,register,sheer):
    half=q.passage['saloon']['length']/2
    for hand,key in [(-1,'port'),(1,'starboard')]:
        ports=register[key]['ports']
        for s,h,D in ports:
            if -6.46<s<15.24 and -5.48<h<-2.74:
                face=(8.65 if s<0 else 9.94 if s<6 else 11.22)-.0425
            elif abs(s-q.passage['dining'][0])<half and -11.27<h<-8.69:
                face=q.passage['saloon']['wall']-.068
            elif 154.9<s<175.76 and -4.6<h<-4:
                face=12.89
            elif 60<s<107 and (-4.7<h<-4.05 or (-3.95<h<-3.3 and any(
                    abs(s-u)<.06 and -4.7<v<-4.05 for u,v,_ in ports))):
                face=13.29
            else:continue
            yield hand,s,h+sheer(s),min(.391*D,D/2-.036),face

def subtract(vertices,faces,ports,normals=None,segments=12,*,upper=False,reach=.15):
    # Split convex polygons on the planes of a polygonal bore. Preserve
    # winding and interpolate the uncut loft normals along every new edge.
    out=[]
    from collections import defaultdict
    from math import floor
    buckets=defaultdict(list)
    for hole in ports:
        side,s,z,r,*_=hole
        buckets[side,floor(s)].append(hole)
    for poly,below in faces:
        if below:
            out.append((poly,below))
            continue
        pts=[vertices[i] for i in poly]
        X,y,Z=zip(*pts)
        lo,hi=-max(y),-min(y)
        hand=1 if X[0]>0 else -1
        pieces=[poly]
        candidates=(hole for key in range(floor(lo-.4),floor(hi+.4)+1)
                    for hole in buckets.get((hand,key),()))
        for side,s,z,r,face,*splay in candidates:
            slope=splay[0] if splay else 0
            vertical=splay[1] if len(splay)>1 else 0
            pad_z=abs(vertical)*reach
            padding=abs(slope)*reach
            if side!=hand or s+r+padding<=lo or s-r-padding>=hi or z+r+pad_z<=min(Z) or z-r-pad_z>=max(Z):continue
            if normals is None and not upper and not all(face-.003<=side*x<=face+reach for x in X):continue
            result=[]
            for part in pieces:
                inside=part
                for j in range(segments):
                    angle=(j+.5)*tau/segments
                    u,v=cos(angle),sin(angle)
                    def distance(i):
                        x,Y,h=vertices[i]
                        return (-Y-s-(slope*(side*x-face) if slope else 0))*u+(h-z-(vertical*(side*x-face) if vertical else 0))*v-r*cos(tau/(2*segments))
                    keep,cut=[],[]
                    for i,b in enumerate(inside):
                        a=inside[i-1]
                        A,B=distance(a),distance(b)
                        if min(A,B)<-1e-7 and max(A,B)>1e-7:
                            t=A/(A-B)
                            k=len(vertices)
                            vertices.append(tuple(p+t*(q-p) for p,q in zip(vertices[a],vertices[b])))
                            if normals is not None:normals.append(normals[a].lerp(normals[b],t).normalized())
                            keep.append(k)
                            cut.append(k)
                        if B>=-1e-7:keep.append(b)
                        if B<=1e-7:cut.append(b)
                    if len(keep)>=3:result.append(tuple(keep))
                    inside=cut
                    if len(inside)<3:break
            pieces=result
        out.extend((p,below) for p in pieces)
    return out

def cut(q,register,sheer,skin,verts,faces,normals):
    ports=list(schedule(q,register,sheer))
    assert len(ports)==187,len(ports)
    v,f=skin.batches['shell','chalk']
    f[:]=[p for p,_ in subtract(v,[(p,False) for p in f],ports)]
    for side,s,z,r,face in ports:
        d=Parts(skin.batches,'PortLining237',zone(s),(side*face,s,z),(0,-side))
        rows=[]
        for i in range(12):
            u,h=r*cos(i*tau/12),r*sin(i*tau/12)
            depth=skin.x(s-side*u,z+h)-face
            assert depth>.08,(s,z,face,depth)
            rows.extend([(u,.001,h),(u,-depth-.029,h)])
        d.add('chalk',rows,[(i,i+1,(i+3)%24,(i+2)%24) for i in range(0,24,2)],True)
    faces=subtract(verts,faces,ports,normals)
    from ports244 import collars
    direct,offsets=collars(q,skin,register,sheer)
    lined=[port for port in direct if port[4] is not None and port not in offsets]
    f[:]=[p for p,_ in subtract(v,[(p,False) for p in f],lined,segments=8)]
    # 469 and 473. Follow the sleeve through both lining faces. Use a finer cut
    # than the shell octagon for clearance around the inclined iron.
    inclined=[]
    for (k,s,z,r,face),(shift,lift) in offsets.items():
        length=skin.x(s,z)+.030-face+.008
        ds,dz=-shift/length,-lift/length
        inclined.append((k,s+shift+ds*.008,z+lift+dz*.008,r,face,ds,dz))
    f[:]=[p for p,_ in subtract(v,[(p,False) for p in f],inclined,segments=12)]
    import ports245,ports246,ports247,ports250,ports251,ports255,ports259,ports260,ports263,ports264
    for module in (ports245,ports246,ports247,ports250,ports251,ports255,ports259,ports260,ports263,ports264):
        direct.extend(module.cut(q,skin,register,sheer))
    return subtract(verts,faces,direct,normals,8)
