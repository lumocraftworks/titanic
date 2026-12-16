"""Exhibit 14b, officers' house. See docs/sprint32.md. All stations increase aft."""
from fittings import Parts
from joinery import door
from doors29 import leaves

def elevation(q,side):
    cols=([1419,1348,1301,1231,1160,1113,1019,949,923] if side>0 else
          [1419,1372,1325,1278,1231,1160,1089,1019,949,925])
    def station(c):return q.expansion[0]+(909-c)*.9144/23.57
    return ([q.roofLadder[1]+1.51]+[station(c) for c in cols[1:]],
            [q.roofLadder[1]+.51,station(1066 if side>0 else 1043)])

def layout(q,nav,solid,box):
    rooms=nav['quarters']=[]
    doors=nav['quarterDoors']=[]
    def room(i,name,k,a,b,l,r):rooms.append([i,name,k,a,b,l,r])
    # Keep stable atlas identities for the bridge, captain, uptake and radio suite.
    room(12,'Port wheelhouse passage','R',27.04,28.32,-4.05,-3.04)
    room(13,'Starboard wheelhouse entry','R',27.04,28.32,3.04,4.05)
    room(15,'Pilot room','S',28.32,30.44,.61,3.04)
    room(16,'Chart room','S',28.32,30.44,-3.04,0)
    room(79,'Pilot room trunk','V',28.32,30.44,0,.61)
    room(19,'Port officers’ passage','R',28.32,36,-4.05,-3.04)
    room(24,'Officers’ alley','R',36,45.02,-4.05,-3.04)
    room(21,'Captain’s passage','R',33.95,38.8,3.04,4.05)
    room(26,'Starboard officers’ alley','R',38.8,45.02,3.04,4.05)
    room(25,'First uptake, tanks and fan trunks','V',30.44,42.65,-3.04,3.04)
    room(29,'Wireless passage','R',45.02,45.98,-4.05,4.05)
    room(32,'Officers’ exit','R',41.25,42.35,4.05,6.95)
    room(80,'Port exit','R',42.12,43.23,-6.95,-4.05)
    room(17,'Navigating room','S',27.04,29.15,4.05,6.95)
    room(81,'Navigating room return','S',28.32,29.15,3.04,4.05)
    room(22,'Captain’s sitting room','C',29.15,33.95,3.04,6.95)
    room(82,'Captain’s bedroom','C',33.95,36.42,4.05,6.95)
    room(83,'Captain’s bathroom','S',36.42,38.8,4.05,6.95)
    room(27,'Fourth officer','C',38.8,41.25,4.05,6.95)
    room(20,'Officers’ smoking room','S',42.35,45.15,4.05,6.95)
    room(84,'Officers’ pantry','S',45.15,46.82,4.05,6.95)
    room(85,'Starboard store','H',46.82,48,4.05,6.95)
    room(86,'Starboard aft passage','R',45.98,48,3.04,4.05)
    room(87,'Port aft passage','R',45.98,48,-4.05,-3.04)
    port=[(14,'Chief officer',27.04),(18,'First officer',30.34),(88,'Second officer',33.04),
          (23,'Third officer',36.17),(89,'Fifth officer',39.52)]
    for (i,name,a),b in zip(port,[30.34,33.04,36.17,39.52,42.12]):
        room(i,name,'C',a,b,-6.95,-4.05)
    room(90,'Sixth officer', 'C',43.23,45.08,-6.95,-4.05)
    room(28,'Officers’ bath','S',45.08,46.82,-6.95,-4.05)
    room(91,'Port WC','S',46.82,48,-6.95,-4.05)
    room(92,'Officers’ lavatory','S',42.65,45.02,-3.04,-.61)
    room(93,'Stewards’ bath','S',42.65,45.02,-.61,.91)
    room(94,'Stewards’ cabin','C',42.65,45.02,.91,3.04)
    room(30,'Marconi silent room','S',45.98,48,-3.04,-.99)
    room(31,'Wireless operating room','S',45.98,48,-.99,1.01)
    room(33,'Wireless operators','C',45.98,48,1.01,3.04)
    # A wall is along s at constant x, or along x at constant s.
    # A numbered gap takes a leaf. Zero is a continuous passage.
    def wall(axis,t,a,b,gaps=(),lights=(),outer=False):
        def span(u,v,h=2.87,z=0):
            if v-u<.0001:return
            lo,hi=t-.04,t+.04
            if outer:lo,hi=sorted([t,t-(.08 if t>0 else -.08)])
            p,q,l,r=(u,v,lo,hi) if axis=='x' else (lo,hi,u,v)
            if z:box('shell','chalk',(l+r)/2,(p+q)/2,Z+z,r-l,q-p,h)
            else:solid('T',p,q,l,r,h)
        items=[(s,i,w) for s,i,w in gaps]+[(s,-1,.526) for s in lights]
        for c,i,w in sorted(items):
            assert a<=c-w/2 and c+w/2<=b,(axis,t,c,i)
            span(a,c-w/2)
            if i==-1:span(c-w/2,c+w/2,.994)
            top=1.93 if i==-1 else 2.049
            span(c-w/2,c+w/2,2.87-top,top)
            if i>=0:
                x,s=(t,c) if axis=='x' else (c,t)
                doors.append([axis,x,s,w,i,outer])
            a=c+w/2
        span(a,b)
    Z=q.levels['T']
    for j in [-1,1]:
        lights,entries=elevation(q,j)
        wall('x',6.95*j,27.04,48,[(c,17 if j>0 else 14,.788) if k==0 else
             (c,32 if j>0 else 80,.788) for k,c in enumerate(entries)],lights,True)
        wall('s',27.08,*sorted([j*3.04,j*6.95]))
        wall('x',3.04*j,27.04,28.32,[(27.69,0,.86)])
        wall('x',3.04*j,28.32,30.44)
        wall('x',3.04*j,42.65,45.02)
        wall('x',3.04*j,45.98,48)
    solid('T',30.44,42.65,-3.04,3.04,2.87)
    for s in [30.34,33.04,36.17,39.52,42.12,43.23,45.08,46.82]:wall('s',s,-6.95,-4.05)
    wall('x',-4.05,27.04,48,[(29.49,14,.8),(31.03,18,.8),(33.83,88,.8),(36.96,23,.8),
         (40.24,89,.8),(42.69,0,.9),(43.82,90,.75),(45.77,28,.76),(47.41,91,.72)])
    wall('x',4.05,27.04,28.32,[(27.69,0,.86)])
    wall('s',48,-7.65,7.65,[(3.55,86,.84)])
    wall('s',29.15,3.04,6.95,[(4.64,22,.8)])
    wall('s',33.95,3.04,6.95,[(3.55,21,.78)])
    wall('s',36.42,4.05,6.95,[(5.03,82,.76)])
    for s in [38.8,41.25,42.35,45.15,46.82]:wall('s',s,4.05,6.95)
    wall('x',4.05,33.95,48,[(34.62,82,.78),(37.35,83,.78),(39.52,27,.78),(41.8,0,.9),
          (43.1,20,.8),(45.74,84,.76),(47.41,85,.72)])
    for x in [-.61,.91]:wall('x',x,42.65,45.02)
    wall('s',45.02,-3.04,3.04,[(-1.54,92,.75),(-.15,93,.72),(1.59,94,.72)])
    wall('s',45.98,-3.04,3.04,[(0,31,.78)])
    for x,i in [(-.99,30),(1.01,33)]:wall('x',x,45.98,48,[(47.23,i,.72)])

def joinery(nav,batches,deck):
    names={i:name for i,name,*_ in nav['quarters']}
    for axis,x,s,w,i,outer in nav['quarterDoors']:
        if not i:continue
        if outer:
            leaf=next(o for o in leaves if o['family']=='OfficersDoor' and abs(o['s']-s)<.001 and o['x']*x>0)
            leaf.update(kind='officer',label=names[i],turn=-1)
            continue
        t=Parts(batches,'QuarterLeaf','bridge',(x,s,deck(x,s,'T')),(0,1) if axis=='x' else (1,0))
        door(t,w-.034,2.03)
        turn=1 if (axis=='x' and x>0 or axis=='s' and i in (82,92,93,94)) else -1
        leaves[-1].update(kind='officer',label=names[i],turn=turn)
