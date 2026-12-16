"""Deck edge runs. Points are (starboard, aft, height) in ship metres."""
from math import ceil
from fittings import Parts

def run(batches,section,a,b,point,bars=5,portable=False):
    n=max(1,ceil(abs(b-a)/1.78))
    d=Parts(batches,'Portable' if portable else 'Fixed',section,(0,0,0))
    detail=Parts(batches,'Detail.Sockets.%d'%int(a),section,(0,0,0))
    path=[]
    for i in range(n+1):
        x,s,z=point(a+(b-a)*i/n)
        path.append((x,-s,z))
        d.rod('chalk',(x,-s,z-.03),(x,-s,z+1.055),.027,n=6)
        d.rod('iron',(x,-s,z),(x,-s,z+.083),.056,True,6)
        detail.rod('port',(x,-s,z+.08),(x,-s,z+.105),.042,True,6)
        for h in [.349,.697,1.045]:
            detail.rod('chalk',(x,-s,z+h-.026),(x,-s,z+h+.026),.035,True,6)
    for i in range(bars):
        h=1.045-.174*i
        d.pipe('deck' if not i else 'chalk',[(x,y,z+h) for x,y,z in path],.022 if not i else .014,i>0 and section not in ('bow','stern'),6)
        if portable:
            for x,y,z in [path[0],path[-1]]:
                d.rod('iron',(x,y,z+h-.034),(x,y,z+h+.034),.047,True,6)

def edges(batches,p,q,width,deck):
    for sign in [-1,1]:
        def side(s):
            x=sign*max(0,width(s)-.07)
            return x,s,deck(x,s,'B')
        start=-p['length']
        for l,r in q.portable:
            run(batches,'bow',start,l-.036,side)
            run(batches,'bow',l+.036,r-.036,side,portable=True)
            start=r+.036
        run(batches,'bow',start,0,side)
        brace=Parts(batches,'HatchBraces','bow',(0,0,0))
        for i,s in enumerate(q.portable[-2]):
            x,s,z=side(s+(.036 if i else -.036))
            brace.rod('chalk',(x,-s,z+1.025),(x-sign*.54,-s,z),.028,True)
        def aft(s):
            x=sign*max(0,width(s)-.07)
            return x,s,deck(x,s,'P')
        run(batches,'stern',198.96,226,aft)
        # At the counter use beam as the independent variable.
        for (s,w),(t,v) in zip(q.widths,q.widths[1:]):
            if s<226:continue
            run(batches,'stern',w,v,lambda b:aft(s+(w-b)*(t-s)/(w-v)))
        for a,b,section,level in [(15.24,25.9,'bridge','B'),(154.6,182.88,'after','B')]:
            def edge(s):
                x=sign*(width(s)-.07)
                return x,s,deck(x,s,level)
            run(batches,section,a,b,edge)
    # Frame 85A looking forward and Browne's after promenade views.
    # Carry posts and coping round the shoulders of the stepped outline.
    def across(level,s,l,r):
        run(batches,'after',l,r,lambda x:(x,s,deck(x,s,level)))
    across('A',187.16,-3.06,3.06)
    across('T',q.ladder[1],-8.98,8.98)
    for sign in (-1,1):
        across('T',q.ladder[1],sign*9.71,sign*9.74)
        across('T',165.4,sign*9.74,sign*13.08)
        for s,l,r in [(170.4,10.95,13.12),(172.7,7.45,10.95),(176.3,3.06,7.45)]:
            across('A',s,sign*l,sign*r)
    a=p['stair_offset']-p['stair_width']/2
    b=a+p['stair_width']
    w=width(0)-.07
    for l,r in [(-w,-b),(-a,a),(b,w)]:
        run(batches,'bow',l,r,lambda x:(x,0,deck(x,0,'B')),6)
        # The low break plating ends at the two stair mouths.
        base=Parts(batches,'BreakPalm','bow',(0,0,0))
        n=ceil((r-l)/1.78)
        for i in range(n+1):
            x=l+(r-l)*i/n
            z=deck(x,0,'B')
            base.box('chalk',x,-.023,z-.014,.126,.024,.103,True)
            for j in [-1,1]:
                base.rod('port',(x+j*.043,-.035,z+.042),(x+j*.043,-.052,z+.042),.013,True,6)
            if i:
                base.girder('chalk',prev,(x,0,z+.04445),.017,.0889,True)
            prev=(x,0,z+.04445)
