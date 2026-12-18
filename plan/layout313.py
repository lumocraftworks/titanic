"""C Deck first-class fore block, alternative to the live layout.

All dimensions are in metres. Increasing station is aft and positive x is
starboard. Keep this proposal independent of the public room/door sequence.
"""
from pathlib import Path
import csv
import json

ROOT=Path(__file__).resolve().parents[1]
SPACES=ROOT/'docs/spaces'
def read(name):
    with (SPACES/(name+'.csv')).open() as f:
        return list(csv.DictReader(f))


def frame(f,adjust=.05):
    return round(92.06-(f-.5)*.9144+adjust,4)


def proposal(adjust=.05):
    def F(f):
        return frame(f,adjust)

    cells={}
    links={}
    ledger={r['link']:r for r in read('branches309')}
    access={r['id']:r for r in read('access') if r['id'] in ledger}

    def put(name,points):
        assert name not in cells,name
        cells[name]=[(round(s,4),round(x,4)) for s,x in points]

    def opening(i,s=None,x=None,axis='s',w=None):
        key='X'+str(i)
        a=access[key]
        assert key not in links,key
        f=ledger[key]['trial_frame_F']
        if f:
            assert s is None
            s=F(float(f))
        if x is None:x=float(a['x_m'])
        if w is None:w=float(a['width_m'])
        links[key]=(round(s,4),round(x,4),axis,w)

    put('Forward transverse passage',[(F(79),-12.65),(F(78),-12.65),(F(78),12.65),(F(79),12.65)])
    for i in [*range(402,416),*range(430,434)]:
        opening(i,x=-10.965 if i==430 else None)
    for hand in [-1,1]:
        port=hand<0
        prefix='Port ' if port else 'Starboard '
        def name(n):
            return 'C-'+str(n) if isinstance(n,int) else prefix+n
        def box(n,a,b,l,r):
            assert a<b and l<r,n
            put(name(n),[(a,hand*l),(b,hand*l),(b,hand*r),(a,hand*r)])
        for i in range(4):
            box(2*i+(2 if port else 1),15.24,F(79),i*3.1625,(i+1)*3.1625)
        box('forward alley',F(78),F(46),5.15,6.45)
        opening(416 if port else 417,w=1.14)
        # Reserve the lift bank and stair landing in the middle. These
        # strips only represent entrances from the clear side of the hall.
        box('Grand side',F(46),F(39),5.15,6.45)
        box('Grand return',F(39),F(29),5.15,8.33 if port else 9.38)
        box('suite alley',F(29),F(21),7.03,8.33)
        for j in range(5):
            f=78-8*j
            a,divide,b=F(f),F(f-4),F(f-7)
            inner=10+6*j if port else [9,17,23,29,35][j]
            outer=inner+2
            aft=outer+2 if port or j else 15
            limit=12.65 if j<2 else 13.24
            # Screen at three frames near the shell, stepping to about
            # 2 1/2 frames along the common inboard wall.
            elbow=F(f-2.5)
            toe=F(f-3)
            put(name(inner),[(a,hand*6.45),(divide,hand*6.45),
                (divide,hand*limit),(toe,hand*limit),
                (elbow,hand*9.38),(a,hand*9.38)])
            put(name(outer),[(a,hand*9.38),(elbow,hand*9.38),
                (toe,hand*limit),(a,hand*limit)])
            box('bath and WC '+str(aft),divide,b,6.45,9.38)
            box(aft,divide,b,9.38,limit)
            start=6.45 if j<4 else (8.33 if port else 9.38)
            branch='branch '+str(outer if port or j<4 else aft)
            box(branch,b,F(f-8),start,limit-1)
            locker='light locker'+('' if j==3 else ' '+str(outer))
            box(locker,b,F(f-8),limit-1,limit)
            if j==3:opening(464 if port else 488,x=hand*(limit-1),axis='x',w=.70)
            if j<4:
                opening((418 if port else 480)+j,axis='x',w=.78)
                for i in (range(436+8*j,444+8*j) if j<3 else [460,461,462,463,465,466,484,486]):
                    if float(access['X'+str(i)]['x_m'])*hand>0:
                        opening(i,x=hand*11.015 if i in (448,451) else None)
            else:
                opening(434 if port else 494,x=-8.33 if port else 9.38,axis='x',w=.78)
                # C-38 and C-39 face the branch, alongside the baths.
                if port:
                    opening(467,x=-10.75)
                    opening(468,x=-7.5)
                else:
                    opening(487,x=10.75)
                    opening(485,s=divide,x=7.915)

        # Keep the existing uptake envelope as an obstruction. Sanitary
        # subdivisions require a separate study once its registration is known.
        box(41 if port else 'store',F(78),F(75),0,2)
        box(48 if port else 43,F(78),F(75),2,5.15)
        box('wash passage',F(75),F(74),0,5.15)
        box('lavatory',F(74),26.28,0,2.8)
        box(50 if port else 'linen',F(74),F(70),2.8,5.15)
        opening(422 if port else 472,s=F(74.5),axis='x',w=.78)
        opening(469 if port else 470,s=F(74))
        opening(423 if port else 473,s=F(70)-.63,axis='x')
        for j in range(5):
            a,b=F(70-j*3.5),F(66.5-j*3.5)
            box((52 if port else 45)+j*2,a,b,2.8,5.15)
            opening((424 if port else 474)+j,s=(a+.63 if j%2==0 else b-.63),axis='x')
        box('steward' if port else 'purser',F(52.5),F(47),2.8,5.15)
        box('service' if port else 'forward pantry',F(52.5),F(47),0,2.8)
        opening(429 if port else 479,s=F(52.5)+.63,axis='x')
        opening(471 if port else 489,s=F(47)-.7,axis='x')

        if port:
            for first,a,b in [(40,F(38),F(34)),(44,F(33),F(30))]:
                box(first,a,b,8.33,10.98)
                box(first+2,a,b,10.98,13.24)
            box('single cabin passage',F(34),F(33),8.33,12.24)
            box('C-46 recess',F(30),F(29),8.33,13.24)
            box('light locker 42',F(34),F(33),12.24,13.24)
            opening(435,x=-8.33,axis='x',w=.78)
            for i in range(490,494):opening(i,x=-11.61 if i%2==0 else None)
        else:
            box('Purser office',F(38),F(35),9.38,13.24)
            box('Enquiry office',F(35),F(29),9.38,13.24)
            opening(348,s=F(38)+.66,axis='x')
            opening(349,s=F(35),x=10.13,w=.86)
        box(62 if port else 55,F(29),F(25),8.33,13.57)
        box(64 if port else 57,F(25),F(21),8.33,13.57)
        opening(495 if port else 496)
        opening(497 if port else 550,s=F(25)-1.28,axis='x')
        opening(498 if port else 551,s=F(21)-.68,axis='x')
    assert set(links)==set(ledger),set(ledger)-set(links)
    return cells,links

