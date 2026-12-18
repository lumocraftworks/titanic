"""Glazed through-lights in the fitted port cabins. Units are metres."""
from math import cos,sin,tau
from fittings import Parts

STATEROOM=(17*.0254,22*.0254)

def apertures(q,register,sheer):
    from accommodation import layout
    a,b,c,d,e,f=q.passenger['cabinBounds']
    rooms=layout(q.passenger,q.publicA['forward'][0])[0]+[
        [name,u,v,-13.57,-8.33,'C'] for name,u,v in
        [('C-74',a,b),('Bath',b,c-.94),('WC',c-.94,c),('C-76',c,d),('C-78',d,e),('C-80',e,f)]]
    rooms.extend([['Purser',52.62,54.2,9.38,13.24,'S'],['Enquiry',54.2,59.75,9.38,13.24,'S']])
    lights=[]
    for hand,key in [(-1,'port'),(1,'starboard')]:
        for s,h,D in register[key]['ports']:
            if not 15.24<s<157.8 or not -2.7<h<0:continue
            band=next((u,v,x) for u,v,x in BANDS if u<s<v)
            owners=[(name,start,end) for name,start,end,l,r,_ in rooms if start<s<end and (l if hand<0 else r)==hand*band[2]]
            assert len(owners)==1,(key,s,owners)
            name,start,end=owners[0]
            width,height=STATEROOM if D>.6 else (D*.78,D*.78)
            w,H=width/2+.059,height/2+.061
            assert start+.05<s-w<s+w<end-.05,(name,start,s,end)
            lights.append(dict(room=name,s=s,z=sheer(s)+h,diameter=D,w=w,h=H,width=width,height=height,hand=hand))
            # Study 195. Carry the two allowable end planes into the
            # local reveal frame only where the sill would enter a wall.
            if min(s-start,end-s)<w+.134:
                lights[-1]['trimEnds']=sorted(((s-start-.05)*hand,(s-end+.05)*hand))
    return lights

BANDS=[(15.24,34.25,12.65),(34.25,59.75,13.24),(59.75,157.8,13.57)]

def fit(q,batches,lights,deck,curve):
    for hand in [-1,1]:
        for a,b,r in BANDS:
            group=sorted([o for o in lights if o['hand']==hand and a<o['s']<b],key=lambda o:o['s'])
            lining(batches,group,deck,curve,hand,a,b,r-.05)

def lining(batches,lights,deck,curve,hand,lo,hi,inner):
    def panel(a,b,l=None,r=None):
        t=Parts(batches,'CabinLining','shell',(hand*inner,0,0))
        def row(s):
            h=deck(inner,s,'C')
            low=h-.015 if l is None else l
            high=h+2.565 if r is None else r
            return [(0,-s,low),(0,-s,high),(.06*hand,-s,high),(.06*hand,-s,low)]
        t.sweep('chalk',[row(a),row(b)],True)
    for light in lights:
        s,z,w,h,W,H=(light[k] for k in ['s','z','w','h','width','height'])
        panel(lo,s-w)
        panel(s-w,s+w,r=z-h)
        panel(s-w,s+w,l=z+h)
        lo=s+w
        x=curve(s)
        depth=x-inner
        assert .21<depth<1.45,(s,depth)
        t=Parts(batches,'CabinReveal','shell',(hand*inner,s,z),(0,-hand))
        # Study 339. At 17:22 the samples at ±5 steps (37.5°)
        # still lie on the clipped jamb. All intervening samples
        # lie on straight lines on every ring, including the outer
        # rectangle. Keep the adjoining points and every curved edge.
        indices=range(48) if W==H else (*range(5,20),*range(29,44))
        assert W==H or W/H==STATEROOM[0]/STATEROOM[1]
        n=len(indices)
        def ring(y,k=1,rect=False):
            pts=[]
            for i in indices:
                u,v=cos(i*tau/48),sin(i*tau/48)
                if rect:
                    a=max(abs(u),abs(v))
                    pts.append((u*w/a*k,y,v*h/a*k))
                else:pts.append((max(-W/2,min(W/2,u*H/2))*k,y,v*H/2*k))
            return pts
        def join(m,*rows):
            for A,B in zip(rows,rows[1:]):
                for j in range(n):t.add(m,[A[j-1],A[j],B[j],B[j-1]],[(0,1,2,3)],True)
        # Local +Y faces inboard on both sides.
        join('chalk',ring(.002,1.012,True),ring(.002,1.1),ring(-.065,1.078),ring(.085-depth,1.048))
        join('port',ring(.085-depth,1.048),ring(.086-depth),ring(-depth-.023),ring(-depth-.023,1.19),ring(-depth,1.19))
        join('hull',ring(-depth,1.19),ring(-depth-.001,1.012,True))
        t.add('pane',ring(.02-depth),[tuple(range(n))],True)
        # Only the internal brass ring and operating gear can disappear
        # at range. The outer frame, lining, pane and sill remain continuous.
        from skin import zone
        fixed=t
        t=Parts(batches,'CabinGear226',f'room-{zone(s)}-{int(s//16)}',(hand*inner,s,z),(0,-hand))
        join('buff',ring(.088-depth,1.068),ring(.088-depth,1.015),ring(.067-depth,1.015))
        def trim(m,u,v,z,span,d,H):
            if 'trimEnds' in light:
                L,R=light['trimEnds']
                a,b=max(u-span/2,L),min(u+span/2,R)
                assert b-a>.015,(light,a,b)
                u,span=(a+b)/2,b-a
            fixed.box(m,u,v,z,span,d,H,True)
        # Inferred pivot knuckles, lugs and screw dogs in the inner recess.
        for j in [-1,1]:
            for side in [-1,1]:
                u=j*W*.49
                v=side*H*.23
                if j<0:t.rod('iron',(u,.102-depth,v-.041),(u,.102-depth,v+.041),.014,True)
                else:
                    t.rod('buff',(u,.072-depth,v),(u,.145-depth,v),.011,True)
                    t.rod('buff',(u,.137-depth,v-.031),(u,.137-depth,v+.031),.009,True)
            trim('deck',0,.022,j*(h+.024)-.023,2*w+.146,.079,.046)
            trim('chalk',j*(w+.026),.018,-h,.052,.075,2*h)
        trim('chalk',0,.065,-h-.055,2*w+.168,.173,.047)
    panel(lo,hi)
