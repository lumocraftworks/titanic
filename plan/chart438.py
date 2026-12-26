"""Study 438. Starboard passage, passenger branches and casing returns."""
def register(nav,byid,links,spaces,add,fit,floor):
    def branch(key,centre,fore,aft,new):
        name=('E-18 to E-21' if new else 'E-9/10 and E-16/17')+' branch'
        if new:
            add('E',fore,aft,7.52,12.35,'R',name)
            byid[key]=spaces[-1]
            assert byid[key]['id']==key and len(links)==1768
            gate=dict(id='X1769')
            links.append(gate)
        else:
            fit(43,(fore,aft,7.52,12.35),name=name,deck='E')
            gate=links[847]
            assert gate['id']=='X848'
        byid[key].update(kind='R',grade='White Star 004 · width and axis inferred')
        gate.update(kind='open edge',name=name+' mouth',spaces=['E016',key],
                    points=[['E',centre,7.52,'E']],width=round(aft-fore-.074,4),
                    grade='White Star 004 · estimated width')
    branch('E043',*nav['eBranch436'][0],False)
    branch('E099',*nav['eBranch436'][1],True)
    fit(44,(48.70,55.90,7.52,13.22),deck='E')
    byid['E044']['grade']='Inquiry · first-class assignment unconfirmed · entrance fitted'
    assert links[848]['points']==[['E',51.91,7.52,'E']]
    # Keep both the corner from study 346 and the stair proposal at s30.
    # The original return and two flanks of the new rooms give four boxes.
    service=byid['E053']
    a,b,l,r=service['box']
    fore,aft=nav['lowerRooms'][326][1],nav['lowerRooms'][330][2]
    inner=nav['lowerRooms'][326][3]
    tail=(aft,b,inner,r)
    fit(53,(a,b,l,inner),service['returnBox'],(a,fore,inner,r),tail,deck='E')
    service.update(grade='Love 006 and 004 · comparative D and E · fitted reserve')
    # The former estimated passage at s34.71 faces the E-12 wall.
    assert links[1093]['id']=='X1094'
    links[1093].update(kind='review',name='Former service estimate · solid wall beside E-12',
                      spaces=['E016','E109'],grade='White Star 004 · use individual entrance X1779')
    for i,(rid,n) in enumerate(zip((132,133,134,135,136,324,325,326,327,328,329,330,331),
                                   (9,10,16,17,18,19,20,21,11,12,14,15,None))):
        k,a,b,l,r,label=nav['lowerRooms'][rid-1]
        name=label.split(' · ')[-1]
        assert k=='E' and (name==f'E-{n}' if n else 'stewardess' in name.lower())
        add('E',a,b,l,r,'C' if n else 'S',name)
        room=spaces[-1]
        key=room['id']
        assert key=='E'+str(100+i)
        byid[key]=room
        room['grade']='White Star 004 · '+('numbered cabin' if n else 'stewardess')+' · geometry and swing inferred'
        if i<8:
            start,end,outer=nav['eReturns436'][i//2]
            sign=1 if end>start else -1
            first,last=(a,b) if sign>0 else (b,a)
            steps=[(first,9.62),(start,9.62),(end,10)]
            if i%2==0:
                steps.extend([(round(end+sign*.0001,4),outer),(last,outer)])
                room['returnBox']=[min(end,last),max(end,last),r,outer]
            else:assert end==last
            room['strip']=[[s,l if i%2==0 else x,x if i%2==0 else r,round(floor('E',s),4)]
                           for s,x in sorted(steps)]
        owner='E043' if i<4 else 'E099' if i<8 else 'E016'
        leaf,=[d for d in nav['leaves'] if d['family']=='LowerLeaf' and d['label']==label and not d.get('secondary')]
        assert len(links)==1769+i
        links.append(dict(id=f'X{1770+i}',kind='door',name=label,spaces=[owner,key],
                          points=[['E',round(leaf['s'],4),round(leaf['x'],4),'E']],width=round(leaf['w']+.035,4),
                          grade='White Star 004 · doorway position and hand fitted'))
