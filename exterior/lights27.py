"""Glazed through-lights in the fitted port cabins. Units are metres."""
from math import cos,sin,tau
from fittings import Parts

STATEROOM=(17*.0254,22*.0254)

def apertures(q,register,sheer):
    a,b,c,d,e,f=q.passenger['cabinBounds']
    rooms=[('C-74',a,b),('Bath',b,c-.94),('WC',c-.94,c),('C-76',c,d),('C-78',d,e),('C-80',e,f)]
    lights=[]
    for name,start,end in rooms:
        small=name in ['Bath','WC']
        rows=[(s,h,D) for s,h,D in register['port']['ports'] if start<s<end and -2<h<0]
        assert len(rows)==(1 if small else 2),name
        for s,h,D in rows:
            assert (D<.3)==small
            width,height=(D*.78,D*.78) if small else STATEROOM
            w,H=width/2+.059,height/2+.061
            assert start+.05<s-w<s+w<end-.05,(name,s)
            lights.append(dict(room=name,s=s,z=sheer(s)+h,diameter=D,w=w,h=H,width=width,height=height))
    return lights

def fit(q,batches,lights,deck,curve):
    # The opening rectangles in the loft and the inner lining follow the same
    # datum. Closed cheeks bridge the lining to the flat-sided clear opening.
    inner=q.passenger['cabinWidths'][0]-.05
    lo,hi=q.passenger['cabinBounds'][::5]
    def panel(a,b,l=None,r=None):
        t=Parts(batches,'CabinLining','shell',(-inner,0,0))
        def row(s):
            h=deck(inner,s,'C')
            low=h-.015 if l is None else l
            high=h+2.565 if r is None else r
            return [(0,-s,low),(0,-s,high),(-.06,-s,high),(-.06,-s,low)]
        t.sweep('chalk',[row(a),row(b)],True)
    for light in lights:
        s,z,w,h,W,H=(light[k] for k in ['s','z','w','h','width','height'])
        panel(lo,s-w)
        panel(s-w,s+w,r=z-h)
        panel(s-w,s+w,l=z+h)
        lo=s+w
        x=curve(s)
        depth=x-inner
        assert .24<depth<.72
        t=Parts(batches,'CabinReveal','shell',(-inner,s,z),(0,1))
        n=48
        def ring(y,k=1,rect=False):
            pts=[]
            for i in range(n):
                u,v=cos(i*tau/n),sin(i*tau/n)
                if rect:
                    a=max(abs(u),abs(v))
                    pts.append((u*w/a*k,y,v*h/a*k))
                else:pts.append((max(-W/2,min(W/2,u*H/2))*k,y,v*H/2*k))
            return pts
        def join(m,*rows):
            for A,B in zip(rows,rows[1:]):
                for j in range(n):t.add(m,[A[j-1],A[j],B[j],B[j-1]],[(0,1,2,3)],True)
        # Local +Y faces inboard on the port side.
        join('chalk',ring(.002,1.012,True),ring(.002,1.1),ring(-.065,1.078),ring(.085-depth,1.048))
        join('port',ring(.085-depth,1.048),ring(.086-depth),ring(-depth-.023),ring(-depth-.023,1.19),ring(-depth,1.19))
        join('hull',ring(-depth,1.19),ring(-depth-.001,1.012,True))
        join('buff',ring(.088-depth,1.068),ring(.088-depth,1.015),ring(.067-depth,1.015))
        t.add('pane',ring(.02-depth),[tuple(range(n))],True)
        # Inferred pivot knuckles, lugs and screw dogs in the inner recess.
        for j in [-1,1]:
            for side in [-1,1]:
                u=j*W*.49
                v=side*H*.23
                if j<0:t.rod('iron',(u,.102-depth,v-.041),(u,.102-depth,v+.041),.014,True)
                else:
                    t.rod('buff',(u,.072-depth,v),(u,.145-depth,v),.011,True)
                    t.rod('buff',(u,.137-depth,v-.031),(u,.137-depth,v+.031),.009,True)
            t.box('deck',0,.022,j*(h+.024)-.023,2*w+.146,.079,.046,True)
            t.box('chalk',j*(w+.026),.018,-h,.052,.075,2*h,True)
        t.box('chalk',0,.065,-h-.055,2*w+.168,.173,.047,True)
    panel(lo,hi)
