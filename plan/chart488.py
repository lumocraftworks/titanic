"""C bulkhead. Retain the opening count and give the recess its own access."""
PLATE='Inquiry · single lateral door · port offset and size secondary · parking fitted'
LANE='Comparative F · alley and turn fitted to projected hatch limits'


def register(nav,byid,links,spaces,add,fit):
    d,=[t for t in nav['leaves'] if t.get('gate488')=='X147']
    c=6.6316
    assert abs(d['s']-c+.115)<.001
    fit(3,(-.73,c,-5.05,-3.65),(5.42,c,-3.65,-3.165),deck='F')
    fit(4,(-.78,c,3.52,4.95),deck='F')
    fit(7,(c,22.1764,-4.95,-3.65),(19.80,22.1764,-3.65,-3.165),(c,8.55,-3.65,-3.165),deck='F')
    fit(8,(7.41,15.4,3.65,5.29),(c,7.41,3.52,4.95),(7.41,12.46,3.52,3.65),deck='F')
    fit(90,(7.41,11.58,-3.165,3.52),(8.55,11.58,-3.65,-3.165),deck='F')
    byid['F090']['grade']='Projected opening · casing and port return fitted'
    fit(92,(5.42,c,-3.165,-1.48),name='Port recess ahead of C bulkhead',deck='F')
    add('F',c,7.41,-3.165,3.52,'R','Cross passage ahead of No. 3 hatch')
    assert spaces[-1]['id']=='F093'
    byid['F093']=spaces[-1]
    for key in ('F003','F004','F007','F008','F092','F093'):byid[key]['grade']=LANE
    assert links[146]['id']=='X147' and links[146]['kind']=='bulkhead'
    links[146].update(points=[['F',c,round(d['x'],4),'f']],spaces=['F003','F007'],
                      width=round(d['w'],4),grade=PLATE)
    for n,name,ids,s,x in [
        (1161,'Port turn aft of C',['F007','F093'],7.02,-3.165),
        (1162,'Starboard turn aft of C',['F008','F093'],7.02,3.52),
        (1812,'Port recess ahead of C',['F003','F092'],5.88,-3.165)]:
        assert links[n-1]['id']==f'X{n}'
        links[n-1].update(name=name,points=[['F',s,x,'f']],spaces=ids,grade=LANE)
