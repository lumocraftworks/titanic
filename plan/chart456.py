"""G Deck. One casing, one landing and two unequal fore watch rooms."""
WASH='Comparative G · service bays · wash places and equipment inferred'

def watch(port):
    side='port by opposition' if port else 'starboard stated'
    return 'Inquiry G · Q4928 · '+side+' · comparative G · partition and fit estimated'

def register(nav,byid,links,spaces,add,fit):
    def reserve(key,kind,name,grade,box):
        add('G',*box,kind,name)
        assert spaces[-1]['id']==key
        byid[key]=spaces[-1]
        byid[key]['grade']=grade
    def gate(key,label,x,s):
        leaf,=[d for d in nav['leaves'] if d['label']==label and d['family']=='LowerLeaf']
        assert max(abs(leaf['x']-x),abs(leaf['s']-s),abs(leaf['w']-.825))<.001
        room=byid[key]
        links.append(dict(id=f'X{len(links)+1}',kind='door',name=room['name'],spaces=[key,'G072'],
                          points=[['G',s,x,'g']],width=.86,grade=room['grade']))
    reserve('G071','V','No. 1 hatch clearance','Projected mouth · casing extent fitted',(-16.27,-11.73,-2.25,2.25))
    reserve('G072','R','Firemen’s spiral landing','Inquiry · stair locations fitted',(-11.73,-10.49,-4.67,4.67))
    for n in (121,239,240,252,253):
        old=links[n-1]
        assert old['id']==f'X{n}' and set(old['spaces'])&{'G002','G003'}
        key='G071' if n==121 else 'G072'
        old['spaces']=list(dict.fromkeys(key if v in ('G002','G003') else v for v in old['spaces']))
    assert len(links)==1793
    for i,(k,a,b,l,r,label) in enumerate(nav['lowerRooms'][295:297]):
        assert k=='g'
        key=f'G00{i+2}'
        main=(-3.39,-.60) if i==0 else (-.60,3.39)
        turn=(-3.39,-2.15) if i==0 else (-2.15,3.39)
        fit(i+2,(-22.6292,-16.94,*main),(-16.94,-16.27,*turn),(a,b,l,r),deck='G')
        byid[key]['grade']=watch(i==0)
        gate(key,label,2.93 if i else -2.93,-11.73)
    for i,(k,a,b,l,r,label) in enumerate(nav['lowerRooms'][336:338]):
        assert k=='g' and label.endswith('crew wash place')
        key=f'G07{i+3}'
        reserve(key,'S',label.split(' · ')[1],WASH,(a,b,l,r))
        gate(key,label,2.91 if i else -2.91,-10.49)
