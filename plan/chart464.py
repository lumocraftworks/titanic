"""Separate the two hatch projections from the walking surfaces of F Deck."""
CROSS='Comparative F · crossing ahead of No. 2 · width and position fitted'
ROW='Inquiry · third class · forward rooms and doorway divisions inferred'
LANE='Comparative F · fitted approach · C division unresolved'

def register(nav,byid,links,spaces,add,fit):
    assert len(links)==1806
    for n,grade,box,returns in [
        (3,LANE,(-.73,6.63,-5.05,-3.65),()),
        (4,LANE,(-.78,6.63,3.52,4.95),()),
        # Retain the unbuilt banks between the watch and the landing.
        (5,ROW,(-.62,6.52,-7.59,-5.05),((-8.9132,-.73,-7.59,0),(-.73,-.62,-7.59,-5.05))),
        (6,ROW,(-.78,6.56,4.95,7.68),((-8.9132,-6.46,0,7.31),(-6.46,-.78,0,3.29))),
        (15,CROSS,(-.73,.115,-3.65,3.52),())]:
        fit(n,box,*returns,deck='F',name='Cross passage forward of No. 2 hatch' if n==15 else None)
        byid[f'F{n:03}']['grade']=grade
    for key,kind,name,box,grade in [
        ('F089','V','No. 2 hatch clearance',(.115,5.42,-3.65,3.52),'Projected opening · casing inferred'),
        ('F090','V','No. 3 hatch clearance',(7.13,11.58,-3.65,3.52),'Projected opening · casing inferred'),
        ('F091','R','Forward third-class stair landing',(-6.46,-.78,3.29,7.31),'Inquiry · double stair to E and single to G · landing fitted'),
        ('F092','R','Port return between hatch casings',(5.42,7.13,-3.65,-1.48),LANE)]:
        add('F',*box,kind,name)
        assert spaces[-1]['id']==key
        byid[key]=spaces[-1]
        byid[key]['grade']=grade
    for n,key in [(122,'F089'),(123,'F090'),(11,'F091'),(12,'F091'),(13,'F091')]:
        ids=links[n-1]['spaces']
        ids[ids.index('F015' if n>100 else 'F006')]=key
    links[285].update(kind='review',grade='Local ladder unconfirmed · use starboard third-class stairs')

    def record(n,name,kind,keys,s,x,grade,width=None):
        if n==len(links)+1:links.append(dict(id=f'X{n}'))
        assert links[n-1]['id']==f'X{n}'
        links[n-1].update(kind=kind,name=name,spaces=keys,points=[['F',s,x,'f']],grade=grade,width=width)

    for n,key,x in [(1109,'F003',-3.65),(1110,'F004',3.52)]:
        record(n,'Cross passage to '+('port' if x<0 else 'starboard'),'open edge',[key,'F015'],-.30,x,CROSS,.771)
    record(1161,'Port return aft approach','open edge',['F007','F092'],6.85,-3.65,LANE)
    record(1162,'Starboard aisle at C','open edge',['F008','F004'],6.63,4.23,LANE)
    record(1807,'Forward stair to starboard aisle','open edge',['F091','F004'],-.78,4.23,CROSS)
    for n,index in [(872,182),(873,172),(1808,183),(1809,184),(1810,173),(1811,174)]:
        level,a,b,l,r,label=nav['lowerRooms'][index-1]
        assert level=='f' and label=='F Deck · Forward third-class cabin'
        x=l if l>0 else r
        door,=[d for d in nav['leaves'] if d['label']==label and a<d['s']<b and abs(d['x']-x)<.001]
        keys=['F005','F003'] if x<0 else ['F006','F004']
        record(n,label.split(' · ')[1]+' · '+('port' if x<0 else 'starboard'),'door',
               keys,round(door['s'],4),x,ROW,round(door['w']+.035,4))
    record(1812,'Port return forward approach','open edge',['F003','F092'],6.29,-3.65,LANE)
