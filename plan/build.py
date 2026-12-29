"""Compile the editable band schedule into the atlas, CSVs and Blender input."""
import csv,json,sys,math
from pathlib import Path
from itertools import combinations
from collections import Counter,defaultdict
from access import connections,exterior,LIMITS
from rooms import catalog
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'exterior'))
from loft import ROWS
from dining_profile import height as dining_height
import forward299
out=root/'docs/spaces'
out.mkdir(exist_ok=True)
def read(file):return json.loads((root/file).read_text())
q,nav,layout,reg=map(read,['exterior/controls.json','dist/form/routes.json','dist/form/layout.json','exterior/openings.json'])
levels={'Platform':9.2964,'Roof':8.6288,'Boat':5.6388,'A':2.7432,'B':0,'C':-2.7432,'D':-5.9436,'E':-8.6868,'F':-11.2776,'G':-13.4112,'Orlop':-16,'Lower':-18.45,'Tunnel':q['levels']['Pipe'],'Hold':-22.5}
def interp(rows,s):
    for (a,h),(b,k) in zip(rows,rows[1:]):
        if s<=b:return h+(k-h)*max(0,(s-a)/(b-a))
    return rows[-1][1]
def floor(d,s):
    h=levels[d]
    if d=='Roof':h=2.42 if s>200 else 6.2484 if s>50 else 8.6288
    if d=='D':
        h=forward299.height(q,s) if s<48 else dining_height(q,s)
    if d=='E':h=interp(q['passage']['profile'],s)
    if d in ('Hold','Lower','Orlop','Tunnel'):return h
    return h+interp(q['sheer'],s)
def breadth(d,s):
    if d not in ('C','D','E','F','G','Hold','Orlop','Lower','B','Tunnel'):return 14.2
    z=floor(d,s)-q['keel']
    if z>=19.1:
        return interp([[-38.1,.2],[-32,2.65],[-25,5.8],[-14,8.6],[0,11.9]]+q['widths'],s)
    return interp([(h,max(0,f(s)) if a<s<b else 0) for h,a,b,f in ROWS],z)
def boundary(d,s):return max(.05,breadth(d,s)-.12)
spaces=[]
def add(d,a,b,l,r,k,n,*doors):
    assert b>a and r>l
    count=max(1,math.ceil((b-a)/1.5))
    strip=[]
    for i in range(count+1):
        s=a+i*(b-a)/count
        w=boundary(d,s)
        if min(w,r)-max(-w,l)>.02:
            strip.append([round(t,4) for t in [s,max(-w,l),min(w,r),floor(d,s)]])
    assert len(strip)>1,n
    spaces.append(dict(id=d+str(1+sum(o['deck']==d for o in spaces)).zfill(3),deck=d,name=n,
      kind=k,box=[a,b,l,r],strip=strip,doors=list(doors),access=[],grade='estimate' if k in 'CS' or d in ('Lower','Tunnel') else 'plan envelope'))
catalog(add,q['passage'],q['passenger'],q['publicA'],q['court'],q['smokeBar'],q['secondClass'],q['galley'],q['stewards'][5]+q['serviceReturn'][1],nav['gym'],nav['quarters'],q['lamp'],q['basin'],q['racquets'],q['thirdPublic'],q['wellStairs']['aft']['stations'][2],q['lower']['aftRooms'])
add('F',38.6356,q['basin'][0],6.85,14,'R','Forward bath surround')
add('F',51.71,56.0092,5.48,6.85,'S','Swimming bath showers')
add('F',70.52,73.3828,11.16,14,'P','Steam room')
# Append new landing IDs without displacing reviewed records.
add('D',15.24,21.42,-5.15,3.32,'S','Forward fan room return')
add('D',15.24,21.42,3.32,5.15,'R','Racquets stair head')
add('E',15.7,21.42,-4.4846,3.32,'S','Forward service return')
add('E',15.7,21.42,3.32,6.4,'R','Racquets return landing')
add('F',15.4,22.1764,q['racquets'][2],5.29,'R','Starboard racquets landing')
gym=nav['gym']
add('Boat',62,gym['start'],3.3,8.46,'S','Forward gym compartment',f"!s{gym['service']:.4f}")
for i,name,k,a,b,l,r in sorted(nav['quarters']):
    if i>78:add('Boat',a,b,l,r,k,name)
    o=next(o for o in spaces if o['id']==f'Boat{i:03}')
    assert o['name']==name
    o['grade']='14b · fit inferred'
for label,a,b,l,r in nav['suiteRooms']:
    add('C',a,b,l,r,'R' if label=='Bath passage' else 'C' if len(label)==4 else 'S',label)
    spaces[-1]['grade']='Exhibit 14b · fit inferred'
# Keep old references to the halls, pilot suite and second-class spaces.
retained=[*range(1,12),17,19,21,22,23,85,31,32,36,38,40,44,45,46,50,*range(52,85)]
assert sum(o['deck']=='C' for o in spaces)==len(retained)
for o,i in zip((o for o in spaces if o['deck']=='C'),retained):
    o['id']=f'C{i:03}'
# Study 261. C-34 occupies the port fore corner of the Grand slab.
grand261=next(o for o in spaces if o['id']=='C017')
_,end,left,right=grand261['box']
grand261['box'][2]=-6.45
grand261['returnBox']=[50.45,59.75,left,-6.45]
# Study 274. From the side offices aft to the casing, both sides
# step in to the inner faces of the C-55/62 sitting rooms.
grand261['aftBox']=[59.75,end,-8.33,-6.45]
for row in grand261['strip']:
    if row[0]<50.45:row[1]=-6.45
    elif row[0]>=59.75:row[1]=-8.33
grand261['strip'].extend([[s,x,right,round(floor('C',s),4)] for s,x in
    [(50.4499,-6.45),(50.45,left),(59.7499,left),(59.75,-8.33)]])
grand261['strip'].sort()
# 407. Retain the original two rectangles for the adjacency inference pass.
# Fit the surveyed diagonal and extra rooms after existing IDs are allocated.
import baths407 as bath407, baths423
extra407=(bath407.B91,bath407.WC91,bath407.B85,bath407.WC85,bath407.B81,bath407.WC81)
for i,(label,a,b,l,r,k) in enumerate(nav['accommodation'],86):
    if label in extra407:continue
    if label in baths423.SEED:a,b,l,r=baths423.SEED[label]
    if label==bath407.WC79:a,b,l,r=120.79,122.175,8.33,13.57
    if label==bath407.B79:a,b,l,r=122.175,123.56,8.33,13.57
    if label==bath407.WC83:a,b,l,r=129,130.86,8.85,13.57
    if label==bath407.B83:a,b,l,r=130.86,132.72,8.85,13.57
    if label=='C-83':b=129
    if label=='C-85':l=8.85
    if label==bath407.WC89:a,b,l,r=142.76,144.13,8.33,13.57
    if label==bath407.B89:a,b,l,r=144.13,145.5,8.33,13.57
    add('C',a,b,l,r,k,label)
    spaces[-1].update(id=f'C{i if i<334 else i+5:03}',grade='14b · arrangement inferred')
    if label in nav['branchReturns']:
        # Keep the primary box for portal matching. The map strip narrows
        # at the jog so the route never claims part of C-36 or C-37.
        start,end,u,v=nav['branchReturns'][label]
        assert start==b and l<=u<v<=r
        spaces[-1]['returnBox']=[start,end,u,v]
        for t in (start+.0001,end):
            spaces[-1]['strip'].append([round(t,4),u,v,round(floor('C',t),4)])
add('C',52.62,59.75,6.45,9.38,'R','Starboard Grand return')
spaces[-1]['id']='C334'
end274=q['publicA']['forward'][0]
spaces[-1]['returnBox']=[59.75,end274,6.45,8.33]
spaces[-1]['strip'].extend([[s,6.45,8.33,round(floor('C',s),4)] for s in (59.7501,end274)])
add('C',-6.46,q['lamp'][0],-14,q['lamp'][2],'S','Crew galley return')
spaces[-1]['id']='C335'
wall,back,sideDoor,gateX=q['thirdPublic']
foot=q['wellStairs']['aft']['stations'][2]
for i,(l,r,b) in enumerate([(-8.36,-4.4,wall),(4.4,14,wall),(-14,-8.36,201.53)],336):
    add('C',198.96,b,l,r,'O','Covered well recess '+('starboard' if l>0 else 'port'))
    spaces[-1]['id']='C'+str(i)
for label,a,b,l,r,k in nav['parlours']:
    if 'sitting room' in label:
        o=next(o for o in spaces if o['id']==('B019' if l<0 else 'B020'))
        assert o['box']==[a,b,l,r]
        o['name']=label
    else:
        add('B',a,b,l,r,k,label)
        o=spaces[-1]
    o['grade']='Exhibit 14 B · fit inferred'
partition,span,offset,gap=q['lower']['aftRooms']
for sign,side in [(-1,'port'),(1,'starboard')]:
    use608='Third-class waiting room' if sign<0 else 'Third-class surgery'
    add('D',198.96,partition,*sorted([0,sign*span]),'S',use608)
    spaces[-1]['grade']='1911 Plate IV · Titanic medical comparison · extent and furniture fitted'
    add('D',198.96,partition,*sorted([sign*span,sign*4.4]),'R','After stair side return · '+side)
    spaces[-1]['grade']='comparative D plan · extent inferred'
for u,v in combinations(spaces,2):
    if u['deck']!=v['deck']:continue
    a,b,l,r=u['box'];c,e,m,n=v['box']
    assert min(b,e)-max(a,c)<.001 or min(r,n)-max(l,m)<.001,(u['id'],v['id'])
byid={o['id']:o for o in spaces}
# 396. Register the postal saloon recess as part of the alley. The
# adjoining maids' saloon continues forward around the casing step.
alley396,post396,staff396=[byid[i] for i in ('C023','C316','C317')]
a,b,l,r=nav['postalEntry396']
alley396['returnBox']=[a,b,l,r]
post396['box'][3]=l
post396['aftBox']=[b,post396['box'][1],l,r]
for space,index in ((alley396,1),(post396,2)):
    for sample in space['strip']:
        if a<=sample[0]<=b:sample[index]=l
    for t,x in ((a-.0001,r),(a,l),(b,l),(b+.0001,r)):
        if t<space['box'][0]:continue
        row=[round(t,4),*space['box'][2:],round(floor('C',t),4)]
        row[index]=x
        if row not in space['strip']:space['strip'].append(row)
    space['strip'].sort()
a,b,l,r=nav['staffReturn396']
staff396['returnBox']=[a,b,l,r]
staff396['strip'].extend([[t,l,r,round(floor('C',t),4)] for t in (a,b-.0001)])
staff396['strip'].sort()
links=connections(q,nav,layout)
# 423. Reproduce the initial C adjacency pass before applying the stepped fronts.
for gate423 in links:
    if gate423['name'] in baths423.SEED:
        a,b,l,r=baths423.SEED[gate423['name']]
        gate423.update(points=[['C',(a+b)/2,11.18 if l>0 else -11.18]],width=.86)
for n419,t419 in [(561,114.61),(562,118.23),(563,121.4825),(564,122.8675)]:
    links[n419-1].update(points=[['C',t419,8.33]],width=.86)
for n411,t411,x411 in [(566,127.46,8.33),(586,129.93,8.85),(587,131.79,8.85),(588,133.4,8.85)]:
    links[n411-1].update(points=[['C',t411,x411]],width=.86)
for i407,s407 in ((569,143.445),(570,144.815)):
    links[i407-1].update(points=[['C',s407,8.33]],width=.86)
# Preserve the original seed for the inferred links so later IDs are stable.
racquets346=next(v for v in links if v['name']=='Racquets D')
points346=racquets346['points']
racquets346['points']=[['E',16.65,3.98,'CourtE'],['D',19.92,3.98,'d']]
# Publish new machinery stairs after the existing door IDs.
board=next(v for v in links if v['name']=='Switchboard gallery')
links.remove(board)
board['points'][1][0]='Orlop'
board['grade']='model · electrical account · gallery stair inferred'
def locate(d,s,x):
    def inside(box):
        a,b,l,r=box
        return a-.001<=s<=b+.001 and l-.001<=x<=r+.001
    return [o for o in spaces if o['deck']==d and any(k in o and inside(o[k]) for k in ('box','returnBox','aftBox','thirdBox'))]
def gate(o,s,x,face,grade,kind='door',width=None,name=''):
    d=o['deck']
    dx,ds={'p':(-1,0),'s':(1,0),'f':(0,-1),'a':(0,1),'v':(0,0)}[face]
    w=boundary(d,s)
    x=min(w,max(x,-w))
    other=next((v for v in locate(d,s+ds*.05,x+dx*.05) if v!=o),None)
    ids=[o['id']]+([other['id']] if other else [])
    for link in links:
        if link['points'][0][0]!=d:continue
        if link['kind']!=kind and not (link['kind']=='threshold' and grade.startswith('inferred')):continue
        _,u,y=link['points'][0][:3]
        if math.hypot(s-u,x-y)<.07:return
    links.append(dict(id='X%03d'%(len(links)+1),kind=kind,name=name or o['name'],points=[[d,s,x]],grade=grade,width=width,spaces=ids,face=face))
for sign,key,wing in [(-1,'C336','C069'),(1,'C337','C071')]:
    gate(byid[key],198.96,sign*6,'f','model · extent inferred','open edge',name='Covered well recess')
    gate(byid['C070'],sideDoor,sign*4.4,'p' if sign<0 else 's','model · 14b · fit inferred','threshold',1.62,'Recess pair')
    gate(byid['C070'],foot,sign*gateX,'a','model · 14b · fit inferred','threshold',.93,'Public room entrance')
    gate(byid[wing],foot,sign*6,'a','model · extent inferred','open edge',name='Public room return')
for sign in [-1,1]:
    for x,kind,w in [(offset,'threshold',gap),((span+4.4)/2,'open edge',4.4-span)]:
        gate(byid['D057'],partition,sign*x,'f','model · D plan · extent inferred',kind,w,'After stair '+kind)
gate(byid['C073'],202.16,-8.36,'s','model · fit inferred','open edge',1.1,'Bar service')
gate(byid['C338'],200,-8.36,'s','model · extent inferred','open edge',name='Port recess')
for key,s,x,face,w in [('D008',48,5.8,'a',1.22),('D066',20.68,5.15,'s',1.5),
                         ('F017',20.12,3.048,'s',1.15),('F018',21.45,3.048,'s',1.06),
                         ('F017',20.724,2.21,'a',1.55),('F038',71.89,11.16,'s',.96)]:
    gate(byid[key],s,x,face,'model · fit inferred','open edge',w,'Leisure passage')
for i in range(13):
    gate(byid['F024'],39.685+i*.97,6.85,'s','model · fit inferred','open edge',.64,'Cubicle '+str(i+1))
for s in [52.705,53.795]:
    gate(byid['F076'],s,6.85,'s','model · fit inferred','open edge',1,'Shower')
for key,x in [('F026',7.48),('F027',12.705)]:
    for face,s in zip('fa',q['basin'][:2]):
        gate(byid[key],s,x,face,'model · fit inferred','open edge',name='Bath surround')
for face,s in zip('fa',q['basin'][:2]):
    gate(byid['F025'],s,q['basin'][3]-.61,face,'model · fit inferred','inspection',.53,'Basin steps · inspection only')
# Keep the original X726–732 ordinal slots during the automatic proposal pass.
# Replace the bath rows with the measured door set after earlier IDs settle.
pool322,*rest322=nav['leisureDoors']
assert pool322[-1]=='Swimming bath' and rest322[-1][0]=='Racquet'
for level,x,s,w,name in [pool322,('Bath',7.36,60.98,1.36,''),
                         ('Bath',10.1,60.98,.91,'Changing room'),
                         ('Bath',9.3,67.2,1.28,''),('Bath',9.3,70.52,.89,'Hot room'),
                         ('Bath',10.98,58.8,.88,'Shampoo room'),rest322[-1]]:
    d={'Bath':'F','Racquet':'G'}[level]
    room,=locate(d,s-.05,x)
    gate(room,s,x,'a','model · fit inferred','threshold' if name else 'open edge',w,name or 'Bath arch')
for axis,x,s,w,i,outer in nav['quarterDoors']:
    if outer:continue
    room,=locate('Boat',s-(.05 if axis=='s' else 0),x-(.05 if axis=='x' else 0))
    gate(room,s,x,'a' if axis=='s' else 's','model · 14b · fit inferred','threshold' if i else 'open edge',w,
         byid[f'Boat{i:03}']['name'] if i else 'Officers’ passage')
for s,x in [(28.32,-3.55),(28.32,3.55),(36,-3.55),(38.8,3.55),(45.02,-3.55),(45.02,3.55),(45.98,-3.55),(45.98,3.55)]:
    room,=locate('Boat',s-.05,x)
    gate(room,s,x,'a','model · 14b · fit inferred','open edge',1.01,'Officers’ passage')
for o in spaces:
    a,b,l,r=o['box']
    for code in o.pop('doors'):
        flag=code.startswith('!')
        code=code.strip('!');face=code[0]
        value=float(code[1:]) if len(code)>1 else None
        s=(value if value!=None else (a+b)/2) if face in 'ps' else (a if face=='f' else b)
        x=(l if face=='p' else r) if face in 'ps' else (value if value!=None else (l+r)/2)
        assert a<=s<=b and l<=x<=r,(o['id'],s,x)
        gate(o,s,x,face,'model' if flag else 'inferred')
# X905–908 follow the existing inner service aisles, clear of the tables.
for d,s,x in [('C',175.9,0),*[('D',s,x) for s in [157.8,164.6] for x in [-4.25,4.25]]]:
    room,=locate(d,s-.1,x)
    gate(room,s,x,'a','model','open edge',name='Library recess' if d=='C' else 'Dining aisle')