def edges(poly):
    return zip(poly,poly[1:]+poly[:1])


def borders(cells,link):
    s,x,axis,w=link
    result=[]
    for label,poly in cells.items():
        for (a,l),(b,r) in edges(poly):
            if axis=='s' and a==s==b:
                delta=x-min(l,r),max(l,r)-x
            elif axis=='x' and l==x==r:
                delta=s-min(a,b),max(a,b)-s
            else:continue
            if min(delta)>0:
                result.append((label,round(min(delta)-w/2,4)))
    return result


def inside(poly,s,x):
    return sum((l>x)!=(r>x) and s<a+(x-l)*(b-a)/(r-l)
               for (a,l),(b,r) in edges(poly))%2==1


def meets(poly,s,x,ds,dx):
    # Liang–Barsky clip of each wall against a closed fixture rectangle.
    for (a,l),(b,r) in edges(poly):
        lo,hi=0.,1.
        for start,change,d in ((a-s,b-a,ds),(l-x,r-l,dx)):
            if not change:
                if abs(start)>d:lo=2
            else:
                t,u=sorted(((-d-start)/change,(d-start)/change))
                lo,hi=max(lo,t),min(hi,u)
        if lo<=hi:return True
    return False


def close(p,q,d=.03):
    return all(abs(p[i]-q[i])+1e-7 < p[i+2]+q[i+2]+d for i in (0,1))


