"""Reserve the six cabins abaft B and distinguish the landing's outer return."""
ROOM='Titanic comparison · six rooms abaft B · fitted positions and hinges inferred'


def register(nav,byid,links,spaces,add,fit):
    assert len(links)==1831
    # G004 still owns the unassigned port side beside the central block.
    for part in ('aftBox','thirdBox'):byid['G004'].pop(part)
    fit(4,(-.78,6.56,-7.68,-4.95),(-4.98,-.78,-6.48,-4.95),
        name='Third-class cabins · port and side reserve',deck='G')
    byid['G004']['grade']='Inquiry · 26 rooms across B–C · port branches unresolved'
    fit(78,(-6.08,-.78,3.29,7),(-6.46,-6.08,5.92,7),deck='G')
    byid['G078']['grade']='Inquiry · single flight to F · outer return fitted around sidelight'
    fit(79,(-6.08,-4.98,-6.48,3.29),deck='G')
    byid['G079']['grade']='Titanic comparison · port end doorway and passage inferred'
    for j in range(6):
        level,a,b,l,r,label=nav['lowerRooms'][346+j]
        assert level=='g' and label=='G Deck · Third-class cabin abaft B'
        door,=[d for d in nav['leaves'] if d['label']==label and l<d['x']<r and abs(d['s']-b)<.001]
        key=f'G{88+j:03}'
        name=f'Third-class cabin abaft B · bay {j+1}'
        add('G',a,b,l,r,'C',name)
        assert spaces[-1]['id']==key
        byid[key]=spaces[-1]
        byid[key]['grade']=ROOM
        links.append(dict(id=f'X{len(links)+1}',name=name,kind='door',grade=ROOM,
                          spaces=[key,'G078' if j==5 else 'G079'],width=round(door['w']+.035,4),
                          points=[['G',b,round(door['x'],4),'g']]))
