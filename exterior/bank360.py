"""After half of the P4 / S4 transverse bank on Love 006."""
from forward299 import PORT, STBD, HALF
from cross353 import AFT, LIMIT
from berths332 import BED, SPAN

DIV=9.43
WIDTH=.70
END=24.
def rooms():
    for k,entry in [(-1,PORT[0]),(1,STBD[1])]:
        for outer in (False,True):
            n=(10 if k<0 else 9)+2*outer
            lo,hi=(DIV+HALF,LIMIT) if outer else (abs(entry)+HALF,DIV-HALF)
            yield [f'D-{n}',('P4' if k<0 else 'S4'),AFT+HALF,END-.05,
                   *sorted((lo*k,hi*k)),AFT,k*(lo+(1.26 if outer else 1.04)),WIDTH,outer,k]

def lights():
    for key,k in [('P4',-1),('S4',1)]:
        for s,u,v in [(21.70,AFT+HALF,22.625),(23.55,22.625,END-.05)]:
            yield key,k,None,k*LIMIT,s,u,v

def build(nav,area,side,end,block,base,top,floor,cover,entry,shared,k):
    # Alley wall and the transverse wall at 24 m already exist.
    if k<0:
        nav['rooms360']=list(rooms())
        nav['fit360']=[]
    l,r=sorted((entry,k*LIMIT))
    if k<0:floor(-LIMIT,shared,AFT,END)
    else:
        floor(entry,LIMIT,AFT,21.52)
        floor(shared,LIMIT,21.52,END)
    cover(l,r,AFT,END)
    area('d',AFT,END,l,r)
    side(k*DIV,AFT+HALF,END-.05)
    nav['obstacles'].append(['d',AFT,END,k*LIMIT-.02,k*LIMIT+.02])
    start=min(entry+k*HALF,k*LIMIT)
    for x in sorted(row[7] for row in nav['rooms360'] if row[7]*k>0):
        gap=WIDTH/2+.042
        end(AFT,start,x-gap)
        block('chalk',x-gap,x+gap,AFT-HALF,AFT+HALF,lambda t:base(t)+2.04,top)
        start=x+gap
    end(AFT,start,max(entry+k*HALF,k*LIMIT))
    for name,_,a,b,left,right,_,x,_,outer,_ in nav['rooms360']:
        if x*k<0:continue
        edge=min(abs(left),abs(right))
        beam=right-left
        def place(label,u,s,w,d,face):
            X=k*(edge+u+w/2)
            nav['fit360'].append([name,label,X,s+d/2,w,d,face])
            nav['obstacles'].append(['d',s,s+d,X-w/2,X+w/2])
        if not outer:
            place('Berths 1 and 2',.024,b-BED-.026,SPAN,BED,'out')
            place('Berth 3',beam-SPAN-.024,a+.034,SPAN,BED,'in')
            place('Wardrobe',.025,a+.025,.545,.55,'out')
            place('Dressing table',.025,a+.60,.51,.75,'out')
            place('Washstand',.96,b-.52,.812,.485,'door')
        else:
            place('Berths 1 and 2',.024,a+.035,SPAN,BED,'out')
            place('Berth 3',beam-SPAN-.025,a+.62,SPAN,BED,'in')
            place('Drawers',beam-.54,a+.035,.51,.53,'in')
            place('Drawers',beam-.54,b-.57,.51,.53,'in')
            for j in range(2):place('Wardrobe',.024+j*.38,a+2.055,.36,.495,'back')
            place('Return',1.29,b-.91,beam-1.31,.056,'door')
            place('Washstand',1.31,b-1.425,.745,.485,'door')
