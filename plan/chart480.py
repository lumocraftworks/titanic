"""Separate the two rows and their entrance passages beside No. 2 hatch."""
ROOM='Titanic comparison · No. 2 branch cabin · dimensions, beds and door fitted'
ROUTE='Titanic comparison · longitudinal aisle and transverse spur · outline fitted'


def register(nav,byid,links,spaces,add,fit):
    assert len(links)==1837
    links[1812]['grade']=ROUTE
    fit(5,(.115,6.56,-3.17,3.17),deck='G')
    byid['G005']['grade']='Projected opening · casing and aft closure fitted'
    fit(77,(-.78,.115,-3.17,3.17),deck='G')
    byid['G077']['grade']=ROUTE
    for j,hand in enumerate((1,-1)):
        side='port' if j else 'starboard'
        def span(a,b,l,r):return (a,b,*sorted((l*hand,r*hand)))
        lane='G075' if j else 'G076'
        outline=[span(-.78,.115,3.17,5.99)]
        if j:outline.append(span(-4.98,-.78,4.17,4.95))
        outline.extend([span(.115,3.82,5.12,5.99),span(2.85,3.82,5.99,8.60)])
        fit(int(lane[1:]),*outline,deck='G')
        byid[lane]['grade']=ROUTE
        links[1813+j]['points'][0][2]=hand*3.17
        links[1813+j]['grade']=ROUTE
        base=215 if j else 177
        for i,n in enumerate((base,base+1,base+2,353+j)):
            k,a,b,l,r,label=nav['lowerRooms'][n-1]
            assert k=='g' and label=='G Deck · Forward third-class cabin'
            name='Third-class cabin · '+side+' '+('outer forward','inner forward','outer aft','inner aft')[i]
            if i==0:
                key='G004' if j else 'G006'
                # Keep the unscheduled port shoulder as a reservation only.
                reserve=[span(-4.98,-.78,4.95,6.48),span(-.78,-.07,5.99,8.05)] if j else []
                fit(int(key[1:]),(a,b,l,r),*reserve,name=name+(' and reserve' if j else ''),deck='G')
                byid[key]['kind']='C'
            else:
                key=f'G{93+3*j+i:03}'
                add('G',a,b,l,r,'C',name)
                assert spaces[-1]['id']==key
                byid[key]=spaces[-1]
            byid[key]['grade']=ROOM
            if i<3:entry=links[1815+3*j+i]
            else:
                door,=[d for d in nav['leaves'] if d['label']==label and l<d['x']<r and abs(d['s']-a)<.001]
                entry=dict(id=f'X{len(links)+1}',kind='door',width=round(door['w']+.035,4),
                           points=[['G',a,round(door['x'],4),'g']])
                links.append(entry)
            entry.update(name=name,grade=ROOM,spaces=[key,lane])