for x in [-5,5]:
    s=q['passenger']['aftUptake']
    room,=locate('D',s-.1,x)
    gate(room,s,x,'a','model','open edge',name='No. 3 uptake side aisle')
for s,x in [(q['galley']['bands'][0],-4.48),(q['galley']['bands'][0],4.48),(130,0)]:
    room,=locate('D',s-.1,x)
    gate(room,s,x,'a','model','open edge',name='Pantry aisle' if s<130 else 'Galley aisle')
# Continuous floors split only to reserve space for the casings.
split,limit,trunk,back,*_=q['passenger']['serviceB']
# X914 uses the strip outboard of the spiral guard, not the shaft.
for x in [-3.65,(limit+trunk)/2]:
    room,=locate('B',back-.1,x)
    gate(room,back,x,'a','model','open edge',name='Pantry around casing')
p=q['publicA']
for sign in (-1,1):
    for s,x,name in [(p['hearth'],p['smokeDoor'],'Hearth'),(p['bookcase'],4.12,'Lounge'),(p['ventEnd'],p['smokeDoor'],'Smoking room')]:
        room,=locate('A',s-.1,sign*x)
        gate(room,s,sign*x,'a','model','open edge',name=name+' around casing')
for o in spaces:
    if o['deck']!='A' or o['kind']!='O':continue
    a,b,l,r=o['box']
    if a==q['court'][1]:
        for sign in [-1,1]:gate(o,a,sign*11.55,'f','model','open edge')
    elif 59.75<=a<q['court'][1]:
        gate(o,a,11.55 if l>0 else -11.55,'f','model','open edge')
for x in [-5,-3.15]:
    room,=locate('A',q['stewards'][3],x-.05)
    gate(room,q['stewards'][3],x,'s','model','open edge',name='Stewards’ crossing')
for d,s,sign,name,width,grade in exterior(q,reg):
    opts=[o for o in spaces if o['deck']==d and o['box'][0]<=s<=o['box'][1]]
    if not opts:raise ValueError((name,s))
    o=max(opts,key=lambda v:sign*v['box'][3 if sign==1 else 2])
    gate(o,s,sign*min(boundary(d,s),abs(o['box'][3 if sign>0 else 2])),'p' if sign<0 else 's',grade,'shell',width,name)
def index(link):
    if 'spaces' not in link:
        link['spaces']=list(dict.fromkeys(o['id'] for d,s,x,*_ in link['points'] for o in locate(d,s,x)))
    for ident in link['spaces']:byid[ident]['access'].append(link['id'])
