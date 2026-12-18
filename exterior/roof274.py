"""Forward Boat Deck entrance. Sheet 3 roof light, study 274."""
from fittings import Parts

def perimeter(q,box,start,end,z,width):
    # Rectangular opening in the roof. Starboard meets the forward gym
    # compartment earlier than the port shoulder meets the uptake.
    a,b,r=q.entranceRoof
    def panel(u,v,l,h):
        box('shell','deck',(l+h)/2,(u+v)/2,z,h-l,v-u,.123)
    panel(start,a,-width,width)
    panel(a,end,-width,-r)
    panel(a,62,r,width)
    panel(62,end,r,3.3)
    panel(b,end,-r,r)

def glazing(q,batches,deck):
    a,b,r=q.entranceRoof
    s=(a+b)/2
    # Plane the frame on the local sheer. Use a single transmitting
    # sheet under the reticulated cover and keep the inner dome separate.
    d=Parts(batches,'Grand.Skylight','bridge',(0,s,deck(0,s,'T')))
    h=3.061
    def at(x,t,z):
        return x,s-t,z+deck(0,t,'T')-d.origin.z
    d.add('glass',[at(x,t,h) for x,t in [(-r,b),(r,b),(r,a),(-r,a)]],[(0,1,2,3)])
    # 45 rectangular fields, with a round fitting over the centre.
    # Scaled from the plan, end pitches include the wider edge plates.
    pitch=.864
    for i in range(-4,5):
        u=s+i*pitch
        for j in [-2,-1,0,1,2]:
            x=j*1.131
            for sign in [-1,1]:
                d.girder('chalk',at(x+sign*.358,u-.247,h+.035),at(x+sign*.358,u+.247,h+.035),.045,.048,True)
                d.girder('chalk',at(x-.38,u+sign*.247,h+.035),at(x+.38,u+sign*.247,h+.035),.045,.048,True)
    for i in range(-5,5):
        u=s+i*pitch
        x,y=((a,u+pitch-.247) if i==-5 else (u+.247,b) if i==4 else (u+.247,u+pitch-.247))
        d.girder('deck',at(0,x,h),at(0,y,h),2*r,.116)
    for i in range(-3,3):
        for j in range(-4,5):
            x,y=((-r,-2*1.131-.358) if i==-3 else (2*1.131+.358,r) if i==2 else (i*1.131+.358,(i+1)*1.131-.358))
            d.girder('deck',at(x,s+j*pitch,h),at(y,s+j*pitch,h),.494,.116)
    for sign in [-1,1]:
        t=s+sign*(b-a)/2
        d.girder('chalk',at(sign*r,b,2.986),at(sign*r,a,2.986),.106,.264)
        d.girder('chalk',at(-r,t,2.986),at(r,t,2.986),.106,.264)
    d.rod('deck',(0,0,h+.002),(0,0,h+.113),.309,False,20)
    d.rod('chalk',(0,0,h+.113),(0,0,h+.135),.254,True,20)