def anchors(p,a,b,span):
    # Start at the original offset from the nearer wall, then try the
    # opposite wall and 100 mm increments. Don't rescale furniture.
    if a>b:return []
    return sorted({a,b,(a+b)/2,min(max(p,a),b),
                   *(a+i*span for i in range(1,int((b-a)/span)+1))},
                  key=lambda t:abs(t-p))


def fit(poly,old,furniture,free,entry,glass,protect=False):
    from collections import defaultdict
    offers=defaultdict(list)
    a,b,l,r=old[1:5]
    ss,xx=zip(*poly)
    left,right=min(xx),max(xx)
    first,last=min(ss),max(ss)
    for i,(_,kind,x,s,w,h,*_) in enumerate(furniture):
        u=first+s-a if s<(a+b)/2 else last+s-b
        v=left+x-l if x<(l+r)/2 else right+x-r
        for d,e in [(h/2,w/2),(w/2,h/2)]:
            # Three centimetres behind the lining. The extra column at
            # the elbow accommodates furniture along the inner bay wall.
            cols=anchors(v,left+e+.08,right-e-.08,.1)
            for j in set(xx):
                for k in [-1,1]:
                    t=j+k*(e+.08)
                    if left+e+.08<t<right-e-.08:cols.append(t)
            rows=anchors(u,first+d+.08,last-d-.08,.1)
            for t in rows:
                for z in cols:
                    if min(t-first-d,last-t-d,min(abs(z-j)-e for j in xx))>.081 and (t,z)!=(rows[0],cols[0]):continue
                    candidate=(t,z,d,e)
                    if any(close(candidate,k,.03) for k in free):continue
                    if (kind in ('Press','Shelf') or protect and kind in ('Basin','Desk')) and any(close(candidate,k,.03) for k in glass):continue
                    if not inside(poly,t,z) or meets(poly,t,z,d+.075,e+.075):continue
                    score=abs(t-u)+abs(z-v)+(d!=h/2)*.4
                    offers[i].append((score,candidate))
        offers[i]=list(dict.fromkeys(q for _,q in sorted(offers[i])))
    order=sorted(range(len(furniture)),key=lambda i:(
        furniture[i][1]!='Bed',furniture[i][1]=='Seat',not offers[i],len(offers[i]),i))
    best={}
    probes=0
    def place(idx,chosen):
        nonlocal probes,best
        if len(chosen)>len(best):
            ff=[(furniture[i][1],p) for i,p in chosen.items()]
            if berth_access(poly,ff,entry):return
            best=dict(chosen)
        if idx==len(order) or len(chosen)+len(order)-idx<=len(best):return
        i=order[idx]
        for p in offers[i]:
            if probes>180000 or len(best)==len(order):break
            probes+=1
            if any(close(p,q) for q in chosen.values()):continue
            chosen[i]=p
            place(idx+1,chosen)
            del chosen[i]
        place(idx+1,chosen)
    place(0,{})
    return best


