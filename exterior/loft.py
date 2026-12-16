"""Independent fairing model in metres. See docs/form.md for sources and limits.
s increases aft. z is above the nominal keel. Half-breadths are estimates.
"""
from bisect import bisect_right
import math

# Each row has height over keel, stem, counter or sternpost, and estimated
# half-breadths at the stations between them. No yard offsets are assumed.
STATIONS=(-32,-27,-16,-5,6,17,28,39,50,61,79,105,128,145,156,167,178,189,200,210,216)
LINES=[
 (0,-17,218,[0]*len(STATIONS)),
 (.205,-17,218, [0,0,.025,.10,.36,1,2,3.4,4.8,6,7,7.3,6.9,5.7,4,2.5,1,.38,.18,.14,.12]),
 (.46,-21,219, [0,0,.16,.64,1.6,3.1,5.1,7.6,9.7,11.45,12.8,13.1,12.6,11.1,9,6.3,3.7,1.45,.45,.23,.17]),
 (1.83,-30,216.45,[0,.16,.58,1.26,2.75,4.8,7.2,9.7,11.55,12.92,13.83,13.97,13.92,13.28,11.9,9.5,6.6,3.2,1.08,.4,.23]),
 (3.66,-35.4,216.18,[.28,.65,1.44,2.59,4.4,6.6,8.7,10.8,12.35,13.45,13.97,14.02,14,13.74,12.98,11.24,8.48,4.95,2.28,.8,.38]),
 (7.32,-36.34,216.55,[.56,1.23,2.63,4.12,6.22,8.3,10.15,11.8,13,13.68,14,14.02,14.02,13.93,13.52,12.48,10.25,7.15,4.08,1.86,.76]),
 (10.541, -36.65,220.79,[.75,1.58,3.45,5.2,7.24,9.2,10.95,12.25,13.24,13.8,14.01,14.02,14.02,14,13.8,13.08,11.49,8.9,5.75,2.94,1.38]),
 (14.63,-36.96,221.07,[1.03,2.14,4.42,6.65,8.8,10.51,11.95,12.92,13.61,13.94,14.02,14.02,14.02,14.02,13.93,13.54,12.48,10.6,7.87,4.67,2.43]),
 (17.25,-37.21,221.55,[1.28,2.64,5.37,7.96,10.04,11.57,12.62,13.28,13.8,14,14.02,14.02,14.02,14.02,13.98,13.76,13.03,11.79,9.97,7.3,4.62]),
 (19.1,-37.39,226.7,[1.58,3.15,6.37,9.26,11.28,12.41,13.13,13.59,13.91,14,14.02,14.02,14.02,14.02,14,13.84,13.32,12.5,11.42,9.74,8.13])
]
class Curve:
    """Shape-preserving cubic Hermite interpolation on an irregular grid."""
    def __init__(self,points):
        self.x,self.y=zip(*points)
        d=[(v-u)/(b-a) for (a,u),(b,v) in zip(points,points[1:])]
        self.m=[d[0]]+[0 if a*b<=0 else 2*a*b/(a+b) for a,b in zip(d,d[1:])]+[d[-1]]
    def __call__(self,x):
        i=min(len(self.x)-2,max(0,bisect_right(self.x,x)-1))
        h=self.x[i+1]-self.x[i]
        t=min(1,max(0,(x-self.x[i])/h))
        return (self.y[i]+(self.y[i+1]-self.y[i])*t*t*(3-2*t)
                +h*t*(1-t)*((1-t)*self.m[i]-t*self.m[i+1]))

def line(z,a,b,values):
    assert len(values)==len(STATIONS)
    # Global fullness fit to the reported displacement and immersion, weighted
    # toward the forward shoulder. Preserve the half-beam and legacy deck seam.
    def fit(s,w):
        factor=(.583 if s<90 else .214)*min(1,(20-z)/6)
        return w+factor*w*(1-w/14.02)
    points=[(s,fit(s,w)) for s,w in zip(STATIONS,values) if a<s<b]
    if z>=19:points.extend([(221,6.1),(225,3.9)])
    elif z>=17:points.append((220,2.45))
    return Curve([(a,0),*points,(b,0)])
