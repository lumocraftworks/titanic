"""Reference axes in metres. Positive s aft, x starboard. Never edit viewer collisions here."""
from itertools import accumulate

# 1912 Wreck Commissioner's report, Watertight compartments. Positions are
# a fit from the forward waterline, not measured coordinates on the drawing.
def orlop573(x,s):
    # EP serves the controls gallery, the separate port refrigeration
    # spaces and the electrical switchboard. Match viewer/walk.js.
    return s>158 or (-13.42<x< -8.94 and 130.13<s<140.61)

def hold521(x,s):
    # Pipe includes the two short approaches beside the end of the tunnel.
    return s>LIMITS['D'] or (s>=21.8 and 1.20<=abs(x)<=2.28)

FT=.3048
START=-36.65
LENGTHS=[46,45,51,51,54,57,57,57,60,36,69,57,63,54,57,36]
LIMITS=dict(zip('^ABCDEFGHJKLMNOP$', [START]+[round(START+v*FT,4) for v in accumulate(LENGTHS)]))
# Hold, Orlop, F and E order. The printed F Deck column has ten doors.
# Keep the superseded E and G slots separately as closed boundaries.
# The additional D tunnel door is separate.
DOORS={'C':'0010','D':'1010','E':'1000','F':'1020','G':'1000',
       'H':'1020','J':'1020','K':'1002','L':'1002','M':'1012','N':'1112','O':'1001'}
LEVELS={'Bunker':'G','ForeLower':'Lower','Cargo':'Hold','AftStore':'Orlop','Tween':'Orlop','Motor':'Orlop','Specie':'Orlop','Mail':'Orlop','Peak':'Orlop','Baggage':'Orlop','Pipe':'Tunnel','CourtE':'E','Gallery':'F','Racquet':'G','Bath':'F',**dict.fromkeys('T','Boat'),'A':'A',
        **dict.fromkeys('WL','C'),**dict.fromkeys('UdV','D'),
        **dict.fromkeys('EewkNz','E'),**dict.fromkeys('fhlm','F'),**dict.fromkeys('gin','G'),
        **dict(zip('12345678','EDCBACBF')),
        'j':'D','B':'B','P':'B','R':'Roof','S':'Roof','Q':'Platform','D':'Roof','F':'Roof',
        'H':'B','J':'A','K':'A','I':'C','M':'C','o':'D','p':'E','q':'F','r':'G'}
