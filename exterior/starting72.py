"""Fitted starting-platform instruments. See Study 72 for uncertain fittings."""
from math import sin,cos
from fittings import Parts

def install(q,nav,batches):
    z=q.levels['EP']
    def station(name,x,s,half_width,half_run):
        nav['obstacles'].append(['EP',s-half_run,s+half_run,x-half_width,x+half_width])
        return Parts(batches,name,'after',(x,s,z))
    for hand in (-1,1):
        # Match the bridge instrument family with dials facing the watch aisle.
        d=station('Order72',hand*2.026,129.75,.211,.25)
        def axial(mat,r,start,end):
            d.rod(mat,(-hand*start,0,1.29),(-hand*end,0,1.29),r,True,24)
        for a,b,r,m in [(0,.05,.188,'iron'),(.05,.17,.135,'port'),
                        (.17,1.11,.082,'port'),(.97,1.055,.11,'buff')]:
            d.rod(m,(0,0,a),(0,0,b),r,True,16)
        axial('port',.236,-.117,.105)
        axial('buff',.247,.098,.126)
        axial('chalk',.217,.126,.131)
        for j in range(-7,8):
            def mark(r):return (-hand*.135,r*sin(j*.345),1.29+r*cos(j*.345))
            d.rod('iron',mark(.143),mark(.207),.005,True,5)
        axial('iron',.038,.13,.206)
        d.rod('iron',(-hand*.149,0,1.29),(-hand*.149,0,1.47),.012,True)
        d.rod('buff',(-hand*.18,0,1.29),(-hand*.18,.148,1.60),.016,True)
        d.rod('deck',(-hand*.18,.148,1.60),(-hand*.18,.182,1.67),.031,True)
        # Existing main stop wheel and column from Study 68.
        nav['obstacles'].append(['EP',130.54,131.20,hand*2.25-.17,hand*2.25+.17])
    # Adjacent main and change-over controls. Only the local pivots and
    # guide quadrants are modeled, pending evidence for the hydraulic runs.
    e=station('Reverse72',-2.018,131.96,.215,.408)
    e.box('iron',0,0,0,.404,.76,.064,True)
    e.box('port',0,0,.064,.26,.51,.58,True)
    e.box('iron',0,0,.644,.39,.69,.054,True)
    e.rod('buff',(-.196,0,.783),(.196,0,.783),.052,True,16)
    for i in [-1,1]:
        x=i*.097
        for j in [-1,1]:
            X=x+j*.05
            for k in [-1,1]:
                e.rod('port',(X,k*.245,.684),(X,k*.235,.989),.034,True)
            e.rod('iron',(X,0,.685),(X,0,.783),.036,True)
            e.pipe('buff',[(X,.318*sin(a*.1),.783+.318*cos(a*.1)) for a in range(-9,10)],.017,True,8)
        t=.266*i
        def p(r):return (x,r*sin(t),.783+r*cos(t))
        e.rod('iron',p(0),p(.449),.021,True,10)
        e.rod('buff',p(.432),p(.469),.035,True,12)
        e.rod('deck',p(.469),p(.626),.032,True,12)
    nav['plantWalks'].append([[.45,130.78,'ER'],[1.365,130.78,'ER'],[1.365,134.38,'EP'],
                             [0,134.38,'EP'],[0,129.75,'EP']])
    nav['plantWalks'].append([[-1.365,129.30,'EP'],[-1.365,131.96,'EP'],
                             [1.365,131.96,'EP'],[1.365,129.75,'EP'],[-1.365,129.75,'EP']])
