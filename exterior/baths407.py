"""Exhibit 14b, C-89 and C-91. Bath gates drawn, WC gates inferred."""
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

def pair(cell,door,names):
    for name in names:
        strip=STRIPS[name]
        cell(name,strip[0][0],strip[-1][0],strip[0][1],strip[-1][2])
        s,x,w=GATES[name]
        door(s,x,'s',name,w)

def walls(q,nav,floor,box,edge):
    nav['bathStrips407']=STRIPS
    floor('C',A,T,L,R)
    box('shell','chalk',(L+R)/2,(A+T)/2,q.levels['C']+2.537,R-L,T-A,.05)
    nav['obstacles'].append(['C',A,T,R-.05,R+.05])
    for s,l,r in [(A,L,R),(T,L,R),(U,L,J),(V,K,R)]:edge('s',s,l,r)
    edge('x',J,A,U)
    edge('x',K,V,T)
    # Conservative short elements for walking and selection through walls.
    for i in range(32):
        s=U+(V-U)*i/32
        x=J+(K-J)*i/32
        nav['obstacles'].append(['C',s-.042,s+(V-U)/32+.042,x-.028,x+(K-J)/32+.028])

def diagonal(q,face):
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
    ordered=[next(row for row in rows if row[4]==name) for name in GATES]
    for row in ordered:rows.remove(row)
    i=next(i for i,row in enumerate(rows) if row[4]=='C-91')
    rows[i:i]=ordered[:2]
    rows.extend(ordered[2:])
