"""Surface treatments from the yard detail reproduced by Read. Metres."""
from math import ceil
from fittings import Parts
from skin import zone

def expansion(q,batches,deck):
    forward,after=q.expansion
    assert after-q.stewards[3]>q.stewards[6]/2+.16
    for s in q.expansion:
        region=zone(s)
        trim=Parts(batches,'Expansion',region,(0,s,0))
        fix=Parts(batches,'Detail.CoverStrip',region,(0,s,0))
        def cover(l,r,offset):
            # Follow local crown in short lengths. Only the forward side is fixed.
            n=ceil((r-l)/1.2)
            def pt(x,y,h):return x,y,deck(x,s-y,'T')+offset+h
            for i in range(n):
                a=l+(r-l)*i/n
                b=l+(r-l)*(i+1)/n
                if offset:
                    for y in [-.094,.094]:
                        trim.girder('deck',pt(a,y,-.013),pt(b,y,-.013),.137,.026,True)
                trim.girder('port',pt(a,0,.004),pt(b,0,.004),.2032,.00762,True)
                for y in [-.063,-.021,.021,.063]:
                    fix.girder('iron',pt(a,y,.008),pt(b,y,.008),.004,.001,True)
                for j in range(4):
                    x=a+(b-a)*(j+.5)/4
                    fix.rod('iron',pt(x,.081,.007),pt(x,.081,.011),.008,True,6)
        def vertical(x,level,h,side):
            z=deck(x,s,level)
            trim.box('deck',x,0,z,.009525,.217,h,True)
            for j in [-1,1]:
                y=j*.092
                trim.box('iron',x+side*.009,y,z,.009525,.03175,h,True)
                for i in range(int(h/.1016)):
                    Z=z+.05+i*.1016
                    fix.rod('port',(x+side*.012,y,Z),(x+side*.019,y,Z),.0064,True,6)
        if s==forward:cover(-7.04,7.04,2.87+.12+.0254)
        else:cover(-12.88,12.88,0)
        for sign in [-1,1]:
            vertical(sign*13.457,'B',q.levels['A'],sign)
            vertical(sign*13.197,'A',2.8956,sign)
            if s==forward:
                cover(*sorted([sign*6.95,sign*12.88]),0)
                vertical(sign*6.956,'T',2.87,sign)
            else:
                # Two narrow uprights, plated in between by completion.
                z=deck(13.12,s,'A')
                trim.box('chalk',sign*13.12,0,z+1.045,.132,.3048,1.742,True)
                for j in [-1,1]:
                    trim.box('chalk',sign*13.12,j*.1524,z,.145,.0635,2.81,True)