for link in links:index(link)
# Prefer a shared edge with a circulation space to a speculative opening
# through another room. Never add a passenger doorway to a vertical void.
for o in spaces:
    if o['deck']=='C' and o['name'] in nav['service44']:continue # Appended after X1447.
    if o['id']=='G007':
        gate(o,11.58,-3.91,'a','model · baggage approach inferred','open edge',1.34,'Port baggage approach')
        index(links[-1])
        continue
    # Approach the forward watch clear of the projected hatch.
    if o['id']=='E002':
        gate(o,-16.35,-2.97,'a','inferred')
        index(links[-1])
        continue
    # Keep the X1080 passage even though the stair now reaches the G014 strip.
    if o['id']=='G014':
        gate(o,12.7,4.65,'p','inferred · sorting approach','open edge',name='Mail sorting approach')
        index(links[-1])
        continue
    if o['kind']=='V' or any(links[int(i[1:])-1]['kind'] in ['door','flight','spiral','ladder','inspection','threshold','proposed','hatch','open edge','lift'] for i in o['access']):continue
    d=o['deck'];a,b,l,r=o['box']
    candidates=[]
    for other in spaces:
        if d!=other['deck'] or other==o or other['kind']=='V':continue
        c,e,m,n=other['box']
        for face,delta,L,R in [('f',a-e,max(l,m),min(r,n)),('a',b-c,max(l,m),min(r,n)),('s',r-m,max(a,c),min(b,e)),('p',l-n,max(a,c),min(b,e))]:
            if abs(delta)>.002 or R-L<.85:continue
            s=(L+R)/2 if face in 'ps' else a if face=='f' else b
            x=(L+R)/2 if face in 'fa' else l if face=='p' else r
            if abs(x)>boundary(d,s)-.2:continue
            if d in ['Hold','Orlop','Lower'] and face in 'fa':continue
            if d in 'EFG' and face in 'fa' and any(abs(s-u)<.1 for u in LIMITS.values()):continue
            if other['kind'] in 'MH' and o['kind'] not in 'MH':continue
            candidates.append(('ROPSCHM'.index(other['kind']),L-R,face,s,x))
    before=len(links)
    if candidates:
        _,_,face,s,x=min(candidates)
        gate(o,s,x,face,'inferred',('open edge' if o['kind']=='O' else 'door'))
    else:
        s,l,r,_=o['strip'][len(o['strip'])//2]
        gate(o,s,(l+r)/2,'v','unknown · suggested inspection point','review')
    if len(links)>before:index(links[-1])
# Include actual doors before proposing any inferred links, then allocate
# their public identifiers after the existing X1447.
service44=[]
for _,s,x,width,label,axis in nav['roomDoors']:
    if label in nav['service44'] and label not in extra407:
        service44.append(dict(kind='threshold',name=label,width=width,grade='model · 14b · inferred',
                          points=[['C',s,x]]))
for door in service44:
    door['spaces']=[o['id'] for o in locate(*door['points'][0])]
    assert len(door['spaces'])==2,door
links.extend(service44)
from connect import propose
propose(spaces,links,gate,boundary)
for door in service44:links.remove(door)
# New suite-alley junctions belong after the previously published markers.
junctions=[v for v in links if v.get('spaces') in (['B022','B052'],['B023','B059'])]
assert len(junctions)==2
for v in junctions:links.remove(v)
# Keep pre-existing IDs when introducing the internal suite doors.
def additions(v):
    if v['grade']=='model · D plan · extent inferred':return 3
    if v['name']=='Engine gallery':return 2
    return int(v['grade']=='model · court plan · fit inferred' and v['name'] not in ('C-74','C-76','C-78','C-80'))
links.sort(key=additions)
for name,lo,hi,x,a,b,w,*_ in nav['stairs']:
    if name=='Provisions upper':
        links.append(dict(kind='flight',name=name,points=[['F',a,x,lo],['E',b,x,hi]],width=w,grade='model · comparative stair · fit inferred'))
    if name=='Court return':
        links.append(dict(kind='flight',name=name,points=[['G',a,x,lo],['F',b,x,hi]],width=w,grade='model · comparative stair · fit inferred'))
# Replace two generic midpoints without renumbering previous review links.
# Several fitted rooms share one broad machinery-side reservation.
for leaf in nav['leaves']:
    if leaf.get('brine196') or leaf.get('paint200'):continue  # Append after the published links below.
    if leaf['family']!='LowerLeaf' or leaf['level']!='i' or not 120<leaf['s']<158.5:continue
    x,s=leaf['x'],leaf['s']
    name=leaf['label'].split(' · ')[-1]
    if name=='Service division':
        ids=['G043','G046'] if x<0 else ['G045','G048']
        name=('Port' if x<0 else 'Starboard')+' provisions return at M'
        face='a'
    else:
        ids=(['G038','G039'] if s<141 else ['G042','G043']) if x<0 else ['G041' if s<141 else 'G045']
        face='s' if x<0 else 'p'
    fit=dict(kind='door',name=name,spaces=ids,face=face,points=[['G',round(s,4),round(x,4),'i']],
             width=leaf['w'],grade='model · G plate · opening inferred')
    if leaf.get('via192'):
        # The two doors are now internal to their respective G envelopes.
        fit.update(spaces=['G038' if x<0 else 'G041'],face='a',
                   grade='model · comparative G store division · fit inferred')
    replace={'Engineer store':'X1083','Dry stores':'X1084'}.get(name) if x<0 else None
    if replace:
        old=links[int(replace[1:])-1]
        assert old['spaces']==ids and old['kind']=='door'
        old.update(fit)
    else:links.append(fit)
# Preserve the outer B entrance IDs. Record each internal threshold with
# its actual model centre, even inside a shared planning envelope.
# Preserve X1264..1281 as later bays are inserted on each side.
def original_forward(leaf):
    name=leaf['label']
    return name.startswith('Forward bath') or (name.startswith('B-') and int(name[2:])<=17)
forward=[leaf for leaf in nav['leaves'] if leaf['family']=='ForwardLeaf']
# A change in alley width changes the proposal order. Move both existing
# hall links back together before replacing the predicted open edges.
hall=[v for v in links if v.get('spaces') in (['B006','B011'],['B007','B011'])]
assert len(hall)==2
for v in hall:links.remove(v)
links[1221:1221]=sorted(hall,key=lambda v:v['spaces'][0])
grade='model · 14b forward cabins · fit inferred'
for leaf in sorted(forward,key=original_forward,reverse=True):
    if leaf['label'].startswith('Forward strip'):continue
    fit=dict(kind='door',name=leaf['label'],points=[['B',round(leaf['s'],4),round(leaf['x'],4),'B']],
             width=leaf['w'],grade=grade)
    old={'Baize door · port':1222,'Baize door · starboard':1223,'Gentlemen’s lavatory · port':1040}.get(leaf['label'])
    if old:
        link=links[old-1]
        assert link['spaces'][0]=={1222:'B006',1223:'B007',1040:'B010'}[old]
        link.update(fit)
    else:links.append(fit)
# The cross alleys have open ends. Do not leave a midpoint door in a cabin wall.
for side,offset in [(-1,0),(1,1)]:
    for key,station,x in [(790,33.81,4.36),(1041,52.7408,8.06),(None,41.9,4.36)]:
        fit=dict(kind='open edge',name='Cabin cross passage · '+('port' if side<0 else 'starboard'),
                 points=[['B',station,side*x,'B']],width=.9144 if key==1041 else 1.06,grade=grade)
        if key:
            link=links[key+offset-1]
            assert link['spaces'][0]=='B%03d'%((8 if key==790 else 12)+offset)
            link.update(fit)
        else:links.append(fit)
# Preserve the two alley entrances and update both former open edges at the
# after hall. Use surveyed lane centres instead of generic wall midpoints.
basis='model · B Deck exhibit 14b · fit inferred'
assert links[1043]['spaces']==['B027','B022']
links[1043].update(kind='review',name='Third uptake · closed boundary',grade='unconfirmed · no passage through casing')
for link in junctions:
    link.update(width=1.32,grade=basis)
    links.append(link)
for leaf in nav['leaves']:
    if leaf['family']!='MidLeaf' or leaf.get('study') in (43,202):continue
    name=leaf['label']
    record=dict(kind='door',name=name,width=leaf['w'],grade=basis,
                points=[['B',round(leaf['s'],4),round(leaf['x'],4),'B']])
    if 'baize door' in name:
        key=(680 if leaf['x']<0 else 684) if leaf['s']<65 else (1224 if leaf['x']<0 else 1225)
        link=links[key-1]
        assert abs(link['points'][0][1]-leaf['s'])<.001
        if key<700:record.update(kind='threshold',name=link['name'],width=link['width'])
        link.update(record)
    else:links.append(record)
# Replace three generic midpoint proposals with the first corresponding
# openings on those boundaries. Additional openings keep separate IDs.
slots={('Inner cross passage',True):1043,('Cabin vestibule',True):796,('Cabin vestibule',False):797}
for title,s,x,width in nav['midOpenings']:
    record=dict(kind='open edge',name=title,width=width,grade=basis,points=[['B',round(s,4),x,'B']])
    slot=slots.pop((title,x<0),None)
    if slot:
        assert ('B022' if x<0 else 'B023') in links[slot-1]['spaces']
        links[slot-1]=record
    else:links.append(record)
assert not slots
# Keep the IDs of the longitudinal passage and the original cabin entrances.
for side,key in [(-1,1045),(1,1046)]:
    v=links[key-1]
    assert v['spaces'][0]==('B030' if side<0 else 'B031')
    v.update(kind='open edge',points=[['B',129.84,side*7.35,'B']],width=1.2,
             grade=basis,name='After cabin passage · '+('port' if side<0 else 'starboard'))
# Retain the first six branch IDs when the inboard rooms are added.
# The wider lobby moved these two candidate edges earlier in the
# length-ranked proposals. Restore their IDs before publishing new fits.
lobbies=[v for v in links if v.get('spaces') in (['B011','B014'],['B011','B015']) and v['kind']=='open edge']
assert len(lobbies)==2
for v in lobbies:links.remove(v)
links[1176:1176]=lobbies
for d in sorted(nav['leaves'],key=lambda d:d['label'] not in {f'B-{n}' for n in range(93,99)}):
    if d.get('study')==43:
        links.append(dict(kind='door',name=d['label'],width=d['w'],grade=basis,
                          points=[['B',round(d['s'],4),round(d['x'],4),'B']]))
for side,key in [(-1,1047),(1,1048)]:
    entry=links[key-1]
    assert entry['name'].startswith('Second-class promenade')
    entry.update(points=[['B',162.60,side*9.509,'B']],width=1.1,grade=basis)
    links.append(dict(kind='open edge',name=entry['name']+' via vestibule',width=1.,grade=basis,
                      points=[['B',163.88,side*9.509,'B']]))
links.extend(service44)
# Replace the original under-forecastle estimates only after allocating
# historical X numbers. Both crew entries bypass the third-class landings.
for key,k,label,a,b,l,r in nav['crew45']:
    ident=f'C{key:03}'
    add('C',a,b,l,r,k,label)
    room=spaces[-1]
    room.update(id=ident,grade='14b · crew arrangement inferred')
    if ident in byid:
        spaces.pop()
        spaces[spaces.index(byid[ident])]=room
    byid[ident]=room
# Study 616. Two recessed weather bays and the return between them.
byid['C011'].update(zip(('returnBox','aftBox','thirdBox'),nav['break616']))
assert links[120]['name']=='No. 1'
links[120]['spaces']=['C360' if i=='C002' else i for i in links[120]['spaces']]
assert links[325]['name']=='Chain locker inspection'
links[325]['points']=[ [d,-20,x] for d,s,x in links[325]['points'] ]
for old,src,dst,s,x,width in nav['crewLinks']:
    ids=[f'C{i:03}' for i in (src,dst)]
    gate45=dict(name=byid[ids[0 if dst==11 else 1]]['name'],width=width,
                kind='door' if width<1 else 'open edge',grade='model · 14b crew fit inferred',
                points=[['C',s,x,'L']],spaces=ids)
    if old:links[old-1]=gate45
    else:links.append(gate45)
for name,lo,hi,x,a,b,w,*_ in nav['stairs']:
    if name=='Crew mess stair':
        links.append(dict(kind='flight',name=name,points=[['D',a,x,lo],['C',b,x,hi]],
                          width=w,grade='model · comparative crew stair inferred'))
# Keep the original link IDs. The forward division follows the fitted bulkhead.
for ident,a,b in [('C001',-36.5,-26.8),('C002',-26.8,-18.55),('C075',214.48,230.5)]:
    o=byid[ident]
    add('C',a,b,-14,14,o['kind'],o['name'])
    fit=spaces.pop()
    o.update(box=fit['box'],strip=fit['strip'],grade='14b · machinery envelope inferred')
for k,x,s,name,src,dst in nav['endDoors']:
    basis='model · machinery access inferred'
    if name=='Steering engines':
        basis='model · side disputed · comparative C starboard · exhibit 14b port · swing inferred'
    links.append(dict(kind='door',name=name,width=.9,grade=basis,
                      points=[['C',s,x,k]],spaces=[f'C{src:03}',f'C{dst:03}']))
# Study 277. Allocate before extending the E hall so the automatic
# adjacency proposals keep their established identifiers.
for ident,start,end in [('E054',48,56.79),('E055',56.79,62.8),('E056',62.8,88)]:
    o=byid[ident]
    add('E',start,end,*o['box'][2:],o['kind'],o['name'])
    fit=spaces.pop()
    o.update(box=fit['box'],strip=fit['strip'])
for i in (49,50,51,101,111,118):
    link=links[i-1]
    link['spaces']=list(dict.fromkeys(o['id'] for d,s,x,*_ in link['points'] for o in locate(d,s,x)))
# Study 297. Use the paired reception approaches, retaining the common
# stair ID and nominal width. The axis itself hits the lamp and divider.
centre=links[52-1]
assert centre['name']=='Grand forward' and centre['spaces']==['D015','D013']
(_,foot,_,lo),(_,turn,_,hi)=centre['points']
assert (lo,hi)==('d','2')
centre.update(points=[['D',round(s,4),hand*.79,k] for hand in (-1,1)
                      for s,k in [(foot+1.14,lo),(turn-.22,hi)]],
              grade='model · White Star divided stair · approach positions inferred')
# Both intermediate flights now have handrails down the centre.
for n,deck,landing in [(55,'C','3'),(58,'B','4')]:
    main=links[n-1]
    (_,foot,_,lo),(_,turn,_,hi)=main['points']
    assert main['name']=='Grand forward' and (lo,hi)==(deck,landing)
    main.update(points=[[deck,round(s,4),hand*.79,k] for hand in (-1,1)
                         for s,k in [(foot+1.14,lo),(turn-.22,hi)]],
                grade='model · White Star divided stair · approach positions inferred')
# The first flight runs to a shared landing spanning the two E reservations.
assert links[48]['name']=='Grand forward' and links[48]['spaces']==['E055']
links[48]['spaces'].append('E054')
# Study 281. Midpoint adjacency alone does not open the lift hall.
# Study 298. The White Star print supports the starboard crossing alone.
gate=links[1137-1]
assert gate['kind']=='open edge' and set(gate['spaces'])=={'E016','E054'}
gate.update(name='Starboard passenger alley to lift lobby',width=q['passage']['doors'][0][3],
            points=[['E',q['passage']['liftApproach'],byid['E016']['box'][2],'E']],
            grade='White Star plan · approach shown, opening width inferred')
for i,side,other in [(1117,'fore','E053'),(1136,'port','E011')]:
    gate=links[i-1]
    assert gate['kind']=='open edge' and set(gate['spaces'])=={other,'E054'}
    gate.update(kind='review',name='E lift hall · '+side+' approach unresolved',
                grade='model · solid wall at inferred midpoint')
links[1117].update(kind='review',name='Forward Grand · closed aft wall',
                   points=[['E',62.8,.8477]],grade='model · no through opening established')
for i in (858,859):
    links[i-1]['points'][0][1]=next(s for key,s,*_ in q['passage']['doors'] if key=='e')
# Study 274. Preserve the original allocation order while replacing
# the full-width exterior crosswalk with the enclosed aft return.
for i,a,b,l,r in [(34,48,62,-7.714,7.714),(35,48,65.8,-13.18,-7.714),
                  (36,48,62,7.714,13.18),(37,62,65.8,-7.714,3.3),
                  (38,65.8,80.4,-13.18,-3.3),(39,65.8,80.4,-3.3,3.3)]:
    o=byid[f'Boat{i:03}']
    if i==37:o.update(kind='R',name='Forward Grand · after return')
    add('Boat',a,b,l,r,o['kind'],o['name'])
    fit=spaces.pop()
    o.update(box=fit['box'],strip=fit['strip'],grade='14b · stepped house fit inferred')
for i,src,dst,t,x,name in [
    (1019,37,34,62,-4.2,'Forward Grand · after return'),
    (1131,35,38,65.8,-8.24,'Port promenade beside the Grand'),
    (1166,36,41,62,8.9,'Starboard promenade to gymnasium')]:
    assert links[i-1]['kind']=='open edge' and 'Boat037' in links[i-1]['spaces']
    links[i-1].update(points=[['Boat',t,x,'T']],spaces=[f'Boat{src:03}',f'Boat{dst:03}'],
                      name=name,grade='model · circulation fit inferred')
for i in [1157,1158]:
    assert 'Boat037' in links[i-1]['spaces']
    links[i-1].update(kind='review',name='Former crosswalk · continuous side deck',
                      grade='14b · no opening to the enclosed return here')
# Refit after allocating legacy IDs. No passage to the third-class promenade.
def fitted_d_space(number,name,kind,a,b,l,r):
    add('D',a,b,l,r,kind,name)
    ident=f'D{number:03}'
    room=spaces[-1]
    room.update(id=ident,grade='inquiry · comparative D plan · fit inferred')
    if ident in byid:
        spaces.pop()
        spaces[spaces.index(byid[ident])]=room
    byid[ident]=room

fitted_d_space(1,'Forepeak store','H',-36,-26.8,-14,14)
for i,hand in enumerate((-1,1)):
    side=('port','starboard')[i]
    fitted_d_space(2+i,'Firemen’s watch quarters · '+side,'C',-26.8,-11.72,*sorted((0,hand*7.99)))
    fitted_d_space(4+i,'Crew washroom · '+side,'S',-11.72,-6.46,*sorted((hand*5.94,hand*7.99)))
fitted_d_space(71,'Crew landing and spiral heads','R',-11.72,-9,-5.94,5.94)
fitted_d_space(72,'No. 1 hatch trunk','V',-15.65,-11.72,-2.32,2.32)
for number in (121,237,250):
    link=links[number-1]
    assert any(t in link['spaces'] for t in ('D002','D003'))
    link['spaces']=list(dict.fromkeys(('D072' if number==121 else 'D071')
                       if t in ('D002','D003') else t for t in link['spaces']))
for old,src,dst,name,x,s in nav['watchDoors']:
    gate47=dict(name=name,width=.90,kind='door',grade='model · comparative D plan · fit inferred',
                points=[['D',s,x,'U']],spaces=[f'D{src:03}',f'D{dst:03}'])
    if old:links[old-1]=gate47
    else:links.append(gate47)
# The comparative plate shows the pantry circulating behind both dressers.
from pantry47 import DIV,OUT
front=q['passenger']['dining'][1]
mid,end=q['galley']['bands'][:2]
w=q['galley']['width']
def pantry_link(x,s,width,name,src,dst,old=0):
    gate=dict(name=name,kind='door' if width<1 else 'open edge',width=width,
              grade='model · comparative pantry fit inferred',points=[['D',s,x,'d']],
              spaces=[f'D{src:03}',f'D{dst:03}'])
    if old:links[old-1]=gate
    else:links.append(gate)
for hand,num,name,a,b,s in nav['pantryRooms']:
    fitted_d_space(num,name,'S',a,b,*sorted((hand*DIV,hand*OUT)))
    src=(22 if hand<0 else 24) if s<mid else (77 if hand<0 else 78)
    pantry_link(hand*DIV,s,.92,name,src,num)
for i,hand in enumerate((-1,1)):
    side=('Port','Starboard')[i]
    wing=22+2*i
    aft=77+i
    for num,a,b in [(wing,front,mid),(aft,mid,end)]:
        fitted_d_space(num,side+' pantry return'+(' aft' if num==aft else ''),'S',a,b,*sorted((hand*w,hand*OUT)))
    inner=25+2*i
    room=byid[f'D{inner:03}']
    fitted_d_space(inner,room['name'],'S',mid,end,*sorted((hand*2.4454,hand*w)))
    for x,s in nav['pantryEdges']:
        if x*hand<0:continue
        if s<mid:pantry_link(x,s,1.36,side+' forward pantry opening',(23,64)[i],wing,1057+i)
        else:pantry_link(x,s,1.36,side+' after pantry opening',inner,aft)
    pantry_link(hand*9.51,mid,1.35,side+' outer serving aisle',wing,aft)
    links[1058+i]['spaces']=[f'D{aft:03}' if t==room['id'] else t for t in links[1058+i]['spaces']]
    links[1058+i].update(kind='proposed',grade='inferred · closed at galley boundary')
# Replace proposals only after the original room adjacency pass.
for i,(n,ids) in enumerate([(194,['F053','G039']),(283,['F055','G041'])]):
    x,u,v,w=q['shop49']
    if not i:x=-x
    name=('Oil stores' if not i else 'Workshop')+' descent'
    # Use the slab limits, not a symmetric offset about the stair axis.
    [landing]=[area for area in nav['areas'] if area[0]=='i' and area[3]<x<area[4]
               and abs(area[2]-u)<.001 and abs(area[1]-(u-1.26))<.001]
    add('G',*landing[1:],'R',name+' landing')
    spaces[-1]['grade']='model · inferred casing stair'
    byid[spaces[-1]['id']]=spaces[-1]
    ids.append(spaces[-1]['id'])
    links[n-1].update(kind='flight',name=name,
                      spaces=ids,width=w,grade='model · inferred casing stair',
                      points=[['F',v,x,'l'],['G',u,x,'i']])

# Keep earlier access numbers stable while replacing estimated room pairs.
fitted_d_space(34,'Starboard galley scullery and stores','S',130,134.8,8.4,11)
fitted_d_space(36,'Second-class pantry passage and stores','S',138.23,147,-8.4,-6)
fitted_d_space(40,'Second-class pantry return','S',147,151.6,-8.4,-4.88)
fitted_d_space(79,'Stores passage','R',138.23,151.6,-9.94,-8.4)
fitted_d_space(80,'Medical passage','R',138.23,154.69,6.52,8.16)
def service_link(x,s,name,src,dst,old=0,kind='open edge'):
    pantry_link(x,s,.94,name,src,dst,old)
    links[old-1].update(kind=kind,grade='model · comparative service fit inferred')
for num,name,a,b,l,r,x,s,src,old in nav['service48']:
    fitted_d_space(num,name,'S',a,b,l,r)
    service_link(x,s,name,src,num,old,'door')
fitted_d_space(82,'Galley return','S',129.3,138.23,-13.3,-8.4)
fitted_d_space(83,'Medical lobby return','R',151.6,154.69,3.88,6.52)
service_link(3.88,153.14,'Medical lobby return',41,83,1237)
service_link(6.52,153.14,'Medical passage',83,80)
service_link(-8.4,136.8,'Galley return',33,82)
service_link(-8.4,140.4,'Stores passage forward',36,79)
service_link(-8.4,149.3,'Stores passage aft',40,79)

# Split the transverse lobby from the forward end of the casing reserve.
add('F',24.18,38.6356,-3.65,3.65,'V','No. 6 boiler casing')
casing=spaces.pop()
casing.update(id='F019',grade='comparative plate · extent inferred')
spaces[spaces.index(byid['F019'])]=casing
byid['F019']=casing
add('F',22.1764,24.18,-3.65,3.65,'R','Cross passage forward of fans')
cross=spaces[-1]
cross.update(grade='comparative plate · extent inferred')
byid[cross['id']]=cross
for x,room in [(-3.73,'F011'),(3.73,'F012')]:
    links.append(dict(kind='open edge',name=cross['name'],width=2.0036,
                      points=[['F',23.57,x,'f']],spaces=[room,cross['id']],grade='model · comparative plate · fit inferred'))
links[889].update(face='a',name='Baggage service',points=[['G',11.58,3.91,'g']],spaces=['G009','G013'],
                  width=.885,grade='model · G plate · opening inferred')

# Study 137. The landing walls open onto the alleys at the paired
# lower36 walks. Keep the atlas boundary and leave door leaves unassigned.
for first,deck,level,station in [(1095,'F','l',163.32),(1102,'F','l',181.42),(1104,'G','n',181.42)]:
    for link_index,hand in enumerate((-1,1),first-1):
        crossing=links[link_index]
        assert crossing['kind']=='open edge' and crossing['name'].startswith('Longitudinal alley')
        assert crossing['points'][0][0]==deck and crossing['points'][0][2]==hand*2.95
        crossing.update(points=[[deck,station,hand*2.95,level]],
                        grade='model · landing approach inferred')

# Update the old casing markers in place and append the second doors.
for name,hand,a,b,l,r,s,old in nav['casing50']:
    rooms=links[old-1]['spaces'] if old else ['E013' if hand<0 else 'E019','E064']
    gate50=dict(name=name,kind='door',spaces=rooms,points=[['E',s,hand*r,'E']],
                width=.885,grade='model · comparative E plate · fit inferred')
    if old:links[old-1]=gate50
    else:links.append(gate50)
for n in (1069,1070,1071,1123,1124,1125,1107,1212,1214,1209,1229,1231,1116,1122,1127,1159,1188,1189,1210,1215,1230,1232,1072):
    links[n-1].update(kind='review',grade='casing overlap · no through route established')
links[1125].update(name='Service store interior',grade='model · continuous room inferred')
for d in nav['leaves']:
    if d['family']=='BunkerLeaf':
        links.append(dict(kind='door',name=d['label'],width=d['w'],points=[['Hold',d['s'],d['x'],d['level']]],
                          grade='model · coal access inferred'))
for n,x,s,t in nav['ladders51']:
    links.append(dict(kind='ladder',name='No. %d %s inspection landing'%(n,'port' if x<0 else 'starboard'),
                      points=[['Hold',s,x,'ER'],['G',t,x,'Bunker']],width=.64,
                      grade='model · partial escape · landing inferred'))

foot,head,station=nav['escape51']
links.append(dict(kind='ladder',name='Port engine inspection landing',width=.68,
                  points=[['Hold',station,foot,'ER'],['E',station,head,'E']],
                  grade='model · inspection connection inferred'))
for label,x,t,u,s in nav['services52']:
    links.append(dict(kind='door',name=label,width=.885,points=[['E',s,u,'E']],grade='model · service space inferred'))
for label,k,h,x,s,u in nav['lifts52']:
    if label=='Forepeak Orlop':
        old=links[209]
        assert old['id']=='X210' and (k,h)==('Peak','g')
        old.update(kind='ladder',name=label,width=.68,spaces=['Orlop001','G001'],
                   points=[['Orlop',s,x,k],['G',s,u,h]],
                   grade='Hemming · dry store over tank · scuttle and landing fitted')
        continue
    d=dict(zip('LEfgCNhiU','CEFGCEFGD'))
    # The D landing replaces the former direct C to E descent. Keep
    # X1535 as a review reference so existing links never change IDs.
    if label in ('Forepeak D','Forepeak E'):
        old=links[205 if k=='U' else 206]
        assert old['name']=='Forepeak access'
        old.update(kind='ladder',name=label,width=.68,
                   points=[[d[k],s,x,k],[d[h],s,u,h]],
                   grade='model · peak store descent attested · intermediate fit inferred',
                   spaces=['D001','C001'] if k=='U' else ['E001','D001'])
        if k=='E':
            links.append(dict(kind='review',width=None,name='Forepeak descent · see X206 and X207',
                              points=[['D',s,0,'U']],grade='superseded direct descent · shared landing'))
        continue
    links.append(dict(kind='ladder',name=label,width=.68,points=[[d[k],s,x,k],[d[h],s,u,h]],grade='model · inferred peak access'))
# Study 445. Keep old centreline guesses visible for review, with no
# additional way through the store floors beside the working ladders.
assert byid['E001']['box'][1]==byid['E002']['box'][0]==nav['peak445'][0]
byid['E001']['grade']='Inquiry and 14b · upper A fitted · ladder positions inferred'
byid['E002']['grade']='Inquiry and 14b · upper A fitted · internal division provisional'
for number,working in ((208,1536),(209,1537)):
    old=links[number-1]
    assert old['name']=='Forepeak access' and links[working-1]['kind']=='ladder'
    old.update(kind='review',name='Forepeak access · see X'+str(working),
               grade='superseded centreline proposal · use fitted ladder')
links.append(board)
# Keep historic IDs on the after set of B hall openings.
for num in (784,785,786,787,792,793,858,859):
    record=links[num-1]
    assert 'Grand Staircase' in record['name'],record
    record.update(width=1.12 if num<790 else 1.68 if num<800 else 1.22,
                  grade='model · 14b opening · fit inferred' if num<800 else 'model · comparative E plan · fit inferred')
    if num==859:record.update(kind='open edge',name='Starboard Grand passage · leaf unconfirmed')
for pair in lobbies:
    pair.update(kind='door',name='Forward Grand · forward lobby pair',width=1.68,
                grade='model · 14b opening · fit inferred')
    pair['points'][0][1]=56.67
# Retain the marker IDs and prior evaluation stations, never a third door.
for num in (792,793):
    links[num-1].update(kind='review',name='Forward Grand · continuous lobby wall',width=None,
                          grade='14b · superseded opening · closed boundary')
# Study 141. An alley mouth and the door at the inboard end of its
# return are distinct. Use the same station as the existing passage turn.
for mouth,door_id in [(1089,866),(1097,867),(1163,871)]:
    entry,inner=links[mouth-1],links[door_id-1]
    assert entry['kind']=='open edge' and inner['kind']=='door'
    assert len(set(entry['spaces']) & set(inner['spaces']))==1
    deck,_,offset,*_=entry['points'][0]
    assert deck=='E' and abs(offset)>abs(inner['points'][0][2])
    entry.update(points=[[deck,inner['points'][0][1],offset,'E']],
                 grade='model · passage approach inferred')
# The forward pair instead repeats the same boundaries as X858 and X859.
for old,current in [(1175,858),(1176,859)]:
    candidate=links[old-1]
    assert set(candidate['spaces'])==set(links[current-1]['spaces'])
    # Study 277. Keep the original review marker when the hall changes length.
    candidate['points'][0][1]=57.825
    candidate.update(kind='review',name=f'Forward Grand · duplicate approach to X{current}',
                     grade='superseded midpoint · no separate opening established')
# Study 174. Move the provisional marker off the mail stair cheek.
assert set(links[1080]['spaces'])=={'G015','G014'}
links[1080].update(points=[['G',20.0,6.59,'g']],grade='model · office entrance inferred')
# Study 170. Register the forward of two stewards' openings.
# The aft entrance is an independent leaf on the same room.
assert set(links[1075]['spaces'])=={'F029','F030'}
links[1075].update(points=[['F',63.90,-7,'f']],grade='model · forward door · comparative plan')
# Study 158. The saloon opens into the service passage. The two doors
# into the galley are on its side wall, not across this shared bulkhead.
for n,space in [(1077,'F051'),(1078,'F052')]:
    gate=links[n-1]
    assert set(gate['spaces'])=={space,'F046'} and gate['points'][0][:2]==['F',109.74]
    if n==1077:
        gate.update(points=[['F',109.74,4.32,'m']],width=None,kind='review',
                    name='Former saloon opening · use X162',grade='508 · fitted return closed at J')
    else:
        gate.update(kind='review',name='Galley · closed face beside X1077',
                    grade='no direct galley opening shown · check pantry division')
# Studies 145, 149 and 153. One fitted threshold represents a group within
# the same two reservations. The other leaves remain in rooms36.
def representative_door(gate,room,port=False,stores=False):
    entry=links[gate-1]
    level,a,b,left,right,label=nav['lowerRooms'][room-1]
    x=round(right if port else left,5)
    centre=round((a+b)/2,5)
    deck='G' if stores else 'E'
    assert level==('i' if stores else 'E') and entry['kind']=='door'
    assert entry['points'][0][0]==deck and entry['points'][0][2]==x
    if stores or gate in (849,851,864):
        # Studies 157 and 259. Register the actual leaf for an offset entrance.
        leaf,=[d for d in nav['leaves'] if d['family']=='LowerLeaf' and d['label']==label
               and d['level']==level and a<d['s']<b and abs(d['x']-x)<.001]
        centre=round(leaf['s'],4)
    assert {r['id'] for r in locate(deck,centre,x)}==set(entry['spaces'])
    assert any(d['family']=='LowerLeaf' and d['label']==label and d['level']==level and
               abs(d['s']-centre)<.001 and abs(d['x']-x)<.001 for d in nav['leaves'])
    use='store' if stores else 'service' if port else 'cabin'
    entry.update(points=[[deck,centre,x,level]],width=.86,
                 grade=f'model · representative {use} entrance inferred')
for gate145,cabin145 in [(849,137),(850,139),(851,146),(852,151),
                         (854,154),(855,156),(857,158)]:
    representative_door(gate145,cabin145)
# Of each paired bank the forward door is closer to the retired midpoint.
for gate149 in range(829,839):
    representative_door(gate149,88+2*(gate149-829),port=True)
for gate149,service149 in [(840,109),(842,111),(846,114),(847,116)]:
    representative_door(gate149,service149,port=True)
# Study 153. Only identify stores directly facing the alley on the G
# comparison plate. Keep the mixed ice, fish and poultry markers unresolved.
representative_door(892,233,stores=True)
links[891].update(name='Vegetables · poultry access unresolved')
representative_door(895,221,port=True,stores=True)
representative_door(897,222,port=True,stores=True)
representative_door(898,235,stores=True)
for old,current in [(1090,1530),(1093,1529),(1111,1531)]:
    candidate=links[old-1]
    assert candidate['kind']=='open edge' and links[current-1]['kind']=='door'
    assert set(candidate['spaces'])=={r['id'] for r in locate(*links[current-1]['points'][0][:3])}
    candidate.update(kind='review',name=f'Working passage · duplicate approach to X{current}',
                     grade='superseded midpoint · no separate opening established')
# Study 603. The brine room now shares its wall with the G039 passage.
x,s=nav['brine196']['gate']
links.append(dict(kind='door',name='Brine return tank room',spaces=['G038','G039'],
                  points=[['G',s,x,'i']],face='s',width=.825,
                  grade='model · comparative G plate · internal door fit inferred'))
x,s=nav['paint200']['gate']
links.append(dict(kind='door',name='Paint store',spaces=['G038'],
                  points=[['G',s,x,'i']],face='f',width=.675,
                  grade='model · comparative G plate · internal door fit inferred'))
# Preserve published link IDs when adding the two B Deck doors.
for d in nav['leaves']:
    if d.get('study')==202:
        links.append(dict(kind='door',name=d['label'],width=d['w'],
                          points=[['B',round(d['s'],4),round(d['x'],4),'B']],
                          grade='model · 14b narrow division · use unknown · swing inferred'))
# Study 287. Keep the H controls as bulkhead markers. The F rendering
# uses the fitted stair divider. Retain the independent limits table.
for i,foreRoom,aftRoom in [(158,'F042','F045'),(159,'F043','F046')]:
    label=f'X{i}'
    leaf,=[d for d in nav['leaves'] if d.get('gate287')==label]
    gate=links[i-1]
    assert gate['kind']=='bulkhead' and gate['name']=='H bulkhead'
    gate.update(width=round(leaf['w'],4),spaces=[foreRoom,aftRoom],
                points=[['F',q['passage']['dining'][0],round(leaf['x'],4),'m']],
                grade='model · count and lateral type documented · station and offset inferred')
# Four former proposals lay inside the uptake walls. The service aisles
# beside the stair are open. Preserve the two rejected centre proposals.
c287,run287,_=q['passage']['dining']
for i,hand,end in [(880,-1,-1),(881,1,-1),(882,-1,1),(883,1,1)]:
    gate=links[i-1]
    assert gate['kind']=='door' and gate['name'].startswith('Third-class')
    gate.update(kind='open edge',points=[['F',round(c287+end*(run287/2+1.04),4),
                                            hand*q['passage']['saloon']['case'],'m']],
                grade='model · open saloon aisle · exact fit inferred')
for i in [1143,1144]:
    gate=links[i-1]
    assert gate['kind']=='open edge' and gate['name'].startswith('Uptake and dining access')
    gate.update(kind='review',grade='model · no through route at casing or stair centre')

# Study 282. Fit the two sides of No. 3 casing after the original
# adjacency pass. Retain X779 and X1024, even though both have changed
# face. Each return belongs to one reservation only.
def fit282(number,box,*returns,name=None,deck='Boat'):
    room=byid[f'{deck}{number:03}']
    boxes=(box,*returns)
    room.update(box=list(box),grade='14b · outline fitted')
    if name:room['name']=name
    for key,part282 in zip(('returnBox','aftBox','thirdBox'),returns):
        room[key]=list(part282)
    # Use the complete stepped outline in plan view. Keep the main box
    # for conservative route-sample counts and every return for picking.
    ends=sorted({s for part282 in boxes for s in part282[:2]})
    strip=[]
    for a,b in zip(ends,ends[1:]):
        spans=sorted((l,r) for u,v,l,r in boxes if u<=a and b<=v)
        assert spans and all(l==R for (_,R),(l,_) in zip(spans,spans[1:]))
        for t in (a if not strip else round(a+.0001,4),b):
            strip.append([t,spans[0][0],spans[-1][1],round(floor(deck,t),4)])
    room['strip']=strip

# Study 305. Preserve existing link numbers through the proposal pass.
# Reserve the end of F022 once, leaving the forward service strip unfitted.
inner305,pool305,front305,side305=q['passage']['bathPassage']
# Study 314. Refit after generating the original IDs. Only the bathing
# suite adopts the upper F line. The machinery and port proposals retain
# the reference schedule until their own returns can be resolved.
aft305=q['passage']['bathUpperF']
start314,end314=q['passage']['bathCubicles']
grade314='F upper bath fit · frame and room boundaries inferred'
for n314 in [24,32,33,36]:
    o314=byid[f'F{n314:03}']
    a314,b314,l314,r314=o314['box']
    fit282(n314,(start314,end314,l314,r314) if n314==24 else (aft305,b314,l314,r314),deck='F')
    o314['grade']=grade314
    for v314 in o314['strip']:
        v314[2]=min(v314[2],round(boundary('F',v314[0]),4))
for i314 in range(15):
    link314=links[704+i314]
    if i314<13:
        t314=start314+(i314+.5)*(end314-start314)/13+.10
        space314='F024'
        assert link314['name']=='Cubicle '+str(i314+1)
        link314['width']=.44
    else:
        t314=end314+(i314-12.5)*(front305-end314)/2
        space314='F076'
        assert link314['name']=='Shower'
        link314['width']=round((front305-end314)/2-.09,4)
    link314['points'][0][1]=round(t314,5)
    approach314='F075' if t314<q['basin'][0] else 'F026' if t314<q['basin'][1] else 'F028'
    link314['spaces']=[space314,approach314]
for number305 in [22,23,28,76]:
    room305=byid[f'F{number305:03}']
    a305,b305,l305,r305=room305['box']
    assert b305==LIMITS['F']
    if number305==76:a305=end314
    primary305=(a305,front305,l305,r305)
    if number305==22:
        fit282(22,primary305,(front305,aft305,l305,side305),deck='F')
    elif number305==23:
        fit282(23,(front305,aft305,side305,14),primary305,
               name='Bath service strip and transverse passage',deck='F')
    else:
        fit282(number305,primary305,deck='F')
    room305['grade']=grade314
    for strip305 in room305['strip']:
        strip305[2]=min(strip305[2],round(boundary('F',strip305[0]),4))
# X996 stays closed at its existing shell station, now in the passage.
assert links[995]['spaces']==['F028'] and links[995]['kind']=='shell'
links[995]['spaces']=['F023']
leaf305,=[d for d in nav['leaves'] if d.get('gate305')=='X154']
assert abs(leaf305['x']-inner305)<.001 and links[153]['name']=='F bulkhead'
links[153].update(points=[['F',aft305,inner305,'Bath']],width=round(leaf305['w'],4),
                  grade='model · inboard slide · offset and gear fit inferred',spaces=['F023','F033'])
assert links[725]['name']=='Swimming bath'
links[725].update(spaces=['F028','F023'],grade='model · separate pool entrance · station and swing inferred')
assert links[1074]['spaces']==['F023','F024']
links[1074].update(kind='review',grade='no opening through cubicle wall · service extent unknown')

fit282(54,(105.9,111.25,-13.18,-5.55),(109.75,111.25,-5.55,-3.15))
fit282(55,(105.9,109.75,-5.55,-3.15))
fit282(57,(105.9,110.85,3.15,5.55),(109.83,111.25,5.55,6.90),
       (110.85,111.25,5.10,5.55),name='Officers’ mess')
fit282(58,(105.9,111.25,6.90,13.18),(105.9,109.83,5.55,6.90))
fit282(61,(111.25,114.8,5.10,13.18),(113.48,114.8,3.15,5.10))
add('Boat',110.85,113.48,3.15,5.10,'S','Officers’ pantry')
pantry282=spaces[-1]
assert pantry282['id']=='Boat095'
pantry282.pop('doors')
pantry282['grade']='14b · outline fitted'
byid['Boat095']=pantry282

assert links[309]['spaces']==['Hold016','Boat061']
links[309]['points'][1]=['Boat',111.4,7.48]
assert len(links)==1545
links.append({})
for i,src,dst,t,x in [(779,55,54,109.75,-4.35),(1024,57,61,111.25,5.89),(1546,57,95,110.85,4.38)]:
    ids=[f'Boat{j:03}' for j in [src,dst]]
    assert {r['id'] for r in locate('Boat',t,x)}==set(ids)
    gate282=links[i-1]
    if gate282:assert gate282['kind']=='door' and gate282['spaces'][0]==ids[0]
    gate282.update(kind='door',name=byid[ids[-1] if i==1546 else ids[0]]['name'],
                   width=.82,points=[['Boat',t,x,'T']],spaces=ids,face='a',
                   grade='model · 14b · threshold and swing inferred')
# Append the two 284 thresholds without changing previous link IDs.
for d in forward:
    if d['label'].startswith('Forward strip'):
        links.append(dict(kind='door',name=d['label'],width=d['w'],
                          points=[['B',round(d['s'],4),round(d['x'],4),'B']],
                          grade='model · 14b narrow division · use unknown · swing inferred'))
# Study 289. Keep earlier IDs. Give each numbered room a door, even when
# the room and the short branch both belong to one atlas reservation.
house=nav['house289']
banks=house['banks']
for j,hand in enumerate((-1,1)):
    def band(a,b,l,r):return (a,b,*sorted((hand*l,hand*r)))
    fit282(4+j,band(55.92,65.8,8.6,13.32),band(48,55.92,9.53,13.32),deck='A')
    fit282(26+j,band(22.1,50.37,3.05,4.45),deck='A')
    fit282(28+j,band(22.1,banks[12],4.45,9.53),band(banks[12],55.92,5.65,9.53),deck='A')
fit282(30,(22.1,29.72,-3.05,3.05),name='Cabins A-1 and A-2 · baths and service',deck='A')
fit282(31,(29.72,44.12,-3.05,3.05),deck='A')
fit282(32,(44.12,50.37,-3.05,3.05),name='Stewardess · ladies’ lavatory and baths',deck='A')
fit282(33,(55.92,65.8,-8.6,8.6),(50.37,banks[12],-4.45,4.45),
       (banks[12],55.92,-5.65,5.65),deck='A')
assert links[1030]['spaces']==['A001','A026']
links[1030].update(kind='review',name='Forward wall · no lookout door established',
                   grade='14b · continuous wall · no through route',points=[['A',22.1,-3.75,'A']])
def entrance289(number,kind,name,t,x,width,places=None):
    if number is None:
        links.append({})
        number=len(links)
    gate=links[number-1]
    gate.clear()
    gate.update(kind=kind,name=name,width=round(width,4),points=[['A',round(t,4),round(x,4),'A']],
                grade='model · 14b · '+('threshold and swing inferred' if kind=='door' else 'passage fit'))
    if places:gate['spaces']=places
for j,hand in enumerate((-1,1)):
    side='port' if hand<0 else 'starboard'
    for i in (2,5,8,12):
        entrance289(782+j if i==5 else None,'open edge','A Deck cabin branch '+str(i)+' · '+side,
                    (banks[i]+banks[i+1])/2,hand*(5.65 if i==12 else 4.45),banks[i+1]-banks[i])
    for a,b in [(26.22,27.20),banks[10:12]]:
        entrance289(None,'open edge','A Deck cross passage · '+side,(a+b)/2,hand*3.05,b-a)
for d in sorted((d for d in nav['leaves'] if d.get('study')==289),key=lambda d:d['label']):
    label=d['label']
    number={'Gentlemen’s lavatory':1032,'Ladies’ lavatory':1033}.get(label)
    places=None
    if label.startswith('A Deck baize'):
        j=int(d['x']>0)
        number=1227+j
        # The baize separates the alley from the Grand at the end of
        # the baths. The chart carries the alley to the back of the baths.
        places=['A02'+str(6+j),'A033']
    entrance289(number,'door',label,d['s'],d['x'],d['w'],places)
# Study 299. Keep the original opening IDs and fit the two D alleys before
# assigning new cross-passage edges. Leave unresolved cabin doors closed.
p299,i299=forward299.PORT
j299,t299=forward299.STBD
a299,b299=forward299.CROSS
fore299=forward299.FORE
for n,band in [(7,forward299.PORT),(8,forward299.STBD)]:
    fit282(n,(fore299,48,*band),deck='D')
    room=byid[f'D{n:03}']
    room['grade']='Love 006 · fitted alley · ends inferred'
    # Follow the sheer knuckle rather than interpolating the entire strip.
    room['strip'].insert(1,[40,*band,round(floor('D',40),4)])
for n,l,r,edge,wing in [(9,-14,p299,2,i299),(10,t299,14,1,j299)]:
    # Preserve the hull clipping of the outboard room bands.
    room=byid[f'D{n:03}']
    room['box']=[15.24,48,l,r]
    room['returnBox']=[15.24,fore299,min(wing,room['box'][edge+1]),max(wing,room['box'][edge+1])]
    for s in [fore299,fore299+.0001]:
        w=round(boundary('D',s),4)
        room['strip'].append([s,-w,w,round(floor('D',s),4)])
    room['strip'].sort()
    for row in room['strip']:row[edge]=wing if row[0]<=fore299 else room['box'][edge+1]
fit282(65,(15.24,21.42,i299,3.32),(21.42,a299,i299,j299),
       name='Forward baths and inboard accommodation · reserve',deck='D')
fit282(66,(15.24,21.42,3.32,j299),deck='D')
fit282(11,(b299,48,i299,j299),name='Baths and lavatories · uptake and fan reserve',deck='D')
for n,key in [(1086,'D065'),(1056,'D011')]:
    links[n-1]['name']=byid[key]['name']
for n in (11,65,66):byid[f'D{n:03}']['grade']='estimate · forward partition study'
add('D',a299,b299,i299,j299,'R','First-class forward cross passage')
cross299=spaces[-1]
assert cross299['id']=='D084'
cross299.pop('doors')
cross299['grade']='Love 006 · opening fitted'
byid['D084']=cross299
for n,(l,r) in zip((1226,699),forward299.mouths()):
    edge=links[n-1]
    assert edge['kind']=='open edge' and edge['points'][0][:2]==['D',48]
    edge.update(points=[['D',48,(l+r)/2]],width=round(r-l,3),grade='model · Love 006 · end inferred')
links[699].update(points=[['D',20.65,j299]],width=1.46)
for n,x in [(813,p299),(814,t299),(1056,i299),(1086,i299)]:
    point=links[n-1]['points'][0]
    assert point[0]=='D' and abs(point[2]-x)<.4
    point[2]=x
# X1086 is still a theoretical access. The new terminus puts the cabin
# bank, not the approach alley, on the far side of this unresolved wall.
links[1085]['spaces']=['D065','D009']
assert len(links)==1594
for x,f,alley in [(i299,'p','D007'),(j299,'s','D008')]:
    s=round((a299+b299)/2,3)
    assert {o['id'] for o in locate('D',s,x)}=={'D084',alley}
    links.append(dict(kind='open edge',name=cross299['name'],points=[['D',s,x]],
        grade='model · Love 006 · fit inferred',width=round(b299-a299-2*forward299.HALF,3),
        spaces=['D084',alley],face=f))

# Study 306. Separate the hatch projections from the passage between
# them. The D–C half landing was giving a misleading D054 route sample.
import returns306 as aft306
i306,t306=aft306.INNER,aft306.OUTER
a306,b306=aft306.CROSS-aft306.BAND/2,aft306.CROSS+aft306.BAND/2
start306,end306=q['secondClass']['saloon'][1],q['wellStairs']['aft']['stations'][0]
fit282(53,(start306,aft306.CASE,-i306,i306),deck='D')
fit282(54,(aft306.CASE,a306,-i306,i306),name='No. 5 hatch trunk and adjacent cabins · reserve',deck='D')
byid['D053']['grade']='model · stair enclosure · fit inferred'
byid['D054']['grade']='estimate · projected hatch'
for id306,u,v,k,label in [('D085',a306,b306,'R','Second-class cross passage between hatches'),
                           ('D086',b306,end306,'S','No. 6 hatch trunk and adjacent cabins · reserve')]:
    add('D',u,v,-i306,i306,k,label)
    room=spaces[-1]
    assert room['id']==id306
    room.pop('doors')
    room['grade']='D plate · opening fitted' if k=='R' else 'estimate · projected hatch'
    byid[id306]=room
assert links[126]['name']=='No. 6' and 'D054' in links[126]['spaces']
links[126]['spaces'][links[126]['spaces'].index('D054')]='D086'
assert len(links)==1596
for j,sign in enumerate([-1,1]):
    alley=f'D0{49+j}'
    fit282(49+j,(start306,end306,*sorted((sign*i306,sign*t306))),deck='D')
    byid[alley]['grade']='D plate · fitted alley · ends inferred'
    room=byid[f'D0{51+j}']
    x=sign*t306
    room['box'][3-j]=x
    for row in room['strip']:row[2-j]=x
    links[819+j]['points'][0][2]=x # unbuilt outboard branch
    x=sign*i306
    edge=links[1131+j]
    assert edge['kind']=='open edge' and edge['spaces']==[alley,'D053']
    edge.update(points=[['D',aft306.ENTRY,x]],width=aft306.MOUTH,grade='model · D plate · fit inferred')
    # X822/823 were guesses for sanitary access. Keep the review distinct
    # from the transverse connection. No built leaf at this partition.
    review=links[821+j]
    assert review['spaces']==['D054',alley]
    review.update(points=[['D',a306,x]],kind='review',grade='former D054 service reservation · unresolved',
                  name='Bath and lavatory access unresolved')
    links.append(dict(kind='open edge',name=byid['D085']['name'],points=[['D',aft306.CROSS,x]],
        grade='model · D plate · crossing inferred',width=round(aft306.BAND-aft306.LINING,3),
        spaces=['D085',alley],face='ps'[j]))

# Study 308. Assign a corridor separately from each unopened room bank.
import branches308
assert len(links)==1598
def reserve308(number,u,v,hand,r,kind,name):
    l,r=sorted((hand*t306,hand*r))
    add('D',u,v,l,r,kind,name+(' · port' if hand<0 else ' · starboard'))
    o=spaces[-1]
    assert o['id']==f'D{number:03}'
    o.pop('doors')
    o['grade']='D plate · end and reveal inferred' if kind=='R' else 'estimate · unentered accommodation'
    byid[o['id']]=o
    return o
for i,d in enumerate(branches308.BRANCHES):
    branch=reserve308(87+i,d.a,d.b,d.hand,d.lining,'R','Second-class side passage '+d.key[1:])
    alley='D049' if d.hand<0 else 'D050'
    framed=d.key.endswith('1')
    links.append(dict(kind='threshold' if framed else 'open edge',name=branch['name'],
        points=[['D',d.s,d.hand*t306]],
        grade='model · D plate · crossing mark · closure unresolved' if framed else
              'model · D plate · alignment to shell light inferred',
        width=round(d.b-d.a-2*branches308.WALL,3),spaces=[branch['id'],alley],face='p' if d.hand>0 else 's'))
for j,hand in enumerate([-1,1]):
    one,two,three=[d for d in branches308.BRANCHES if d.hand==hand]
    reserve308(93+j,start306,one.a,hand,14,'C','Second-class rooms by No. 4 hatch')
    bank=f'D0{51+j}'
    # D051/2 keep the original middle-branch review. Transfer the hatch
    # association to the newly separate forwardmost bank at station 176.89.
    o=byid[bank]
    add('D',one.b,two.a,*o['box'][2:],'C',o['name'])
    fitted=spaces.pop()
    o.update(box=fitted['box'],strip=fitted['strip'],grade='estimate · unentered accommodation',
             name='Second-class rooms between side passages 1 and 2'+(' · port' if hand<0 else ' · starboard'))
    hatch=links[123+j]
    assert hatch['name']=='No. 4'
    hatch['spaces'][hatch['spaces'].index(bank)]=f'D0{93+j}'
    links[819+j].update(kind='review',grade='former cabin-bank reservation · entrance unresolved',
                        name='Second-class room access unresolved')
for j,hand in enumerate([-1,1]):
    _,two,three=[d for d in branches308.BRANCHES if d.hand==hand]
    room=reserve308(95+j,two.b,three.a,hand,14,'C','Second-class rooms between side passages 2 and 3')
    links.append(dict(kind='review',name='Second-class room access unresolved',
        points=[['D',191.98,hand*t306]],grade='review position only · inferred',width=None,
        spaces=[room['id'],f'D0{49+j}'],face='sp'[j]))
for j,hand in enumerate([-1,1]):
    three=next(d for d in branches308.BRANCHES if d.hand==hand and d.key.endswith('3'))
    room=reserve308(97+j,three.b,end306,hand,14,'C','After rooms and baths · limit unresolved')
    links.append(dict(kind='review',name='After bath and room access unresolved',
        points=[['D',three.b,hand*6.4]],grade='review position only · inferred',width=None,
        spaces=[room['id'],f'D0{91+j}'],face='f'))

# Love 006. Cut the actual bath rectangles out of the reservations so
# a route to the lavatory cannot stand in for a route into the casing.
import sanitary316 as san
fit282(65,(15.24,21.42,i299,3.32),(21.42,san.FORE,i299,j299),
       (san.FORE,a299,3.02,j299),deck='D',name='Forward inboard rooms and stair return · reserve')
fit282(11,(san.AFT,48,i299,j299),(b299,san.AFT,i299,-3.04),
       deck='D',name='Forward inboard rooms, uptake and fan reserve')
for ident in ['D065','D011']:
    byid[ident]['grade']='Love 006 · reserve · divisions unresolved'
for label,a,b,l,r,x,s,hand,into in san.rooms():
    add('D',a,b,l,r,'S',label)
    o=spaces[-1]
    o.pop('doors')
    o['grade']='Love 006 · printed use · geometry inferred'
    byid[o['id']]=o
    assert {item['id'] for item in locate('D',s,x)}=={o['id'],'D084'}
    links.append(dict(kind='door',name=label,points=[['D',s,x]],width=san.WIDTH,
             grade='model · Love 006 · width and swing inferred',spaces=[o['id'],'D084'],
             face='a' if into<0 else 'f'))
add('D',b299,san.AFT,3.02,j299,'C','Inboard starboard accommodation beside lavatory · reserve')
o=spaces[-1]
assert o['id']=='D104'
o.pop('doors')
o['grade']='Love 006 · cabin boundary unresolved'
byid[o['id']]=o

# 320. Preserve the original forwardmost bands and split at each side lane.
import branches320 as f320
for side320,k320 in enumerate((-1,1)):
    label='port' if k320<0 else 'starboard'
    group=[row for row in f320.lanes() if row[1]==k320]
    room=byid['D009' if k320<0 else 'D010']
    last=group[-1][-2]
    room['box'][1]=last
    l,r=room['box'][2:]
    room['strip']=[row for row in room['strip'] if row[0]<last]
    w=boundary('D',last)
    room['strip'].append([last,max(-w,l),min(w,r),round(floor('D',last),4)])
    room['name']='First-class rooms forward of side passages · '+label
    alley='D007' if k320<0 else 'D008'
    for j,(key,hand,entry,end,s,a,b) in enumerate(group):
        add('D',a,b,*sorted((entry,end)),'R','First-class side passage '+key[1:]+' · '+label)
        branch=spaces[-1]
        branch.pop('doors')
        branch['grade']='Love 006 · position fitted to shell · closure unknown'
        byid[branch['id']]=branch
        links.append(dict(kind='open edge',name=branch['name'],points=[['D',s,entry]],
                grade='model · Love 006 · width and treatment inferred',
                spaces=[branch['id'],alley],face='s' if k320<0 else 'p',width=round(b-a-2*f320.W,3)))
        add('D',b,48 if j==0 else group[j-1][-2],l,r,'C',
            'First-class rooms aft of side passage '+key[1:]+' · '+label)
        bank=spaces[-1]
        bank.pop('doors')
        bank['grade']='Love 006 · cabin divisions unresolved'
        byid[bank['id']]=bank
        if j==2:
            marker=links[812+side320]
            assert b<marker['points'][0][1]<bank['box'][1]
            marker.update(kind='review',spaces=[bank['id'],alley],name='Former cabin access · no alley door',
                          grade='study 320 · verify via the side passage')

# Record the 24 printed entries against the two sides of each passage.
# Chart 331 assigns these same IDs to the fitted cabin entrances below.
with (out/'d291.csv').open() as source320:
    rows320=list(csv.DictReader(source320))
for key,k,entry,end,s,a,b in f320.lanes():
    mark=next(r for r in rows320 if r['ref']=='branch-'+key)
    for face,t,col in [('a',a,'box_fore_u'),('f',b,'box_aft_u')]:
        names=[r for r in rows320 if r['side']==key[0] and r['group'].startswith('tandem')
               and abs(int(r['entry_u'])-int(mark[col]))<=6]
        assert len(names)==2
        for row in names:
            x=round((float(row['entry_v'])-2015)/(60.4 if k<0 else 60.66),4)
            adjacent=locate('D',t,x)
            assert len(adjacent)==2 and {o['kind'] for o in adjacent}=={'C','R'}
            links.append(dict(kind='review',name=row['ref']+' · entry on printed plan',
                 points=[['D',t,x]],grade='Love 006 · transverse fit estimated · unbuilt',
                 width=None,spaces=[o['id'] for o in adjacent],face=face))
links.append(dict(kind='review',name='Unresolved return beside D-43',
                  points=[['D',b299,j299-.9]],grade='reserve boundary only · access unknown',
                  width=None,spaces=['D104','D084'],face='f'))

# Study 326. D011 retains the central uptake, with the two unbuilt bath returns.
import rooms326
portEnd=max(b for _,k,_,_,a,b,s in rooms326.ROOMS if k<0)
stbdEnd=max(b for _,k,_,_,a,b,s in rooms326.ROOMS if k>0)
fit282(11,(san.AFT,48,-3.04,3.02),(portEnd,48,i299,-3.04),(stbdEnd,48,3.02,j299),
       name='Uptake, fan and aft bath reservations',deck='D')
byid['D011']['grade']='Love 006 · internal divisions unresolved'
fit282(104,(b299,min(a for _,k,_,_,a,b,s in rooms326.ROOMS if k>0),3.02,j299),
       name='Starboard return forward of D-43 · reserve',deck='D')
byid['D104']['grade']='Love 006 · limits uncertain'
for name,k,wall,back,a,b,s in rooms326.ROOMS:
    add('D',a,b,*sorted((wall,back)),'C',name)
    o=spaces[-1]
    o.pop('doors')
    byid[o['id']]=o
    o['grade']='Love 006 · fitted bedroom · geometry inferred'
    alley='D007' if k<0 else 'D008'
    assert {item['id'] for item in locate('D',s,wall)}=={o['id'],alley}
    links.append(dict(kind='door',name=name,points=[['D',s,wall]],grade='model · Love 006 · width and hinge inferred',
                      width=rooms326.WIDTH,spaces=[o['id'],alley],face='p' if k<0 else 's'))
    if name=='D-46':
        links[1055].update(name='Former bath point within D-46 · closed',spaces=[o['id'],alley],
                           kind='review',grade='old reservation · use the printed bedroom entrance')
links.append(dict(kind='review',name='Uptake and after bath divisions',points=[['D',46.47,i299]],
                  grade='Love 006 · unresolved',width=None,spaces=['D011','D007'],face='p'))
# Study 322. Keep the F031 casing. The cooling-room narrowing at the
# casing is provisional. The service trunk is a reservation only.
wing322=q['turkish']
line322=q['passage']['bathUpperF']
left322,right322=wing322['lane']
wall322=wing322['lining']
elec322,service322,part322,rear322=wing322['breaks']
casing322,dress322=wing322['casing'],wing322['dress']
fit282(33,(line322,casing322,1.55,wall322),deck='F')
fit282(34,(dress322,rear322,6,7.15),name='Turkish bath dressing recess',deck='F')
fit282(35,(line322,casing322,wall322,left322),(casing322,dress322,6,left322),(dress322,rear322,7.15,left322),deck='F')
fit282(36,(service322,part322,right322,14),name='Forward shampoo room',deck='F')
fit282(37,(rear322,70.52,6,14),deck='F')
for n322 in range(33,38):
    space322=byid[f'F{n322:03}']
    space322['grade']='F plan · fitted · partitions inferred'
    for sample322 in space322['strip']:
        sample322[2]=min(sample322[2],round(boundary('F',sample322[0]),4))
for n322,a322,b322,l322,r322,k322,name322 in [
        (80,line322,rear322,left322,right322,'R','Bath side passage'),
        (81,line322,elec322,right322,14,'P','Electric bath'),
        (82,elec322,service322,right322,14,'V','Service trunk by the electric bath'),
        (83,part322,rear322,right322,14,'P','Aft shampoo room')]:
    add('F',a322,b322,l322,r322,k322,name322)
    o322=spaces[-1]
    assert o322['id']==f'F{n322:03}'
    o322.pop('doors')
    o322['grade']='F plan · fitted · equipment and access inferred'
    byid[o322['id']]=o322
assert len(rest322)==8
for row322,(i322,l322,r322) in zip(rest322[:-1],[
        (727,33,35),(None,35,80),(None,80,81),(731,80,36),
        (728,80,83),(729,80,37),(730,37,38)]):
    _,x322,s322,w322,label322,*along322=row322
    ids322=[f'F{k:03}' for k in (l322,r322)]
    assert {o['id'] for o in locate('F',s322,x322)}==set(ids322),ids322
    link322=dict(kind='threshold' if label322 else 'open edge',name=label322 or 'Bath opening',
                grade='model · F layout · opening and closure inferred',width=w322,
                points=[['F',s322,x322]],spaces=ids322,face='s' if along322 else 'a')
    if i322:links[i322-1]=link322
    else:links.append(link322)
links.append(dict(kind='open edge',name='Dressing recess',width=1.15,
                  grade='model · F layout · entry inferred',points=[['F',63.34,7.15]],
                  spaces=['F034','F035'],face='s'))
links[996]['spaces']=['F082']
links[997]['spaces']=['F037']
# Study 327. Transfer the former port crossing after F080 is registered.
outer327,=[d for d in nav['leaves'] if d.get('gate327')=='X153']
assert links[152]['name']=='F bulkhead' and abs(outer327['x']-q['passage']['bathPassage'][1])<.001
links[152].update(points=[['F',line322,q['passage']['bathPassage'][1],'Bath']],
                  width=round(outer327['w'],4),spaces=['F023','F080'],
                  grade='model · starboard pair documented · outer slide, sill datum and gear fit inferred')
# Study 325. Preserve the established IDs while splitting the old tank
# and gallery reservation. Keep suggested engine escape markers unwalkable.
import pantry325 as pantry
def reserve325(i,a,b,l,r,name):
    o=byid['A%03d'%i]
    add('A',a,b,l,r,o['kind'],name)
    fitted=spaces.pop()
    o.update(box=fitted['box'],strip=fitted['strip'],name=name,grade='14b · boundaries fitted')
out325=pantry.OUTER
start325=pantry.BAR_END
end325=pantry.TANK_END
reserve325(13,105.9,start325,5.35,13.32,byid['A013']['name'])
reserve325(15,start325,120,out325,13.32,'First-class promenade 111.5 · starboard')
reserve325(17,120,129,out325,13.32,byid['A017']['name'])
reserve325(51,105.9,start325,3.15,5.35,'Lounge bar lobby')
reserve325(54,start325,120,3.15,out325,'Lounge deck pantry')
reserve325(57,end325,129,3.15,out325,'Aft cloakroom')
assert set(links[930]['spaces'])=={'A013','A015'}
links[930].update(points=[['A',start325,11.55]],name=byid['A015']['name'])
for i in (185,186):
    assert 'A057' in links[i]['spaces']
    links[i].update(kind='review',grade='unconfirmed · projected landing conflicts with cloakroom on 14b')
assert set(links[1035]['spaces'])=={'A054','A053'}
links[1035].update(kind='open edge',name='Stewards’ return to lounge deck pantry',
    points=[['A',q['stewards'][3]+.5,3.15]],width=q['stewards'][6]+.14+q['serviceReturn'][0],
    grade='14b · open return · width fitted')
add('A',120,end325,3.15,out325,'S','Tank room')
tank325=spaces[-1]
assert tank325['id']=='A077'
byid['A077']=tank325
tank325.update(grade='14b · boundaries fitted · no entrance traced')
for (deck,s,x,w,name,axis),rooms in zip(nav['pantry325'],[['A054','A015'],['A057','A017']]):
    assert name==byid[rooms[0]]['name']
    links.append(dict(kind='door',name=name,points=[[deck,s,x]],grade='14b · clear width and hand fitted',
                      width=w,spaces=rooms,face='s'))
links.append(dict(kind='review',name='Tank room entrance unresolved',points=[['A',(120+end325)/2,out325]],
                  grade='review position only · no door traced on 14b',width=None,spaces=['A077'],face='s'))

# Study 329. End both alley reservations at D's exact model station.
# Centimetre rounding put the door 3.6 mm outside F011.
for key329,index329 in [('F007',-1),('F011',0)]:
    room329=byid[key329]
    assert room329['strip'][index329][0]==22.18
    room329['box'][1 if index329 else 0]=LIMITS['D']
    room329['strip'][index329][0]=LIMITS['D']
    room329['strip'][index329][3]=round(floor('F',LIMITS['D']),4)
# Study 333. Short inboard return to D beside the racquet court.
# The aft landing already opens on F079, the cross passage.
alley333=byid['F007']
alley333['returnBox']=[19.80,LIMITS['D'],-3.65,-3.165]
alley333['grade']='D slide · alley return fitted'
gate329=links[148]
assert gate329['name']=='D bulkhead'
gate329['spaces']=[o['id'] for o in locate(*gate329['points'][0][:3])]
assert gate329['spaces']==['F007','F011']
for i,v in enumerate(links,1):v['id']='X%03d'%i
import casing328
casing328.register(q,nav,spaces,byid,links,add)
import tandem_chart331
tandem_chart331.register(nav,byid,spaces,links,add)
racquets346['points']=points346
import notch_chart346
notch_chart346.register(byid,links,spaces,add,fit282)
# Study 300. Reuse the two projected service IDs without renumbering the ship.
for i,name in [(192,'Linen service'),(320,'Galley staff')]:
    item=links[i-1]
    assert item['id']=='X%d'%i and item['kind']=='proposed'
    _,lo,hi,x,f,e,w=next(row for row in nav['stairs'] if row[0]==name)
    item.update(kind='flight',name=name,points=[['F',f,x,lo],['E',e,x,hi]],width=w,
                grade='model · comparative plans · alignment and fit inferred')
# Study 295. Preserve the atlas boundary at the earlier recess
# reservation. Both sides are continuous open promenade on exhibit 14b.
strip295=next(o for o in spaces if o['id']=='A036')
assert strip295['name']=='Service recess'
strip295.update(kind='O',name='Port promenade beside No. 2 casing',grade='14b · outline fitted')
edge295=links[1033]
assert edge295['id']=='X1034' and edge295['kind']=='door' and edge295['name']=='Service recess'
edge295.update(kind='open edge',name='Port promenade beside No. 2 casing',
               grade='14b · continuous promenade · atlas boundary inferred',width=5.4)
# Study 348. Keep the old side markers available for review. At this
# exact station exhibit 14b shows two short branches with L ends.
# The passenger plan gives no passenger gangway through either one.
for i348,x348 in [(980,-13.24),(1014,13.24)]:
    former348=links[i348-1]
    assert former348['id']==f'X{i348}' and former348['kind']=='shell'
    assert former348['points']==[['C',57.1,x348]]
    former348.update(kind='review',name='Former gangway estimate · '+('port' if x348<0 else 'starboard'),
                     grade='review position only · 14b and White Star print show a branch end here')
# Study 351. The E reservation moved with the forward Grand. Keep this
# unverified projection for comparison only, never as a stair to F.
mark351=links[220]
assert mark351['id']=='X221' and mark351['kind']=='proposed'
assert mark351['spaces']==['E056','F030','F031']
assert mark351['points']==[['E',61.0092,-4],['F',61.0092,-4]]
assert [r['id'] for r in locate(*mark351['points'][0])]==['E055']
mark351.update(kind='review',spaces=['E055','F030','F031'],
               grade='review · upper projection falls inside Grand reserve · no passage established')
# Study 349. D055/056 include the passages beside the after landing.
# Reuse the two projected side doors. The rear centre has no proven opening.
for hand349,i349,side349 in [(-1,1064,'D055'),(1,1065,'D056')]:
    door349=links[i349-1]
    assert door349['id']==f'X{i349}' and door349['spaces']==[side349,'D057']
    leaf349,=[d for d in nav['leaves'] if d.get('study')==349 and d['x']*hand349>0]
    assert abs(leaf349['s']-208.58)<.001 and abs(leaf349['x']-4.40*hand349)<.001
    door349.update(name=leaf349['label'],points=[['D',208.58,4.40*hand349,'V']],
                   width=.86,grade='model · comparative D plan · swing and width inferred')
    links.append(dict(id='X%03d'%(len(links)+1),kind='open edge',
                      name=leaf349['label']+' · aft',spaces=[side349,'D058'],
                      points=[['D',209.32,5.10*hand349,'V']],width=1.30,
                      grade='comparative D plan · open passage · width inferred'))
centre349=links[1234]
assert centre349['id']=='X1235' and centre349['kind']=='proposed door'
centre349.update(name='After landing centre · unconfirmed',
                 grade='review · solid partition in model · use side doors')
import cross_chart353
cross_chart353.register(byid,spaces,links,add)
import trace363
trace363.register(byid,spaces,links,add)
import chart364, chart365
chart364.register(byid,spaces,links,add)
chart365.register(byid,spaces,links,add)
import chart367, chart368, chart369, chart370, chart374, chart372, chart378
for study in (chart367,chart368,chart369,chart370,chart374,chart372,chart378):
    study.register(byid,spaces,links,add)
# Study 377. The ends of the No. 2 casing split each room in the atlas.
# The saloon door pairs are at X352 and X355, between these open crossings.
for n,station,space in [(815,65.15,'D015'),(816,65.15,'D015'),(817,80.15,'D021'),(818,80.15,'D021')]:
    crossing=links[n-1]
    assert crossing['id']=='X'+str(n) and crossing['kind']=='door' and space in crossing['spaces']
    assert crossing['points']==[['D',station,-5 if n%2 else 5]]
    crossing.update(kind='open edge',grade='Study 377 · open room division at casing end · comparative plan')
# 390. X655 now serves the C landing. Preserve both survey areas of
# the continuous staff saloon, with an explicit internal crossing.
assert links[653]['id']=='X654' and set(links[653]['spaces'])=={'C023','C316'}
assert links[654]['id']=='X655' and set(links[654]['spaces'])=={'C038','C317'}
links.append(dict(id='X%03d'%(len(links)+1),kind='open edge',
                  name='Maids and valets saloon · forward end',spaces=['C317','C318'],
                  points=[['C',117.36,4.85]],width=4.23,
                  grade='14b · common saloon · furniture and clearances inferred'))
# 391 / 394. Maintain the registered door IDs as their lining changes.
for number,ids in [(608,{'C038','C282'}),(611,{'C044','C285'}),(656,{'C044','C318'})]:
    item=links[number-1]
    assert item['id']=='X'+str(number) and set(item['spaces'])==ids,item
links.append(dict(id='X%03d'%(len(links)+1),kind='open edge',
                  name='Port alley to pantry passage',spaces=['C022','C282'],
                  points=[['C',117.46,-7.03]],width=.96,
                  grade='14b · open mouth · fitted width'))
# Study 401. Fit after the original adjacency pass to keep all earlier
# link IDs. The racquets landing keeps its own wall and both flights.
leaf401,=[d for d in nav['leaves'] if d.get('study')==401]
s401,x401=round(leaf401['s'],4),round(leaf401['x'],4)
assert s401==byid['E010']['box'][1] and leaf401['level']=='E'
court401,alley401=byid['E088'],byid['E016']
assert court401['box'][3]==alley401['box'][2] and court401['returnBox'][2:] == [6.18,6.4]
courtGrade401=court401['grade']
court401.pop('returnBox')
fit282(88,court401['box'],deck='E')
court401['grade']=courtGrade401
fit282(16,(s401,*alley401['box'][1:]),deck='E')
alley401['grade']='Inquiry · comparative E passage · offsets inferred'
links.append(dict(id='X%03d'%(len(links)+1),kind='door',
                  name=leaf401['label'],spaces=['E010','E016'],
                  points=[['E',s401,x401,'E']],width=round(leaf401['w']+.035,4),
                  grade='Inquiry · E plan doorway · centre and swing inferred'))
# Study 405. The centre reaches No. 3 hatch before the stairs.
# Keep the two earlier gangway shell points separate from the lining.
fore405=round(q['hatchStations'][2]+6*.3048,4)
for i405 in (8,9):
    room405=byid[f'E{i405:03}']
    _,_,l405,r405=room405['box']
    fit282(i405,(5,fore405,l405,r405),
           (fore405,12.96,l405,-3.81) if i405==8 else (fore405,12.96,3.81,r405),deck='E')
    room405['grade']='Inquiry · lavatory limits around bunker hatch inferred'
fit282(10,(12.96,15.70,-14,14),(fore405,12.96,-3.81,3.81),deck='E')
byid['E010']['grade']='Inquiry · central and side widths · stair returns inferred'
for i405 in (981,1015):
    port405=links[i405-1]
    assert port405['id']==f'X{i405}' and port405['spaces']==['E010'] and port405['kind']=='shell'
    port405.update(width=q['passage']['gangway'][1],
                   grade='Inquiry · closed gangway · centre and fittings inferred')
# Study 407. Non-overlapping primary rectangles for survey sampling.
# The two strips extend to opposite sides of the same oblique wall.
def fit_bath(key407,number407,owner407,label407):
    rows407=nav['bathStrips407'][label407]
    first407,last407=rows407[0],rows407[-1]
    if label407 in (bath407.B89,bath407.B83,bath407.B79):last407=rows407[1]
    if label407 in (bath407.B91,bath407.B85,bath407.B81):first407=rows407[1]
    box407=[first407[0],last407[0],first407[1],last407[2]]
    if label407 in extra407:
        assert key407 not in byid and len(links)+1==number407
        add('C',*box407,'S',label407)
        byid[key407]=spaces[-1]
        spaces[-1]['id']=key407
        spaces[-1].pop('doors')
        links.append(dict(id='X'+str(number407),name=label407,kind='threshold',grade='model · 14b · inferred'))
    room407=byid[key407]
    item407=links[number407-1]
    assert room407['name']==item407['name']==label407
    room407.update(box=box407,strip=[[s,l,r,round(floor('C',s),4)] for s,l,r in rows407],
                   grade='14b · WC doorway inferred' if 'WC' in label407 else '14b · private bath · diagonal fitted')
    gate407,=[d for d in nav['roomDoors'] if d[4]==label407]
    item407.update(points=[gate407[:3]],width=gate407[3],spaces=[owner407,key407])
for key407,number407,owner407,label407 in (
        ('C255',569,'C256',bath407.WC89),('C256',570,'C254',bath407.B89),
        ('C373',1745,'C257',bath407.B91),('C374',1746,'C373',bath407.WC91)):
    fit_bath(key407,number407,owner407,label407)
# Study 410. Append after the baths, without changing earlier X numbers.
k410,s410,x410,w410,label410,axis410=nav['link410']
assert byid['C253']['box'][1]==s410==byid['C254']['box'][0]
links.append(dict(id='X1747',kind='door',name=label410,spaces=['C253','C254'],
                  points=[[k410,s410,x410,k410]],width=w410,
                  grade='14b · private interconnection · centre and width fitted'))
# Study 409. The comparative drawing separates a small room from
# the lavatory. Keep the washroom approach open beside the stair bank.
k409,a409,b409,l409,r409,name409=nav['lowerRooms'][318]
assert k409=='E' and name409=='E Deck · Starboard gangway compartment'
fit282(9,(5,fore405,0,l409),(5,a409,l409,14),(fore405,12.96,3.81,l409),deck='E')
byid['E009']['grade']='Inquiry · E sheet · stair and lavatory boundaries inferred'
add('E',a409,b409,l409,r409,'S','Starboard gangway compartment · use unknown')
assert spaces[-1]['id']=='E089'
byid['E089']=spaces[-1]
byid['E089']['grade']='Comparative E · opening shown · position inferred · function unknown'
leaf409,=[d for d in nav['leaves'] if d['label']==name409]
assert abs(leaf409['s']-b409)<.001 and links[826]['id']=='X827'
links[826].update(name=name409,spaces=['E010','E089'],points=[['E',b409,round(leaf409['x'],4),'E']],
                  width=round(leaf409['w']+.035,4),
                  grade='Comparative E · starboard doorway · position and swing inferred')
assert len(links)==1747
links.append(dict(id='X1748',kind='open edge',name='Aisle beside forward starboard stairs',
                  spaces=['E009','E010'],points=[['E',12.96,4.43,'E']],width=None,
                  grade='Model · existing washroom approach · boundary inferred'))
# Study 411. Starboard lining continuous through the after landing.
for key411,edge411,v411 in [('C044',3,8.33),('C249',1,bath407.F),('C252',2,8.33)]:
    room411=byid[key411]
    room411['box'][edge411]=v411
    if edge411==1:
        room411['strip'][-1][0]=v411
    else:
        for row411 in room411['strip']:row411[edge411-1]=v411
    room411['grade']='14b · starboard lining and entries fitted'
for num411,key411 in [(566,'C249'),(588,'C252')]:
    gate411,=[d for d in nav['roomDoors'] if d[4]==byid[key411]['name']]
    links[num411-1].update(points=[gate411[:3]],width=gate411[3],spaces=['C044',key411])
k411,s411,x411,w411,label411,_=nav['link411']
assert len(links)==1748
links.append(dict(id='X1749',kind='door',name=label411,spaces=['C252','C253'],
                  points=[[k411,s411,x411,k411]],width=w411,
                  grade='14b · private interconnection · centre and width fitted'))
fit_bath('C250',586,'C251',bath407.WC83)
fit_bath('C251',587,'C249',bath407.B83)
fit_bath('C375',1750,'C252',bath407.B85)
fit_bath('C376',1751,'C375',bath407.WC85)
# Study 413. E-1 through E-4. Keep the old gangway estimate for review.
assert len(links)==1751
centre413,front413,back413,jog413=nav['eBranch413']
# 427. E042 was an unnumbered forward reservation. Preserve its ID at
# the second branch. E043 becomes the third branch in study 438 below.
centre427,front427,back427=nav['eBranch428']
fit282(42,(front427,back427,7.52,nav['lowerRooms'][128][4]),name='E-5 to E-8 branch',deck='E')
byid['E042'].update(kind='R',grade='White Star 004 · width and axis inferred')
link413=links[1067]
assert link413['id']=='X1068'
link413.update(kind='review',name='Former gangway to forward cabin estimate',spaces=['E010','E092'],
               grade='White Star 004 and comparative E · solid end wall')
add('E',front413,back413,7.52,nav['lowerRooms'][320][4],'R','E-1 to E-4 branch')
byid['E090']=spaces[-1]
assert byid['E090']['id']=='E090'
byid['E090']['grade']='White Star 004 · width and axis inferred'
links.append(dict(id='X1752',kind='open edge',name='E-1 to E-4 branch mouth',spaces=['E016','E090'],
                  points=[['E',centre413,7.52,'E']],width=round(back413-front413-.074,4),
                  grade='White Star 004 · estimated width'))
def cabin427(n):
    # The lower-room record holds the main survey rectangle. The atlas
    # also traces the diagonal and the short return to the sidelight.
    k,a,b,l,r,label=nav['lowerRooms'][318+n if n<5 else 122+n]
    assert k=='E' and label==f'E Deck · E-{n}'
    add('E',a,b,l,r,'C',f'E-{n}')
    room=spaces[-1]
    key=room['id']
    assert key==f'E{90+n:03}'
    byid[key]=room
    room['grade']='White Star 004 · numbered cabin · boundaries and door swing inferred'
    if n>=3:
        start,end,outer=nav['eReturns428'][(n-3)//2]
        sign=1 if end>start else -1
        first,last=(a,b) if sign>0 else (b,a)
        steps=[(first,9.62),(start,9.62),(end,10.00)]
        if n%2:
            steps.extend([(round(end+sign*.0001,4),outer),(last,outer)])
            room['returnBox']=[min(end,last),max(end,last),r,outer]
        else:assert end==last
        room['strip']=[[s,l if n%2 else x,x if n%2 else r,round(floor('E',s),4)]
                       for s,x in sorted(steps)]
    leaf,=[d for d in nav['leaves'] if d['label']==label]
    num=(1752 if n<5 else 1758)+n
    assert len(links)+1==num
    links.append(dict(id=f'X{num}',kind='door',name=label,spaces=['E090' if n<5 else 'E042',key],
                      points=[['E',round(leaf['s'],4),round(leaf['x'],4),'E']],width=round(leaf['w']+.035,4),
                      grade='White Star 004 · doorway position and hand fitted'))
for n413 in range(1,5):cabin427(n413)
links.append(dict(id='X1757',kind='open edge',name='E-5 to E-8 branch mouth',spaces=['E016','E042'],
                  points=[['E',centre427,7.52,'E']],width=round(back427-front427-.074,4),
                  grade='White Star 004 · estimated width'))
# Study 415. A second door between the two outer rooms, hinged inboard.
k415,s415,x415,w415,label415,_=nav['link415']
assert len(links)==1757 and byid['C248']['box'][1]==s415==byid['C249']['box'][0]
links.append(dict(id='X1758',kind='door',name=label415,spaces=['C248','C249'],
                  points=[[k415,s415,x415,k415]],width=w415,
                  grade='14b · private interconnection · centre and width fitted'))
# Study 419. Move the alley doors aft and connect each bath from its cabin.
for num419,key419 in [(561,'C244'),(562,'C245')]:
    gate419,=[d for d in nav['roomDoors'] if d[4]==byid[key419]['name']]
    links[num419-1].update(points=[gate419[:3]],width=gate419[3],spaces=['C023',key419])
fit_bath('C246',563,'C247',bath407.WC79)
fit_bath('C247',564,'C245',bath407.B79)
fit_bath('C377',1759,'C248',bath407.B81)
fit_bath('C378',1760,'C377',bath407.WC81)
k419,s419,x419,w419,label419,_=nav['link419']
assert len(links)==1760 and byid['C244']['box'][1]==s419==byid['C245']['box'][0]
links.append(dict(id='X1761',kind='door',name=label419,spaces=['C244','C245'],
                  points=[[k419,s419,x419,k419]],width=w419,
                  grade='14b · private interconnection · centre and width fitted'))
# Study 423. The WC is narrower, the lobby follows its inboard step.
for n423,c423,xid423 in [(64,179,525),(68,186,527),(80,193,529),(57,217,574),
                         (61,224,576),(67,232,578),(73,240,580)]:
    wc423,bath423,lobby423=baths423.PAIRS[n423]
    a,t,b,_=baths423.BANKS[n423]
    hall423=byid['C'+str(c423)]
    assert hall423['name']==lobby423
    hall423.update(returnBox=nav['bathSteps423'][lobby423],strip=[])
    for s in (a,round(t-.0001,4),t,b):
        l,r=sorted([(1 if n423%2 else -1)*v for v in
                    (10.10,11.92 if (s<t)!=(n423==67) else 11.18)])
        hall423['strip'].append([s,l,r,round(floor('C',s),4)])
    for off423,label423 in enumerate((wc423,bath423)):
        room423=byid['C'+str(c423+1+off423)]
        item423=links[xid423+off423-1]
        assert room423['name']==item423['name']==label423
        u,v,l,r=baths423.ROOMS[label423]
        room423.update(box=[u,v,l,r],strip=[[s,l,r,round(floor('C',s),4)] for s in (u,v)],
                       grade='14b · bath and WC arrangement · divider and gates fitted')
        gate423,=[d for d in nav['roomDoors'] if d[4]==label423]
        item423.update(points=[gate423[:3]],width=gate423[3],spaces=[hall423['id'],room423['id']],
                       grade='14b · inferred lobby threshold')
k423,s423,x423,w423,label423,_=nav['link423']
assert len(links)==1761 and byid['C243']['box'][1]==s423==byid['C244']['box'][0]
links.append(dict(id='X1762',kind='door',name=label423,spaces=['C243','C244'],
                  points=[[k423,s423,x423,k423]],width=w423,
                  grade='14b · private interconnection · centre and width fitted'))
for n427 in range(5,9):cabin427(n427)
# Study 431. Retain all three direct entrances alongside the private links.
assert len(nav['links431'])==2 and len(links)==1766
for i431,(k,s,x,w,label,axis) in enumerate(nav['links431']):
    fore,after='C'+str(235+i431),'C'+str(236+i431)
    assert axis=='s' and byid[fore]['box'][1]==s==byid[after]['box'][0]
    links.append(dict(id=f'X{1767+i431}',kind='door',name=label,spaces=[fore,after],
                      points=[[k,s,x,k]],width=w,
                      grade='14b · private interconnection · centre and width fitted'))
import chart438
chart438.register(nav,byid,links,spaces,add,fit282,floor)
import chart448
chart448.register(nav,byid,links,spaces,add,fit282)
import chart452
chart452.register(nav,byid,links,spaces,add,fit282)
import chart456
chart456.register(nav,byid,links,spaces,add,fit282)
import chart460,chart462
chart460.register(nav,byid,links,spaces,add,fit282)
chart462.register(nav,byid,links,spaces,add,fit282)
import chart464
chart464.register(nav,byid,links,spaces,add,fit282)
import chart468
chart468.register(nav,byid,links,spaces,add,fit282)
import chart472
chart472.register(nav,byid,links,spaces,add,fit282)
import chart476
chart476.register(nav,byid,links,spaces,add,fit282)
import chart480
chart480.register(nav,byid,links,spaces,add,fit282)
import chart484
chart484.register(nav,byid,links,spaces,add,fit282)
import chart488
chart488.register(nav,byid,links,spaces,add,fit282)
import chart492
chart492.register(nav,byid,links,spaces,add,fit282)
# Study 500. Port second-class passage, separate from the orlop door.
assert links[174]['id']=='X175' and links[174]['name']=='N bulkhead'
links[174].update(spaces=['F059','F064'],points=[['F',177.6244,-3.7338,'l']],width=.9144,
                  grade='Inquiry · single lateral door · port offset and size secondary · parking fitted')
# 504. The casing ends forward of the stair, with a single gate on port.
assert links[169]['id']=='X170' and links[169]['name']=='M bulkhead'
fit282(57,[141.0484,156.46,-6,6],deck='F')
byid['F057']['grade']='Comparative F · casing step fitted'
add('F',156.46,157.82,-6,6,'P','Locker passage ahead of M')
cross=spaces[-1]
assert cross['id']=='F106'
byid['F106']=cross
# The stair intervenes between the two returns. Keep the plot strip rectangular.
cross.update(returnBox=[157.82,158.422,-6,-3.01],aftBox=[157.82,158.422,3.01,6])
cross['grade']='Comparative F · passage and lockers · projection fitted'
links[169].update(spaces=['F106','F059'],points=[['F',158.422,-3.6957,'l']],width=.9144,
                  grade='Inquiry · single lateral door · port offset and size secondary · parking fitted')
for code,bank,x in [('X1851','F056',-6),('X1852','F058',6)]:
    links.append(dict(id=code,kind='open edge',name='Locker passage to '+byid[bank]['name'],
                      spaces=['F106',bank],points=[['F',157.39,x,'l']],width=.85,grade=cross['grade']))
# Study 512. Keep L's machinery door independent of these two openings.
for number,room,width in [(167,'E013',1.3716),(168,'E019',.9144)]:
    gate=links[number-1]
    assert gate['id']==f'X{number}' and gate['name']=='L bulkhead' and gate['spaces']==[room]
    gate.update(width=width,grade='Inquiry · two doors · widths secondary · E passage centres and parking inferred')
# Study 508. Match the two service returns to the saloon seam.
for hand,number,saloon,approach,room in [(-1,161,45,49,48),(1,162,46,51,52)]:
    def side508(a,b,l,r):
        return [a,b,*sorted((hand*l,hand*r))]
    fit282(room,side508(110.453,120.0172,5.24,14),side508(109.74,110.453,7.507,14),deck='F')
    fit282(approach,side508(109.74,120.0172,3,5.24),side508(109.74,110.453,5.24,7.507),deck='F')
    for identifier in (room,approach):
        byid[f'F{identifier:03}']['grade']='Comparative F · fitted service return and casing width'
    gate=links[number-1]
    assert gate['id']==f'X{number}' and gate['name']=='J bulkhead'
    gate.update(spaces=[f'F{saloon:03}',f'F{approach:03}'],points=[['F',109.74,hand*6.91,'m']],
                width=.9144,grade='Inquiry · paired lateral doors · size secondary · position fitted to passage')
for code,s,which in [('X1853',110.92,'forward'),('X1854',114.02,'aft')]:
    links.append(dict(id=code,kind='door',name='Third-class galley · '+which,spaces=['F051','F052'],
                      points=[['F',s,5.24,'m']],width=.86,grade='Comparative F · galley side doors · swings inferred'))
# Keep the historic handling and hatch proposals distinct from the fitted flight.
flight516,=[row for row in nav['stairs'] if row[0]=='Provisions orlop']
_,low516,high516,x516,a516,b516,w516=flight516
links.append(dict(id='X1855',kind='flight',name='Provisions orlop',spaces=['Orlop022','G046'],
                  points=[['Orlop',a516,x516,low516],['G',b516,x516,high516]],width=w516,
                  grade='model · 1911 Plate V · descent offset and slope inferred'))
# Keep the old seed through adjacency generation. The preliminary x=4
# lay exactly on the specie-room division and cannot justify an entry there.
mail518=links[181]
assert mail518['id']=='X182' and mail518['name']=='Mail handling'
flight518,=[row for row in nav['stairs'] if row[0]=='Mail handling']
_,low518,high518,x518,a518,b518,w518=flight518
mail518.update(kind='flight',spaces=['G014','Orlop007'],
               points=[['G',b518,x518,high518],['Orlop',a518,x518,low518]],
               width=w518,grade='Boxhall 15374–76 · Plate V comparison · hand and dimensions inferred')
# The fitted passage skirts the dynamo within N. The second door divides
# the same starboard reservation and does not extend through bulkhead N.
gates519=[d for d in nav['leaves'] if d.get('gate519')]
assert len(gates519)==2 and len(links)==1855
for leaf,rooms519 in zip(gates519,[['Orlop022','Orlop024'],['Orlop024']]):
    links.append(dict(id=f'X{len(links)+1}',kind='door',name=leaf['label'],spaces=rooms519,
                      points=[['Orlop',leaf['s'],leaf['x'],'AftStore']],width=leaf['w'],
                      grade='1911 Plate V · store crossing · fit and swings inferred'))
# The starboard vestibule is outside the dynamo. Mark the fitted return
# on the map without widening every port store or changing its lookup box.
port520=byid['Orlop022']
dynamo520=byid['Orlop023']
n520=LIMITS['N']
end520=176.22
dynamo520['strip']=[r for r in dynamo520['strip'] if r[0]<end520]+[[end520,-4,4,-16]]
dynamo520['box'][1]=end520
port520['strip']=[r for r in port520['strip'] if r[0]<end520]+[
    [s,-round(boundary('Orlop',s),4),right,-16]
    for s,right in ((end520,-4),(end520+.001,4),(n520,4))]
port520['grade']='Plate V · passage aft of dynamo · fitted outline'
dynamo520['grade']='Plate V · generator casing · aft limit fitted'
door520=links[173]
assert door520['id']=='X174' and door520['name']=='N bulkhead'
door520.update(spaces=['Orlop022','Orlop025'],points=[['Orlop',n520,-1.2192,'AftStore']],
               width=.9144,grade='Inquiry · N refrigerator door · secondary dimensions · hand and pocket fitted')
# Preserve both D closures and the independent side pockets. The ordinary
# reserve doors from No. 3 open to the protected box described by Wilding.
for leaf in sorted((o for o in nav['leaves'] if o.get('gate521')),key=lambda o:o['x']):
    assert leaf['gate521']==f'X{len(links)+1}'
    links.append(dict(id=leaf['gate521'],name=leaf['label'],kind='door',width=leaf['w'],
                      spaces=['Hold004','Hold005'],points=[['Hold',leaf['s'],leaf['x'],'Pipe']],
                      grade='Wilding Exhibit 4-a · reserve coal doors · size and swings fitted'))
assert len(links)==1859
# Preserve the separate uncertain X292 approach to the specie room.
flight529,=[row for row in nav['stairs'] if row[0]=='Baggage handling']
_,lo529,hi529,s529,toe529,head529,w529,axis529=flight529
assert axis529=='x' and (lo529,hi529)==('Baggage','g')
links.append(dict(id='X1860',kind='flight',name='Baggage handling',spaces=['G007','Orlop004'],
                  points=[['G',s529,head529,hi529],['Orlop',s529,toe529,lo529]],width=w529,
                  grade='British report · port baggage stair · course and position fitted'))
# 585. The tank occupies the head of the cargo envelope on both
# sides of the sealed crew passage. Preserve the X123 weather datum
# and the unregistered intermediate projections for separate research.
cargo585=byid['Hold004']
_,_,end585,_,w585,h585,front585,back585,*_=q['cargo37'][2]
axis585=round((front585+back585)/2,4)
assert LIMITS['C']<end585<front585<back585<13.42
cargo585['tank585']=dict(name='Fresh water tank aft of C',walkable=False,
                         stations=[LIMITS['C'],end585],levels=[q['levels']['Cargo'],round(q['levels']['Cargo']+h585,4)],
                         passageHalfWidth=w585,passageCrown=round(q['levels']['Pipe']+q['crew37']['height']+.07,4))
cargo585['grade']='Plate V · C tank, passage and reserve coal · limits fitted'
for id585 in (123,129,333):
    marker=links[id585-1]
    assert marker['id']==f'X{id585}'
    for p585 in marker['points']:
        if p585[0] in ('Orlop','Hold'):p585[1]=axis585
    marker['grade']={123:'Weather mouth · intermediate stations inferred · Orlop fitted separately',
                     129:'Plate V · lower cover fitted · no transfer',
                     333:'Proposed · separate projections · no ladder documented'}[id585]
# The overlapping mail functions have no drawn partition. Keep the two
# IDs for research. The 4.02 m split marks the fitted inspection edge.
for id530,a,b,l,r in [('Orlop004',6.6316,22.1764,-14,0),('Orlop005',front585,22.1764,0,4.02),
                       ('Orlop006',6.6316,front585,0,4.02),('Orlop007',6.6316,22.1764,4.02,14)]:
    # Fit the specie boundary to the lower hatch front.
    count530=math.ceil((b-a)/1.5)
    outline=[]
    for i in range(count530+1):
        s=a+i*(b-a)/count530
        w=boundary('Orlop',s)
        outline.append([round(s,4),max(l,-round(w,4)),min(r,round(w,4)),-16])
    byid[id530].update(box=[a,b,l,r],strip=outline,grade='Plate V · fitted functional envelope')
# 574. The coal serving a room is on its own side of the division.
# Retain existing IDs for the two stores flanking each double-ended bank.
# The lane is a protected passage, not an orlop platform. Local ash
# ejector recesses are model detail inside these broad envelopes.
for n574,c574,b574 in nav['forward574']:
    for d574,first574 in [('Hold',5),('Orlop',8)]:
        index574=first574+2*(6-n574)
        coal574=byid[d574+str(index574).zfill(3)]
        room574=byid[d574+str(index574+1).zfill(3)]
        assert abs(room574['box'][1]-b574)<.001
        span574=min(round(boundary(d574,t),4) for t in [c574,b574])
        coal574.update(returnBox=[c574,b574,-span574,2.044],aftBox=[c574,b574,3.544,span574],
                       grade='Plate V · coal both ends of room · face positions fitted')
        room574['box'][1]=c574
        room574['strip']=[r for r in room574['strip'] if r[0]<c574-.001]
        edge574=round(boundary(d574,c574),4)
        room574['strip'].append([round(c574,4),-edge574,edge574,floor(d574,c574)])
        room574['returnBox']=[c574,b574,2.044,3.544]
# X329 retains its unproved station. It now falls in the after bunker
# serving No. 5 rather than the upper stokehold.
assert links[328]['id']=='X329' and links[328]['kind']=='proposed'
links[328]['spaces']=['G024','Orlop010']
links[328]['grade']='Plate V · coal storage here · access remains speculative'
# 556. The starboard specie-room boundary follows the side of No. 3.
# Keep the C mouth independent of the lower hatch fit.
# Preserve the shell-clipped outer edge of the sorting area at all stations.
specie556=byid['Orlop006']
mail556=byid['Orlop007']
half556=links[122]['width']/2
assert half556==3.048
specie556['box'][3]=half556
for p in specie556['strip']:p[2]=half556
specie556['grade']='Plate V · side aligned with No. 3 · access unresolved'
mail556['returnBox']=[6.6316,front585,half556,4.02]
edge556=round(boundary('Orlop',front585),4)
for p in mail556['strip']:
    if p[0]<front585:p[1]=half556
mail556['strip'].extend([[front585,half556,edge556,-16],[round(front585+.0001,4),4.02,edge556,-16]])
mail556['strip'].sort()
mail556['grade']='Plate V · forward return beside specie inferred'
# Plate V. The short swing beside the H in HATCH is on the transverse
# wall of the trunk. Use its centre instead of implying a stair from G.
# Orlop005 is the adjoining survey envelope, not proof of a landing.
specie530=links[291]
assert specie530['id']=='X292' and specie530['kind']=='proposed'
specie530.update(kind='proposed door',spaces=['Orlop005','Orlop006'],
                 points=[['Orlop',front585,1.78]],width=.86,name='No. 3 hatch to specie room',
                 grade='Plate V · single swing on forward hatch wall · width and station fitted · no platform proved')
door530=links[1084]
assert door530['id']=='X1085'
leaf530,=[o for o in nav['leaves'] if o.get('gate530')=='X1085']
door530.update(name=leaf530['label'],width=leaf530['w'],points=[['Orlop',leaf530['s'],leaf530['x'],'Baggage']],
               grade='Plate V · centreline swing · size and fittings inferred')
links.append(dict(id='X1861',kind='open edge',name='Mail room return',spaces=['Orlop005','Orlop007'],
                  points=[['Orlop',14.92,4.02,'Mail'],['Orlop',19.94,4.02,'Mail']],face='s',width=None,
                  grade='Plate V · shared room · fitted crossings forward and aft of mail stair'))
assert len(links)==1861
assert links[1212]['id']=='X1213'
links[1212]['grade']='Model only · store to alley conjectural · no clear swing on Plate IV'
gate565,=[d for d in nav['leaves'] if d.get('gate565')=='X1862']
links.append(dict(id='X1862',kind='door',name=gate565['label'],spaces=['E064','E065'],
                  points=[['E',146.84,-2.13,'E']],width=gate565['w'],
                  grade='Plate IV · casing to electrical store · station and breadth fitted'))
foot,head,s=nav['escape565']
links.append(dict(id='X1863',kind='ladder',name='Turbine inspection landing',spaces=['Hold018','E064'],
                  points=[['Hold',s,foot,'ER'],['E',s,head,'E']],width=.68,
                  grade='Scott 5721 · ascent to working alley · ladder and landing fitted · exit unresolved'))
# 569. Standalone fan store at the edge of E067. A short recess keeps
# the older working passage and its markers in place.
assert len(links)==1863
gate569,=[d for d in nav['leaves'] if d.get('gate569')=='X1864']
_,a569,b569,l569,r569,label569=nav['lowerRooms'][370]
a,b,l,r=byid['E015']['box']
fit282(15,(a,b,l,r),(a569,b569,r,l569),deck='E')
byid['E015']['grade']='Plate IV · working passage with fitted fan store recess'
a,b,l,r=byid['E067']['box']
fit282(67,(a,b,l569,r),(a,a569,l,l569),(b569,b,l,l569),deck='E')
byid['E067']['grade']='Plate IV · fan store fitted · remaining sanitary limits unresolved'
links.append(dict(id='X1864',name=label569,kind='door',width=gate569['w'],spaces=['E015','E067'],
                  points=[['E',round(gate569['s'],4),l569,'E']],
                  grade='Plate IV · fan store to working alley · recess, size and hand fitted'))
# 578. The pump is under coal, outside the protected passage, forward of J.
gate578,=[d for d in nav['leaves'] if d.get('gate578')=='X1865']
front578,aft578,left578,right578=byid['Hold013']['returnBox']
assert abs(right578-2.044)<.001 and len(links)==1864
byid['Hold013']['returnBox'][3]=-.505
add('Hold',front578,aft578,-.505,right578,'M','No. 2 auxiliary pump room')
pump578=spaces[-1]
pump578.pop('doors')
assert pump578['id']=='Hold023'
byid['Hold023']=pump578
pump578['grade']='Plate V and VI · duplex pump room under coal · fitted boundaries'
links.append(dict(id='X1865',name=gate578['label'],kind='door',width=gate578['w'],
                  spaces=['Hold014','Hold023'],points=[['Hold',gate578['s'],gate578['x'],'ER']],
                  grade='Plate V · passage swing at J · width and hinge fitted'))
# 579. At E the narrower enclosure occupies only the starboard side
# of the ship's centreline. Do not extend it into the upper coal.
gate579,=[d for d in nav['leaves'] if d.get('gate579')=='X1866']
front579,aft579,left579,right579=byid['Hold005']['returnBox']
assert abs(right579-2.044)<.001 and len(links)==1865
byid['Hold005']['returnBox'][3]=.285
add('Hold',front579,aft579,.285,right579,'M','No. 6 auxiliary pump room')
pump579=spaces[-1]
pump579.pop('doors')
assert pump579['id']=='Hold024'
byid['Hold024']=pump579
pump579['grade']='Wilding 20468 and Plate V · after pump in No. 6 · limits and equipment fitted'
links.append(dict(id='X1866',name=gate579['label'],kind='door',width=gate579['w'],
                  spaces=['Hold006','Hold024'],points=[['Hold',gate579['s'],gate579['x'],'ER']],
                  grade='Plate V · swing beside E passage · width and hinge fitted'))
# 581. Keep the second working stair outside the original X1249 sequence.
flight581=next(row for row in nav['stairs'] if row[0]=='Engine gallery aft')
name581,lo581,hi581,x581,a581,b581,w581=flight581
grade581='1911 Plate VII · inclined flight projected · transverse fit and detail inferred'
next(r for r in links if r['id']=='X1249')['grade']=grade581
assert len(links)==1866
links.append(dict(id='X1867',name=name581,kind='flight',width=w581,spaces=['Hold017'],
                  points=[['Hold',a581,x581,lo581],['Hold',b581,x581,hi581]],grade=grade581))
# 583. At H the pump room crosses the centreline below the coal.
gate583,=[d for d in nav['leaves'] if d.get('gate583')=='X1868']
front583,aft583,left583,right583=byid['Hold011']['returnBox']
assert abs(right583-2.044)<.001 and len(links)==1867
byid['Hold011']['returnBox'][3]=-.585
add('Hold',front583,aft583,-.585,right583,'M','No. 3 auxiliary pump room')
pump583=spaces[-1]
pump583.pop('doors')
assert pump583['id']=='Hold025'
byid['Hold025']=pump583
pump583['grade']='Plate V · No. 3 pump room below coal · second machine position unresolved'
links.append(dict(id='X1868',name=gate583['label'],kind='door',width=gate583['w'],
                  spaces=['Hold012','Hold025'],points=[['Hold',gate583['s'],gate583['x'],'ER']],
                  grade='Plate V · passage swing at H · width and hinge fitted'))
# 586. No. 5 at F. Atlas rectangles use the widest outline of the stepped bay.
gate586,=[d for d in nav['leaves'] if d.get('gate586')=='X1869']
front586,aft586,left586,right586=byid['Hold007']['returnBox']
assert abs(right586-2.044)<.001 and len(links)==1868
byid['Hold007']['returnBox'][3]=-.785
add('Hold',front586,aft586,-.785,right586,'M','No. 5 auxiliary pump room')
pump586=spaces[-1]
pump586.pop('doors')
assert pump586['id']=='Hold026'
byid['Hold026']=pump586
pump586['grade']='Plate V and Barrett · stepped room below coal · steam valve location within room fitted'
links.append(dict(id='X1869',name=gate586['label'],kind='door',width=gate586['w'],
                  spaces=['Hold008','Hold026'],points=[['Hold',gate586['s'],gate586['x'],'ER']],
                  grade='Plate V · passage swing at F · width and hinge fitted'))
# Cavell identifies the after starboard bunker. Keep the upper volume
# separate from the firing plate, and leave the possible higher access open to review.
gate593,=[d for d in nav['leaves'] if d.get('gate593')=='X1870']
assert len(links)==1869
links.append(dict(id='X1870',name=gate593['label'],kind='door',width=gate593['w'],
                  spaces=['Hold010','Hold009'],points=[['Hold',70.7328,gate593['x'],'ER']],
                  grade='Cavell 4194–4209 · bunker and access attested · outer boiler alignment and slide fitted'))
# 603. Shared turning space at the after end of the oil bank.
assert len(links)==1870
links.append(dict(id='X1871',kind='open edge',name='Oil tank return to the engineering passage',
                  spaces=['G038','G039'],points=[['G',135.31,-11.26,'i']],width=None,
                  grade='Plate V · shared passage · turn and oil group footprints fitted'))
# 608. Retain the two published hall thresholds and add the centre door.
for i608,space608 in [(1250,'D067'),(1252,'D069')]:
    entry608=links[i608-1]
    assert entry608['id']=='X'+str(i608) and space608 in entry608['spaces']
    entry608.update(name=byid[space608]['name']+' from the stair hall',
        grade='1911 Plate IV and Titanic medical comparison · hall door · position fitted')
leaf608,=[d for d in nav['leaves'] if d.get('gate608')=='X1872']
assert len(links)==1871
links.append(dict(id='X1872',kind='door',name=leaf608['label'],spaces=['D067','D069'],
    points=[['D',round(leaf608['s'],3),0,'V']],width=leaf608['w'],face='s',
    grade='1911 Plate IV and Titanic medical comparison · interconnecting door · width and station fitted'))
# 613. Separate the upper landing from the treatment room. Keep the
# fitted alley entrance and assign its original ID to the landing.
_,lo,hi,x,u,v,w=next(f for f in nav['stairs'] if f[0]=='Hospital')
fit282(259,(151.92,157.80,9.70,13.57),deck='C')
fit282(80,(138.23,154.69,6.52,8.16),(150.14,u,8.16,9.70),(u,154.69,8.16,8.33),deck='D')
fit282(81,(146.25,150.14,8.16,12.91),(150.14,151.60,10.92,12.91),deck='D')
fit282(43,(151.60,154.69,9.70,12.91),(150.14,151.60,9.70,10.92),deck='D')
add('C',151.92,157.85,8.33,9.70,'R','Hospital stair and landing')
assert 'C379' not in byid
spaces[-1]['id']='C379'
byid['C379']=spaces[-1]
for ident in ['D080','D081','D043','C379','C259']:
    byid[ident]['grade']='1911 Plate IV and exhibit 14b · stair documented · partitions and landings fitted'
assert links[572]['id']=='X573'
links[572].update(spaces=['C046','C379'],name='Starboard surgery',grade='1911 Plate IV alley leaf · 14b unclear · fitted stop')
links[818].update(grade='Plate IV infectious ward · return and threshold fitted')
links.append(dict(id='X1873',kind='flight',name='Hospital',spaces=['D080','C379'],
    points=[['D',u,x,lo],['C',v,x,hi]],width=w,grade='1911 Plate IV and 14b · connecting stair · ends fitted'))
leaf613,=[d for d in nav['leaves'] if d.get('gate613')]
links.append(dict(id='X1874',kind='door',name=leaf613['label'],spaces=['C379','C259'],
    points=[['C',round(leaf613['s'],3),9.70,'C']],width=leaf613['w'],grade='14b · surgery off landing · fitted'))
# 618. Three doors face aft. No cross wall closes either open return.
leaf618,=[d for d in nav['leaves'] if d.get('gate618')]
links.append(dict(id=leaf618['gate618'],kind='door',name=leaf618['label'],spaces=['C379','C053'],
    points=[['C',round(leaf618['s'],3),round(leaf618['x'],3),'C']],width=leaf618['w'],
    grade='14b and Plate IV · after entrance · width and frame fitted'))
for i in (344,345,346,347):
    assert links[i-1]['id']==f'X{i}'
    links[i-1].update(grade='model · position inferred · 14b '+('alley door' if i<346 else 'open turn'))
for k in ('C054','C055'):
    byid[k]['grade']='14b · open turn · extent fitted'
for i in (1153,1154,1190,1191):
    assert links[i-1]['id']==f'X{i}' and links[i-1]['kind']=='open edge'
    links[i-1].update(kind='review',grade='14b · wall beside second-class entrance · no crossing shown')
# 545. Preserve the cabin contour and step into the lane beside No. 5.
# E071 is the portion of the stair threshold between the alley and lobby.
cabin543=byid['E069']
stations543={row[0] for row in cabin543['strip']} | {189.21,189.2101,198.87,198.8701}
cabin543.update(returnBox=[165.1,189.21,-6.70,-4.50],
    aftBox=[189.21,198.87,-6.70,-4.16],
    strip=[[s,round(-boundary('E',s),4),-4.50 if s<=189.21 else -4.16 if s<=198.87 else -6.70,
            round(floor('E',s),4)] for s in sorted(stations543)])
fit282(70,(165.1,189.21,-4.50,-2.90),(189.21,191.50,-4.16,-2.90),
       (191.50,195.85,-4.16,-2.56),(195.85,198.87,-4.16,-2.90),deck='E')
fit282(71,(180.76,182.08,-2.90,-2.58),name='Port stair threshold',deck='E')
fit282(76,(165.1,179,-2.90,2.95),deck='E')
fit282(77,(179,184,-2.58,2.95),(179,180.76,-2.90,-2.58),
       (182.08,184,-2.90,-2.58),deck='E')
fit282(78,(184,191.50,-2.90,2.95),(191.50,195.85,-2.56,2.95),
       (195.85,198.96,-2.90,2.95),deck='E')
fit282(80,(198.87,203.71,-6.70,-4.86),(198.87,199.91,-4.86,-2.90),deck='E')
fit282(81,(199.91,203.71,-4.86,-3.72),deck='E')
fit282(84,(198.96,209.32,-2.90,3.72),(199.91,209.32,-3.72,-2.90),deck='E')
for ident543 in ('E069','E070','E071','E076','E077','E078','E080','E081','E084'):
    byid[ident543]['grade']='Plate IV · N and O passage fitted · adjoining divisions and aft return inferred'
links[1204].update(points=[['E',198.87,-3.36,'E']],grade='model · return aft of No. 6 inferred')
assert links[178]['id']=='X179'
links[178].update(points=[['E',LIMITS['O'],-3.429,'E']],width=1.2192,
                  grade='Inquiry count · Payne offset and size · centre and gear fitted')
for n in (317,318):
    assert links[n-1]['id']==f'X{n}'
    links[n-1]['points'][1][2]=-3.70
assert links[862]['id']=='X863'
links[862].update(points=[['E',182.21,-4.50]],grade='model · R36-122 position inferred')
assert links[115]['id']=='X116'
links[115].update(spaces=['E070','E071'])
links[865].update(spaces=['E070','E071'],points=[['E',181.42,-2.90]])
links[1088].update(points=[['E',181.42,-2.58,'k']],spaces=['E071','E077'],
                   name='Port stair threshold ↔ After second-class stair lobby',grade='model · stair threshold inferred')
links[1232].update(name='Working passage end ↔ After landing approach',spaces=['E080','E081'],
                   points=[['E',199.91,-4.29]],grade='inferred · end of port return')
assert links[175]['id']=='X176' and links[175]['spaces']==['E070']
links[175].update(points=[['E',LIMITS['N'],-3.70,'E']],width=1.3716,
                  grade='Inquiry count · Plate IV passage · Payne width · centre and gear inferred')
assert links[314]['id']=='X315' and links[314]['kind']=='escape'
links[314]['points'][1][2]=-3.70  # unbuilt, no landing asserted
assert links[1072]['id']=='X1073'
links[1072].update(points=[['E',172.05,-2.90]],spaces=['E076','E070'],
                   grade='inferred · separate sanitary opening unconfirmed')
assert links[1198]['id']=='X1199'
links[1198].update(kind='review',name='Former stair approach · duplicate of X1204',
                   grade='superseded · cross passage meets working passage here',spaces=['E068','E070'])
assert links[1203]['id']=='X1204'
links[1203].update(points=[['E',165.10,-3.70,'E']],grade='model · cross passage return inferred')
assert links[1532]['id']=='X1533'
links[1532].update(points=[['E',170,-2.90,'E']],spaces=['E070','E076'])
# 550. Keep the starboard bay and door IDs pending individual partition work.
fit282(72,(180.76,182.08,2.58,2.90),name='Starboard stair threshold',deck='E')
fit282(73,(165.1,182.68,3.07,4.41),(180.76,182.08,2.90,3.07),deck='E')
fit282(76,(165.1,179,-2.90,3.07),deck='E')
fit282(77,(180.76,182.08,-2.58,2.58),(179,180.76,-2.90,3.07),
       (182.08,182.68,-2.90,3.07),(182.68,184,-2.90,2.95),deck='E')
byid['E076']['grade']=byid['E077']['grade']=byid['E070']['grade']
cabin550=byid['E074']
cabin550['name']='After starboard cabin bays and No. 4 hatch'
cabin550['box'][2]=4.41
for row550 in cabin550['strip']:row550[1]=4.41
for id550 in ('E072','E073','E074'):
    byid[id550]['grade']='Plate IV · starboard alley fitted · cabin divisions and class unresolved'
links[124]['spaces']=['E074' if r=='E073' else r for r in links[124]['spaces']]
assert links[176]['id']=='X177' and links[176]['spaces']==['E073']
links[176].update(points=[['E',LIMITS['N'],3.7338,'E']],width=.9144,
                  grade='Inquiry count · Plate IV · Payne width and offset · pocket inferred')
# 558. The passage directly serves the forward two-place room only.
links[863].update(points=[['E',166.54,4.41,'E']],name='After starboard cabin bays')
representative_door(864,160)
cabin550['grade']='Plate IV · eleven printed rooms · divisions fitted · Titanic class and occupancy unresolved'
links[119].update(spaces=['E072','E073'])
links[866].update(points=[['E',181.42,2.90]],spaces=['E072','E073'])
links[1096].update(points=[['E',181.42,2.58,'k']],spaces=['E072','E077'],
                   name='Starboard stair threshold ↔ After second-class stair lobby',grade='model · stair threshold inferred')
links[1186].update(kind='review',name='Former starboard approach · duplicate of X1221',
                   grade='superseded · cross passage meets starboard alley here',spaces=['E068','E073'])
links[1220].update(points=[['E',165.1,3.74,'E']],grade='model · starboard return inferred')
# 561. One afterpeak below G. Keep both historical survey coordinates.
for code,title in [(288,'Afterpeak tank · same volume at both elevations'),
                   (289,'Afterpeak tank · inspection cover unlocated')]:
    mark=links[code-1]
    assert mark['id']==f'X{code}' and mark['kind']=='proposed'
    mark.update(kind='review',name=title,grade='Inquiry structure and Wilding Q20614 · old reference only · no through route')
# 562. No dry passage continues below the watertight forepeak flat.
# Retain X211 and X212 as review references, including the old coordinates.
for id562,title in [(211,'Forepeak tank · inspection cover unlocated'),
                    (212,'Forepeak tank · same volume at both elevations')]:
    mark=links[id562-1]
    assert mark['id']==f'X{id562}' and mark['kind']=='proposed'
    mark.update(kind='review',name=title,grade='Wilding Q19984 and Q20032 · old reference only · no through route')
for id562 in ('Hold001','Lower001','Orlop001'):
    tank=byid[id562]
    tank['grade']='Plate V and Wilding · trimming tank slice · no dry deck'
    # Where 120 mm inset reaches the centreline, do not continue the
    # generic 100 mm minimum strip beyond the bow. Keep the fitted
    # outline inside the exported hull at these two survey heights.
    k=tank['deck']
    front,back=tank['box'][:2]
    if id562=='Orlop001':
        # 628. Extend the strip towards the stem at the atlas datum.
        # Keep the closed chain locker within the existing record.
        tank['grade']='Plate V and Hemming · dry store to locker · locker entry unlocated'
        front=-36.65
    lo,hi=front,back
    if breadth(k,front)<.17:
        for _ in range(32):
            mid=(lo+hi)/2
            if breadth(k,mid)<.17:lo=mid
            else:hi=mid
        front=round(hi,4)
    n=math.ceil((back-front)/.25)
    ends=[round(front+(back-front)*i/n,4) for i in range(n+1)]
    tank['strip']=[[s,-w,w,levels[k]] for s in ends for w in [round(boundary(k,s),4)]]
    edge=max(row[2] for row in tank['strip'])
    tank['box']=[front,back,-edge,edge]
for o in spaces:o['access']=[]
for link in links:index(link)
for o in spaces:
    assert o['access'] or o['kind']=='V',o
print(Counter(v['deck'] for v in spaces),Counter(v['kind'] for v in links))
print('Unassigned links',[(l['name'],l['points'][0]) for l in links if not l['spaces']][:10])
print('Review',[(l['name'],l['points'][0][0]) for l in links if l['kind']=='review'][:25])
(out/'manifest.json').write_text(json.dumps(dict(levels=levels,bulkheads=LIMITS,spaces=spaces,links=links),ensure_ascii=False,indent=1)+'\n')
# CSV tables remain useful in a spreadsheet without a viewer or Blender.
with (out/'spaces.csv').open('w',newline='') as f:
    w=csv.writer(f,lineterminator='\n')
    w.writerow(['id','deck','name','type','fore_m','aft_m','port_bound_m','starboard_bound_m','nominal_floor_m','basis','linked_access'])
    for o in spaces:
        w.writerow([o['id'],o['deck'],o['name'],o['kind'],*[round(v,4) for v in o['box']],q['levels']['U'] if o['deck']=='D' and o['box'][1]<=-6.46 else levels[o['deck']],o['grade'],' '.join(o['access'])])
with (out/'access.csv').open('w',newline='') as f:
    w=csv.writer(f,lineterminator='\n')
    w.writerow(['id','type','name','basis','width_m','spaces','point','deck','station_m','x_m','model_level'])
    for v in links:
        for i,(d,s,x,*l) in enumerate(v['points']):
            w.writerow([v['id'],v['kind'],v['name'],v['grade'],v['width'],' '.join(v['spaces']),i+1,d,round(s,4),round(x,4),*(l or [''])])
# Keep cut-outs explicit. An overlap means the local reservation must
# yield to a possible trunk, not that the compartment has a door to it.
with (out/'clearances.csv').open('w',newline='') as f:
    w=csv.writer(f,lineterminator='\n')
    w.writerow(['hatch_id','hatch','deck','space_id','name','fore_m','aft_m','port_m','starboard_m','basis'])
    for v in links:
        if not v.get('length'):continue
        for j,(d,s,x) in enumerate(v['points']):
            for o in spaces:
                if o['deck']!=d:continue
                a,b,l,r=o['box']
                start,end=max(a,s-v['length']/2),min(b,s+v['length']/2)
                left,right=max(l,x-v['width']/2),min(r,x+v['width']/2)
                if end-start>.001 and right-left>.001:
                    w.writerow([v['id'],v['name'],d,o['id'],o['name'],
                                *[round(t,4) for t in [start,end,left,right]],
                                'model mouth' if j==0 else 'estimated vertical projection'])
