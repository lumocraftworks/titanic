"""Independent Hall drives. See study 217 for evidence and working allowances."""

def drive(d):
    y, z = -1.35, 1.19
    for side in (-1, 1):
        def shaft(a, b, r, material='port'):
            d.rod(material, (side*a, y, z), (side*b, y, z), r, True, 16)

        # Independent halves with a separate crank throw in each. The two
        # crank webs in hall209 run at 0.56 ± 0.107 m from the centre.
        shaft(.037, .46, .084)
        shaft(.66, 1.025, .084)
        shaft(.18, .267, .172, 'iron')
        shaft(.267, .296, .136)
        shaft(.384, .417, .106, 'iron')
        shaft(.703, .736, .106, 'iron')
        shaft(.76, .80, .121, 'buff')
        shaft(1.01, 1.031, .124, 'buff')
        shaft(1.031, 1.044, .071, 'iron')
        # Pedestal shoulders, removable cap, paired studs and oil cup.
        x = side*.906
        d.box('port', x, y, .713, .248, .449, .064, True)
        d.box('iron', x, y, 1.127, .19, .444, .068, True)
        d.box('port', x, y, 1.195, .186, .444, .046, True)
        for k in (-1, 1):
            v = y+k*.18
            d.girder('iron', (x, v, .756), (x, y+k*.133, 1.134), .09, .057, True)
            d.rod('buff', (x, v, 1.24), (x, v, 1.272), .031, True, 6)
            d.rod('iron', (x, v, 1.272), (x, v, 1.289), .017, True)
        for a, b, r, m in [(1.332, 1.383, .016, 'iron'),
                           (1.383, 1.435, .035, 'buff'),
                           (1.435, 1.449, .041, 'iron')]:
            d.rod(m, (x, y, a), (x, y, b), r, True, 10)
