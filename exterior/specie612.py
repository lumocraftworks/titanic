"""Orlop006. Inspect the reserve inside its boundary. No hatch crossing."""
from fittings import Parts


def build(ctx):
    q,nav,_,batches,deck,_=ctx
    k='Specie'
    base=q.levels[k]
    assert base==q.levels['Mail']==q.levels['Baggage']
    _,cargo,_,_,_,height,b,_,axis,r=q.cargo37[2][:10]
    # Continue the plate and underdeck of the two neighbouring holds.
    # Keep the existing port and starboard partitions as the inside faces.
    a,h,wall=6.72,2.20,.06
    assert base-.07>q.levels[cargo]+height
    assert axis==0 and r==3.048 and b==9.40
    assert min(deck(x,s,'g')-base for s in (a,b) for x in (0,r))>h+.035+.085
    t=Parts(batches,'Specie612','well',(0,0,base))
    t.box('deck',r/2,-(a+b)/2,-.07,r,b-a,.07)
    t.box('chalk',r/2,-(a+b)/2,h,r,b-a,.035)
    nav['areas'].append([k,a,b,0,r])
    def stop(u,v,l,R):
        nav['obstacles'].append([k,u,v,l,R])
    for u in (a,b-wall):
        t.box('chalk',r/2,-u-wall/2,0,r,wall,h)
        stop(u,u+wall,0,r)
    stop(a,b,-wall,0)
    stop(a,b,r,r+wall)

    # Show only the measured span against the continuous lining. The
    # datum strips stop short of either horizontal. No threshold or leaf.
    for x in (1.35,2.21):
        t.box('iron',x,-b+wall+.006,.11,.023,.012,h-.22,True)
        stop(b-wall-.012,b-wall,x-.012,x+.012)

    # Trial storage based on a 1912 account of another British liner.
    # One independent rack with three ledges and raised retaining edges.
    # Keep it empty. The size, stock, number and position are estimates.
    t=Parts(batches,'SpecieRack612','well',(0,0,base))
    u=a+wall+.025
    v=u+.40
    stop(u,v,.264,2.784)
    for x in (.304,1.524,2.744):
        for s in (u+.04,v-.04):
            t.box('iron',x,-s,0,.080,.080,.016,True)
            t.box('iron',x,-s,.016,.032,.032,1.654,True)
    for shelf in (.24,.84,1.44):
        for x in (.914,2.134):
            t.box('deck',x,-(u+v)/2,shelf,1.188,.390,.036,True)
            t.box('iron',x,-v+.015,shelf+.036,1.188,.020,.047,True)
            for s in (u+.04,v-.04):
                t.box('iron',x,-s,shelf-.036,1.188,.032,.036,True)
        for x in (.304,1.524,2.744):
            t.box('iron',x,-(u+v)/2,shelf-.036,.032,.288,.036,True)
            for s,d in ((u+.056,1),(v-.056,-1)):
                t.girder('iron',(x,-s,shelf-.167),(x,-s-d*.129,shelf-.040),.022,.016,True)

    paths=[[[x,s,k] for x,s in line] for line in (
        ((.4,7.6),(1.78,7.6),(2.6,7.6),(2.6,8.9),(1.78,8.9),(.4,8.9),(.4,7.6)),
        ((1.78,8.9),(1.78,7.6)))]
    nav['specie612']=paths
