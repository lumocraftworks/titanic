"""G Deck cabin reservations and the passage forward of No. 2."""
BANK='Inquiry · 26 rooms for 106 · forward reserve and six fitted bays inferred'
CROSS='Comparative G · passage forward of No. 2 · width and ends inferred'
LANE='Comparative G · straight passage fitted · branches unresolved'


def register(nav,byid,links,spaces,add,fit):
    assert len(links)==1812
    # Keep the unbuilt forward banks separate from the starboard landing.
    fit(4,(-.78,6.56,-7.68,-4.95),(-8.9132,-.78,-6.48,0),deck='G')
    fit(6,(-.78,6.56,4.95,7.68),(-8.9132,-6.46,0,6.48),(-6.46,-.78,0,3.29),deck='G')
    for key in ('G004','G006'):byid[key]['grade']=BANK
    fit(5,(.115,6.56,-3.52,3.52),name='No. 2 hatch clearance',deck='G')
    byid['G005'].update(kind='V',grade='Projected opening · casing and aft closure fitted')
    for key,name,box,grade in [
        ('G075','Port third-class aisle',(-.78,6.56,-4.95,-3.52),LANE),
        ('G076','Starboard third-class aisle',(-.78,6.56,3.52,4.95),LANE),
        ('G077','Cross passage forward of No. 2 hatch',(-.78,.115,-3.52,3.52),CROSS),
        ('G078','Forward third-class stair landing',(-6.46,-.78,3.29,7.0),
         'Inquiry · single flight to F · landing fitted')]:
        add('G',*box,'R',name)
        assert spaces[-1]['id']==key
        byid[key]=spaces[-1]
        byid[key]['grade']=grade
    for n,old,key in [(13,'G006','G078'),(286,'G004','G075')]:
        ids=links[n-1]['spaces']
        ids[ids.index(old)]=key
    assert links[285]['kind']=='review'

    def record(name,kind,keys,s,x,grade,width=None):
        links.append(dict(id=f'X{len(links)+1}',name=name,kind=kind,spaces=keys,
                          points=[['G',s,x,'g']],grade=grade,width=width))

    record('Stair to starboard aisle','open edge',['G078','G076'],-.78,4.23,LANE)
    for hand,key in [(1,'G076'),(-1,'G075')]:
        record('Cross passage to '+('port' if hand<0 else 'starboard'),
               'open edge',[key,'G077'],-.33,hand*3.52,CROSS,.821)
    for index in (177,178,179,215,216,217):
        level,a,b,l,r,label=nav['lowerRooms'][index-1]
        assert level=='g' and label=='G Deck · Forward third-class cabin'
        # 480. The first three doors per side now open from transverse passages.
        s=b if index in (177,215) else a
        door,=[d for d in nav['leaves'] if d['label']==label and l<d['x']<r and abs(d['s']-s)<.001]
        x=round(door['x'],4)
        keys=['G004','G075'] if x<0 else ['G006','G076']
        record('Forward third-class cabin · '+('port' if x<0 else 'starboard'),'door',
               keys,round(door['s'],4),x,BANK,round(door['w']+.035,4))
