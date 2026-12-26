"""Split the seamen's return, stair landing and No. 2 clearance."""
ROOM='Inquiry · 44 seamen · comparative E · partition and paired berths inferred'
PASSAGE='Comparative E · forward entrance · route to stairs inferred'

def register(nav,byid,links,spaces,add,fit):
    def reserve(key,kind,name,grade,box):
        add('E',*box,kind,name)
        assert spaces[-1]['id']==key
        byid[key]=spaces[-1]
        byid[key]['grade']=grade

    k,a,b,l,r,label=nav['lowerRooms'][208]
    assert k=='E' and label=='E Deck · Seamen’s quarters'
    fit(5,(a,b,l,r),(b,.115,-8.68,0),(.115,5.27,-8.68,-3.42),deck='E')
    byid['E005']['grade']=ROOM
    fit(6,(-5.58,a,-3.80,3.29),name='Forward approach to seamen’s quarters',deck='E')
    byid['E006']['grade']=PASSAGE
    reserve('E120','V','No. 2 hatch clearance','Vertical projection · casing fitted',(.115,5.38,-3.42,3.42))
    reserve('E121','R','Third-class stair landing','Model · stair landing fitted',(-6.46,-.78,3.29,7.31))
    reserve('E122','R','Aisle beside No. 2 hatch','Model · passage fitted',(-.78,5.38,3.42,4.92))
    for n in (9,10,11,12,122):
        entry=links[n-1]
        assert entry['id']==f'X{n:03}'
        entry['spaces'][entry['spaces'].index('E006' if n==122 else 'E007')]='E120' if n==122 else 'E121'
    assert links[318]['id']=='X319'
    links[318].update(kind='review',grade='No ladder confirmed in seamen’s room · use third-class stairs')
    leaf,=[d for d in nav['leaves'] if d['label']==label and d['family']=='LowerLeaf']
    assert abs(leaf['x']+2.93)<.001 and abs(leaf['s']-a)<.001
    assert links[823]['id']=='X824' and links[824]['id']=='X825'
    links[823].update(name='Seamen’s quarters',kind='door',grade=ROOM,width=.86,
                      spaces=['E006','E005'],points=[['E',a,-2.93,'E']])
    links[824].update(name='Crew passage at forward stairs',kind='open edge',grade=PASSAGE,width=1.306,
                      spaces=['E006','E121'],points=[['E',-4.89,3.29,'E']])
    assert len(links)==1797
    links.append(dict(id='X1798',kind='open edge',name='Third-class landing to hatch aisle',
                      grade='Model · existing stair opening',width=1.08,spaces=['E121','E122'],
                      points=[['E',-.78,4.27,'E']]))
