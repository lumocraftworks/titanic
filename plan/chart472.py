"""G Deck central third class. The comparative cabin numbers remain uncertain."""
ROOM='Titanic comparison · central eight · compartment grouping read · dimensions and hinges inferred'
ROUTE='Titanic comparison · forward branch to single stair · limits fitted'


def register(nav,byid,links,spaces,add,fit):
    assert len(links)==1821
    # Move the unbuilt forward reserve off the new rooms. Keep the six
    # earlier fitted bays and their numbered entrances in the same places.
    for key in ('G004','G006'):
        for part in ('returnBox','aftBox','thirdBox'):byid[key].pop(part,None)
    fit(4,(-.78,6.56,-7.68,-4.95),(-8.9132,-6.46,-6.48,6.48),
        (-6.46,-6.08,-6.48,3.29),(-6.08,-.78,-6.48,-4.95),
        name='Third-class cabins · port and forward reserve',deck='G')
    fit(6,(-.78,6.56,4.95,7.68),deck='G')
    for key in ('G004','G006'):
        byid[key]['grade']='Inquiry · 26 rooms across B–C · side bays and remaining boundaries inferred'
    fit(75,(-.78,6.56,-4.95,-3.52),(-4.98,-.78,-4.95,-4.17),deck='G')
    byid['G075']['grade']=ROUTE

    def reserve(number,box,kind,name,grade):
        key=f'G{number:03}'
        add('G',*box,kind,name)
        assert spaces[-1]['id']==key
        byid[key]=spaces[-1]
        byid[key]['grade']=grade
        return key

    def record(name,kind,keys,s,x,grade,width):
        links.append(dict(id=f'X{len(links)+1}',name=name,kind=kind,spaces=keys,
                          points=[['G',s,x,'g']],grade=grade,width=width))

    reserve(79,(-6.08,-4.98,-4.95,3.29),'R','Forward third-class cross passage',ROUTE)
    record('Stair foot to forward passage','open edge',['G078','G079'],-5.53,3.29,ROUTE,1.10)
    record('Port aisle to forward passage','open edge',['G075','G079'],-4.98,-4.56,ROUTE,.706)
    for j in range(8):
        level,a,b,l,r,label=nav['lowerRooms'][338+j]
        assert level=='g' and label=='G Deck · Central third-class cabin'
        s=a if j<4 else b
        door,=[d for d in nav['leaves'] if d['label']==label and l<d['x']<r and abs(d['s']-s)<.001]
        bank='forward' if j<4 else 'aft'
        name=f'Central third-class cabin · {bank} row {1+j%4}'
        key=reserve(80+j,(a,b,l,r),'C',name,ROOM)
        record(name,'door',[key,'G079' if j<4 else 'G077'],s,round(door['x'],4),
               ROOM,round(door['w']+.035,4))
