"""Publish measured D Deck inspection sheets from the Blender export."""
from pathlib import Path
import json

root=Path(__file__).resolve().parents[1]
nav=json.loads((root/'dist/form/routes.json').read_text())
q=json.loads((root/'exterior/controls.json').read_text())
ink='#17394a'
light='#d1e8e7'
paper='#fcfaf4'
metal='#638995'
amber='#ba5c27'

def x(u):return 600+scale*u
def y(s):return 86+scale*(s-start)
def line(x1,y1,x2,y2,color=ink,width=2):
    out.append(f'<path stroke="{color}" stroke-width="{width}" d="M{x(x1):.1f} {y(y1):.1f} L{x(x2):.1f} {y(y2):.1f}"/>')
def box(l,r,a,b,color,edge='none'):
    out.append(f'<rect x="{x(l):.1f}" y="{y(a):.1f}" width="{(r-l)*scale:.1f}" height="{(b-a)*scale:.1f}" fill="{color}" stroke="{edge}"/>')
def text(u,v,t,size=15,align='middle'):
    out.append(f'<text x="{u:.1f}" y="{v:.1f}" text-anchor="{align}" font-family="Arial,sans-serif" font-size="{size}" fill="{ink}">{t}</text>')

for n,title,start,stop,scale in [(364,'Second-class cabins between side passages 1 and 2',179.25,188.6,43),
                                (365,'Second-class cabins and baths aft of passage 2',187.45,199,43),
                                (366,'Covered third-class promenade and ladderways',-5.6,16.68,36)]:
    height=round(y(stop)+125)
    out=[f'<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="{height}" viewBox="0 0 1200 {height}" role="img"><title>D Deck · {title}</title><rect width="100%" height="100%" fill="{paper}"/>']
    text(46,43,'D Deck   /   '+title,24,'start')
    text(1154,43,'PORT     ·     BOW ↑     ·     STARBOARD',15,'end')
    if n!=366:
        for hand in (-1,1):
            box(*sorted((hand*3,hand*4.25)),start,stop,light)
        for key,l,s,r,_,w in nav['branches308']:
            if start<s<stop:
                box(*sorted((l,r)),s-w/2,s+w/2,light)
                text(x((l+r)/2),y(s)+5,'Side passage '+key[1])
        labels={}
        for name,a,b,l,r in nav['rooms'+str(n)]:
            box(l,r,a,b,'#f1e4ce' if 'bath' in name else '#e5ebed')
            label=name.split()[2] if n==364 else name.split()[-1]
            labels.setdefault(name,((l+r)/2,(a+b)/2,label))
        for _,kind,u,s,w,d,*rest in nav['fit'+str(n)]:
            box(u-w/2,u+w/2,s-d/2,s+d/2,{'Transverse pair':metal,'Pair':metal,'Bath':'#ffffff','Basin':'#9cc9c2'}[kind],ink)
        for d in nav['leaves']:
            if d.get('study')==n:
                u,s=d['x'],d['s']
                v,t=d['ux']*d['w']/2,d['us']*d['w']/2
                line(u-v,s-t,u+v,s+t,amber,5)
        for u,s,label in labels.values():
            if label in ['3D','3E']:u+=.32 if u>0 else -.32
            text(x(u),y(s)+5,label)
        text(600,y((start+stop)/2)-9,'INBOARD AREA')
        text(600,y((start+stop)/2)+14,'Outside this study',14)
        text(46,height-73,'Orange   /   working doorway      •      Blue   /   paired berths      •      Green   /   washstand      •      Pale teal   /   passage',16,'start')
        note='Study labels only. Door axes and furnishings are model fits.'+('  The four sand-coloured rooms are provisional baths.' if n==365 else '')
    else:
        for a,b,w in [(start,0,8.65),(0,6,9.94),(6,15.24,11.22),(15.24,stop,11.22)]:
            box(-w,w,a,b,light)
        for i,d in [(1,16.5),(2,12)]:
            s=q['hatchStations'][i]
            box(-3.048,3.048,s-d*.1524,s+d*.1524,'#f1e4ce',ink)
            text(600,y(s),'No. '+str(i+1)+' hatch',18)
            text(600,y(s)+23,'Cargo trunk')
        for k in [-1,1]:
            for i in range(9):
                s=.47+i*1.8288
                line(3.048*k,s,(9.94 if s<6 else 11.22)*k,s,metal,1)
                if i%3==1:box(8.66*k-.1,8.66*k+.1,s-.1,s+.1,amber)
            line(8.66*k,.47,8.66*k,.47+8*1.8288,amber,1)
            c=k*q['lower']['offset']
            a,b,_=q['lower']['afterPair']
            line(c-1.2467,b,c+1.2467,b,amber,5)
            for u in [c-1.2467,c+1.2467]:line(u,a,u,b,amber,5)
        for name,low,high,u,a,b,w,*extra in nav['stairs']:
            if low=='E' and a<0:continue
            if 'U' not in [low,high] or name not in ['Fore third','Third class to E']:continue
            box(u-w/2,u+w/2,min(a,b),max(a,b),paper,ink)
            text(x(u),y((a+b)/2)+4,'C ↓' if low=='U' else 'E ↑' if a<b else 'E ↓')
        text(600,y(-3.6),'Starboard also descends to E')
        text(600,y(6.25),'Crossway')
        text(46,height-73,'Orange   /   ladder guards and estimated electrical runs      •      Sand   /   cargo trunks      •      Arrows show direction of travel',16,'start')
        note='Schematic of the fitted area. The forward starboard runs overlap in plan. Side rooms and hull curvature omitted.'
    text(46,height-33,note,15,'start')
    line(10,stop+1.1,12,stop+1.1,ink,4)
    text(x(11),y(stop+1.1)+22,'2 m')
    (root/'docs'/f'plan-{n}.svg').write_text('\n'.join(out+['</svg>','']))
