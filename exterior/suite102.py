"""C-76 comparative joinery. Local heights follow the C Deck camber."""
from fittings import Parts

def build(q,nav,batches,deck):
    _,a,b,l,r=next(row for row in nav['suiteRooms'] if row[0]=='C-76')
    a,b,l,r=a+.05,b-.05,l+.05,r-.05
    lights=sorted((t for t in nav['cabinLights'] if t['room']=='C-76'),key=lambda t:t['s'])
    assert len(lights)==2
    work=Parts(batches,'Suite102','amidships',(0,0,0))
    # Form each length against the sloped substrate, using common corners.
    def slab(x,X,s,S,z,Z,m='deck'):
        assert X>x and S>s and Z>z
        points=[(u,-v,deck(u,v,'C')+h) for h in (z,Z)
                for u,v in [(x,S),(X,S),(X,s),(x,s)]]
        work.add(m,points,[(3,2,1,0),(4,5,6,7)]+[(i,(i+1)%4,(i+1)%4+4,i+4) for i in range(4)],True)
    # A stepped reveal on all four edges of each ceiling field.
    for depth,w in [(.082,.054),(.056,.073),(.031,.094)]:
        for j in range(6):
            x=l+(r-l)*j/5
            slab(max(l,x-w),min(r,x+w),a,b,2.537-depth,2.54,'chalk')
        for i in range(5):
            for j in range(4):
                s=a+(b-a)*j/3
                slab(l+i*(r-l)/5+w,l+(i+1)*(r-l)/5-w,max(a,s-w),min(b,s+w),2.537-depth,2.54,'chalk')
    for axis,edge,sign in [(0,a,1),(0,b,-1),(1,l,1),(1,r,-1)]:
        lo,hi=(a,b) if axis else (l,r)
        def strip(u,v,z,Z,depth,m='deck'):
            p,t=sorted([edge-.003*sign,edge+depth*sign])
            if axis:slab(p,t,u,v,z,Z,m)
            else:slab(u,v,p,t,z,Z,m)
        for z,h,w in [(2.19,.028,.039),(2.218,.141,.023),(2.359,.034,.055),
                      (2.393,.027,.073),(2.42,.046,.093)]:
            strip(lo,hi,z,z+h,w)
        count=round((hi-lo)/.079)
        for i in range(1,count):
            u=lo+i*(hi-lo)/count
            strip(u-.019,u+.019,2.315,2.358,.042)
        def frame(u,v,z,Z):
            for pad,w,d in [(0,.034,.023),(.037,.012,.033),(.068,.014,.019)]:
                x,y=u+pad,v-pad
                h,k=z+pad,Z-pad
                strip(x,y,h,h+w,d)
                strip(x,y,k-w,k,d)
                for t in (x,y-w):strip(t,t+w,h+w,k-w,d)
        # Cut all low trim at the full rough opening plus casing allowance.
        cuts=[]
        for _,s,x,w,_,direction in nav['suiteDoors']:
            if (direction=='x')==bool(axis) and abs((x if axis else s)-edge)<.06:
                t=s if axis else x
                if lo<t<hi:cuts.append((t-w/2-.085,t+w/2+.085))
        start=lo+.045
        for end,nxt in sorted(cuts)+[(hi-.045,hi)]:
            if end-start>.14:
                strip(start,end,.012,.144,.026)
                strip(start,end,.144,.168,.034)
                strip(start,end,.77,.811,.029)
            if axis and edge==l:
                for t in lights:
                    u=t['s']
                    z=t['z']-deck(l,u,'C')
                    frame(u-t['w']-.094,u+t['w']+.094,z-t['h']-.094,z+t['h']+.094)
                frame(lights[0]['s']+.42,lights[1]['s']-.42,.85,2.14)
            if end-start>.31:
                n=max(1,round((end-start)/.83))
                step=(end-start)/n
                for i in range(n):
                    u=start+step*i+.02
                    v=start+step*(i+1)-.02
                    frame(u,v,.202,.738)
                    if not axis or edge!=l:frame(u,v,.85,2.14)
            start=nxt
    # Non-emissive two-arm bracket, kept between the registered reveals.
    s=sum(t['s'] for t in lights)/2
    p=Parts(batches,'Sconce102','amidships',(l,s,deck(l,s,'C')),(0,1))
    p.box('deck',0,.028,1.39,.096,.064,.32,True)
    for hand in (-1,1):
        x=.116*hand
        p.pipe('buff',[(0,.06,1.46),(x*.7,.135,1.43),(x,.17,1.46),(x,.17,1.57)],.013,True)
        for z,h,radius,m in [(1.56,.022,.05,'buff'),(1.582,.095,.026,'chalk'),(1.677,.049,.019,'chalk')]:
            p.rod(m,(x,.17,z),(x,.17,z+h),radius,True,12)