# The stern frame curves back over the centre screw above the aperture.
LINES.insert(6,(8.32,-36.44,220.65,
                [a+.31*(b-a) for a,b in zip(LINES[5][3],LINES[6][3])]))
ROWS=[(z,a,b,line(z,a,b,v)) for z,a,b,v in LINES]
def integral(f,a,b,n):
    h=(b-a)/n
    return h/3*sum(f(a+h*i)*(1 if i in [0,n] else 4 if i%2 else 2) for i in range(n+1))
def hydro():
    areas=[(z,2*integral(f,a,b,400)) for z,a,b,f in ROWS]
    draft=(34+7/12)*.3048
    vol=integral(Curve(areas),0,draft,200)
    tons=vol/(35*.3048**3)
    return dict(volume_m3=round(vol),long_tons=round(tons),delta_percent=round((tons/52310-1)*100,2),
                waterplane_m2=round(Curve(areas)(draft)),block=round(vol/(259.08*28.0416*draft),4))
if __name__=='__main__': print(hydro())

def side_seam(rise):
    # Retain the ends. Leave room for the C edge and stripe amidships.
    return min(-3.38+.7*rise,rise-3.0)

class Counter:
    """Map deck-edge stations onto the raked upper counter and lower return."""
    def __init__(self,q,top,sheer):
        self.q,self.top,self.sheer=q,top,sheer
        cfg=q.counterForm
        self.joints={}
        self.bow={}
        self.stripe=q.paint56['edgeDepth']
        self.run=Curve(cfg['setback'])
        self.depth=cfg['knuckleDepth']
        self.section=Curve([(s,x) for s,x,u in cfg['run60']])
        self.station=Curve([(s,u) for s,x,u in cfg['run60']])

    def edge(self,s):
        return self.sheer(s)-self.q.camber*(2*self.top(s)/self.q.beam)**2

    def slope(self,s):
        for (a,h),(b,k) in zip(self.q.paint56['edgeDepth'],self.q.paint56['edgeDepth'][1:]):
            if s<=b:
                stripe=h+(s-a)*(k-h)/(b-a)+self.q.paint56['stripe']
                return self.run(s)/(self.depth-stripe)
        raise ValueError(s)

    def flare(self,x,s,z,original=None):
        # Carry the 19.1 m line to the underside of the stripe. Interpolate
        # station too, so the stem keeps its rake across the shell joint.
        a,b=self.q.bowFairing
        if s>=b or s not in self.bow:return x,s,z
        X,U,Z=self.bow[s]
        depth=next(l+(r-l)*(s-u)/(v-u) for (u,l),(v,r) in zip(self.stripe,self.stripe[1:]) if s<=v)
        stop=self.edge(s)-depth-self.q.paint56['stripe']
        t=min(1,(b-s)/(b-a))
        k=max(0,min(1,(stop-z)/(stop-Z)))
        a,u,_=original or (x,s,z)
        t=t*t*(3-2*t)
        return a+t*(x+k*(math.copysign(X,x)-x)-a),u+t*(s+k*(U-s)-u),z

    def surface(self,x,s,z):
        if s<self.q.bowFairing[1]:return self.flare(x,s,z)
        if s<=self.run.x[0]:return x,s,z
        above=z-self.edge(s)+self.depth
        return x,s-max(0,self.run(s)-above*self.slope(s)),z

    def shape(self,s,row):
        # Keep the original run through the sternpost. Between the 60 ft
        # waterline and lower knuckle use the half-breadths, not a cylinder.
        if s<=206:return row
        t=max(0,min(1,(s-206)/10))
        t=t*t*(3-2*t)
        z0=self.q.keel+17.25
        z1=self.q.keel+60*.3048
        z2=self.edge(s)-self.depth
        x0,u0,_=next(p for p in row if abs(p[2]-z0)<1e-6)
        x1,u1=self.section(s),self.station(s)
        x2,u2=self.top(s),s-self.run(s)
        def fit(x,u,z):
            if z<=z0:return x,u,z
            if z<z1:
                k=(z-z0)/(z1-z0)
                X,U=x0+k*(x1-x0),u0+k*(u1-u0)
            else:
                k=(z-z1)/(z2-z1)
                X,U=x1+k*(x2-x1),u1+k*(u2-u1)
            return x+t*(X-x),u+t*(U-u),z
        return [fit(*p) for p in row]

