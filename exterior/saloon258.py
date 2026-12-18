"""Fitted Jacobean sideboard trim, streamed only with the nearby room."""
from math import cos, pi, sin
from fittings import Parts
from skin import zone


def joinery(batches,hand,x,s,z):
    # The coarse cabinet, crest and hinge-free fronts remain in the
    # regional model. Keep relief within the original handle projection.
    d=Parts(batches,'Sideboard258',f'room-{zone(s)}-{int(s//16)}',
            (x,s,z),(0,hand))

    def field(material,u,y,h,w,height):
        # Recessed border with mitred corners and a raised central tablet.
        outline=[]
        for inset,relief in [(0,-.004),(.012,.012),(.028,.012),(.039,.003),
                             (.054,.003),(.068,.014)]:
            outline.append([(u+i*(w/2-inset),y+relief,h+j*(height/2-inset))
                            for i,j in [(-1,-1),(-1,1),(1,1),(1,-1)]])
        d.sweep(material,outline,True)

    for i in [-1,0,1]:
        field('deck',i*.6,.281,.38,.49,.41)
        # Bevelled rosette around each existing drawer knob.
        for radius,a,b in [(.044,.279,.286),(.034,.286,.292)]:
            d.rod('buff',(i*.6,a,.745),(i*.6,b,.745),radius,True,16)
    for side in [-1,1]:
        # Blind paired fields below the fan. Back against the existing
        # uptake casing rather than turning these into additional doors.
        mid=side*.36
        d.box('chalk',mid,-.234,.923,.723,.097,.883,True)
        field('chalk',mid,-.1855,1.365,.655,.792)
        # Fluted shafts and stepped transitions to the springing blocks.
        u=side*.79
        for h in [.944,1.737]:
            d.box('chalk',u,-.14,h,.162,.086,.067,True)
            d.box('chalk',u,-.131,h+.067,.189,.112,.027,True)
        for j in range(-2,3):
            a=u+j*.017
            d.rod('chalk',(a,-.139,1.037),(a,-.139,1.74),.008,True,8)
    # Follow the same spring and rise as the existing radial ribs. Close
    # each half-round profile at the spring rather than burying a full disc.
    for r,y,t in [(.738,-.177,.019),(.815,-.160,.014)]:
        d.pipe('chalk',[(r*cos(i*pi/24),y,1.84+r*sin(i*pi/24))
                        for i in range(25)],t,True,8)
    hub=[[(r*cos(i*pi/16),y,1.84+r*sin(i*pi/16)) for i in range(16,-1,-1)]
         for y,r in [(-.226,.126),(-.159,.126),(-.14,.104),(-.13,.104)]]
    d.sweep('chalk',hub,True)
