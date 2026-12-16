"""Secondary compartments around B-57–102. Station increases aft."""
from doors29 import leaves
from fittings import Parts
from skin import zone


def wardrobe(name,edge,direction,side,path,wall,room,item,batches,deck):
    label='Wardrobe '+name
    sill=edge-direction*1.49
    a,b=sorted([edge,sill])
    wall('x',8.85,a,b)
    wall('s',sill,7.43,8.85,(8.14,.86))
    room(label,a,b,7.43,8.85,8.14,sill,'s',-direction,
         path+[(8.07,path[-1][1]+direction*1.71),(8.14,path[-1][1]+direction*1.71),
               (8.14,edge-direction*.78)])
    leaves[-1]['study']=43
    # Low shelf, hanging pole, slotted brackets and hat shelf.
    x=side*8.14
    s=edge-direction*.28
    item(label,'Shelf',8.14,s,1.23,.35)
    d=Parts(batches,'Wardrobe43',zone(s),(x,s,deck(x,s,'B')),(direction,0))
    for h in [.23,1.88]:
        d.box('deck',0,0,h,1.27,.35,.046,True)
    d.rod('buff',(-.61,.05,1.65),(.61,.05,1.65),.019,True)
    for j in (-1,1):
        d.box('deck',j*.61,0,.12,.052,.35,1.78,True)
        d.rod('buff',(j*.56,-.14,1.57),(j*.56,.10,1.69),.019,True)
    for j in range(-2,3):
        u=j*.19
        d.pipe('buff',[(u,-.15,1.32),(u,.015,1.32),(u,.015,1.38)],.012,True)


def central(side,core,approach,wall,room,item,box):
    """Keep the fan and flue boundaries closed. Approach service doors from the alley."""
    first=len(leaves)
    if side<0:
        wall('x',0,79.84,82.55)
        wall('x',0,94.25,98.15)
    a,b=79.84,82.55
    name='Steward station' if side<0 else 'Ladies’ lavatory amidships'
    wall('x',core,a,b,(a+.71,.86))
    wall('s',b,0,core)
    room(name,a,b,0,core,core,a+.71,'x',-1,approach(a+.71)+[(1.69,a+.71)])
    if side<0:
        item(name,'Desk',1.62,b-.45,2.63,.69,1)
        item(name,'Basin',.43,a+.65,.56,.79,side)
        rack(side,b,box)
    else:
        lavatory(name,a,b,wall,item,side)
    a,b=94.25,98.15
    wall('s',a,0,core)
    if side<0:
        name='Gentlemen’s lavatory amidships'
        wall('x',core,a,b,(a+.71,.86))
        room(name,a,b,0,core,core,a+.71,'x',-1,approach(a+.71)+[(1.69,a+.71)])
        lavatory(name,a,b,wall,item,side)
    else:
        name='Stewards’ pantry'
        wall('x',core,a,b,(95,.86),(97.49,.86))
        wall('s',96.86,0,core)
        room(name,a,96.86,0,core,core,95,'x',-1,approach(95)+[(1.6,95)])
        item(name,'Desk',1.64,96.4,2.61,.72,1)
        item(name,'Basin',.43,95,.56,.74,side)
        rack(side,96.86,box)
        name='Service WC'
        room(name,96.86,b,0,core,core,97.49,'x',-1,approach(97.49)+[(1.89,97.49)])
        item(name,'WC',.56,97.49,.79,.55,side)
    for d in leaves[first:]:d['study']=43


def rack(side,s,box):
    for h in (1.19,1.54,1.89):
        box('amidships','deck',side*1.62,s-.22,h,2.5,.27,.035)
    for x in (.4,1.02,1.64,2.26,2.84):
        box('amidships','deck',side*x,s-.22,1.19,.032,.28,.74)


def lavatory(name,a,b,wall,item,side):
    step=(b-a)/3
    for i in range(3):
        if i:wall('s',a+i*step,0,1.18)
        item(name,'WC',.55,a+(i+.5)*step,.77,.55,side)
    item(name,'Basin',2.87,b-.65,.55,.74,-side)


