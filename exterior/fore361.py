"""Forward face of the first-class crossway. Love 006, study 361."""
from forward299 import FORE, HALF
from berths332 import BED, SPAN

FRONT=16.68
GRID=(0,3.10,6.24,9.38,12.16)
WIDTH=.70
# Keep the inward leaf clear of the foot of the berth and the corner cupboard.
CENTRES=(1.22,4.36,7.47,10.68)

def rooms():
    for k in (-1,1):
        for i,x in enumerate(CENTRES):
            n=2*i+(2 if k<0 else 1)
            lo,hi=GRID[i]+HALF,GRID[i+1]-(0 if i==3 else HALF)
            yield [f'D-{n}','fore',FRONT+HALF,FORE-HALF,*sorted((lo*k,hi*k)),
                   FORE,k*x,WIDTH,i==3,k]

def lights():
    for key,k in [('P4',-1),('S4',1)]:
        yield key,k,None,k*GRID[-1],18.05,FRONT+HALF,FORE-HALF

def build(q,nav,area,side,end,block,base,top,floor):
    nav['rooms361']=list(rooms())
    nav['fit361']=[]
    limit=GRID[-1]
    # The port passage and racquets landing below already carry part of D.
    c,w=q.passage['centre'],q.passage['width']
    for l,r in [(-limit,c-w/2),(c+w/2,3.32),(5.95,limit)]:
        floor(l,r,FRONT,FORE)
    area('d',FRONT,FORE,-limit,limit)
    end(FRONT,-limit,limit)
    for x in [0,*[k*u for u in GRID[1:-1] for k in (-1,1)]]:
        side(x,FRONT+HALF,FORE-HALF)
    for k in (-1,1):
        x=k*limit
        nav['obstacles'].append(['d',FRONT,FORE,x-.02,x+.02])
    start=-12.35
    for x in sorted(r[7] for r in nav['rooms361']):
        gap=WIDTH/2+.042
        end(FORE,start,x-gap)
        block('chalk',x-gap,x+gap,FORE-HALF,FORE+HALF,lambda t:base(t)+2.04,top)
        start=x+gap
    end(FORE,start,12.35)
    for name,_,a,b,l,r,_,x,_,outer,k in nav['rooms361']:
        beam=r-l
        def place(label,u,s,w,d,face):
            X=k*(min(abs(l),abs(r))+u+w/2)
            nav['fit361'].append([name,label,X,s+d/2,w,d,face])
            nav['obstacles'].append(['d',s,s+d,X-w/2,X+w/2])
        # Only the two outside rooms print 2. The W and D symbols
        # remain at the inboard and outboard feet respectively.
        place('Berths 1 and 2' if outer else 'Berth 3',.024,a+.025,SPAN,BED,'out')
        place('Berth 3' if outer else 'Berth 1',beam-SPAN-.024,a+.025,SPAN,BED,'in')
        place('Wardrobe',.025,b-.635,.65,.61,'out')
        place('Drawers',beam-.65,b-.63,.625,.605,'in')
        place('Washstand',beam/2-.41,a+.024,.82,.485,'door')
