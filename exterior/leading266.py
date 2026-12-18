"""D dining screens. Comparative leading after Shipbuilder figure 75, study 266."""
from math import cos, sin, tau, hypot


def leading(d, width):
    # Coordinates on the pane, measured from its centre. Model only the
    # raised interior face of the came. The reverse uses the same two-sided
    # surface seen through the glass, as on the existing window assemblies.
    vertices, faces = [], []
    def normal(a, b):
        dx, dz = b[0]-a[0], b[1]-a[1]
        length = hypot(dx, dz)
        return -dz/length, dx/length

    def run(points, half=.006, closed=True):
        start = len(vertices)
        for i, (x, h) in enumerate(points):
            a = points[i-1] if closed or i else points[i]
            b = points[(i+1) % len(points)] if closed or i+1 < len(points) else points[i]
            # Bisect each joint so the two facets meet at a single mitre.
            p = (x, h)
            u, v = normal(a, p) if a != p else normal(p, b)
            r, s = normal(p, b) if b != p else (u, v)
            scale = half/(1+u*r+v*s)
            dx, dz = (u+r)*scale, (v+s)*scale
            vertices.extend([(x-dx, .021, .77+h-dz),
                             (x, .021+half*1.6, .77+h),
                             (x+dx, .021, .77+h+dz)])
        for i in range(start, len(vertices) if closed else len(vertices)-3, 3):
            j = i+3 if i+3 < len(vertices) else start
            faces.extend([(i, i+1, j+1, j), (i+1, i+2, j+2, j+1)])

    def strip(a, b):
        run([a, b], closed=False)

    edge, top, radius = width/2-.060, .700, .204
    run([(-edge,-top), (edge,-top), (edge,top), (-edge,top)], .009)
    # Centre roundel and eight radial bars. Use the same vertices for
    # the four compass points where the surrounding diamonds meet it.
    def circle(r):
        return [(r*cos(i*tau/16), r*sin(i*tau/16)) for i in range(16)]
    outer, inner = circle(radius), circle(.120)
    run(outer, .009)
    run(inner, .007)
    for i in range(0, 16, 2):
        strip(inner[i], outer[i])

    # Three columns of quarries, with a short row beside the border.
    # Keep the broadest fields centred on the actual pair of sidelights.
    step = edge/3
    for sign in (-1, 1):
        for low, high in [(radius, .512), (.512, top)]:
            mid = sign*(low+high)/2
            for x in (-2*step, 0, 2*step):
                run([(x-step,mid), (x,sign*low), (x+step,mid), (x,sign*high)])
        run([(sign*radius,0), (sign*2*step,radius),
              (sign*edge,0), (sign*2*step,-radius)])
        strip((sign*edge,0), (sign*width/2,0))
        strip((0,sign*top), (0,sign*(.79 if sign < 0 else .77)))
    d.add('iron', vertices, faces, True)
