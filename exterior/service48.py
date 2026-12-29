"""Service runs on either side of the galley and turbine casing. Study 48."""
from doors29 import leaves
from joinery import door

# Study 288. The last outboard partition is tied to the local D plate,
# independently of the end of the inboard accommodation.
WARD_END=151.60
# ID, label, fore, aft, left, right, door x, door station, approach, old marker.
ROOMS=[
 (28,'Pantry scullery',124.51,129.3,-13.3,-8.4,-8.4,126.11,29,1059),
 (35,'Larder',124.51,130,8.4,13.3,8.4,126.11,29,1062),
 (30,'Vegetable preparation',134.8,138.23,8.4,13.3,8.4,136.8,33,1060),
 (31,'Bakehouse and bakers’ shop',138.23,144.35,-13.3,-9.94,-9.94,140.4,79,1061),
 (32,'Butcher shop',144.35,151.6,-13.3,-9.94,-9.94,148.36,79,1239),
 (38,'Dispensary and surgery',138.23,147,4,6.52,6.52,143,80,1063),
 (42,'Hospital attendants',147,151.6,3.88,6.52,6.52,149.5,80,0),
 (39,'Ship’s hospital',138.23,146.25,8.16,12.91,8.16,143.68,80,1240),
 (81,'Hospital side ward',146.25,WARD_END,8.16,12.91,8.16,148.24,80,0),
 (43,'Isolation ward',WARD_END,154.69,9.70,12.91,9.70,150.84,80,819)]

def rooms(nav,slab,block):
    nav['service48']=ROOMS
    paths=nav['serviceWalks']=[]
    def wall(x,a,b):block(x-.045,x+.045,a,b)
    def end(s,l,r):block(l,r,s-.045,s+.045)
    def opening(x,a,b,s):
        wall(x,a,s-.47)
        wall(x,s+.47,b)
        block(x-.045,x+.045,s-.47,s+.47,.6,2.12,'chalk',False)
    def walk(*pts):paths.append([[x,s,'d'] for x,s in pts])
    # Longitudinal service lane behind the port casing passage.
    slab(124.51,151.6,-13.3,-8.4)
    wall(-13.3,124.51,151.6)
    for s in (129.3,138.23,151.6):end(s,-13.3,-8.4)
    end(144.35,-13.3,-9.94)
    opening(-8.4,129.3,138.23,136.8)
    opening(-8.4,138.23,147,140.4)
    opening(-8.4,147,151.6,149.3)
    walk((-7.25,136.8),(-10.18,136.8))
    walk((-7.25,140.4),(-9.17,140.4),(-9.17,149.3),(-7.25,149.3))
    for a,b in [(124.51,130),(134.8,138.23)]:
        slab(a,b,8.4,13.3)
        wall(13.3,a,b)
    end(130,11,13.3)
    end(134.8,11,13.3)
    end(138.23,8.4,13.3)
    # Medical passage off the service lobby, with no direct galley entrance.
    slab(138.23,147,4,12.91)
    slab(147,154.69,3.88,12.91)
    wall(4,138.23,147)
    wall(12.91,138.23,154.69)
    end(147,3.88,6.52)
    end(151.6,3.88,6.52)
    end(146.25,8.16,12.91)
    # D passage widens at the foot. Return the isolation entrance
    # beside the stair, leaving the row of lights and beds undisturbed.
    from surgery613 import FOOT
    end(WARD_END,10.92,12.91)
    wall(10.92,150.14,WARD_END)
    end(150.14,8.16,10.92)
    wall(8.33,FOOT,154.69)
    end(154.58,8.33,9.70)
    end(154.69,3.88,12.91)
    opening(3.88,151.6,154.69,153.14)
    paths.append([[-1.8,153.14,'j'],[3.5,153.14,'j'],[7.34,153.14,'d'],[7.34,139.22,'d']])
    for num,name,a,b,l,r,x,s,src,old in ROOMS:
        if num==43:opening(x,150.14,b,s)
        else:opening(x,a,150.14 if num==81 else b,s)
        if src==29:
            u=-5.9 if x<0 else 6.85
            walk((u,125.8),(u,s),(x,s),(x+(-1.43 if x<0 else 1.43),s))
        elif src==33:walk((6.85,132.55),(6.85,s),(9.64,s))
        elif src==79:walk((-9.17,s),(-11.2,s))
        elif num==43:walk((7.34,s),(10.31,s),(10.31,153.145))
        else:walk((7.34,s),(x+(1.28 if x>7 else -1.28),s))

def fit(part,table):
    for num,name,a,b,l,r,x,s,src,old in ROOMS:
        d=part('ServiceDoor',x,s,axis=(0,1))
        d.name='ServiceLeaf'
        if num==43:d.medical613=True
        door(d,.86 if num==43 else .9,2.04)
        leaves[-1].update(level='d',kind='public',label=name,turn=1 if x==l else -1)
        if num in (39,43,81,42):
            for u in ([139.9,144.68] if num==39 else [148.08] if num==42 else [(a+b)/2]):
                X=5.1 if num==42 else 11.74
                p=part('WardBed',X,u,2.04,.86)
                for i in (-1,1):
                    for j in (-1,1):
                        p.rod('iron',(i*.98,j*.39,-.025),(i*.98,j*.39,1.07),.027,True)
                    p.rod('iron',(i*.98,-.39,1.05),(i*.98,.39,1.05),.028,True)
                    for k in range(-2,3):
                        p.rod('iron',(i*.98,k*.13,.48),(i*.98,k*.13,1.04),.012,True)
                p.box('iron',0,0,.423,1.97,.82,.086,True)
                p.box('chalk',0,0,.51,1.93,.79,.17,True)
                p.box('chalk',.68,0,.68,.45,.64,.089,True)
            continue
        if num==31:
            # Stand the bakery ovens across the forward return, clear of
            # both pairs of side lights. Local negative y faces aft.
            p=table((l+r)/2,a+.56,3.04,1,'ShopBench')
            for j in (-1,0,1):
                p.box('iron',j,0,.9,.96,.81,1.22,True)
                for h in (1.24,1.78):
                    p.box('port',j,-.42,h-.2,.79,.046,.39,True)
                    p.rod('buff',(j-.23,-.47,h+.1),(j+.23,-.47,h+.1),.023,True)
                    for u in (j-.2,j+.2):
                        p.rod('buff',(u,-.44,h+.1),(u,-.47,h+.1),.016,True,6)
            continue
        X=l+.51 if x==r else r-.51
        p=table(X,(a+b)/2,.83,min(3.04,b-a-.56),'ShopBench')
        if num in (35,38):
            for h in (1.37,1.84):
                p.box('deck',0,0,h,.76,2.94,.048,True)
                for j in range(-4,5):
                    p.rod('port',(0,j*.31,h+.048),(0,j*.31,h+.31),.093,True,12)
                    p.rod('buff',(0,j*.31,h+.31),(0,j*.31,h+.34),.1,True,12)
            for j in (-1,1):p.box('deck',0,j*1.45,.9,.76,.064,1.31,True)
        elif num==28:
            for j in (-1,1):
                p.box('iron',j*.36,0,.9,.045,2.9,.25,True)
                p.box('iron',0,j*1.425,.9,.72,.045,.25,True)
            # Set the tap aft within the basin, clear of the 126.75 m light.
            p.pipe('buff',[(-.32,-.2,.9),(-.32,-.2,1.42),(0,-.2,1.42),(0,-.2,1.3)],.029,True)
        else:
            for i in (-1,1):p.box('deck',0,i*.68,.91,.68,1.14,.13,True)
