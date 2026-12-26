"""Forward B Deck, Court Exhibit 14b. Coordinates in metres aft and outboard."""
from math import ceil
from fittings import Parts
from joinery import door,forward_b_light
from fit28 import loose
from doors29 import leaves

END=29.76

def fit(nav,box,batches,deck,sheer,bays):
    def shell_panel(x,s,z,width,length,height):
        # Study 186. Do not use a single chord across the cambered deck.
        # Include every change of sheer, especially the turn at station 40.
        a,b=s-length/2,s+length/2
        spans=ceil(width/1.6)
        cuts=[a]+[u for u,_ in sheer if a+.0001<u<b-.0001]+[b]
        for u,v in zip(cuts,cuts[1:]):
            for j in range(spans):
                X=x-width/2+width*(j+.5)/spans
                box('shell','chalk',X,(u+v)/2,z,width/spans,v-u,height)
    rooms=nav['forwardCabins']=[]
    paths=nav['forwardWalks']=[]
    fixtures=nav['forwardFit']=[]
    for leaf in leaves:
        if leaf['family']=='B.FrontDoor':
            leaf.update(level='B',kind='public',label='Forward B Deck entrance',turn=-1)
    # Keep the landing passage between the inboard stair and the house.
    # There is no public opening into either end light.
    for hand in (-1,1):
        def bounds(l,r):return sorted((hand*l,hand*r))
        def part(a,b,l,r,h=0,top=2.57):
            if min(b-a,r-l)<.0001:return
            if not h:nav['obstacles'].append(['B',a,b,*bounds(l,r)])
            # Tag only full-height partitions. Door gaps and sill panels
            # must never hide a glass on the other side of an opening.
            if not h and top==2.57:
                nav.setdefault('mirrorWalls422',[]).append([a,b,*bounds(l,r)])
            # Seat partitions into the adjacent slab, leaving the opening intact.
            base=-.002 if not h else h
            cap=top+.002 if top==2.57 else top
            shell_panel(hand*(l+r)/2,(a+b)/2,base,r-l,b-a,cap-base)
        def wall(axis,t,a,b,*gaps):
            def section(u,v,h=0):
                if axis=='s':part(t-.042,t+.042,u,v,h)
                else:part(u,v,t-.042,t+.042,h)
            for c,w in gaps:
                section(a,c-w/2)
                section(c-w/2,c+w/2,2.065)
                a=c+w/2
            section(a,b)
        def along(x,a,b,*holes):wall('x',x,a,b,*holes)
        def across(s,a,b,*holes):wall('s',s,a,b,*holes)
        def route(path):paths.append([[hand*x,s,'B'] for x,s in path])
        def label(n):
            if isinstance(n,str) and n.startswith("B-"):return n
            if isinstance(n,str):return n+(' · port' if hand<0 else ' · starboard')
            return 'B-'+str(n if hand<0 else (n-1 if n<=12 else n+1))
        def room(n,a,b,l,r,axis,t,c,turn,path,w=.83):
            name=label(n)
            x,s=(t,c) if axis=='x' else (c,t)
            rooms.append([name,a,b,*bounds(l,r)])
            d=Parts(batches,'ForwardLeaf','bridge',(hand*x,s,deck(x,s,'B')),(0,1) if axis=='x' else (hand,0))
            door(d,w-.035,1.99)
            leaves[-1].update(kind='public',level='B',turn=turn*hand,label=name)
            route(path)
        def item(n,style,x,s,w,h,orientation=None):
            name=label(n)
            lo,hi=bounds(x-w/2,x+w/2)
            _,a,b,l,r=next(row for row in rooms if row[0]==name)
            assert a<s-h/2 and b>s+h/2 and l<lo and r>hi,(name,style)
            nav['obstacles'].append(['B',s-h/2,s+h/2,lo,hi])
            fixtures.append([name,style,hand*x,s,w,h,orientation or (hand if w>=h else 1),w>=h])
        for a,b,width in [(18.12,25.9,9.53),(25.9,END,13.4)]:
            shell_panel(hand*width/2,(a+b)/2,2.57,width,b-a,.05)
        # The foremost strip lies ahead of the A Deck walking surface.
        box('shell','deck',hand*4.765,18.56,2.62,9.53,.88,.09)
        # Study 182. Form reveals behind the existing exterior sashes.
        # The lower panels keep continuous collision across each sill.
        def windows(start,end,centres,width,sill,height,side=False):
            def panel(u,v,low=0,top=2.57):
                if side:part(u,v,9.446,9.53,low,top)
                else:part(18.12,18.204,u,v,low,top)
            for centre in centres:
                l,r=centre-width/2,centre+width/2
                panel(start,l)
                panel(l,r,0,sill)
                panel(l,r,sill+height)
                start=r
            panel(start,end)
        windows(0,3.215,[1.94],.50,1.19,.90)
        part(18.12,18.204,3.215,4.205,2.065)
        windows(4.205,9.53,[5.18,8.01],.50,1.19,.90)
        windows(18.12,25.9,[20.42,22.43,24.46],.54,1.16,.94,True)
        # Study 190. Split the lining while retaining continuous low
        # collision and the offset where B-16/17 meet B-22/23.
        for x,start,end in [(13.398,25.9,END),(13.36,END,55.70)]:
            for s,w in sorted(bays[hand]):
                if not start<s<end or not forward_b_light(s,w):continue
                assert start<s-w/2<s+w/2<end
                along(x,start,s-w/2)
                part(s-w/2,s+w/2,x-.042,x+.042,0,.96)
                part(s-w/2,s+w/2,x-.042,x+.042,1.855)
                start=s+w/2
            along(x,start,end)
        if hand==1:
            along(0,18.12,21.88)
            along(0,22.98,24.76)
        along(3.06,18.12,21.88)
        along(3.06,22.98,25.9)
        along(4.36,18.12,20.82)
        along(4.36,21.86,24.76)
        along(4.36,25.9,END)
        across(21.88,0,3.06,(1.52,.83))
        across(22.98,0,3.06,(1.92,.83))
        across(24.76,0,3.06)
        across(25.9,0,3.06)
        across(20.82,4.36,6.67,(5.12,.83))
        along(6.67,18.12,21.86,(21.34,.83))
        across(21.86,4.36,9.53)
        along(6.67,21.86,24.76)
        across(24.76,4.36,9.53,(5.1,.83),(7.4,.83))
        # Port B16 and starboard B17 open through the inboard corner.
        across(25.9,4.36,8.39,(5.1,.83),(7.4,.83))
        along(6.67,25.9,END)
        along(8.39,25.9,27.12)
        across(27.12,8.39,9.53)
        along(9.53,25.9,END,(26.53,.83))
        front=[(3.71,16.35),(3.71,22.43)]
        cross=front+[(3.71,25.33)]
        route(cross+[(3.71,29.14)])
        route(front+[(0,22.43)])
        room(2,18.12,21.88,0,3.06,'s',21.88,1.52,1,front+[(1.52,22.43),(1.52,20.55)])
        room('Forward bath',22.98,24.76,0,3.06,'s',22.98,1.92,-1,front+[(1.92,22.43),(1.92,23.55)])
        spur=[(3.71,16.35),(3.71,21.34)]
        room(4,18.12,20.82,4.36,6.67,'s',20.82,5.12,1,spur+[(5.12,21.34),(5.12,19.56)])
        room(6,18.12,21.86,6.67,9.53,'x',6.67,21.34,1,spur+[(8.14,21.34),(8.14,20.2)])
        # Turn around the inboard wardrobe and stop clear of its mirror door.
        room(8,21.86,24.76,4.36,6.67,'s',24.76,5.1,1,
             cross+[(5.1,25.33),(5.1,24.20),(5.39,24.20),(5.39,24.04)])
        room(10,21.86,24.76,6.67,9.53,'s',24.76,7.4,1,cross+[(7.4,25.33),(7.4,23.99)])
        for n,x in [(12,5.1),(14,7.4)]:
            # Pass the open B-11/12 wardrobe before turning towards the bed.
            turn=[(5.29,26.62),(5.29,27.24),(5.35,27.24)] if n==12 else [(x+.25,26.62)]
            room(n,25.9,END,4.36 if n==12 else 6.67,6.67 if n==12 else 9.53,
                 's',25.9,x,-1,cross+[(x,25.33),(x,26.62),*turn,(x+.25,28.52)])
        room(16,26.08,END,9.53,13.4,'x',9.53,26.53,1,
             cross+[(8.96,25.33),(8.96,26.53),(11.41,26.53),(11.41,28.52)])
        # Comparative fittings. Keep a clear approach to every leaf.
        for x in [.57,2.49]:item(2,'Bed',x,19.49,.8,1.97)
        item(2,'Basin',2.63,21.32,.5,.71,-hand)
        item('Forward bath','Bath',1.15,24.27,1.64,.69)
        item(4,'Bed',6.13,19.47,.76,1.97)
        item(6,'Bed',8.07,18.74,1.97,.81)
        item(6,'Bed',8.97,20.59,.78,1.97)
        item(6,'Basin',7.14,19.69,.52,.7,hand)
        item(8,'Bed',6.11,23.63,.76,1.97)
        # Optional sofa positions in the eight rooms listed by the B key.
        item(8,'Sofa',5.51,22.245,1.91,.55,-1)
        item(10,'Bed',8.99,23.695,.77,1.97)
        item(10,'Sofa',7.64,22.245,1.82,.57,-1)
        # Study 387. Turn the B-11 washstand onto the inboard lining.
        # The inner pair needs the smaller sofa gap to clear the approach.
        for n,inboard,sofaEnd,gap in [(8,4.36,22.520,.020),(10,6.67,22.530,.040)]:
            item(n,'Basin',inboard+.042+.245,sofaEnd+gap+.330,.49,.66,hand)
        for n,x in [(12,6.1),(14,8.94)]:
            item(n,'Bed',x,28.43,.8,1.97)
            item(n,'Basin',x-.91,29.35,.66,.49,1)
            item(n,'Sofa',4.75 if n==12 else 7.06,27.99,.55,1.91,hand)
        for x in [10.16,12.74]:item(16,'Bed',x,28.48,.84,1.97)
        item(16,'Basin',12.9,26.77,.54,.84,-hand)
        item(16,'Sofa',11.42,29.33,1.58,.57,1)
        # Folded upper beside the inboard bed. Do not obstruct the end light.
        berth=Parts(batches,'FoldedB','bridge',(hand*9.68,28.48,deck(9.68,28.48,'B')),(0,hand))
        berth.box('deck',0,0,1.25,1.96,.102,.69,True)
        berth.box('chalk',0,.054,1.31,1.83,.026,.57,True)
        berth.rod('buff',(-.97,.074,1.26),(.97,.074,1.26),.016,True)
        for u in [-.76,.76]:
            berth.box('deck',u,.071,1.28,.05,.024,.65,True)
            berth.box('buff',u,.09,1.84,.069,.015,.114,True)
            berth.rod('iron',(u-.048,.085,1.26),(u+.048,.085,1.26),.026,True)
        # A narrow shelf and mirror over the washstand.
        mirror=Parts(batches,'BasinMirror','bridge',(hand*13.34,26.77,deck(13.34,26.77,'B')),(0,-hand))
        mirror.box('deck',0,0,1.14,.61,.043,.79,True)
        mirror.box('glass',0,.027,1.19,.53,.018,.68,True)
        from mirrors220 import plate
        plate(mirror,.036,1.19,.53,.68,'B Deck side stand','glass')
        mirror.box('deck',0,.064,1.12,.69,.158,.047,True)
        # Keep the inner frame clear behind each single outer pane.
        from joinery import frame
        def inner(x,s,axis,w,h):
            d=Parts(batches,'InnerLight','bridge',(hand*x,s,deck(x,s,'B')+(1.19 if s==18.204 else 1.16)),axis)
            frame(d,w,h,glazed=False)
            d.box('deck',0,.094,-.037,w+.08,.16,.044,True)
        for x in (1.94,5.18,8.01):inner(x,18.204,(-1,0),.5,.9)
        for s in (20.42,22.43,24.46):inner(9.446,s,(0,-hand),.54,.94)
        inner(11.86,26.08,(-1,0),.596,.97)
        from cabins41 import extend
        extend(hand,nav,box,batches,deck,part,along,across,room,item,route,shell_panel)
        for s in [18.31,21.77,23.18,24.69,26.05,29.62]:
            box('bridge','chalk',hand*3.71,s,2.415,1.3,.084,.155)
    loose(nav,batches,deck,fixtures,'B')
