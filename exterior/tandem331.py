"""D Deck tandem cabins beside the six passage lights. Study 331."""
from branches320 import lanes,W,lining,FORWARD

# Study 337. One fitted end wall for the central bath reserve and
# the D-34 through D-37 cabins, aft of each final shell light.
RETURN=48.69
LIMITS=((40.45,RETURN),(32.2,40.45),(24.,32.2))
CLEAR=.80

def rooms():
    for key,k,entry,end,s,a,b in lanes():
        n=int(key[1])
        lo,hi=LIMITS[n-1]
        div=min(9.48 if k<0 else 9.61,FORWARD[n-1]-3.37)
        for aft,door,u,v in [(False,a,lo+W,a-W),(True,b,b+W,hi-W)]:
            num=30-8*(n-1)+4*int(aft)+int(k>0)
            for outer in (False,True):
                low,high=(div+W,abs(end)) if outer else (abs(entry)+.04,div-W)
                out=outer and num not in (26,27,18,19)
                tapered=out and n>1 and not aft
                if out:x=high-(1.12 if tapered else 1.21)
                else:x=low+(1.29 if outer else 1.14)
                # Swing on the inboard jamb where the lining narrows
                # behind berth 3. The print gives no hinge hand.
                hinge=-k if out and not tapered else k
                yield ['D-'+str(num+2*outer),key,u,v,*sorted((k*low,k*high)),door,k*x,CLEAR,outer,hinge]

# Supplied registry already cuts these lights. Keep the survey 291
# disagreement at port 29.95 documented rather than sealing the shell.
def lights():
    for key,k,entry,end,s,a,b in lanes():
        pairs=(((40.90,42.75),(46.40,48.20 if k<0 else 48.25)),
               ((32.65 if k<0 else 32.70,34.50),(38.15,40.00)),
               ((24.45,26.25 if k<0 else 26.30),(29.95,31.75)))
        i=int(key[1])-1
        lo,hi=LIMITS[i]
        for (u,v),ports in zip(((lo+W,a-W),(b+W,hi-W)),pairs[i]):
            for j,t in enumerate(ports):
                stop=(t+ports[j+1])/2 if j+1<len(ports) else v
                assert t-u>.34 and stop-t>.34
                yield key,k,entry,end,t,u,stop
                u=stop

def layout(nav,area,wall,floor,cover,header,shared,key,k,entry,end,s,a,b):
    band=[r for r in nav['tandem331'] if r[1]==key]
    div=k*(abs(band[0][4 if k<0 else 5])+W)
    i=int(key[1])-1
    lo,hi=LIMITS[i]
    l,r=sorted((entry,end))
    # Floors and soffits fill only the space beyond the 320 slab and
    # already continuous E alley roof. End walls span lining steps.
    def edge(x,t):
        return lining(key,end,t) if abs(x-end)<1e-6 else x
    for u,v in ((lo,a),(b,hi)):
        floor(*sorted((shared,end)),u,min(v,48),edge)
        cover(l,r,u,min(v,48),edge)
        if v>48:
            # Preserve the existing Grand and gangway slabs below
            # the extension. Add only the missing outer 110 mm.
            strip=sorted((k*13.34,end))
            floor(*strip,48,v)
            cover(*strip,48,v)
        wall(div-W,div+W,u+W,v-W)
        area('d',u,v,l,r)
        # Keep collision inside the sloping face in <= 15 mm steps.
        count=12 if v==a and i else 1
        for step in range(count):
            m,n=(u+(v-u)*p/count for p in (step,step+1))
            x=lining(key,end,m)
            nav['obstacles'].append(['d',m,n,x-.02,x+.02])
    # Meet the lining at the after face of this transverse wall.
    # Using the centreline here leaves a 2 mm slit on a taper.
    wall(*sorted((entry+k*.04,lining(key,end,lo+W))),lo-W,lo+W)
    if i==0:
        wall(*sorted((entry-k*.04,end)),hi-W,hi+W)
    for at in (a,b):
        x=min(entry+k*.04,end)
        for t in sorted(row[7] for row in band if row[6]==at):
            half=CLEAR/2+.042
            wall(x,t-half,at-W,at+W)
            header(t-half,t+half,at-W,at+W)
            x=t+half
        wall(x,max(entry+k*.04,end),at-W,at+W)

def outfit(q,nav,batches,deck):
    from forward299 import height
    from fittings import Parts
    from doors29 import leaves,record
    for name,key,a,b,l,r,s,x,w,outer,hinge in (*nav['tandem331'],*nav['rooms357'],*nav['rooms360'],*nav['rooms361']):
        origin=(x,s,deck(x,s,'d')+height(q,s)-q.levels['d'])
        t=Parts(batches,'TandemLeaf331','bridge',origin,(hinge,0))
        record(t,w,2.025,name,'public')
        leaves[-1].update(level='d',turn=(-1 if s<a else 1)*hinge,study=357 if key=='centre' else 361 if key=='fore' else 360 if key.endswith('4') else 331)
        frame=Parts(batches,'TandemFrame331','bridge',origin,(hinge,0))
        frame.box('chalk',0,0,2.025,w+.17,.128,.105,True)
        t.box('deck',0,0,.026,w,.045,1.999,True)
        for hand in (-1,1):
            frame.box('chalk',hand*(w/2+.024),0,0,.044,.124,2.04,True)
            for u in (-1,1):
                t.box('deck',u*(w/2-.065),hand*.026,.115,.052,.01,1.82,True)
            for h in (.10,.81,1.90):
                t.box('deck',0,hand*.026,h,w-.078,.01,.061,True)
            t.rod('buff',(w/2-.09,hand*.026,.995),(w/2-.09,hand*.077,.995),.016,True,8)
            t.rod('buff',(w/2-.09,hand*.077,.995),(w/2-.19,hand*.077,.995),.014,True,8)
        nav['leaves'].append(leaves[-1])
