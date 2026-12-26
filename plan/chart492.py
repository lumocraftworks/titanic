"""Comparative inboard cells between D and E. The two blind returns stay closed."""
ROOM='Comparative F · inboard range · assignment, doors and tiers inferred'
LANE='Comparative F · casing alley · dimensions inferred'


def register(nav,byid,links,spaces,add,fit):
    assert len(links)==1840
    D,E=22.1764,38.6356
    def B(n):return round(D+n*.9144,4)
    def shape(n,*boxes):
        fit(n,*boxes,deck='F')
        byid[f'F{n:03}']['grade']=LANE
    shape(19,(B(2),E,-2.82,2.82))
    shape(79,(D,B(2),-3.73,4.95))
    for j in (-1,1):
        def rect(a,b,l,r):return (a,b,*sorted((j*l,j*r)))
        extra=rect(D,B(2),3.73,4.95) if j<0 else rect(B(16),E,2.82,4.95)
        shape(11 if j<0 else 12,rect(D,E,4.95,6.07),extra,
              rect(B(6),B(7),3.29,4.95),rect(B(11),B(12),3.29,4.95))
        # Study 496. Retain broad hull-side reservations including the
        # unassigned D ends. The room schedule records the fitted cells.
        outer=byid['F013' if j<0 else 'F014']
        outer['box'][2 if j>0 else 3]=j*6.07
        outer['box'][0]=D
        outer['grade']='Comparative F · upper frame grid · room assignments inferred'
        links[1498 if j<0 else 1499].update(points=[['F',23.57,-3.73 if j<0 else 4.95,'f']],width=1.8288,grade=LANE)
        links[875 if j<0 else 876].update(points=[['F',28.12,j*6.07,'f']],width=.9144,kind='open edge',grade=LANE)
    for n in (213,214,290):
        link=links[n-1]
        link["points"]=[list(p) for p in link["points"]]
        for point in link['points']:
            if point[0]=='F':point[2]=-5.35 if n!=290 else 5.35
        link['grade']='Inferred · F marker moved to alley · flight unlocated'
    label='F Deck · Third-class cabin beside casing'
    doors=[d for d in nav['leaves'] if d['label']==label]
    assert len(doors)==10
    for i,(k,a,b,l,r,n) in enumerate(nav['lowerRooms'][355:365]):
        assert k=='f' and n==label
        name=f'Third-class cabin beside casing · {"port" if r<0 else "starboard"} {1+i%5}'
        add('F',a,b,l,r,'C',name)
        key=f'F{94+i:03}'
        assert spaces[-1]['id']==key
        byid[key]=spaces[-1]
        byid[key]['grade']=ROOM
        door,=[d for d in doors if l-.01<=d['x']<=r+.01 and a-.01<=d['s']<=b+.01]
        links.append(dict(id=f'X{1841+i}',kind='door',name=name,spaces=[key,'F011' if r<0 else 'F012'],
                          grade=ROOM,points=[['F',round(door['s'],4),round(door['x'],4),'f']],width=.71))
    for side,l,r in [('port',-4.95,-2.82),('starboard',2.82,4.95)]:
        add('F',B(2),B(4),l,r,'V','Unassigned cell beside fans · '+side)
        spaces[-1]['grade']='Comparative F · no legible swing · access unresolved'