def restaurant(side,wall,room,item,box,nav):
    """Service banks fitted around the existing pantry spiral, return and ranges."""
    if side<0:
        # The kitchen returns to the restaurant on x -7.45. Leave a continuous
        # work aisle on its outboard side, between the range and the stores.
        bank=[('Fish store',136.2,137.43),('Galley larder',137.43,138.74),
              ('Chef’s office',138.74,140.11),('Confectionery',140.11,141.43),
              ('Scullery',141.43,143)]
        for name,a,b in bank:
            s=(a+b)/2
            wall('x',9.49,a,b,(s,.86))
            if a>136.2:wall('s',a,9.49,13.32)
            path=[(7.45,145),(7.45,140.7),(8.76,140.7),(8.76,s),(10.84,s)]
            room(name,a,b,9.49,13.32,9.49,s,'x',1,path)
            if name=='Scullery':
                # The sink mesh and its collision bounds belong to restaurant.py.
                nav['midFit'].append([name,'Sink',-12.72,s,.67,1.16,1,False])
            else:
                item(name,'Desk',12.78,s,.67,b-a-.22,-side)
                for z in (1.3,1.72):
                    box('after','deck',-13.03,s,z,.37,b-a-.22,.048)
    else:
        for a,b,l,r,title in [(136.2,138.56,1.22,2.56,'Chef’s larder'),
                               (136.2,138.56,2.56,4,'Fruit and flowers'),
                               (141.1,143,.18,2.12,'Wine room'),
                               (141.1,143,2.12,4,'Company office')]:
            forward=a<140
            t=a if not forward else b
            x=(l+r)/2
            wall('s',t,l,r,(x,.86))
            if l!=1.22:wall('x',l,a,b)
            s=t+(-.98 if forward else .86)
            path=[(-1.85,145),(-1.85,140.7),(x,140.7),(x,s)]
            room(title,a,b,l,r,x,t,'s',1 if forward else -1,path)
            shelf=a+.37 if forward else b-.36
            item(title,'Desk',x,shelf,r-l-.27,.46,-1 if forward else 1)
            for z in [1.29,1.68]:
                box('after','deck',x,shelf,z,r-l-.27,.29,.039)
            if title=='Wine room':
                for i in range(-3,4):
                    box('after','deck',x+i*.22,shelf,1.31,.021,.29,.37)


def smoking(side,wall,room,item,box,q):
    _,a,_,x=q.secondClass['smoke']
    b=177.83
    # The two arms end immediately inboard of the paired No. 4 hatches.
    for u in (3.09,5.93):wall('x',u,a,b)
    wall('s',b,3.09,5.93)
    box('shell','chalk',side*4.51,(a+b)/2,2.54,2.85,b-a,.08)
    name='Smoking-room bar' if side<0 else 'Smoking-room lavatory'
    path=[(x,162.6),(x,a+1.15)]
    room(name,a,b,3.09,5.93,x,a,'s',-1,path)
    if side<0:
        item(name,'Desk',4.5,b-.37,2.53,.48)
        for z in [1.27,1.64,2.03]:
            box('after','deck',-4.5,b-.24,z,2.44,.23,.041)
        for j in range(-5,6):
            box('after','buff',-4.5+j*.194,b-.24,1.29,.075,.075,.18)
            box('after','buff',-4.5+j*.194,b-.24,1.47,.036,.036,.096)
    else:
        item(name,'WC',3.62,b-.64,.77,.54,side)
        item(name,'Basin',5.49,b-.62,.51,.77,-side)


def vestibule(side,wall,room,item,box,route):
    """Paired entrances beside the smoking room on exhibit 14b."""
    name='Second-class vestibule · '+('port' if side<0 else 'starboard')
    wall('x',9.509,157.8,164.6,(162.60,1.10),(163.88,1.00))
    box('shell','chalk',side*6.3095,161.2,2.54,6.399,6.8,.08)
    wall('s',163.18,7.43,9.509)
    wall('x',7.43,163.18,164.6,(163.88,.86))
    room(name,163.18,164.6,7.43,9.509,7.43,163.88,'x',1,
         [(4.5,162.6),(6.63,162.6),(6.63,163.88),(8.55,163.88)])
    route([(8.55,163.88),(10.8,163.88)])
    item(name,'Shelf',8.92,164.44,.65,.18)
    box('after','deck',side*8.92,164.44,1.27,.65,.18,.04)
    for x in (8.71,8.92,9.13):
        box('after','buff',side*x,164.49,1.58,.035,.14,.035)
