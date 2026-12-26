"""Fitted corner press for B-14 and B-15. Olympic auction lots 231 and 470."""
from math import sqrt
from fittings import Parts
from doors29 import record, leaves
from mirrors220 import plate, plates

def corner(item, deck, name, hand, knob):
    # Keep a 10 mm setback to both walls. Take the 20 inches across the
    # chamfer, an interpretation. Reserve the whole bounding square for walking.
    q = sqrt(.5)
    face, depth = 20*.0254, .680
    leg = (depth+face/2)*q
    x, s = hand*6.722, 29.708
    p = item('Wardrobe', x+hand*leg/2, s-leg/2, leg, leg, (q, hand*q))
    p.origin.x, p.origin.y = x, s
    def box(u,v,z,w,d,h):
        p.box('deck',u,v,z,w,d,h,True)
    def foot(u,v):
        X,S = (p.origin+p.axis*u+p.left*v)[:2]
        return deck(X,S,'B')-p.origin.z-.002
    def shelf(inset,bottom,top):
        half = (depth+face/2)/2-inset
        end = depth-inset
        outline = [(0,inset),(half,half+inset),(face/2-inset,end),
                   (-face/2+inset,end),(-half,half+inset)]
        p.sweep('deck',[[(u,v,foot(u,v) if z is None else z)
                         for u,v in outline] for z in (bottom,top)],True)
    shelf(.013,None,.082)
    shelf(.011,.632,.670)
    shelf(.009,1.911,1.959)
    shelf(0,1.959,1.992)
    # At the back two boards meet in a right angle. The short returns
    # finish against the front stiles, below the lip of the cornice.
    for sign in (-1,1):
        for outline in [[(0,.012),(.455,.467),(.431,.467),(0,.036)],
                        [(.455,.467),(.249,.673),(.237,.661),(.431,.467)]]:
            if sign<0:outline=outline[::-1]
            p.sweep('deck',[[(sign*u,v,z) for u,v in outline]
                             for z in (.082,1.911)],True)
        box(sign*.237,.631,.082,.042,.038,1.829)
    p.rod('buff',(-.423,.45,1.785),(.423,.45,1.785),.013,True,8)
    for k in range(3):
        z=.082+.183*k
        box(0,.465,z,.4256,.350,.178)
        box(0,.647,z+.016,.3866,.014,.146)
        for i in (-1,1):knob(p,i*.125,.654,z+.089)
    # Isolate the diagonal leaf from standard case reuse. Washstand hinge.
    panel=Parts(p.batches,'GlassPress392',p.section,p.origin+p.left*.655,p.axis[:2])
    panel.origin.z+=.675
    record(panel,.4256,1.231,name+' wardrobe','wardrobe',hand>0)
    leaves[-1].update(level='B',study=434)
    panel.box('deck',0,-.023,0,.4256,.022,1.231,True)
    for i in (-1,1):
        panel.box('deck',i*.1828,-.006,0,.060,.012,1.231,True)
    for z in (0,1.157):
        panel.box('deck',0,-.006,z,.3056,.012,.074,True)
    panel.box('iron',0,-.007,.074,.3056,.010,1.083,True)
    plate(panel,-.002,.074,.3056,1.083,'Single wardrobe')
    plates[-1]['hinge']=leaves[-1]['label']
    knob(panel,-hand*.1784,0,.421)
