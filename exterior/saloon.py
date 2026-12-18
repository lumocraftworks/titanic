"""Third-class landing study. The Shipbuilder, fig. 118 and comparative F plan."""
from math import pi,cos,sin
from fittings import Parts

def layout(q):
    c=q.passage['dining'][0]
    cfg=q.passage['saloon']
    for sign in [-1,1]:
        for direction in [-1,1]:
            for row in cfg['rows']:
                for offset in cfg['tables']:
                    yield sign*row,c+direction*offset,cfg['seats'],cfg['pitch']

def rooms(q,routes,area,solid,box):
    c,run,width=q.passage['dining']
    cfg=q.passage['saloon']
    half,wall,case=cfg['length']/2,cfg['wall'],cfg['case']
    z=q.levels['m']
    area('m',c-half,c+half,-wall,wall)
    box('shell','deck',0,c,z-.116,wall*2,half*2,.116)
    for sign in [-1,1]:
        # Separate the two dining saloons at the stair bulkhead. Leave the
        # opposed stair flights unobstructed and close the fan casings.
        x=sign*wall
        solid('m',c-half,c+half,x-.065,x+.065,2.59)
        s=c+sign*half
        if sign<0:
            for l,r in [(-wall,-7.46),(-6.36,6.36),(7.46,wall)]:
                solid('m',s-.048,s+.048,l,r,2.59)
            for side in (-1,1):box('shell','chalk',side*6.91,s,z+2.07,1.1,.096,.52)
        else:
            solid('m',s-.048,s+.048,-3.74,3.74,2.59)
            for hand in [-1,1]:
                solid('m',s-.048,s+.048,*sorted((hand*4.90,hand*wall)),2.59)
                box('shell','chalk',hand*4.32,s,z+2.08,1.16,.096,.51)
        from slides287 import opening
        opening(c,sign,width/2,wall,z,routes,solid,box)
        a,b=sorted([c+sign*3.595,s])
        solid('m',a,b,-case,case,2.59)
        # Cap the outboard dining bays. The stair flights penetrate the
        # central deck and the portions directly under the E walks already
        # have a slab. Use a thin lining slightly below that surface.
        for hand in [-1,1]:
            box('shell','chalk',hand*(wall+width/2)/2,c+sign*half/2,z+2.412,
                wall-width/2,half,.043)
        stop=c+sign*run/2
        for h in [.46,.97]:
            box('shell','iron',sign*width/4,stop,z+h,width/2,.052,.054)
        for X in [0,sign*width/2]:box('shell','iron',X,stop,z,.062,.062,1.02)
        routes['obstacles'].append(['m',stop-.035,stop+.035,*sorted([0,sign*width/2])])
    for hand in [-1,1]:
        for x in cfg['rows'][::2]:
            for sign in [-1,1]:
                X=sign*x
                S=c+hand*9.144
                routes['obstacles'].append(['m',S-.09,S+.09,X-.09,X+.09])
    for x,s,n,pitch in layout(q):
        routes['obstacles'].append(['m',s-n*pitch/2,s+n*pitch/2,x-1.02,x+1.02])

def furnish(q,batches,deck,register,sheer):
    c=q.passage['dining'][0]
    cfg=q.passage['saloon']
    half,wall=cfg['length']/2,cfg['wall']
    for sign,key in [(-1,'port'),(1,'starboard')]:
        for u,h,D in register[key]['ports']:
            if not (c-half<u<c+half and -11.27<h<-8.69):continue
            d=Parts(batches,'DiningLights','amidships',(sign*(wall-.068),u,sheer(u)+h),(0,-sign))
            for m,y,R in [('iron',.04,D/2+.044),('port',.073,D/2),('glass',.077,D/2-.022)]:
                from ports237 import ring
                if m=='glass':d.rod(m,(0,0,0),(0,y,0),R,True,20)
                else:ring(d,m,0,y,R,D/2-.026)
            for k in [-1,1]:
                d.rod('buff',(k*.196,.036,0),(k*.196,.102,0),.019,True)
                d.rod('iron',(k*.196,.103,-.054),(k*.196,.103,.054),.011,True,5)
        for i in range(-16,17):
            u=c+i*.9144
            d=Parts(batches,'DiningFrame','amidships',(0,u,0))
            def pt(x,z):return x*sign,0,deck(x,u,'m')+z
            for z,w,h in [(2.351,.021,.136),(2.28,.074,.018)]:
                d.girder('chalk',pt(3.08,z),pt(wall,z),w,h,True)
            if abs(i)==10:
                for x in [5.55,11.01]:
                    for a,b,r in [(0,.15,.086),(.15,2.23,.051),(2.23,2.33,.108)]:
                        d.rod('chalk',pt(x,a),pt(x,b),r,True,10)
    for x,s,n,pitch in layout(q):
        length=n*pitch
        d=Parts(batches,'DiningTable','amidships',(x,s,deck(x,s,'m')))
        d.box('deck',0,0,.722,.875,length,.042,True)
        for j in [-1,1]:
            d.box('deck',j*.396,0,.636,.035,length,.086,True)
            for k in [-1,0,1]:
                y=k*(length/2-.3)
                d.rod('iron',(j*.327,y,-.025),(j*.327,y,.725),.032,True)
                d.rod('iron',(j*.327,y,-.025),(j*.327,y,.046),.064,True)
        d.rod('deck',(0,-length*.46,.19),(0,length*.46,.19),.039,True)

def chairs(q,deck,scene,objects,materials):
    # One Blender mesh shared by all chairs. Preserve the references in glTF.
    import bpy
    data={}
    d=Parts(data,'DiningChair','amidships',(0,0,0))
    for hand in [-1,1]:
        for j in [-1,1]:
            d.rod('deck',(hand*.189,j*.193,-.009),(hand*.167,j*.153,.437),.021,n=6)
        d.rod('deck',(-.18,hand*.177,.2),(.18,hand*.177,.2),.013,n=5)
        d.pipe('deck',[(.166,hand*.154,.425),(.21,hand*.201,.737),(.195,hand*.209,.837)],.022,n=6)
    d.box('deck',0,0,.413,.427,.414,.041)
    d.rod('deck',(0,-.18,.202),(0,.18,.202),.013,n=5)
    def back(t,z):return (.234-.04*t*t,.222*t,z+.015*t*t)
    for i in range(-2,3):
        t=i*.29
        d.rod('deck',(.165,.209*t,.449),back(t,.775),.012,n=5)
    d.sweep('deck',[[(x+dx,y,z+dz) for dx,dz in [(-.017,0),(.017,0),(.017,.091),(-.017,.091)]]
                   for x,y,z in [back(i/5,.751) for i in range(-5,6)]])
    vertices,faces=next(iter(data.values()))
    mesh=bpy.data.meshes.new('Dining side chair')
    mesh.from_pydata(vertices,[],faces)
    mesh.update()
    mesh.materials.append(materials['deck'])
    for x,s,n,pitch in layout(q):
        for side in [-1,1]:
            for i in range(n):
                X=x+side*.738
                S=s+(i-(n-1)/2)*pitch
                ob=bpy.data.objects.new('DiningChair',mesh)
                ob.location=(X,-S,deck(X,S,'m'))
                ob.rotation_euler.z=0 if side>0 else pi
                scene.collection.objects.link(ob)
                objects.append(ob)
