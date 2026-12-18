"""C-9 and C-10 type. Comparative stowed supports and washstand, figure 109."""
def brackets(p,L,D):
    # Wall is 50 mm beyond the bed footprint, rear face 10 mm inside.
    assert D in (.42,.375,.32) and abs(L-.985)<.001
    for j in (-1,1):
        u=j*(L-.18)
        p.box('deck',u,-D-.020,1.19,.077,.068,.80,True)
        # Support the existing hinge sleeve from below and return
        # the top catch over the folded panel to the same standard.
        p.box('buff',u,-D+.053,1.216,.056,.148,.022,True)
        p.box('buff',u,-D+.119,1.226,.056,.024,.034,True)
        p.box('buff',u,-D+.063,1.954,.044,.156,.019,True)
        p.box('buff',u,-D+.125,1.911,.041,.020,.048,True)
        p.rod('buff',(u,-D+.13,1.897),(u,-D+.15,1.897),.013,True)

def glass(p,L,D):
    assert abs(L-.365)<.001 and abs(D-.24)<.001
    # Back below the mirror clears both tap stems. Keep the rear
    # standard inside the stand footprint, independent of wall lining.
    p.box('chalk',0,-D+.018,.829,2*L-.086,.032,.324,True)
    p.box('deck',0,-D+.079,1.15,.688,.152,.035,True)
    p.box('deck',0,-D+.058,1.182,.372,.107,.544,True)
    p.box('iron',0,-D+.112,1.217,.303,.012,.476,True)
    from mirrors220 import plate
    plate(p,-D+.118,1.217,.303,.476,'Racked washstand')
    p.box('deck',0,-D+.067,1.724,.405,.135,.024,True)
    for j in (-1,1):
        p.box('deck',j*.17,-D+.116,1.183,.029,.022,.542,True)
        # Two shallow trays either side of the glass. Shaped cheeks
        # are stepped back behind the small retaining galleries.
        for i in range(2):
            z=1.263+i*.138
            u=j*.251
            p.box('deck',u,-D+.078,z,.146,.147,.024,True)
            p.box('buff',u,-D+.145,z+.055,.146,.011,.010,True)
            for k in (-1,0,1):
                x=u+k*.058
                p.rod('buff',(x,-D+.145,z+.022),(x,-D+.145,z+.06),.005,True,6)
            p.girder('deck',(j*.186,-D+.035,z+.116),(j*.306,-D+.035,z+.021),.048,.027,True)
        p.box('deck',j*.252,-D+.065,1.184,.139,.114,.077,True)
        p.rod('buff',(j*.252,-D+.12,1.222),(j*.252,-D+.14,1.222),.009,True)
