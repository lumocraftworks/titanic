"""After D landing support, stopped forward of the peak ladder. Study 349."""
END=215.75

def install(q,nav,box):
    aft=q.wellStairs['aft']
    a,w=aft['stations'][-1],aft['room']
    door=next(s for name,k,h,x,s,u in nav['lifts52'] if name=='Afterpeak E')
    assert END<door-.47-.25
    z=q.levels['V']
    assert abs(q.levels['C']-z-9.5*.3048)<1e-5
    # Match the sheer, crown and 115 mm allowance of the existing landing.
    box('shell','deck',0,(a+END)/2,z-.115,w,END-a,.115)
