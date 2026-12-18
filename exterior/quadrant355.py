"""Steering head fit. The final tooth counts and angle are model estimates."""
from math import sin,cos,tan,atan2,acos,pi,tau,hypot
from fittings import Parts

# Preserve the reduction shaft centres and the previous 27-tooth trial.
SHAFT=218.17
OFFSET=.96
PIN=.302
COUNT=27
MODULE=2*PIN/COUNT
ROOT=1.25*MODULE

def fit(stock):
    pitch=hypot(stock-SHAFT,OFFSET)-PIN
    step=pi*MODULE/pitch
    half=round(.684/step)
    return pitch,step,half

def teeth(d,m,x,pitch,angles,low,high):
    # An involute above the base circle, radial return at the root.
    # Pressure angle and small backlash allowance are fit assumptions.
    pressure=pi/9
    base=pitch*cos(pressure)
    root=pitch-ROOT
    def width(r):
        a=acos(min(1,base/r))
        return (.235*pi*MODULE/pitch)+(tan(pressure)-pressure)-(tan(a)-a)
    radii=[root,max(base,pitch-.55*MODULE),pitch,pitch+.5*MODULE,pitch+MODULE]
    assert len(set(radii))==len(radii)
    for angle in angles:
        rows=[]
        for r in radii:
            w=width(r)
            assert w>0
            rows.append([(x+r*sin(angle+k*w),r*cos(angle+k*w),z)
                         for k,z in [(-1,low),(-1,high),(1,high),(1,low)]])
        d.sweep(m,rows,True)

def pinion(p,hand,stock):
    # Phase each pinion half a tooth away from engagement at the pitch point.
    x=hand*OFFSET
    p.rod('buff',(x,0,1.21),(x,0,1.51),PIN-ROOT,True,54)
    d=Parts(p.batches,'Pinion355','stern',p.origin)
    _,step,_=fit(stock)
    bearing=atan2(x,stock-SHAFT)
    phase=(bearing/step)%1
    initial=bearing+pi-(.5-phase)*tau/COUNT
    teeth(d,'buff',x,PIN,[initial+j*tau/COUNT for j in range(COUNT)],1.22,1.50)

def sector(d,stock):
    pitch,step,n=fit(stock)
    root=pitch-ROOT
    rim=root-.25
    def point(a,r,z):return (r*sin(a),r*cos(a),z)
    d.sweep('iron',[[point(i*step,r,z) for r,z in
                     [(rim,1.165),(root,1.165),(root,1.555),(rim,1.555)]]
                    for i in range(-n,n+1)])
    teeth(Parts(d.batches,'Sector355','stern',d.origin),'port',0,pitch,
          [i*step for i in range(1-n,n)],1.215,1.505)
    for i in range(-2,3):
        a=i*n*step/2
        d.girder('iron',point(a,.32,1.36),point(a,rim+.05,1.36),.2,.31)
    return pitch/3.825,n*step/2
