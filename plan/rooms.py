"""Plan bands. Bounds are metres in the ship frame, never pixels. Each
band lists consecutive starboard limits, from its port edge to starboard.
Codes O open, R circulation, P public, S service, C accommodation group,
M machinery, H storage, V vertical envelope. ! explicit modeled threshold.
"""
from access import LIMITS as W,FT

def catalog(add,passage,passenger,p,court,bar,second,g,stair,gym,quarters,lamp,basin,racquets,third,foot,aftRooms):
    def band(d,a,b,l,*rooms):
        for r,text in rooms:
            kind,name,*doors=text.split('|')
            add(d,a,b,l,r,kind,name,*doors)
            l=r
    def one(d,a,b,l,r,text):band(d,a,b,l,(r,text))
    def pair(d,a,b,l,r,text):
        for sign in [-1,1]:
            parts=text.split('|')
            parts[1]+=' · '+('port' if sign<0 else 'starboard')
            if sign<0:
                for i in range(2,len(parts)):
                    p=parts[i].translate(str.maketrans('ps','sp'))
                    if p.strip('!')[0] in 'fa':p=p.replace('a','a-').replace('f','f-')
                    parts[i]=p
            one(d,a,b,*sorted([sign*l,sign*r]),'|'.join(parts))
    def full(d,a,b,text):one(d,a,b,-14,14,text)
    def aisle(d,a,b,w=5.8):
        pair(d,a,b,w-.65,w+.65,'R|Longitudinal alley')
    def cabins(d,a,b,text,w=5.8,outer=14):
        aisle(d,a,b,w)
        pair(d,a,b,w+.65,outer,'C|'+text+'|p')
    d='Roof'
    one(d,24.9,27.04,-2.73,2.73,'O|Wheelhouse roof')
    one(d,27.04,48,-6.95,6.95,'O|Officers’ roof and collapsible stations')
    one(d,75.4,80.4,-8.65,-3.3,'O|Reading room roof')
    one(d,80.4,88.1,-8.65,5.05,'O|Lounge roof approach')
    one(d,88.1,105.9,-8.65,8.65,'O|Raised lounge roof')
    one(d,136.2,156.3,-8.45,8.45,'O|Raised smoking room roof')
    one(d,216.42,219.45,-10,10,'O|Docking bridge')
    d='Boat'
    one(d,19.8,22.1,-4.2,4.2,'O|Navigation shelter')
    pair(d,21.94,23.89,12.33,14.11,'S|Wing cab|!p22.915')
    pair(d,22.1,24,4.2,12.33,'O|Bridge wing')
    one(d,22.1,24,-4.2,4.2,'R|Bridge')
    one(d,24,28.32,-3.04,3.04,'S|Wheelhouse|!p25.425|!s25.425')
    pair(d,24,27.04,3.04,13.18,'O|Bridge access')
    pair(d,27.04,48,6.95,13.18,'O|Officers’ walk and forward boats')
    for i,name,k,a,b,l,r in sorted(quarters):
        if i<=33:one(d,a,b,l,r,k+'|'+name+('' if i not in (15,16) else '|!f'+str(1.89 if i==15 else -2.19)))
    one(d,48,59.75,-7.714,7.714,'R|Forward Grand Staircase head|!p58.23|!s58.23')
    pair(d,48,59.75,7.714,13.18,'O|Forward first-class promenade')
    full(d,59.75,62,'O|First-class crosswalk')
    band(d,62,80.4,-13.18,(-3.3,'O|Port first-class deck'),(3.3,'V|No. 2 funnel casing and fans'))
    one(d,gym['start'],80.4,3.3,8.46,f"P|Gymnasium|!s{gym['entry']:.4f}")
    one(d,62,80.4,8.46,13.18,'O|Gymnasium walk')
    for a,b,l,r,name in [(80.4,88.1,-8.65,5.05,'Reading room crown'),(88.1,90.9,-8.65,8.65,'Lounge crown forward'),(90.9,102.65,-9.8,9.8,'Lounge bays and compass station'),(102.65,105.9,-8.65,8.65,'Lounge crown aft'),(105.9,111.25,-5.55,5.55,'Chair store and third uptake'),(111.25,119,-3.15,3.15,'Stewards’ stair cover'),(119,130,-6.1,6.1,'Engine-room skylight'),(130,136.2,-2.85,2.85,'After stair skylight'),(136.2,156.3,-8.45,8.45,'Smoking room crown and fourth uptake'),(156.3,165.4,-3.1,3.1,'Second-class stair and lift head')]:
        if a==111.25:
            band(d,a,114.8,-13.18,(-3.15,'O|Port fidley walk'),(3.15,'V|Third funnel casing and fidley'),(13.18,'O|Starboard fidley walk'))
            band(d,114.8,b,-13.18,(-3.15,'O|Port stewards’ landing'),(3.15,'R|Stewards’ stair cover'),(13.18,'O|Starboard stewards’ landing'))
            continue
        if a==105.9:
            band(d,a,b,-13.18,(-5.55,'O|Port stair landing'),(-3.15,'H|Deck chair store|p108'),(3.15,'V|Third uptake'),(5.55,'S|Starboard service room'),(13.18,'O|Starboard stair landing'))
            continue
        band(d,a,b,-13.18,(l,'O|Port walk · '+name),(r,('R' if a==156.3 else 'V')+'|'+name+('|!p162.595|!s162.595' if a==156.3 else '')),(13.18,'O|Starboard walk · '+name))
    one(d,165.4,169.6,-9.84,9.84,'O|Aft ladder platform')
    d='A'
    drum,exitA,cafe,_=court
    one(d,19,22.1,-13.32,13.32,'O|Forward lookout promenade')
    for a,b,r in [(22.1,48,9.53),(48,65.8,8.6),(65.8,70,6.8),(70,75.4,5.05),(88.1,105.9,9.8),(105.9,110,5.35),(110,120,5),(120,129,7.2),(129,134.1,9.05),(134.1,136.2,9.05),(136.2,drum,9.47),(drum,exitA,9.75)]:
        if a==65.8:
            one(d,a,b,-13.32,-3.30,'O|First-class promenade 65.8 · port')
            one(d,a,b,r,13.32,'O|First-class promenade 65.8 · starboard')
        else:
            pair(d,a,b,r,13.32,'O|First-class promenade '+str(a))
    cabins(d,22.1,48,'First-class staterooms',4.3,9.53)
    one(d,22.1,34,-3.65,3.65,'S|Cabin pantry and baths')
    one(d,34,45,-3.65,3.65,'V|First uptake and fan trunk')
    one(d,45,48,-3.65,3.65,'S|Pantry and linen')
    one(d,48,65.8,-8.6,8.6,'R|Forward Grand Staircase and lifts|!p60.92|!s60.92')
    start,step,alcove,bend,fore=p['forward']
    aft=p['loungeEnd']
    hall,smoke=p['afterHall']
    band(d,start,step,-3.3,(3.15,'V|Second uptake and fan trunks'),(6.8,'R|Starboard forward gallery'))
    band(d,step,alcove,-5.05,(-3.3,'S|Service recess'),(3.15,'V|Second uptake'),(5.05,'R|Starboard gallery by uptake'))
    one(d,alcove,fore,-13.32,-9.72,'O|Port reading room walk')
    one(d,alcove,fore,5.05,13.32,'O|Starboard open walk')
    band(d,alcove,bend,-8.65,(-3.3,'P|Reading room raised recess'),(3.15,'V|Second uptake return'))
    one(d,bend,fore,-9.72,3.15,'P|Reading and writing room')
    one(d,alcove,fore,3.15,5.05,'R|Starboard lounge passage')
    one(d,fore,p['bookcase'],-9.8,9.8,'P|First-class lounge')
    pair(d,p['bookcase'],aft,3.15,9.8,'P|Lounge after bay')
    one(d,p['bookcase'],aft,-3.15,3.15,'V|Lounge bookcase and casing')
    band(d,aft,110,-5.35,(-3.15,'R|Port lounge vestibule'),(3.15,'V|Casing'),(5.35,'R|Lounge bar lobby'))
    band(d,110,120,-5,(-3.15,'R|Port through gallery'),(3.15,'R|Stewards’ stairs and service lobby'),(5,'S|Darkroom and service'))
    band(d,120,hall,-7.2,(-3.15,'R|Port after gallery'),(3.15,'V|Engine casing'),(7.2,'S|Tank room and gallery'))
    one(d,hall,134.1,-9.05,9.05,'R|After Grand Staircase|!p132|!s132')
    pair(d,134.1,smoke,7.95,9.05,'V|Smoking room bay')
    one(d,134.1,smoke,-7.95,7.95,'R|After entrance return')
    pair(d,smoke,p['ventEnd'],2.89,9.47,'P|Smoking room forward bay')
    one(d,smoke,p['ventEnd'],-2.89,2.89,'V|Fourth funnel base and services')
    one(d,p['ventEnd'],p['hearth'],-9.47,9.47,'P|First-class smoking room and hearth')
    pair(d,p['hearth'],drum,3.15,9.47,'P|Smoking room after return')
    band(d,p['hearth'],157.8,-3.15,(bar['divide'],'S|Smoking room bar'),(3.15,'S|Smoking room pantry'))
    pair(d,drum,exitA,3.15,9.75,'P|Verandah café and palm court|!a'+str(cafe))
    one(d,157.8,164.6,-3.1,3.1,'V|Second-class stair bypass · no A exit')
    for a,b,r in [(164.6,170.4,13.32),(170.4,172.7,11.05),(172.7,176.3,7.55),(176.3,187.16,3.16)]:
        one(d,a,b,-r,r,'O|Aft promenade '+str(a))
    d='B'
    full(d,-37.3,0,'O|Forecastle and anchor handling')
    full(d,15.24,18.12,'O|Forward assembly space')
    pair(d,18.12,25.9,9.53,13.2,'R|Officers’ ladder approach')
    one(d,18.12,25.9,-9.53,9.53,'C|Forward first-class rooms')
    cabins(d,25.9,50.68,'First-class cabins',3.71)
    one(d,25.9,50.68,-3.06,3.06,'S|Cabin service and first uptake')
    one(d,50.68,59.75,-8.06,8.06,'R|Forward Grand Staircase and lifts|!p58.23|!s58.23')
    pair(d,50.68,55.70,8.06,13.5,'C|Forward suites')
    pair(d,55.70,64.6,8.06,13.45,'R|Boarding lobby|!a11.47')
    one(d,59.75,64.6,-8.06,8.06,'R|Forward entrance return')
    pair(d,64.6,79.84,9.63,13.45,'P|Private promenade')
    # B019–20 assigned to the sitting rooms in build.py.
    pair(d,64.6,68.45,4.62,9.63,'P|Parlour suites')
    one(d,64.6,79.84,-3.3,3.3,'V|Second uptake')
    pair(d,79.84,129,3.3,4.62,'R|Longitudinal alley')
    pair(d,79.84,129,4.62,14,'C|First-class rooms and suites|p')
    for a,b,n in [(79.84,103,'Inner cabins, baths and service core'),(103,114.8,'Third uptake and pantry'),(114.8,117.36,'Stewards’ through stair'),(117.36,129,'Engine casing')]:
        one(d,a,b,-3.3,3.3,'S|'+n)
    pair(d,129,136.2,7.35,13.6,'C|After first-class rooms')
    one(d,129,136.2,-7.35,7.35,'R|After Grand and restaurant reception')
    split,limit,t,back,*_=passenger['serviceB']
    one(d,136.2,143,-14,split,'S|Restaurant kitchen')
    band(d,136.2,back,split,(-t,'S|Restaurant pantry port'),(t,'V|Restaurant service casing'),(limit,'S|Restaurant pantry starboard'))
    one(d,back,143,split,limit,'S|Restaurant pantry')
    one(d,136.2,143,limit,14,'P|Restaurant reception lounge')
    band(d,143,154.6,-14,(8.82,'P|À la carte restaurant'),(14,'P|Café Parisien'))
    fore,end,w,_=second['smoke']
    pair(d,154.6,end,w,13.12,'O|Second-class promenade')
    one(d,154.6,fore,-w,w,'R|Second-class forward entrance and lift')
    one(d,fore,end,-w,w,'P|Second-class smoking room')
    pair(d,end,182.88,3.05,13.12,'O|Stores hatches and well approach')
    one(d,end,187.12,-3.05,3.05,'R|Second-class after entrance|!p181.155|!s181.155')
    full(d,198.96,217.78,'O|Poop deck and warping machinery')
    full(d,217.78,229.8,'O|Stern capstans and rail')
    d='C'
    full(d,-36.5,-25,'H|Forepeak stores')
    full(d,-25,-9,'S|Anchor chain lockers and handling')
    band(d,-9,-6.46,-14,(-1.8,'P|Seamen’s mess'),(1.8,'S|Crew galley'),(14,'P|Firemen’s mess'))
    one(d,lamp[0],0,-14,lamp[2],f'H|Lamp room|!a{lamp[3]}')
    band(d,-6.46,0,lamp[2],(-3,'R|Third-class port entrance|!a-6.46'),(3,'S|Crew mess pantry and hatch trunk'),(8.65,'R|Third-class starboard entrance|!a6.46'),(14,'S|Crew washrooms'))
    full(d,0,15.24,'O|Forward well and third-class promenade')
    # Replaced broad cabin reservations are retired. build.py maps retained IDs.
    front,rear=passenger['hallC']
    one(d,48,p['forward'][0],-front,6.45,'R|Forward Grand and lifts')
    one(d,52.62,54.2,front,13.24,'S|Purser’s office')
    one(d,54.2,59.75,front,13.24,'S|Enquiry and telegram office')
    c,w=passenger['alley']
    edge=c-w/2
    pair(d,p['forward'][0],129,edge,c+w/2,'R|First-class cabin alley')
    t=passenger['crossWidth']/2
    for station in passenger['crossings']:
        one(d,station-t,station+t,-edge,edge,'R|First-class cross passage')
    one(d,104,115,-3.3,3.3,'V|No. 3 casing')
    one(d,115,118.05,-2.8,2.8,'R|Service stair landing')
    one(d,118.05,129,-2.8,2.8,'V|Engine trunk')
    one(d,129,136.2,-rear,rear,'R|After Grand Staircase')
    pair(d,136.2,157.85,edge,c+w/2,'R|First-class after cabin alley')
    aft=passenger['afterCross']
    one(d,aft-t,aft+t,-edge,edge,'R|First-class after cross passage')
    fore,end,w,_=second['library']
    pair(d,157.8,182.88,8.85,13.3,'O|Second-class covered promenade|!a12.015')
    pair(d,157.85,160.505,3.06,8.85,'R|Open promenade return')
    one(d,157.85,160.505,-3.06,3.06,'R|Second-class lift and turn')
    one(d,160.505,165.9,-8.85,8.85,'R|Library forward stair and lift|!p162.6|!s162.6|!p164.76|!s164.76')
    one(d,fore,175.9,-8.85,8.85,'P|Second-class library')
    band(d,175.9,end,-8.85,(-6,'V|Stores hatch port'),(6,'P|Second-class library recess'),(8.85,'V|Stores hatch starboard'))
    pair(d,end,182.88,7.25,8.85,'R|Stores hatch recess')
    one(d,end,182.88,-7.25,7.25,'R|After stair approach|!p181.72|!s181.72')
    one(d,182.88,187.2,-3,3,'R|After stair landing')
    pair(d,182.88,187.2,3,13.4,'O|Aft well side walk')
    full(d,187.2,198.96,'O|Aft well and hatches 5 and 6')
    wall,back,_,_=third
    one(d,wall,foot,-14,-4.4,'P|Third-class smoking room')
    one(d,198.96,foot,-4.4,4.4,'R|Third-class after entrance|!f-3.54|!f3.54')
    one(d,wall,foot,4.4,14,'P|Third-class general room')
    one(d,foot,back,-14,0,'P|Third-class smoke room aft')
    one(d,201.53,wall,-14,-8.36,'S|Third-class bar')
    one(d,foot,back,0,14,'P|Third-class general room aft')
    full(d,back,225,'M|Steam steering and capstan machinery')
    d='D'
    full(d,-36,-24,'H|Forepeak store')
    pair(d,-24,-9,0,13,'C|Firemen’s watch quarters')
    pair(d,-9,-6.46,0,13,'S|Firemen’s lavatory and spiral head')
    full(d,-6.46,15.24,'P|Third-class enclosed promenade and ladder banks')
    cabins(d,15.24,48,'First-class forward rooms')
    one(d,21.42,48,-5.15,5.15,'S|Baths and forward fan rooms')
    band(d,48,59.75,-14,(-7.6,'R|Port first-class gangway entrance'),(7.6,'R|Forward Grand and lift landing'),(14,'R|Starboard first-class gangway entrance'))
    mid,end,_=passenger['dining']
    u,v,r=passenger['uptake']
    full(d,59.75,u,'P|First-class reception room')
    pair(d,u,mid,r,14,'P|First-class reception room wing|f5')
    one(d,u,v,-r,r,'V|No. 2 uptake and fans')
    pair(d,mid,v,r,14,'P|First-class dining entrance|a5')
    full(d,v,passenger['aftUptake'],'P|First-class dining saloon')
    a,b,c,t=g['bands']
    L,R=g['lobby']
    w=g['width']
    seam=second['service'][0]
    one(d,end,a,-14,-w,'S|Silver, china and plate stores')
    one(d,end,a,-w,-r,'S|First-class pantry and serving room · port')
    one(d,end,a,w,14,'S|Wine and glass pantries')
    band(d,a,b,-14,(-stair,'S|Port washing and pantry'),(stair,'R|Service stair and engine hatch'),(14,'S|Starboard washing and pantry'))
    band(d,b,130,-14,(-w,'S|Confectionery and bake ovens'),(w,'S|First and second-class galley'),(14,'S|Vegetable kitchen'))
    band(d,130,c,-14,(-11,'S|Bakehouse'),(-w,'S|Butcher shop'),(w,'S|Galley ranges and preparation'),(g['washSide'],'S|Starboard galley scullery and stores'),(14,'S|Fish kitchen'))
    band(d,c,t,-14,(g['turbine'],'S|Second-class pantry passage and stores'),(4,'M|Turbine hatch and emergency dynamos'),(8,'S|Dispensary and surgery'),(14,'S|Ship’s hospital'))
    one(d,t,154.69,-14,L,'S|Second-class pantry return')
    one(d,seam,154.69,L,R,'R|Second-class service lobby')
    band(d,t,154.69,R,(8,'S|Hospital attendants'),(14,'S|Isolation wards and sanitary rooms|p'))
    # Separate the cross-ship serving room from the lobby without renumbering later D rooms.
    full(d,154.69,157.8,'P|Second-class dining saloon forward')
    pair(d,157.8,164.6,3,14,'P|Second-class dining saloon')
    one(d,157.8,164.6,-3,3,'R|Second-class lift and stair landing')
    full(d,164.6,176.03,'P|Second-class dining saloon aft')
    cabins(d,176.03,198.96,'Second-class after cabins')
    one(d,176.03,185,-5.15,5.15,'R|After second-class staircase and landing')
    one(d,185,198.96,-5.15,5.15,'S|Hatch trunks, baths and lavatories|p|s')
    pair(d,198.96,209.32,4.4,14,'C|Third-class after cabins')
    one(d,aftRooms[0],209.32,-4.4,4.4,'R|Third-class after stair hall')
    full(d,209.32,217,'S|Third-class after lavatories')
    full(d,217,222,'H|Afterpeak stores')
    one(d,t,seam,L,R,'S|Second-class pantry')
    pair(d,passenger['aftUptake'],end,r,14,'P|First-class dining saloon aft')
    one(d,passenger['aftUptake'],a,-r,r,'V|No. 3 uptake and fans')
    one(d,end,a,r,w,'S|First-class pantry and serving room · starboard')
    d='E'
    # Study 445. The upper wall is forward of A at E. The change to
    # the watch is a reservation only pending its internal subdivision.
    upper=round(W['A']-12*FT,4)
    full(d,-36,upper,'H|Forepeak stores')
    full(d,upper,-16.35,'C|Trimmers’ watch · forward')
    pair(d,-16.35,W['B'],0,14,'C|Trimmers’ watch')
    band(d,W['B'],5,-14,(-3,'C|Seamen’s quarters'),(3,'R|Firemen’s stair and hatch trunk|p|s'),(14,'S|Crew washrooms and lavatories'))
    pair(d,5,12.96,0,14,'S|Third-class forward lavatories|a8')
    full(d,12.96,15.7,'R|Forward cross passage and gangways')
    # Follow the machinery bypasses in exterior/passage.py. Split adjacent
    # reservations at changes of breadth, keeping each threshold only once.
    first,last=passage['turns']
    u,width,v=passage['starboard']
    center,h=passage['centre'],passage['width']/2
    outer,r=passage['outer'],width/2
    port=[(15.7,first,center-h,center+h),(first,first+2*h,outer-h,center+h),
          (first+2*h,last,outer-h,outer+h),(last,last+2*h,outer-h,center+h),
          (last+2*h,161.95,center-h,center+h)]
    stbd=[(15.7,55.9,u-r,u+r),(55.9,first,u-r,u+r),(first,first+width,u-r,v+r),
          (first+width,last,v-r,v+r),(last,last+width,u-r,v+r),(last+width,161.95,u-r,u+r)]
    for label,segments in [('Working passage',port),('Starboard passenger alley',stbd)]:
        for a,b,l,t in segments:one(d,21.42 if a==15.7 and l>0 else a,b,l,t,'R|'+label+' '+str(round(a,2)))
    def flank(a,b,text,zone):
        cuts=sorted({a,b}|{x for row in port+stbd for x in row[:2] if a<x<b and (zone!=0 or row in port) and (zone!=2 or row in stbd)})
        kind,name,*doors=text.split('|')
        for start,end in zip(cuts,cuts[1:]):
            l,m=next(row[2:] for row in port if row[0]<=start<row[1])
            n,t=next(row[2:] for row in stbd if row[0]<=start<row[1])
            bounds=[(-14,l),(m,n),(t,14)][zone]
            keep=[p for p in doors if len(p)==1 or start<=float(p[2:])<end]
            one(d,start,end,*bounds,'|'.join([kind,name,*keep]))
    for a,b,name in [(15.7,26,'Petty officers'),(26,36,'Deck crew and mess'),(36,46,'Kitchen staff'),(46,56,'First-class stewards'),(56,64,'Bath and linen stewards'),(64,75,'Stewardesses'),(75,86,'First saloon waiters'),(86,95,'Second saloon waiters'),(95,104,'Third saloon waiters'),(104,112,'Restaurant staff'),(112,120,'Cooks and bakers'),(120,129,'Storekeepers'),(129,140,'Engine staff mess'),(140,151,'Aft service compartment'),(151,157,'Medical staff and facilities'),(157,161.95,'Potato store')]:
        flank(a,b,('S' if a>=129 else 'C')+'|'+name+'|s',0)
    for a,b,name in [(15.7,25,'Third-class permanent rooms'),(25,48,'Alternate first and second-class cabins'),(48,79,'First-class cabins'),(79,119,'Second-class forward cabins'),(119,141,'Second-class engine-side cabins'),(141,161.95,'Second-class turbine-side cabins')]:
        flank(a,b,'C|'+name+('|p23' if a==15.7 else '|p'),2)
    for a,b,name in [(21.42,48,'Forward service, linen and casing'),(48,59.75,'Forward Grand Staircase and lifts|!p57.1|!s57.1'),(59.75,88,'Baths and second uptake'),(88,101,'Dining stair landing|!p91.905|!p97.095'),(101,114.9,'Third uptake and service'),(114.9,117.36,'Stewards’ stair foot|!p115.8344'),(117.36,141,'Reciprocating engine access'),(141,161.95,'Turbine access and sanitary rooms')]:
        flank(a,b,'R|'+name,1)
    full(d,161.95,165.1,'R|After cross passage, lift and class division')
    for a,b,left,right in [(165.1,198.96,center-.92,center+.92)]:
        one(d,a,b,-14,left,'C|Third-class after cabins · port|s')
        one(d,a,b,left,right,'R|Working passage aft')
        one(d,a,b,right,-2.95,'R|Port stair approach')
    one(d,165.1,182.68,2.95,u-r,'R|Starboard stair approach')
    one(d,165.1,182.68,u-r,u+r,'R|Starboard passenger alley aft')
    one(d,165.1,182.68,u+r,14,'C|Third-class after cabins · starboard|p')
    one(d,182.68,198.96,2.95,14,'C|Third-class after cabins · starboard|p')
    one(d,165.1,179,-2.95,2.95,'S|Linen, sanitary rooms and hatch trunk')
    one(d,179,184,-2.95,2.95,'R|After second-class stair lobby|!p181.42|!s181.42')
    one(d,184,198.96,-2.95,2.95,'H|Hatch trunks, ladders and stores')
    one(d,198.96,passage['end'],-14,center-.92,'C|Third-class stern accommodation · port|s')
    one(d,198.96,passage['end'],center-.92,center+.92,'R|Working passage end')
    one(d,198.96,passage['end'],center+.92,-3.72,'R|After landing approach')
    one(d,passage['end'],209.32,-14,-3.72,'C|Third-class stern accommodation · port|s')
    one(d,198.96,209.32,3.72,14,'C|Third-class stern accommodation · starboard|p')
    one(d,198.96,209.32,-3.72,3.72,'R|After third-class landing|!p203.04')
    full(d,209.32,216,'S|After lavatories')
    full(d,216,221,'H|Afterpeak stores')
    pool=basin
    fore,aft,r,edge,c=racquets
    court=(fore,aft,-r,r)
    d='F'
    full(d,-36,W['A'],'H|Forepeak stores')
    full(d,W['A'],W['B'],'C|Firemen’s third watch')
    for a,b,name in [(W['B'],6.63,'Forward third-class cabins'),(6.63,22.18,'Third-class open and closed berths'),(22.18,W['E'],'Third-class permanent rooms')]:
        if a==6.63:
            one(d,a,b,-4.95,-3.65,'R|Longitudinal alley · port')
            one(d,a,15.4,3.65,5.29,'R|Longitudinal alley · starboard')
            one(d,a,b,-14,-4.95,'C|Third-class open and closed berths · port|s')
            one(d,a,b,5.29,14,'C|Third-class open and closed berths · starboard|p')
        else: cabins(d,a,b,name,4.3)
    one(d,W['B'],fore,-3.65,3.65,'R|Hatches and third-class stair landing')
    one(d,fore,edge,-r,r,'V|Squash court upper airspace')
    one(d,edge,aft,-r,r,'R|Racquets gallery')
    one(d,aft,W['D'],-r,r,'R|Racquets stair')
    one(d,W['D'],W['E'],-3.65,3.65,'V|No. 6 boiler casing')
    one(d,W['E'],W['F'],-14,-6,'S|Main linen room')
    one(d,W['E'],W['F'],-6,-4,'S|Linen service and mending')
    one(d,W['E'],W['F'],-4,4,'V|No. 5 boiler casing')
    one(d,W['E'],W['F'],4,5.48,'S|Bath service strip')
    one(d,W['E'],51.71,5.48,6.85,'S|Swimming bath changing cubicles')
    one(d,*pool,'P|Swimming bath · basin')
    pool_edge=pool[3]
    one(d,pool[0],pool[1],6.85,pool[2],'R|Poolside walk')
    one(d,pool[0],pool[1],pool_edge,14,'R|Outboard bath surround')
    one(d,pool[1],W['F'],6.85,14,'P|Bath entrance and showers')
    band(d,W['F'],W['G'],-14,(-7,'C|Stewards’ accommodation'),(-4,'S|Electrical stores and bake service'))
    one(d,60.98,W['G'],-4,6,'V|No. 4 casing')
    one(d,W['F'],60.98,-4,1.55,'R|Bath stair')
    one(d,W['F'],60.98,1.55,8.45,'R|Bath stair landing and lobby')
    one(d,58.8,60.98,8.45,14,'P|Turkish bath changing room')
    one(d,60.98,67.2,6,14,'P|Turkish cooling room')
    one(d,W['F'],58.8,8.45,14,'P|Massage and shampoo room')
    one(d,67.2,70.52,6,14,'P|Temperate room')
    one(d,70.52,W['G'],6,11.16,'P|Hot room')
    for a,b,name in [(W['G'],79.26,'Dining forward service and fans'),(79.26,94.5,'Third-class forward dining saloon'),(94.5,109.74,'Third-class after dining saloon')]:
        pair(d,a,b,3.38,14,'P|'+name+'|p')
        one(d,a,b,-3.38,3.38,'R|Uptake and dining access '+str(a))
    band(d,109.74,W['K'],-14,(-6,'C|Third-class stewards'),(-3,'S|Pantry and stewards’ approach'),(3,'V|No. 1 casing'),(6,'S|Galley and bakery approach'),(14,'S|Third-class galley'))
    band(d,W['K'],W['L'],-14,(-6,'C|Engineering officers'),(6,'V|Reciprocating engine casing'),(14,'C|Assistant engineers'))
    band(d,W['L'],W['M'],-14,(-6,'C|Second-class port cabins'),(6,'V|Turbine casing'),(14,'C|Second-class starboard cabins'))
    for a,b,name in [(W['M'],W['N'],'Second-class forward rooms'),(W['N'],W['O'],'Second-class after rooms'),(W['O'],W['P'],'Third-class stern rooms')]:
        cabins(d,a,b,name,3.6)
        one(d,a,b,-2.95,2.95,'R|Landing and sanitary spaces '+str(round(a,1)))
    full(d,W['P'],219,'H|Afterpeak stores')
    d='G'
    full(d,-35,W['A'],'H|Forepeak store and chain space')
    band(d,W['A'],W['B'],-14,(0,'C|Leading firemen · port'),(14,'C|Greasers · starboard'))
    band(d,W['B'],W['C'],-14,(-3,'C|Third-class enclosed cabins'),(3,'H|No. 2 hatch trunk'),(14,'C|Third-class accommodation · berth divisions uncertain'))
    band(d,W['C'],fore,-14,(-3,'H|First-class baggage · port'),(3,'H|Bunker hatch and mail trunk'),(14,'H|First-class baggage · starboard|p10'))
    one(d,*court,'P|Squash racquets court')
    one(d,fore,W['D'],-14,-court[3],'C|Third-class rooms by court')
    one(d,court[1],W['D'],court[2],court[3],'R|Court aft landing')
    band(d,fore,W['D'],court[3],(4.65,'R|Mail and racquets passage'),(6.59,'S|Mail sorting desks'),(14,'S|Sea post office'))
    for letter,nextletter,n in zip('DEFGHJ','EFGHJK',range(6,0,-1)):
        a,b=W[letter],W[nextletter]
        one(d,a,b,-14,-5,'H|Port wing bunker '+str(n))
        one(d,a,b,-5,5,'V|Boiler casing '+str(n))
        if n==5:
            one(d,*pool,'V|Swimming bath tank below F')
            one(d,a,b,5,pool[2],'H|No. 5 inboard bunker')
            one(d,a,pool[0],pool[2],14,'H|No. 5 forward coal pocket')
            one(d,pool[1],b,pool[2],14,'H|No. 5 after coal pocket')
            one(d,pool[0],pool[1],pool[3],14,'S|Pool tank inspection clearance')
        else:one(d,a,b,5,14,'H|Starboard wing bunker '+str(n))
    band(d,W['K'],W['L'],-14,(-11.26,'H|Engineers’ stores'),(-10.51,'S|Engineering passage'),(10.51,'V|Engine-room opening'),(14,'S|Engineers’ workshop'))
    band(d,W['L'],W['M'],-14,(-11.71,'H|Flour and dry stores'),(-10.51,'R|Flour store approach'),(10.51,'V|Turbine opening'),(14,'H|Stewards’ and electrical stores'))
    for a,b,p,s in [(W['M'],163,'Ice machinery and ice','Vegetables and poultry'),(163,168,'Ice and eggs','Fish and poultry'),(168,172,'Butter and milk','Meat, fish and bacon'),(172,W['N'],'Fruit','Bacon and cheese')]:
        band(d,a,b,-14,(-4.81,'H|'+p+'|s'),(-3.09,'R|Stores alley '+str(round(a,1))),(14,'H|'+s+'|p'))
    for a,b,name in [(W['N'],W['O'],'Forward'),(W['O'],W['P'],'After')]:
        cabins(d,a,b,name+' third-class rooms',3.6)
        one(d,a,b,-2.95,2.95,'R|'+name+' landing and hatch access')
    full(d,W['P'],218,'H|Afterpeak stores')
    for d in ['Hold','Orlop','Lower']:
        # 523. Lower and Hold identify two elevations in the same peak tank.
        full(d,-31,W['A'],{'Hold':'M|Forepeak trimming tank',
             'Lower':'M|Forepeak trimming tank · upper volume',
             'Orlop':'H|Forepeak store and chain locker'}[d])
        full(d,W['A'],W['B'],'H|No. 1 cargo '+d.lower())
        if d=='Lower':continue
        if d=='Hold':
            full(d,W['B'],W['C'],'H|No. 2 cargo hold')
            full(d,W['C'],W['D'],'H|No. 3 cargo or coal hold')
        else:
            full(d,W['B'],W['C'],'H|No. 2 cargo tween deck')
            band(d,W['C'],W['D'],-14,(-4,'H|Baggage hold'),(1,'H|Mail bags and parcels'),(4,'H|Specie room'),(14,'H|Mail sorting and handling'))
        for letter,nxt,n in zip('DEFGHJ','EFGHJK',range(6,0,-1)):
            a,b=W[letter],W[nxt]
            full(d,a,a+9*FT,'H|Transverse bunker '+str(n))
            full(d,a+9*FT,b,'M|Boiler room '+str(n)+' and stokehold'+(' upper space' if d=='Orlop' else ''))
        for letter,nxt,name in [('K','L','Reciprocating engine room'),('L','M','Turbine room and condensers')]:
            full(d,W[letter],W[nxt],'M|'+name+(' upper space' if d=='Orlop' else ''))
        if d=='Hold':
            full(d,W['M'],W['N'],'M|Electrical generating room')
            pair(d,W['N'],W['P'],0,14,'M|Shaft tunnel')
        else:
            band(d,W['M'],W['N'],-14,(-4,'H|Provisions'),(4,'V|Dynamo casing'),(14,'H|Cold stores and refrigerating machinery'))
            full(d,W['N'],W['O'],'H|Refrigerated cargo hold')
            full(d,W['O'],W['P'],'H|Aft cargo hold')
        full(d,W['P'],215,'M|Afterpeak trimming tank')
    one('Tunnel',-11.73,W['D'],-.76,.76,'R|Firemen’s watertight passage and forward pipe tunnel')
    one('Platform',90.02,91.78,-.90,.90,'O|Standard compass platform')
