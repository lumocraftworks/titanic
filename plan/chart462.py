"""Separate the five sanitary rooms from the stair approaches beside Nos. 2 and 3."""
ROOM='Comparative E · lavatory group · occupants and fixture count inferred · doors fitted'
PASSAGE='Model · existing forward aisle · boundary fitted'
LAYOUT=((210,123,8,'Port forward WC bank'),
        (211,124,8,'Port forward washbasins'),
        (212,7,122,'Forward washroom and WC bank'),
        (213,125,9,'Starboard forward WC bank'),
        (214,126,9,'Starboard forward washbasins'))


def register(nav,byid,links,spaces,add,fit):
    # Keep the E stair feet, outer returns and projected X123 clearance.
    fit(8,(9.08,11.1288,-14,0),(11.1288,12.96,-14,-3.81),
        (5.27,9.08,-4.92,-3.42),(5.38,9.08,-3.42,0),
        name='Forward lavatory approach · port',deck='E')
    fit(9,(9.08,11.1288,0,7.83),(9.08,10.24,7.83,14),
        (11.1288,12.96,3.81,7.83),(5.38,9.08,0,4.92),
        name='Forward lavatory approach · starboard',deck='E')
    for key in ('E008','E009'):byid[key]['grade']=PASSAGE
    assert len(links)==1798 and links[825]['id']=='X826'
    links[825].update(kind='review',name='Port opening beside gangway · unconfirmed',
                      grade='Model · solid partition · use the inboard aisle')
    def edge(label,left,right,s,x):
        links.append(dict(id=f'X{len(links)+1}',kind='open edge',name=label,
                          spaces=[left,right],points=[['E',s,x,'E']],width=None,grade=PASSAGE))
    edge('Aisle beside forward port stairs','E008','E010',12.96,-4.43)
    edge('Crossing between Nos. 2 and 3','E008','E009',6.29,0)
    edge('Starboard aisle to forward stairs','E009','E122',5.38,4.43)
    for index,number,approach,name in LAYOUT:
        key=f'E{number:03}'
        k,a,b,l,r,label=nav['lowerRooms'][index-1]
        assert k=='E'
        if number==7:
            fit(7,(a,b,l,r),name=name,deck='E')
        else:
            add('E',a,b,l,r,'S',name)
            assert spaces[-1]['id']==key
            byid[key]=spaces[-1]
        byid[key]['grade']=ROOM
        x=l if l>0 else r
        leaf,=[d for d in nav['leaves'] if d['label']==label and
               d['family']=='LowerLeaf' and a<d['s']<b and abs(d['x']-x)<.001]
        links.append(dict(id=f'X{len(links)+1}',kind='door',name=name,grade=ROOM,
                          width=round(leaf['w']+.035,4),spaces=[key,f'E{approach:03}'],
                          points=[['E',round(leaf['s'],4),x,'E']]))
