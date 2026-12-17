"""One coherent screen per first-class lift. All dimensions are model fits."""
def grille(d):
    # Keep five lower bays from LiftArch. Tie each band to the rails.
    # Rear face of the applied rods meets the existing upright bars.
    for centre in [-.528,-.264,0,.264,.528]:
        for bottom,top in [(.144,.597),(.597,1.04),(1.04,1.448)]:
            for hand in (-1,1):
                d.rod('buff',(centre-hand*.132,-.007,bottom),
                      (centre+hand*.132,-.007,top),.009,True,6)
            # Fitted fastener at each crossing. Exact hardware unconfirmed.
            z=(bottom+top)/2
            d.rod('buff',(centre,-.013,z),(centre,-.026,z),.018,True,8)
