"""Unroll the counter along the actual exported chords. See docs/sprint56.md."""
from bisect import bisect_left
from math import hypot, cos, sin, tau, sqrt


def counter(schedule, cuts, curve, upper, absolute, form):
    # Distance along one side from the centreline. A transverse coordinate
    # stays well-conditioned even where the last side stations almost coincide.
    stations = [s for s in reversed(cuts) if s >= 221]
    widths = [curve(s) for s in stations]
    lengths = [0.]
    for i in range(1, len(stations)):
        lengths.append(lengths[-1] + hypot(widths[i]-widths[i-1], stations[i]-stations[i-1]))
    arcs = dict(zip(stations, lengths))
    holes = {}
    n = 32
    for x, drop, diameter in schedule:
        side = 1 if x > 0 else -1
        i = bisect_left(widths, abs(x))
        a, b = stations[i-1:i+1]
        fraction = (abs(x)-widths[i-1])/(widths[i]-widths[i-1])
        centre = arcs[a] + fraction*(arcs[b]-arcs[a])
        z = upper(a) + fraction*(upper(b)-upper(a)) - drop
        radius = diameter/2
        glazed = drop < 1
        key = (side, 'chalk' if glazed else 'hull')
        holes.setdefault(key, []).append((centre,z,radius))

        def point(angle, r, offset):
            u = centre + r*cos(angle)
            j = bisect_left(lengths,u)
            ds = stations[j]-stations[j-1]
            dx = widths[j]-widths[j-1]
            length = lengths[j]-lengths[j-1]
            t = (u-lengths[j-1])/length
            if not glazed:
                # Extrude along the inclined plate normal. Applying the rake
                # to the retaining lip itself would shear the recessed face.
                x,s,h=form.surface(side*(widths[j-1]+t*dx),stations[j-1]+t*ds,z+r*sin(angle))
                dz=-dx*form.slope(stations[j-1]+t*ds)
                scale=offset/hypot(length,dz)
                return x-side*ds*scale,s+dx*scale,h+dz*scale
            return (side*(widths[j-1]+t*dx-offset*ds/length),
                    stations[j-1]+t*ds+offset*dx/length, z+r*sin(angle))

        # The dark lower pair are closed marks of unknown function.
        rings = [(radius,0), (radius,.018), (.89*radius,.029),
                 (.80*radius,.023), (.80*radius,-.042)]
        rows = [[point(tau*k/n,r,d) for k in range(n)] for r,d in rings]
        for outer,inner in zip(rows,rows[1:]):
            for k in range(n):
                absolute('port',[outer[k-1],outer[k],inner[k],inner[k-1]][::side],part='CounterRim')
        absolute('glass' if glazed else 'iron',rows[-1][::side],part='CounterLight')

    def panel(material,points,side):
        l,h,H,L = points
        def emit(face):
            if material=='hull':
                face=[form.surface(*p) for p in face]
            absolute(material,face[::side],part='UpperSide')
        if l[1] not in arcs or L[1] not in arcs:
            return emit(points)
        u,v = arcs[l[1]],arcs[L[1]]
        candidates = [(c,z,r) for c,z,r in holes[side,material] if u>c-r and v<c+r]
        if not candidates:
            return emit(points)
        # Split vertically at every rim vertex. Interpolate the plate edges
        # on their original chords so the stripe and deck stay continuous.
        grid = [u]+sorted((d for c,_,r in candidates for k in range(n//2+1)
                           if v<(d:=c+r*cos(tau*k/n))<u),reverse=True)+[v]
        def column(d):
            t = (u-d)/(u-v)
            def mix(p,q):
                return tuple(a+t*(b-a) for a,b in zip(p,q))
            return mix(l,L),mix(h,H)
        for start,end in zip(grid,grid[1:]):
            p,q = column(start)
            P,Q = column(end)
            active = [hole for hole in candidates if abs((start+end)/2-hole[0])<hole[2]]
            if not active:
                emit([p,q,Q,P])
                continue
            (c,z,r), = active
            def limits(d,low,high):
                dz = sqrt(max(0,r*r-(d-c)**2))
                assert low[2]<z-dz and z+dz<high[2], (c,z,low,high)
                return (*low[:2],z-dz),(*low[:2],z+dz)
            lo,hi = limits(start,p,q)
            Lo,Hi = limits(end,P,Q)
            emit([p,lo,Lo,P])
            emit([hi,q,Q,Hi])
    return panel
