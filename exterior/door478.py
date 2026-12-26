"""Compact return leaves for the two aft G court cabins, study 478."""
from fittings import Parts
from doors29 import record,leaves


def compact(d,w,h):
    # Keep joinery.door material and primitive order for existing face IDs.
    assert abs(w-.825)<.0001 and h==1.96 and d.axis.x==-1
    record(d,w,h)
    leaves[-1]['roundLight']=False
    u=w/2-.068
    d.box('iron',u,-.034,.87,.068,.01,.213,True)
    d.rod('iron',(u,-.034,1),(u,-.076,1),.011,True)
    d.rod('iron',(u,-.076,1),(u,-.076,.90),.012,True)
    fixed=Parts(d.batches,'FixedJamb.'+d.name,d.section,d.origin,d.axis[:2])
    d.box('deck',0,-.014,.038,w,.028,h-.041)
    fixed.box('iron',0,0,0,w+.10,.120,.035,True)
    for j in (-1,1):
        fixed.box('chalk',j*(w/2+.038),0,0,.050,.100,h+.06,True)
        d.box('deck',j*(w/2-.052),.005,.067,.066,.010,h-.13,True)
    fixed.box('chalk',0,0,h,w+.12,.120,.079,True)
    for z in (.066,.75,h-.118):
        d.box('deck',0,.005,z,w-.09,.010,.058,True)
    # Barrel centres coincide with the registered pivot at local (-w/2,0).
    for z in (.28,1.04,h-.26):
        d.rod('iron',(-w/2,0,z),(-w/2,0,z+.105),.009,True,6)
    d.rod('iron',(u,.005,1),(u,.048,1),.011,True)
    d.rod('iron',(u,.048,1),(u,.048,.90),.012,True)
    trim=Parts(d.batches,'Detail.DoorTrim.'+d.name,d.section,d.origin,d.axis[:2])
    for z in (.28,1.04,h-.26):
        trim.box('iron',-w/2+.061,.0055,z+.009,.121,.005,.087,True)
        for x in (.041,.102):
            trim.rod('port',(x-w/2,.008,z+.05),(x-w/2,.011,z+.05),.007,True,6)
    trim.box('port',0,.003,.165,w-.179,.006,.117,True)
    for j in (-1,1):
        trim.box('iron',j*(w/2-.011),.004,.065,.018,.008,h-.096,True)
        for z in (.13,.196):
            trim.rod('iron',(j*(w/2-.117),.006,z),(j*(w/2-.117),.010,z),.008,True,6)
    trim.box('iron',u,.005,.829,.079,.010,.251,True)
    trim.rod('port',(u,.010,.912),(u,.013,.912),.016,True)
    for j in (-1,1):
        d.box('deck',j*(w/2-.052),-.033,.067,.066,.010,h-.13,True)
    for z in (.066,.75,h-.118):
        d.box('deck',0,-.033,z,w-.09,.010,.058,True)
    trim.box('port',0,-.031,.165,w-.179,.006,.117,True)
    trim.rod('port',(u,-.039,.912),(u,-.042,.912),.016,True)
