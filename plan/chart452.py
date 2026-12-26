"""F Deck crew entrance register. Keep the port shoulder with its full watch."""
WATCH='Inquiry · 53 firemen · comparative F · port return and threshold inferred'
ANNEX='Comparative F · separate starboard room · allocation uncertain'
WC='Comparative F · firemen’s WC · count and dimensions inferred'
LANDING='Inquiry · paired firemen’s spirals · landing fitted'

def register(nav,byid,links,spaces,add,fit):
    def reserve(n,kind,name,grade,box,*returns):
        key=f'F{n:03}'
        add('F',*box,kind,name)
        assert spaces[-1]['id']==key
        byid[key]=spaces[-1]
        if returns:fit(n,box,*returns,deck='F')
        byid[key]['grade']=grade
    def gate(key,s,x,w):
        room=byid[key]
        label='F Deck · '+room['name']
        leaf,=[d for d in nav['leaves'] if d['label']==label and d['family']=='LowerLeaf']
        assert max(abs(leaf['x']-x),abs(leaf['s']-s),abs(leaf['w']+.035-w))<.001
        links.append(dict(id=f'X{len(links)+1}',kind='door',name=room['name'],spaces=[key,'F085'],
                          points=[['F',s,x,'f']],width=w,grade=room['grade']))
    level,*port,name=nav['lowerRooms'][294]
    assert level=='f' and name=='F Deck · '+byid['F002']['name']
    fit(2,(-22.6292,-16.27,-3.88,3.88),port,deck='F')
    byid['F002']['grade']=WATCH
    reserve(84,'V','No. 1 hatch clearance','Projected mouth · casing extent fitted',(-16.27,-11.73,-2.25,2.25))
    reserve(85,'R','Firemen’s spiral landing',LANDING,(-11.73,-10.49,-3.42,3.42))
    for n,(k,a,b,l,r,label) in enumerate(nav['lowerRooms'][333:336],86):
        assert k=='f'
        extra=[]
        if n!=86:
            extra=[(-10.49,-9.12,-3.42,-2.2) if n==87 else (-10.49,-9.12,2.2,3.42)]
        reserve(n,'S',label.split(' · ')[1],ANNEX if n==86 else WC,(a,b,l,r),*extra)
    for n in (121,238,239,251,252):
        old=links[n-1]
        assert old['id']==f'X{n}' and 'F002' in old['spaces']
        old['spaces'][old['spaces'].index('F002')]='F084' if n==121 else 'F085'
    assert len(links)==1789
    gate('F002',-11.73,-2.93,.86)
    gate('F086',-11.73,2.93,.86)
    gate('F087',-11.14,-3.42,.80)
    gate('F088',-11.14,3.42,.80)
