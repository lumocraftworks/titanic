"""Paired cross bunkers. Keep the protected lane in its original register."""
# Plate V tank top. At F the two pairs of ash ejectors face away from
# each other. The after end of No. 4 has no such pair at G.
DEPTH=2.65
def depth(number):
    # Plate V at F has a longer bank ahead of the watertight division.
    return 3.45 if number==5 else DEPTH

# Clear the upright and the lateral run to the casing. These offsets
# describe the actual model envelope, not yard dimensions.
RECESS=.75
# Plate V tank-top hopper centres. Each pair is (off centre, into bank)
# in metres. At F the stokeholds face each other across the division.
ASH={
    6:((7.78,.24),(7.13,.19)),
    5:((7.60,.075),(7.60,.075)),
    4:((7.60,.075),(7.60,.075)),
    3:((7.07,.27),(7.70,.19)),
    2:((5.29,.42),(7.89,.32)),
}
def cheeks(wall,front,x=7.60,inset=.075):
    end=RECESS+inset-.075
    for u in (x-1.07,x+1.29):wall(-front,end,u,u+.07)
    wall(end-.07,end,x-1,x+1.29)

def forward(nav,part,b,lane,half,number):
    c=b-depth(number)
    nav.setdefault('forward574',[]).append([number,c,b])
    def panel(a,e,l,r):
        part('BunkerEnd574',(l+r)/2,(a+e)/2).box('chalk',0,0,0,r-l,e-a,5.63)
        nav['obstacles'].append(['ER',a,e,l,r])
    for hand in (-1,1):
        def wall(a,e,l,r):
            panel(c+a,c+e,*sorted([hand*l,hand*r]))
        # Rake the clearance around the ash ejector, not through its barrel.
        if number==4 and hand>0:
            import coal593
            coal593.recess(nav,part,c,b,lane+.83,half)
        elif number==4:
            wall(-.035,.035,hand*lane+.83,half)
        else:
            x,inset=ASH[number][hand>0]
            wall(-.035,.035,hand*lane+.83,x-1.07)
            cheeks(wall,.035,x,inset)
            wall(-.035,.035,x+1.36,half)
        if hand<0 and number in (2,3,5,6):
            import pump578
            pump578.walls(nav,part,c,b,half,lane,number)
            continue
        panel(c-.035,b-.07,*sorted([lane+hand*.75,lane+hand*.83]))
        # Closed bank, including the narrow part behind the ejector.
        if number!=4 or hand<0:
            nav['obstacles'].append(['ER',c+1.14,b,*sorted([lane+hand*.83,hand*half])])
