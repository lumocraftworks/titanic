"""Compare unsampled markers to tested crossings, without inventing links."""
import csv
from collections import defaultdict
from math import hypot, floor
from access import orlop573

def report(atlas,routes,levels,out,near):
    with (out/'markers35.csv').open() as f:
        pending={(r['id'],int(r['point'])) for r in csv.DictReader(f) if r['within_0.35_m']=='no'}
    links={l['id']:l for l in atlas['links']}
    spaces={r['id']:r for r in atlas['spaces']}
    # Find offsets along actual shared edges only. Restrict matches to
    # the two registered footprints, including a 150 mm return on each side.
    sides=defaultdict(list)
    def inside(box,x,s):
        a,b,l,r=box
        return a+.15<s<b-.15 and l+.15<x<r-.15
    for key,j in sorted(pending):
        link=links[key]
        if link['kind']!='open edge' or len(link['spaces'])!=2:continue
        d,s,x,*_=link['points'][j-1]
        a,b=[spaces[i] for i in link['spaces']]
        if not a['deck']==b['deck']==d or 'V' in (a['kind'],b['kind']):continue
        longitudinal=link.get('face') in ('p','s')
        axis=x if longitudinal else s
        span=slice(2,4) if longitudinal else slice(0,2)
        if not all(min(abs(axis-v) for v in r['box'][span])<.003 for r in (a,b)):continue
        sides[d,longitudinal,floor(axis)].append((key,axis,a['box'],b['box'],s if longitudinal else x))
    hits=defaultdict(list)
    for line in routes:
        for i in range(2,len(line)-3):
            x,s,k=line[i]
            if not isinstance(k,str) or k.isdigit():continue
            u,v,h=line[i+1]
            if h!=k or hypot(u-x,v-s)>.12:continue
            d='B' if k=='W' and s<0 else levels[k]
            if k=='EP' and orlop573(x,s):d='Orlop'
            if k=='Pipe' and s>atlas['bulkheads']['D']:d='Hold'
            for across,start,end,jump,target in [(True,x,u,s,v),(False,s,v,x,u)]:
                if start==end:continue
                for cell in range(floor(min(start,end)),floor(max(start,end))+1):
                    for key,axis,A,B,centre in sides[d,across,cell]:
                        if not min(start,end)<=axis<max(start,end):continue
                        p,q=line[i-2],line[i+3]
                        if any(pt[2]!=k for pt in line[i-2:i+4]) or hypot(q[0]-p[0],q[1]-p[1])>.6:continue
                        if not ((inside(A,*p[:2]) and inside(B,*q[:2])) or
                                (inside(B,*p[:2]) and inside(A,*q[:2]))):continue
                        pos=jump+(target-jump)*(axis-start)/(end-start)
                        hits[key,end>start,k].append(pos)
    with (out/'offsets81.csv').open('w',newline='') as f:
        write=csv.writer(f,lineterminator='\n').writerow
        write(['id','point','deck','finding','level','starboard_m','station_m','offset_m'])
        for key,j in sorted(pending):
            link=links[key]
            d,s,x,*level=link['points'][j-1]
            cross=link.get('face') in ('p','s')
            samples=[]
            for name,direction,k in hits:
                if name!=key or not direction:continue
                for pos in hits[key,True,k]:
                    if any(abs(other-pos)<=.05 for other in hits.get((key,False,k),())):
                        samples.append((abs(pos-(s if cross else x)),k,x if cross else pos,pos if cross else s))
            if samples:
                gap,k,u,v=min(samples)
                write([key,j,d,'Offset crossing in both directions',k,round(u,3),round(v,3),round(gap,3)])
            elif link['kind']=='closed boundary':
                write([key,j,d,'Documented solid division','','','',''])
            elif key=='X061':
                # Preserve the geometric centre. Check both 790 mm lanes
                # on the named landing, excluding numeric flight levels.
                for hand in (-1,1):
                    lane=hand*.79
                    assert any(k==level[0] and hypot(u-s,v-lane)<=.35
                               for a in range(floor(s)-1,floor(s)+2)
                               for b in range(floor(lane)-1,floor(lane)+2)
                               for u,v,k in near[d,a,b]),(key,j,hand)
                write([key,j,d,'Paired stair lanes',level[0],0.79,s,0.79])
            else:
                write([key,j,d,'No paired offset established','','','',''])