def furnish(cells,links,nav,protect=False):
    from collections import defaultdict
    old={r[0]:r for r in nav['accommodation']}
    free=defaultdict(list)
    for link in links.values():
        s,x,axis,w=link
        for n,_ in borders(cells,link):
            # Allow the full door width to swing in either direction.
            # No hinge or handedness inferred from this exclusion test.
            d,e=(w+.08,w/2+.05) if axis=='s' else (w/2+.05,w+.08)
            free[n].append((s,x,d,e))
    layout={}
    for n,poly in cells.items():
        if n not in old:continue
        ff=[r for r in nav['fit28'] if r[0]==n]
        if ff:
            extra=[[]]
            if len(free[n])==2:
                points=[]
                for s,x,d,e in free[n]:
                    for sign in [-1,1]:
                        t,z=(s+sign*.4,x) if d>e else (s,x+sign*.4)
                        if inside(poly,t,z):points.append((t,z))
                a,b=points
                def reserve(u,v):
                    return ((u[0]+v[0])/2,(u[1]+v[1])/2,
                            abs(u[0]-v[0])/2+.26,abs(u[1]-v[1])/2+.26)
                extra=[[reserve(a,k),reserve(k,b)] for k in [(a[0],b[1]),(b[0],a[1])]]
            s,x,d,e=free[n][0]
            entry=approach(poly,(s,x,'s' if d>e else 'x',None))
            glass=[(h['s'],x,h['w']+(.084 if protect else 0),2.55 if protect else .2) for (a,x),(b,y) in edges(poly)
                   if x==y and abs(x)>12.5 for h in nav['cabinLights']
                   if h['hand']*x>0 and min(a,b)<h['s']<max(a,b)]
            chosen=max((fit(poly,old[n],ff,free[n]+g,entry,glass,protect) for g in extra),key=len)
            layout[n]=[(f[1],chosen.get(i)) for i,f in enumerate(ff)]
    return layout


def inspect(cells,links,layout):
    from collections import defaultdict
    from itertools import combinations
    mids=defaultdict(list)
    sides={}
    for key,(s,x,axis,w) in links.items():
        pair=borders(cells,links[key])
        assert len(pair)==2 and min(g for _,g in pair)>=.05,(key,pair)
        sides[key]=[n for n,g in pair]
        # Test across the threshold itself and to a landing point in each
        # room. The swing clearance test leaves the whole path unobstructed.
        for sign in [-1,1]:
            a,b=(s+sign*.40,x) if axis=='s' else (s,x+sign*.40)
            hit=[n for n in sides[key] if inside(cells[n],a,b)]
            assert len(hit)==1,(key,hit)
            mids[hit[0]].append((a,b))

    # No crossing between these side strips and the actual lifts or stairs
    # is assumed. Adjacent Grand strips meet at intentionally open ends.
    for hand in [-1,1]:
        side='Port ' if hand<0 else 'Starboard '
        for n,m,x in [('Grand side','Grand return',5.8),('Grand return','suite alley',7.68)]:
            a=side+n
            b=side+m
            t=max(s for s,_ in cells[a])
            assert t==min(s for s,_ in cells[b])
            mids[a].append((t-.4,x*hand))
            mids[b].append((t+.4,x*hand))
            sides[side+n]=[a,b]

    # Validate each axis-aligned route analytically within the polygon.
    # All corridor footprints here are convex rectangles. Also test every
    # private room with multiple openings, including C-35's bath.
    failures=[]
    segments=0
    for n,points in mids.items():
        def clear(a,b):
            p=((a[0]+b[0])/2,(a[1]+b[1])/2,abs(a[0]-b[0])/2+.26,abs(a[1]-b[1])/2+.26)
            return (inside(cells[n],*p[:2]) and not meets(cells[n],p[0],p[1],p[2]+.05,p[3]+.05)
                    and not any(close(p,q,0.) for _,q in layout.get(n,[]) if q))
        for a in points:
            if not clear(a,a):failures.append((n,a))
        for a,b in combinations(points,2):
            segments+=1
            if not any(clear(a,t) and clear(t,b) for t in [(a[0],b[1]),(b[0],a[1])]):
                failures.append((n,a,b))
    return sides,segments,failures


