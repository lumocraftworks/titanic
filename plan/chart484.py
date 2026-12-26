"""Separate the starboard stair-side room without moving the flight."""
ROOM='Titanic comparison · berth pair beside stair · outline and hand fitted'


def register(nav,byid,links,spaces,add,fit):
    assert len(links)==1839
    fit(78,(-6.08,-4.98,3.29,7),(-6.46,-6.08,5.92,7),(-4.98,-.78,3.29,5.91),deck='G')
    byid['G078']['grade']='Inquiry · one flight · outline beside cabin inferred'
    fit(76,(-.78,.115,3.17,5.99),(.115,3.82,5.12,5.99),(2.85,3.82,5.99,8.60),
        (-.78,-.07,5.99,7.49),deck='G')
    byid['G076']['grade']='Titanic comparison · passage extended to stair-side door · dimensions fitted'
    k,a,b,l,r,label=nav['lowerRooms'][354]
    assert k=='g' and label=='G Deck · Third-class cabin beside stair'
    name=label.split(' · ')[1]
    add('G',-2.88,b,l,7.49,'C',name)
    assert spaces[-1]['id']=='G100'
    byid['G100']=spaces[-1]
    fit(100,(-2.88,b,l,7.49),(a,-2.88,l,r),deck='G')
    byid['G100']['grade']=ROOM
    door,=[d for d in nav['leaves'] if d['label']==label]
    links.append(dict(id='X1840',kind='door',name=name,spaces=['G100','G076'],grade=ROOM,
                      points=[['G',b,round(door['x'],4),'g']],width=round(door['w']+.035,4)))
