"""Static compound circulating-engine study. Dimensions and limits in study 113."""
from fittings import Parts

def drive(base,hand,section,dims):
    part=Parts(base.batches,'Crank113',section,base.origin)
    def journal(a,b,r,y=0,h=1.1,m='iron'):
        part.rod(m,(hand*a,y,h),(hand*b,y,h),r,True,16)
    throw=dims['stroke']*.0254/2
    # Split the old straight shaft at both big ends. Show a quarter turn
    # between cranks. Relative phase and frame details are comparative.
    for a,b in [(-1.27,.452),(.708,1.422),(1.678,1.97)]:
        journal(a,b,.086)
    for u in (.18,1.065,1.89):
        part.box('iron',hand*u,0,.16,.15,.28,.94,True)
        journal(u-.094,u+.094,.135,m='buff')
        part.box('port',hand*u,0,1.16,.19,.35,.05,True)
        for j in (-1,1):
            part.rod('buff',(hand*u,.144*j,1.21),(hand*u,.144*j,1.244),.019,True,6)
    for u,y,h in [(.58,throw,1.1),(1.55,0,1.1+throw)]:
        x=hand*u
        cross=h+(.49**2-y*y)**.5
        journal(u-.128,u+.128,.054,y,h)
        for j in (-1,1):
            X=hand*(u+j*.103)
            part.girder('iron',(X,0,1.1),(X,y,h),(.05 if y else .15),(.15 if y else .05),True)
            for v,z in [(0,1.1),(y,h)]:
                journal(u+j*.103-.025,u+j*.103+.025,.086,v,z)
        journal(u-.078,u+.078,.091,y,h,'buff')
        part.rod('iron',(x,y,h),(x,0,cross),.048,True,12)
        journal(u-.102,u+.102,.068,0,cross,'buff')
        part.rod('buff',(x,0,cross),(x,0,1.92),.039,True,12)
        part.rod('port',(x,0,1.868),(x,0,1.92),.088,True,16)
        for j in (-1,1):
            part.box('iron',x,j*.104,1.33,.12,.032,.59,True)
            part.box('port',x,j*.073,cross-.059,.18,.03,.118,True)