def berth_access(poly,items,entry):
    # Count ground-level beds with at least one reachable point along a
    # long side. A conservative 520 mm square moves on a 100 mm grid.
    beds=[p for k,p in items if k=='Bed' and p]
    if not beds:return []
    def clear(i,j):
        s,x=entry[0]+i*.1,entry[1]+j*.1
        return inside(poly,s,x) and not meets(poly,s,x,.31,.31) and not any(
            close((s,x,.26,.26),p,0.) for k,p in items if p)
    seen=set()
    todo=[(0,0)]
    reached=set()
    while todo:
        i,j=todo.pop()
        if (i,j) in seen:continue
        seen.add((i,j))
        if not clear(i,j):continue
        s,x=entry[0]+i*.1,entry[1]+j*.1
        for b in beds:
            u,v,d,e=b
            along,across=(abs(s-u),abs(x-v)) if d>e else (abs(x-v),abs(s-u))
            if along<max(d,e)-.22 and across-min(d,e)<=.43:
                reached.add(b)
        if len(reached)==len(beds):break
        todo.extend([(i-1,j),(i+1,j),(i,j-1),(i,j+1)])
    return [b for b in beds if b not in reached]


def approach(poly,link):
    s,x,axis,w=link
    for sign in [-1,1]:
        p=(s+sign*.4,x) if axis=='s' else (s,x+sign*.4)
        if inside(poly,*p):return p
    raise AssertionError(link)


def diagram(cells,links,layout,lights):
    from html import escape
    X=lambda s:round(90+26*(s-15),2)
    Y=lambda x:round(545+26*x,2)
    lines=['<svg xmlns="http://www.w3.org/2000/svg" width="1700" height="1050" viewBox="0 0 1700 1050">',
           '<title>Study 313 · Trial alignment of the C Deck forward cabins</title>',
           '<desc>Bow left and port above. Five consecutive crossings align with pairs of openings. A proposed private bathroom entrance leads from C-35. The stairs and lifts lie outside this trial.</desc>',
           '<rect width="1700" height="1050" fill="#f7f5ef"/>',
           '<g font-family="Helvetica,Arial,sans-serif" fill="#183d52">']
    def label(x,y,t,size=16,anchor='middle'):
        lines.append(f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}">{escape(t)}</text>')
    label(60,53,'C Deck   /   Forward accommodation trial',34,'start')
    label(60,92,'Study 313    ·    Bow left    /    50 mm construction allowance aft of frame lines    /    Dimensions in metres',21,'start')
    for s in range(15,74,5):
        label(X(s),152,str(s))
        lines.append(f'<path d="M{X(s)} 159v13" stroke="#183d52"/>')
    lines.append(f'<path d="M{X(15)} 159H{X(73)}" stroke="#183d52"/>')
    label(43,282,'Port')
    label(43,819,'Stbd')
    for name,poly in cells.items():
        points=' '.join(f'{X(s)},{Y(x)}' for s,x in poly)
        color=('#f3ddb6' if 'locker' in name or 'recess' in name else
               '#fff' if name in layout else '#c7e6e4')
        lines.append(f'<polygon points="{points}" fill="{color}" stroke="#16394e" stroke-width="2.2"><title>{escape(name)}</title></polygon>')
        for k,q in layout.get(name,[]):
            if not q:continue
            s,x,d,e=q
            color='#aec5d2' if k=='Bed' else '#e6e0d7'
            lines.append(f'<rect x="{X(s-d)}" y="{Y(x-e)}" width="{52*d:.2f}" height="{52*e:.2f}" fill="{color}"><title>{escape(name)} · {k}</title></rect>')
        if name.startswith('C-'):
            ss,xx=zip(*poly)
            x=(min(xx)+max(xx))/2
            if len(poly)>4:x=7.8 if x>0 else -7.8
            label(X((min(ss)+max(ss))/2),Y(x)+5,name[2:],15)
    for key,(s,x,axis,w) in links.items():
        d,e=(w/2,0) if axis=='x' else (0,w/2)
        lines.append(f'<path d="M{X(s-d)} {Y(x-e)}L{X(s+d)} {Y(x+e)}" stroke="#008175" stroke-width="5"><title>{key}</title></path>')
    for _,s,_,_,x,_ in lights:
        lines.append(f'<circle cx="{X(s)}" cy="{Y(x)}" r="4" fill="#be551c"/>')
    label(X(35),550,'First uptake and fan envelope held clear',17)
    label(X(57),550,'Grand and lifts outside trial',17)
    for f in [78.5,70.5,62.5,54.5,46.5]:
        label(X(frame(f)),945,str(f)+'F')
    label(60,987,'Green marks indicate trial entrances. Orange dots locate existing shell lights. Blue blocks preserve bed sizes. Ochre marks unresolved returns.',19,'start')
    label(60,1023,'Footprint test only. Door handing, berth use, private connections and access through the Grand still require a three-dimensional fit.',18,'start')
    return '\n'.join(lines+['</g></svg>'])+'\n'


