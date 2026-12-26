"""Exhibit 14b, Paired bathrooms off C-79/81, C-83/85 and C-89/91. Bath gates drawn, WC gates inferred."""
from math import hypot

A,U,V,T=142.76,143.64,144.69,145.50
L,J,K,R=8.33,10.22,11.85,13.57
WC89,B89,B91,WC91=('Starboard '+s for s in ('WC 89','bath 89','bath 91','WC 91'))
# Bounding boxes overlap only across the skew wall. Publish the exact strips.
STRIPS={
    WC89:((V,K,R),(T,K,R)),
    B89:((A,J,R),(U,J,R),(V,K,R)),
    B91:((U,L,J),(V,L,K),(T,L,K)),
    WC91:((A,L,J),(U,L,J)),
}
GATES={WC89:(V,12.42,.66),B89:(A,11.75,.86),B91:(T,9.95,.86),WC91:(U,9.65,.66)}
FITS={B89:('Bath',13.105,143.725,.73,1.55,-1,0),
      B91:('Bath',8.795,144.57,.73,1.55,1,0),
      WC89:('WC',13.09,145.095,.76,.57,-1,0),
      WC91:('WC',8.81,143.20,.76,.57,1,0)}

# 411. The forward pair has the opposite diagonal. The WC doors are
# hypothetical. Turn into the bath to keep both small closets clear.
F,P,Q,H=129.95,130.75,131.89,132.72
WC83,B83,B85,WC85=('Starboard '+s for s in ('WC 83','bath 83','bath 85','WC 85'))
STRIPS.update({
    WC83:((Q,L,J),(H,L,J)),
    B83:((F,L,K),(P,L,K),(Q,L,J)),
    B85:((P,K,R),(Q,J,R),(H,J,R)),
    WC85:((F,K,R),(P,K,R)),
})
GATES.update({WC83:(Q,9.65,.66),B83:(F,10.10,.86),B85:(H,11.55,.86),WC85:(P,12.42,.66)})
FITS.update({B83:('Bath',8.795,130.92,.73,1.55,1,0),
             B85:('Bath',13.125,131.83,.69,1.54,-1,0),
             WC83:('WC',8.81,132.305,.76,.57,1,0),
             WC85:('WC',13.09,130.35,.76,.57,-1,0)})

# 419. The outboard bath, then WC, face the two small sidelights.
A79,U79,V79,T79=120.79,121.67,122.75,123.56
WC79,B79,B81,WC81=('Starboard '+s for s in ('WC 79','bath 79','bath 81','WC 81'))
STRIPS.update({
    WC79:((V79,K,R),(T79,K,R)),
    B79:((A79,J,R),(U79,J,R),(V79,K,R)),
    B81:((U79,L,J),(V79,L,K),(T79,L,K)),
    WC81:((A79,L,J),(U79,L,J)),
})
GATES.update({WC79:(V79,12.42,.66),B79:(A79,11.80,.86),B81:(T79,10.25,.86),WC81:(U79,9.65,.66)})
FITS.update({B79:('Bath',13.125,121.665,.69,1.54,-1,0),
             B81:('Bath',8.795,122.625,.73,1.55,1,0),
             WC79:('WC',13.09,123.155,.76,.57,-1,0),
             WC81:('WC',8.81,121.23,.76,.57,1,0)})

def pair(cell,door,names):
    for name in names:
        strip=STRIPS[name]
        cell(name,strip[0][0],strip[-1][0],min(row[1] for row in strip),max(row[2] for row in strip))
        s,x,w=GATES[name]
        door(s,x,'s',name,w)

def walls(q,nav,floor,box,edge):
    nav['bathStrips407']=STRIPS
    block(q,nav,floor,box,edge,A,U,V,T,J,K)
    block(q,nav,floor,box,edge,F,P,Q,H,K,J)
    block(q,nav,floor,box,edge,A79,U79,V79,T79,J,K)

def block(q,nav,floor,box,edge,A,U,V,T,J,K):
    floor('C',A,T,L,R)
    box('shell','chalk',(L+R)/2,(A+T)/2,q.levels['C']+2.537,R-L,T-A,.05)
    nav['obstacles'].append(['C',A,T,R-.05,R+.05])
    edge('s',A,L,R)
    edge('s',T,L,R)
    edge('s',U,L if J<K else J,J if J<K else R)
    edge('s',V,K if J<K else L,R if J<K else K)
    edge('x',J,A,U)
    edge('x',K,V,T)
    # Conservative short elements for walking and selection through walls.
    for i in range(32):
        s=U+(V-U)*i/32
        x=J+(K-J)*i/32
        nav['obstacles'].append(['C',s-.042,s+(V-U)/32+.042,x+min(0,(K-J)/32)-.028,x+max(0,(K-J)/32)+.028])

def diagonal(q,face):
    skew(q,face,U,V,J,K)
    skew(q,face,P,Q,K,J)
    skew(q,face,U79,V79,J,K)

def skew(q,face,U,V,J,K):
    # Use the normal hull coordinate transform including sheer and camber.
    length=hypot(K-J,V-U)
    x,s=(K-J)/length,(V-U)/length
    ring=[(J+x*d-s*w,U+s*d+x*w,q.levels['C'])
          for d,w in [(-.03,.05),(length+.03,.05),(length+.03,-.05),(-.03,-.05)]]
    head=[(a,b,c+2.72) for a,b,c in ring]
    face('shell','chalk',ring[::-1])
    face('shell','chalk',head)
    for i in range(4):face('shell','chalk',[ring[i-1],ring[i],head[i],head[i-1]])

def schedule(rows):
    # Keep X569/570 in their old slots. Append the second pair.
    ordered=[next(row for row in rows if row[4]==name) for name in (WC89,B89,B91,WC91)]
    for row in ordered:rows.remove(row)
    i=next(i for i,row in enumerate(rows) if row[4]=='C-91')
    rows[i:i]=ordered[:2]
    rows.extend(ordered[2:])
    moved=[next(row for row in rows if row[4]==name) for name in (WC83,B83,'C-85',B85,WC85)]
    for row in moved:rows.remove(row)
    i=next(i for i,row in enumerate(rows) if row[4]=='C-104')
    rows[i:i]=moved[:3]
    rows.extend(moved[3:])
    fore=[next(row for row in rows if row[4]==name) for name in (WC79,B79,B81,WC81)]
    for row in fore:rows.remove(row)
    i=next(i for i,row in enumerate(rows) if row[4]=='C-81')
    rows[i:i]=fore[:2]
    rows.extend(fore[2:])