def connections(q,nav,layout):
    links=[]
    def link(kind,name,p,r,w,grade='model'):
        links.append(dict(id='X%03d'%(len(links)+1),kind=kind,name=name,points=[p,r] if r else [p],width=w,grade=grade))
    def point(level,s,x):
        return [LEVELS.get(level,level),s,x,level]
    for name,low,high,c,a,b,w,*axis in nav['stairs']:
        if name=='Hospital' or low=='ER' or name in ('Oil stores descent','Workshop descent') or name.startswith(('Engineers ','Provisions')) or name in ('Mail stair','Mail handling','Baggage handling','Court return','Crew mess stair'):continue
        if name in ('Baths upper','Linen service','Galley staff'):continue
        if name=='Baths':
            # X101 is the complete E–F stair, including its change of direction.
            upper=next(row for row in nav['stairs'] if row[0]=='Baths upper')
            link('flight',name,point(low,c,a),point('e',upper[5],upper[3]),w,
                 'White Star plan · two-stage stair and landing fit inferred')
            continue
        def end(l,u):return point(l,c,u) if axis else point(l,u,c)
        grade='model · landings inferred' if name.startswith(('Racquets','Baths')) else 'model'
        if name=='Well to B':grade='model · port stair 14b · offset Read 7 · stations and width estimated'
        link('flight',name,end(low,a),end(high,b),w,grade)
    for sign in [-1,1]:
        x=sign*layout['stair_offset']
        link('flight','Forecastle',point('W',layout['stair_run'],x),['B',0,x,'W'],layout['stair_width'])
        for lo,hi,key in [('T','F','roofLadder'),('A','T','ladder')]:
            x,s=q[key]
            # Record the two walkable ends, not the vertical rail axis.
            direction=1 if lo=='T' else -1
            link('ladder',key,point(lo,round(s-.66*direction,4),sign*x),
                 point(hi,round(s+.60*direction,4),sign*x),None,'model · ladder approaches inferred')
    assert len(links)==110
    for l,x,a,b in nav['portals']:
        # The new opening revives existing X1137 below the historical IDs.
        if l=='e' and abs((a+b)/2-q['passage']['liftApproach'])<.001:continue
        link('threshold','Passage transfer',point(l,(a+b)/2,x-.05),point(l,(a+b)/2,x+.05),b-a)
    for i,(s,length,width) in enumerate(zip(q['hatchStations'],[12,16.5,12,6.5,12,10],[14,20,20,9,18,18]),1):
        s+=length*FT/2*(1 if i in (4,5) else -1 if i==6 else 0)
        for x in ([-7.4916,7.4916] if i==4 else [0]):
            link('hatch','No. '+str(i),['B' if i in (1,4) else 'C',s,x],['Orlop',s,x],width*FT,'mouth modeled · lower reach inferred')
            links[-1]['length']=length*FT
    for i,s in [(2,2.69),(3,9.3)]:
        link('hatch','No. '+str(i)+' lower reach',['Orlop',s,0],['Hold',s,0],None,'inferred')
    for x in [-1.84,0,1.84]:
        for a,b in zip('EDCB','DCBA'):link('lift','First class',[a,q["liftFront"],x],[b,q["liftFront"],x],None,'inferred')
    for a,b in zip('FEDCB',['E','D','C','B','Boat']):
        link('lift','Second class · no A stop',[a,161.5,0],[b,161.5,0],None,'inferred')
    # A door count does not establish a transverse offset. The engine
    # passages through the bunkers carry their closures at the aft end.
    for letter,counts in DOORS.items():
        for d,count in zip(['Hold','Orlop','F','E'],counts):
            if d=='F' and letter in 'EG':
                assert count=='0'
                x=-5.03 if letter=='E' else -5.78
                link('closed boundary',letter+' bulkhead · solid division',[d,LIMITS[letter],x,'f'],
                     None,None,'closed · no opening in printed inquiry · former marker only')
            for x in {0:[],1:[0 if d in ('Hold','Orlop') else -5.78],2:[-5.78,5.78]}[int(count)]:
                s=LIMITS[letter]+(9*FT if d=='Hold' and letter in 'EFGHJ' else 0)
                if letter=='D' and d=='Hold':
                    link('bulkhead','D bulkhead',[d,s,x,'Pipe'],None,.96,'model · documented pair · fit inferred')
                elif d=='Hold' and letter in 'EFGHJKLMNO':
                    gate=next(row for row in nav['plantGates'] if row[0]==letter)
                    assert abs(gate[2]-s)<.001
                    link('bulkhead',letter+' bulkhead',[d,s,gate[1],'ER'],None,gate[3],
                         'model · published offset · raised opening inferred')
                elif d=='E':
                    # Study 133. A marker on each existing longitudinal walk.
                    # Preserve the inquiry count, without claiming door geometry.
                    passage=q['passage']
                    forward,after=passage['turns']
                    bypass=forward<s<after
                    if x<0:x=passage['outer' if bypass else 'centre']
                    else:x=passage['starboard'][2 if bypass else 0]
                    link('bulkhead',letter+' bulkhead',[d,s,x,'E'],None,None,
                         'count documented · passage centre inferred')
                elif d=='F' and letter=='F' and x<0:
                    # Preserve X153 during automatic proposals. Apply its
                    # starboard fit with the F080 return in build.py.
                    link('bulkhead','F bulkhead',[d,s,-5.23,'f'],None,.92,'superseded port marker')
                elif d=='F' and letter=='D':
                    leaf,=[t for t in nav['leaves'] if t.get('gate333')=='X149']
                    assert abs(leaf['s']-s-.115)<.001
                    link('bulkhead','D bulkhead',[d,s,round(leaf['x'],4),'f'],None,round(leaf['w'],4),
                         'model · horizontal slide documented · port offset comparative · travel inferred')
                else:link('bulkhead',letter+' bulkhead',[d,s,x],None,None,'count documented · position inferred')
    s=LIMITS['D']+9*FT
    link('bulkhead','D second tunnel closure',['Hold',s,0,'Pipe'],None,.96,'model · documented pair · fit inferred')
    for name,s,x,decks in [
        ('Mail stair',14,4,'FG'),('Mail handling',12,4,['G','Orlop']),
        ('Emergency engine access',128,5,['E','D','C','B','A','Boat']),
        ('Forward cargo access',-13.75,0,['Orlop','Lower','Hold']),
        ('Galley service',114,-6,'DEF'),('Linen service',46,-6,'EF'),
        ('Engineering access',136,-6,['E','F','G','Orlop','Hold']),
        ('Turbine access',151,-6,['E','F','G','Orlop','Hold']),
        ('Cold stores',170,5,['G','Orlop']),('Steering access',216.5,0,['C','D','E','F','G']),
        ('Forepeak access',-27,0,['C','D','E','F','G','Orlop','Lower','Hold'])]:
        if name=='Mail stair':
            # Upgrade X181 in place. The original marker was inside the court approach.
            _,lo,hi,X,u,v,width=next(row for row in nav['stairs'] if row[0]==name)
            link('flight',name,point(hi,v,X),point(lo,u,X),width,'model · comparative plate · fit inferred')
            continue
        def endpoint(d):
            offset=-11.09 if d=='G' and name in ('Engineering access','Turbine access') else x
            # Keep the proposed B stop inside the revised engine casing envelope.
            if name=='Emergency engine access' and d=='B':offset=2.95
            return [d,s,offset]
        for a,b in zip(decks,decks[1:]):
            if name=='Engineering access' and a=='E':
                label,lo,hi,X,u,v,width=q['engineering37'][0]
                link('flight',label,point(hi,v,X),point(lo,u,X),width,'model · comparative stair · fit inferred')
            else:link('proposed',name,endpoint(a),endpoint(b),None,'inferred')
    for letter in 'DEFGHJ':
        s=LIMITS[letter]+5
        for a,b in zip(['E','F','G','Orlop'],['F','G','Orlop','Hold']):
            link('proposed','Stokehold access '+letter,[a,s,-4],[b,s,-4],None,'inferred')
    for hand in [-1,1]:
        for a,b in zip(['D','E','F','G','Orlop'],['E','F','G','Orlop','Tunnel']):
            c=q['crew37']
            def axis(d):
                if d=='Tunnel':return [d,c['landing'],hand*.48]
                if d=='Orlop':return [d,c['s'],hand*c['x']]  # closed trunk crossing
                return [d,c['landing'],hand*c['x'],dict(D='U',E='E',F='f',G='g')[d]]
            link('spiral','Firemen’s spiral',axis(a),axis(b),None,'model · fit inferred'+(' · sealed through Orlop' if 'Orlop' in (a,b) else ''))
        for level,s,x,w,role in [
            ('Boat',27.55,6.95,.788,'Officers’ door'),
            ('Boat',47.89+(909-(1066 if hand>0 else 1043))*.9144/23.57,6.95,.788,'Officers’ door'),
            ('A',27.41,11.925,1.25,'Forward screen'),
            ('A',65.8,7.60,.78,'Starboard Grand exit') if hand>0 else ('A',65.8,7.62,.78,'Port Grand vestibule'),
            ('B',18.12,3.71,.93,'Forward entrance'),('B',163.095,3.05,2.89,'Second-class landing'),
            ('B',61.86,8.06,1.75,'Boarding lobby'),('C',182.85,12.015,1.19,'Well return')]:
            link('threshold',role,[level,s,x*hand],None,w,'model · opening or closed leaf')
    link('threshold','Firemen’s tunnel exit',['Tunnel',LIMITS['D'],0,'Pipe'],['Hold',LIMITS['D'],0,'Pipe'],.96,'model · fit inferred')
    for letter in 'DEFGHJ':
        s=LIMITS[letter]+1.4
        link('proposed','Bunker service opening '+letter,['Orlop',s,2],['Hold',s,2],None,'inferred')
        for hand in [-1,1]:
            link('proposed','Wing bunker chute '+letter,['G',s,hand*7],['Orlop',s,hand*7],None,'inferred')
    for a,b,s,x,n in [('E','F',130,7,'Engineers’ stair'),('F','G',130,11.09,'Workshop'),
        ('G','Orlop',149,11.09,'Stores'),('E','F',152,7,'Second-class stair'),
        ('F','G',0,-4,'Forward accommodation'),('Orlop','Hold',164,0,'Generator room'),
        ('Orlop','Hold',213,0,'Tank inspection'),('G','Orlop',213,0,'Afterpeak inspection')]:
        if n=='Engineers’ stair':
            label,lo,hi,S,u,v,width,_=q['engineering37'][1]
            link('flight',label,point(hi,S,v),point(lo,S,u),width,'model · comparative stair · fit inferred')
        else:link('proposed',n,[a,s,x],[b,s,x],None,'inferred')
    for a,b,s,x,n in [('E','F',30,4.3,'Forward accommodation stair'),('C','B',-27,0,'Forepeak stores hatch'),
        ('G','Orlop',11,2,'Baggage service'),('G','F',162,-3.95,'Stores service stair'),
        ('G','Orlop',166,0,'Dynamo access')]:
        if n=='Stores service stair':
            u,v,X,_,w=q['provisions37']
            link('flight',n,['G',u,-X,'i'],['F',v,-X,'l'],w,'model · comparative stair · fit inferred')
        else:link('proposed',n,[a,s,x],[b,s,x],None,'inferred')
    # Wreck Commissioner's report, Decks and accommodation, Crew.
    # These are endpoints of escape routes, not straight flights or extra
    # stops on each intervening deck. Fit two rooms to each working funnel.
    basis='route described · landings inferred'
    for j,i in enumerate('DEFGHJ'):
        s=LIMITS[i]+5
        f=q['funnels'][j//2]
        hand=-1 if j%2==0 else 1
        x=[2.5,3.3,3.8][j//2]*hand
        link('escape','Boiler room '+str(6-j)+' via fidley',['Hold',s,-4],['Boat',f,x],None,basis)
        link('shaft','Stokehold ladder trunk '+i,['E',s,q['passage']['centre']],['Hold',s,-4],None,basis)
        link('chute','Bunker discharge '+i,['Hold',LIMITS[i]+2.60,-3],['Hold',LIMITS[i]+2.84,-3],None,'inferred')
    for name,s,t,x in [('Reciprocating engine',130,128,-6.55),('Turbine',151,146.8,-8.95)]:
        link('escape',name+' gratings',['Hold',s,-4],['Boat',t,x],None,basis)
    for name,d,s,x,t,end in [('Electric engines','Hold',166,0,166,-5.78),
                            ('Forward pipe tunnel','Tunnel',19,0,19,-5.78),
                            ('Port shaft tunnel','Hold',184,-3,184,-5.78),
                            ('Starboard shaft tunnel','Hold',184,3,184,-5.78)]:
        link('escape',name+' to working passage',[d,s,x],['E',t,end],None,basis)
    # Study 397. The proposed dining ladders start inside the F casings.
    # Keep both original points for research. The four central flights
    # serve the saloons independently even with both H doors closed.
    dining_exits = {'Forward dining': 'X086 or X087 then X114',
                    'After dining': 'X084 or X085 then X113'}
    for name,s,x,t in [('Forward cabins',2,-4.3,-5.78),('Stewards',65,-6,-5.78),
                       ('Forward dining',87,-3,-5.78),('After dining',99,-3,-5.78),
                       ('Second class port',151,-7,-5.78)]:
        route=dining_exits.get(name)
        link('review' if route else 'proposed',name+' local ladder',['F',s,x],['E',s,t],None,
             'F point inside casing · use '+route if route else 'inferred')
    link('shaft','Generator access',['G',166,0],['Hold',166,0],None,'inferred')
    link('proposed','Shaft tunnel service',['Hold',LIMITS['N']-.25,0],['Hold',LIMITS['N']+.25,0],None,'inferred')
    link('proposed','Chain locker inspection',['C',-14,1.7],['B',-14,1.7],None,'inferred')
    link('proposed','Provisions handling',['G',169,-6],['Orlop',169,-6],None,'inferred')
    link('proposed','Stores manhole',['G',51,6],['Orlop',51,6],None,'inferred')
    link('proposed','Coal pocket access',['G',54,9],['Orlop',54,9],None,'inferred')
    link('hatch','Tank inspection access',['F',48,12.65],['G',48,12.65],None,'inferred')
    for l in links:
        if l['kind']=='hatch' and l['name'].startswith('No. ') and l['points'][-1][0]=='Orlop':
            _,s,x=l['points'][0]
            l['points'][1:1]=[[d,s,x] for d in ('CDEFG' if l['points'][0][0]=='B' else 'DEFG')]
    # Proposed human access at the coaming edge, separate from the cargo
    # path. No implication that intermediate decks all had doors here.
    for hatch in list(links):
        if 'length' not in hatch:continue
        deck,s,x=hatch['points'][0]
        side=1 if x>=0 else -1
        offset=x+side*(hatch['width']/2-.32)
        end='Hold' if hatch['name'] in ('No. 1','No. 2','No. 3') else 'Orlop'
        link('proposed',hatch['name']+' hold ladder',[deck,s,offset],[end,s,offset],None,'inferred')
    for level,s,x,width,label,axis in nav['passenger']+nav['publicA']+nav['barService']+nav['restaurantService']+nav['secondRooms']+nav['serviceD']:
        link('threshold',label,[LEVELS.get(level,level),s,x],None,width,'model · position inferred')
    def cabin(row):
        level,s,x,width,label,axis=row
        link('threshold',label,['C',s,x],None,width,'model · court plan · fit inferred')
    for row in nav['suiteDoors'][:4]:cabin(row)
    for _,s,x,width,label,axis in nav['roomDoors']:
        if label in nav['service44']:continue
        link('threshold',label,['C',s,x],None,width,'model · 14b · inferred')
    link('open edge','Forward Grand entrance return',['B',59.75,4.12],None,1.5,'model · B suite fit inferred')
    for level,s,x,w,label,axis in nav['bDoors']+nav['bOpen']:
        link('threshold',label,[level,s,x],None,w,'model · B suite fit inferred')
    spiral=nav['spiral']
    x=round(spiral['x']-spiral['path'],4)
    delta=spiral['r']+.42
    link('spiral','Galley to restaurant pantry',point('d',round(spiral['s']-delta,4),x),
         point('B',round(spiral['s']+delta,4),x),None,'model · comparative route · landings inferred')
    for row in nav['suiteDoors'][4:]:cabin(row)
    for name,lo,hi,x,a,b,w,*axis in nav['stairs']:
        if lo=='ER' and name!='Engine gallery aft':
            link('flight',name,['Hold',a,x,lo],['Hold',b,x,hi],w,'model · inspection route inferred')
    return links

def exterior(q,register):
    """Reference each modeled shell/stores opening independently of passability."""
    for sign,key in [(-1,'port'),(1,'starboard')]:
        for d,name,stations,width in [
          ('C','Landing',[166.7,169.4],1.31),('D','Gangway',[51.5,55.1],1.42),
          ('E','Cargo',[q['passage']['gangway'][0],175.6],1.56),
          ('F','Coal',register[key]['coal'],.56),('E','Ash',register[key]['ash'],.85),
          ('B','Boarding',[58.5,61.2],1.36),('B','Service',[77.7,134.8] if sign>0 else [],.78)]:
            for s in stations:yield d,s,sign,name+' · '+key,width,'model · closed'
        for d,s in [('C',57.1),('E',14.32)]:
            yield d,s,sign,'Gangway · '+key,None,'inferred'