def build_form(q,stations,sheer):
    """Create a shared-vertex half-breadth loft. Interpolate at fixed
    longitudinal fractions inside each waterline so the ends cannot fold."""
    stem,end=stations[0][0],stations[-1][0]
    top=Curve(stations)
    counter=Counter(q,top,sheer)
    # Subdivide at every deck panel edge and cap density near the ends.
    ss=[stem]
    for (a,b),(c,d) in zip(stations,stations[1:]):
        count=max(1,math.ceil((c-a)/(.64 if c<15 or a>185 else 2.4)))
        ss.extend(a+(c-a)*i/count for i in range(1,count))
        ss.append(c)
    ss=sorted(set(ss)|{s for s,_ in q.paint56['edgeDepth'] if s>206 or stem<s<q.bowFairing[1]})
    vertices=[];faces=[];indices={}
    def index(pt):
        key=tuple(round(v,6) for v in pt)
        if key not in indices:
            indices[key]=len(vertices)
            vertices.append(pt)
        return indices[key]
    # Knuckle at the stern before transitioning into the deck overhang.
    controls=[z for z,*_ in ROWS]+[20.12,21.05]
    levels=[0]
    for a,b in zip(controls,controls[1:]):
        n=math.ceil((b-a)/.92)
        levels.extend(a+(b-a)*i/n for i in range(1,n+1))
    def rowpos(t,a,b):
        # Keep all shifts local to the two ends.
        if t<40:return t+(a-stem)*((40-t)/(40-stem))**1.5
        if t>165:return t+(b-end)*((t-165)/(end-165))**1.45
        return t
    # Move the nearest sample onto the 60 ft section only in the counter.
    section_index=min(range(len(levels)),key=lambda i:abs(levels[i]-60*.3048))
    rows=[]
    for s in ss:
        loc=[(z,rowpos(s,a,b)) for z,a,b,f in ROWS]
        vals=[(z,f(u)) for (z,u),(_,_,_,f) in zip(loc,ROWS)]
        for z,fore,aft,fraction in [(20.12,-37.52,229.15,.65),(21.05,-37.62,230.72,.95)]:
            loc.append((z,rowpos(s,fore,aft)))
            vals.append((z,vals[-1][1]*(1-fraction)+top(s)*fraction))
        ucurve,bcurve=Curve(loc),Curve(vals)
        cuts=levels.copy()
        if s>206:
            cuts[section_index]+=(60*.3048-cuts[section_index])*min(1,(s-206)/10)
        row=[(bcurve(z),ucurve(z),q.keel+z) for z in cuts]
        # Constant lower seam around both wells, raised gently at stem and counter.
        z=side_seam(sheer(s))
        # Compress the transition uniformly where the deck sags amidships.
        low=q.keel+19.1
        row=[(x,u,h if h<=low else low+(h-low)*(z-.18-low)/1.95) for x,u,h in row]
        assert all(a[2]<b[2] for a,b in zip(row,row[1:]))
        row.append((top(s),s,z))
        if s<q.bowFairing[1]:
            counter.bow[s]=next(p for p in row if abs(p[2]-low)<1e-6)
            row=[p if p[2]<=low else counter.flare(top(s),s,p[2],p) for p in row]
        rows.append(counter.shape(s,row))
        counter.joints[s]=rows[-1][-1]
    for sign in [-1,1]:
        previous=None
        for r in rows:
            current=[index((x*sign,-s,z)) for x,s,z in r]
            if previous:
                for j in range(len(r)-1):
                    quad=[previous[j],previous[j+1],current[j+1],current[j]]
                    poly=tuple(dict.fromkeys(quad[::sign]))
                    if len(poly)>2:faces.append((poly,r[j+1][2]<=q.water+1e-6))
            previous=current
    return vertices,faces,ss,top,counter
