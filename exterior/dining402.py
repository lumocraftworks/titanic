"""C Deck staff dining. Estimated furniture around the documented entrances."""
from detail33 import seat,turn
from craft34 import cushion

def table(p,length,depth):
    # Plain dining board with eased corners, shallow aprons and two
    # pedestal feet. Keep clear knee space on both long sides.
    seat(p,'deck',0,0,.728,length,depth,.043,.046,.007)
    for sign in (-1,1):
        p.box('deck',0,sign*(depth/2-.066),.657,length-.14,.04,.071,True)
        p.box('deck',sign*(length/2-.087),0,.657,.043,depth-.16,.071,True)
        x=sign*length*.27
        turn(p,'iron',x,0,[(0,.147),(.027,.147),(.039,.115),(.052,.076),
            (.163,.060),(.18,.065),(.193,.049),(.53,.049),(.546,.061),
            (.577,.061),(.6,.049),(.667,.064),(.707,.12),(.728,.12)],12)
        for i in (-1,1):
            turn(p,'buff',x,i*.122,[(.027,.012),(.035,.011)],6)

def settee(p,length,depth):
    # Fitted seat with a pair of drawer fronts, one continuous loose squab
    # and a padded back. Local +v faces the table.
    a,b=length/2,depth/2
    p.box('deck',0,-.025,.018,length-.085,depth-.13,.077,True)
    p.box('deck',0,0,.095,length-.036,depth-.042,.292,True)
    for k in (-1,1):
        x=k*(a-.03)/2
        p.box('deck',x,b-.023,.132,a-.066,.018,.211,True)
        p.box('deck',x,b-.013,.151,a-.104,.008,.172,True)
        p.box('buff',x,b-.007,.252,.122,.006,.032,True)
        p.box('deck',k*(a-.031),0,.096,.053,depth-.02,.49,True)
        seat(p,'deck',k*(a-.036),0,.584,.071,depth,.044,.025,.006)
    cushion(p,'deck',0,.046,.387,length-.132,depth-.121,.098)
    p.box('deck',0,.056-b,.382,length-.025,.081,.526,True)
    for u in [-1,1]:
        p.box('deck',u*(a-.042),.062-b,.396,.073,.112,.55,True)
    # Roll the front of the back pad away from the top and bottom rails.
    p.sweep('deck',[[(x,v-b,z) for x,v in [(.09-a,.084),(a-.09,.084),
        (a-.09,d),(a-.124,d+.015),(.124-a,d+.015),(.09-a,d)]]
        for z,d in [(.479,.135),(.512,.173),(.82,.146),(.856,.114)]],True)
    seat(p,'deck',0,.069-b,.908,length,.135,.046,.037,.007)
