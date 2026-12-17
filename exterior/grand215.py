"""One coherent screen per first-class lift. All dimensions are model fits."""
def grille(d):
    # Keep five lower bays from LiftArch. Tie each band to the rails.
    # Rear face of the applied rods meets the existing upright bars.
    for centre in [-.528,-.264,0,.264,.528]:
        for hand in (-1,1):
            for bottom,top in [(.144,.597),(.597,1.04),(1.04,1.448)]:
                d.rod('buff',(centre-hand*.132,-.007,bottom),
                      (centre+hand*.132,-.007,top),.009,True,6)
