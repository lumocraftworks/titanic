"""No. 2 tween deck. Fit over the protected passage, see study 564."""
def return_plate(t,stations,sections,a,b,H,u,v,r,inner,crew):
    assert crew['half']==inner and a<u<v<b
    # Match the adjacent baggage deck at -16.30 m. The 90 mm depth
    # and 42 mm lower bearing follow the local fit, not steel gauges.
    top=H+.09
    soffit=H-.042
    def panel(points,material='chalk',reverse=False):
        t.add(material,[(x,-s,h) for x,s,h in points],
              [(3,2,1,0) if reverse else (0,1,2,3)])
    for U,V in zip(stations,stations[1:]):
        x=r if u<=U and V<=v else 0.
        for sign in (-1,1):
            l=sign*sections[U][-1]
            m=sign*sections[V][-1]
            for z in [H,top]:
                panel([(sign*x,U,z),(l,U,z),(m,V,z),(sign*x,V,z)],
                      'chalk' if z==H else 'deck',(sign<0)==(z==H))
            panel([(l,U,H),(m,V,H),(m,V,top),(l,U,top)],'deck',sign>0)
    for S in (a,b):
        # The old centre partition continued up through the hold. Stop
        # on the roof of the crew passage. Close only the transverse ends.
        w=sections[S][-1]
        bottom=crew['height']+.07
        for z,x,h in [(bottom,inner,H),(H,w,top)]:
            panel([(-x,S,z),(x,S,z),(x,S,h),(-x,S,h)],reverse=S==a)
    # Single flush closure, including the persistent shell alone. Return
    # the exposed underside edges only, without paired internal faces.
    for z in (soffit,top):
        panel([(-r,u,z),(r,u,z),(r,v,z),(-r,v,z)],'deck',z==top)
    for s in [u,v]:
        panel([(-r,s,soffit),(r,s,soffit),(r,s,H),(-r,s,H)],'deck',s==u)
    for x in [-r,r]:
        panel([(x,u,soffit),(x,v,soffit),(x,v,H),(x,u,H)],'deck',x>0)
    # Keep the four existing bearers and six trial cross pieces. Terminate
    # at the fitted supporting faces without projecting through the cover.
    for sign in [-1,1]:
        t.box('iron',sign*(r-.0405),-(u+v)/2,soffit-.18,.081,v-u,.18,True)
    for s in [u+.045,v-.045]:
        t.box('iron',0,-s,soffit-.18,2*(r-.081),.09,.18,True)
    for j in range(1,7):
        t.box('iron',0,-u-(v-u)*j/7,soffit-.025,2*(r-.081),.029,.025,True)
