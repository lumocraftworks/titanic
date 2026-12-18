"""D-38 and D-39. Love 006, 6000 × 4000. Station aft, x starboard."""
from csv import DictReader
from pathlib import Path
from forward299 import HALF
from berths332 import BED,SPAN

WIDTH=.70
# The review markers of study 353 already give the two entry centres.
def entries():
    with (Path(__file__).resolve().parents[1]/'docs/spaces/d291.csv').open() as f:
        for row in DictReader(f):
            if row['ref'] not in ('D-38','D-39'):continue
            k=-1 if row['side']=='P' else 1
            x=round((int(row['entry_v'])-2015)/(60.40 if k<0 else 60.66),4)
            yield row['ref'],k,x

def build(nav,area,side,end,block,base,top,floor,cover,port,starboard,a,b):
    # D-40 and D-41 supply the outboard divisions. The four forward
    # bath rooms supply the aft lining. The centreline is shared.
    nav['rooms357']=[]
    nav['fit357']=[]
    floor(port,starboard,a,b)
    cover(port,starboard,a,b)
    side(0,a,b)
    gap=WIDTH/2+.042
    start=port
    for name,k,x in entries():
        l,r=(port,0) if k<0 else (0,starboard)
        area('d',a,b,l,r)
        end(a,start,x-gap)
        block('chalk',x-gap,x+gap,a-HALF,a+HALF,lambda t:base(t)+2.04,top)
        start=x+gap
        # Keep each hinge inboard so the open leaf clears the wardrobe.
        nav['rooms357'].append([name,'centre',a+HALF,b-HALF,l+HALF,r-HALF,a,x,WIDTH,False,k])
        def place(label,offset,t,w,d,facing):
            centre=k*offset
            nav['fit357'].append([name,label,centre,t,w,d,facing])
            nav['obstacles'].append(['d',t-d/2,t+d/2,centre-w/2,centre+w/2])
        # The numbered pair lies outboard in both rooms, opposite
        # the distribution in the nearby tandem cabins.
        outer=max(abs(l),abs(r))-HALF
        head=b-HALF-.026
        place('Berths 1 and 2',outer-.025-SPAN/2,head-BED/2,SPAN,BED,'in')
        place('Berth 3',HALF+.025+SPAN/2,head-BED/2,SPAN,BED,'out')
        place('Dressing table',.405,a+.642,.678,.784,'out')
        place('Wardrobe',outer-.306,a+.445,.554,.755,'in')
        place('Washstand',1.64,b-.316,.812,.485,'door')
    end(a,start,starboard)
