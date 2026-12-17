"""Main dynamo gallery instruments, facing the electrician. See study 136."""
from math import cos, sin, tau
from fittings import Parts

def meters(bank):
    def group(name):
        return Parts(bank.batches,name+'136',bank.section,bank.origin)
    amps=group('Ammeter')
    units=group('Integrator')
    volts=group('Voltmeter')

    def dial(d,x,z,r):
        # Restrained scale divisions, no invented operating reading.
        for m,y,Y,k in [('iron',-.105,.018,1),('buff',.018,.036,.97),
                        ('chalk',.036,.041,.862)]:
            d.rod(m,(x,y,z),(x,Y,z),r*k,True,32)
        d.rod('port',(x,.041,z-.29*r),(x,.055,z-.29*r),.08*r,True,12)
        for j in range(-5,6):
            a=j*tau/32
            def mark(k):
                return x+r*k*sin(a),.044,z+r*k*cos(a)
            d.rod('iron',mark(.62 if j%5==0 else .71),mark(.813),.003,True,5)

    for hand in [-1,1]:
        for station in [.56,1.72]:
            # Pillars rise through the spaces between the lever pivots.
            x=hand*(station+.095)
            amps.box('iron',x,-.076,.85,.066,.066,.92,True)
            amps.box('port',x,-.076,1.53,.207,.072,.038,True)
            dial(amps,x,1.692,.152)
            u=x+hand*.305
            units.box('iron',(x+u)/2,-.076,1.526,.446,.072,.034,True)
            units.box('port',u,-.045,1.56,.228,.127,.256,True)
            units.box('iron',u,.025,1.586,.194,.015,.203,True)
            units.box('chalk',u,.036,1.716,.145,.009,.038,True)
            units.rod('buff',(u,.032,1.648),(u,.047,1.648),.038,True,20)
            for dx in [-.084,.084]:
                for z in [1.602,1.773]:
                    units.rod('buff',(u+dx,.032,z),(u+dx,.043,z),.007,True,6)
    # Common stand astride the narrow joint between the two inner desks.
    volts.box('iron',0,-.078,.85,.282,.070,.055,True)
    volts.box('port',0,-.078,.905,.054,.055,.979,True)
    for z in [1.593,1.866]:
        volts.box('iron',0,-.074,z-.015,.306,.053,.03,True)
        for x in [-.145,.145]:
            volts.rod('buff',(x,-.035,z-.135),(x,-.035,z+.135),.018,True,10)
            dial(volts,x,z,.118)