def main(write=False):
    import io
    from collections import Counter
    nav=json.loads((ROOT/'dist/form/routes.json').read_text())
    cells,links=proposal()
    layout=furnish(cells,links,nav)
    sides,segments,failures=inspect(cells,links,layout)
    assert not failures,failures
    assert len(links)==101 and segments==469
    # Each candidate must be reachable through the transverse crossing
    # and side strips. The unresolved L marks and after recess have no route.
    reached={'Forward transverse passage'}
    for _ in range(len(cells)):
        for a,b in sides.values():
            if {a,b}&reached:reached.update([a,b])
    isolated=set(cells)-reached
    assert len(isolated)==10 and all('locker' in n or 'recess' in n for n in isolated)
    assert set(layout)<=reached
    for n,ff in layout.items():
        key=next(k for k,z in sides.items() if n in z)
        assert not berth_access(cells[n],ff,approach(cells[n],links[key])),n
    counts=Counter(k for ff in layout.values() for k,p in ff if p)
    missing=[(n,k) for n,ff in layout.items() for k,p in ff if not p]
    assert counts['Bed']==100 and sum(counts.values())==317
    assert missing==[('Port light locker','Shelf'),('Starboard light locker','Shelf')]
    lights=[]
    for h in nav['cabinLights']:
        if not 18<=h['s']<=73:continue
        hand,s,w=h['hand'],h['s'],h['w']
        [(n,a,b,x)]=[(n,a,b,x) for n,poly in cells.items() for (a,x),(b,y) in edges(poly)
                     if x==y and x*hand>12.5 and min(a,b)<s<max(a,b)]
        gap=min(abs(s-a),abs(s-b))-w-.05-.084
        assert gap>0,(n,s)
        lights.append((hand,s,h['room'],n,x,round(gap,4)))
    assert len(lights)==61
    print(len(cells),'zones,',len(reached),'connected,',len(links),'openings,',segments,'approach pairs')
    print(sum(counts.values()),'footprints,',counts['Bed'],'bedside approaches, unresolved',missing)
    print(len(lights),'light assignments, minimum sill margin',min(r[-1] for r in lights))
    def save(file,text):
        if write:file.write_text(text)
        else:assert file.read_text()==text,file
    def table(name,header,rows):
        buf=io.StringIO()
        csv.writer(buf,lineterminator='\n').writerows([header.split(),*rows])
        save(SPACES/(name+'313.csv'),buf.getvalue())
    table('thresholds','id station_m x_m axis width_m side_a side_b',
          [[k,*links[k],*sides[k]] for k in sorted(links)])
    table('lights','hand station_m exported trial x_trial_m sill_margin_m',sorted(lights))
    save(ROOT/'docs/plan-313.svg',diagram(cells,links,layout,lights))


if __name__=='__main__':
    import sys
    main('--write' in sys.argv)
