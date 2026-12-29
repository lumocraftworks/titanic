"""Paired cross bunkers. Keep the protected lane in its original register."""
# Plate V tank top. Each nominal forward half includes a pair of local ash
# returns. Keep both faces of this passage clear of the stationary plant.
DEPTH=2.65
def forward(nav,part,b,lane,half,number):
    c=b-DEPTH
    nav.setdefault('forward574',[]).append([number,c,b])
    def panel(a,e,l,r):
        part('BunkerEnd574',(l+r)/2,(a+e)/2).box('chalk',0,0,0,r-l,e-a,5.63)
        nav['obstacles'].append(['ER',a,e,l,r])
    for hand in (-1,1):
        def wall(a,e,l,r):
            panel(c+a,c+e,*sorted([hand*l,hand*r]))
        # Rake the clearance around the ash ejector, not through its barrel.
        wall(-.035,.035,hand*lane+.83,5.32)
        wall(-.035,1.14,5.32,5.39)
        wall(1.07,1.14,5.39,7.18)
        wall(-.035,1.14,7.18,7.25)
        wall(-.035,.035,7.25,half)
        if hand<0 and number in (2,3,6):
            import pump578
            pump578.walls(nav,part,c,b,half,lane,number)
            continue
        panel(c-.035,b-.07,*sorted([lane+hand*.75,lane+hand*.83]))
        # Closed bank, including the narrow part behind the ejector.
        nav['obstacles'].append(['ER',c+1.14,b,*sorted([lane+hand*.83,hand*half])])
