"""Resolve the old B027/029 service blocks without inventing shaft access."""
from lockers328 import BACK, LIGHT, TRUNK, limits

def register(q,nav,spaces,byid,links,add):
    from types import SimpleNamespace
    fore,aft,_=limits(SimpleNamespace(**q))
    def fit(i,a,b,l,r,kind,name):
        add('B',a,b,l,r,kind,name)
        ident='B%03d'%i
        room=spaces[-1]
        room.update(grade='14b and Love · extent fitted')
        if ident in byid:
            spaces.pop()
            byid[ident].update({k:room[k] for k in ('box','strip','name','kind','grade')})
        else:
            assert room['id']==ident
            byid[ident]=room
        return ident
    fit(26,79.84,98.15,-3.3,3.3,'S',byid['B026']['name'])
    fit(27,*TRUNK,-3.3,3.3,'V','Third boiler casing')
    fit(28,fore,aft,-3.3,3.3,'S','Stewards’ through stair and return')
    fit(29,BACK,LIGHT,-3.3,3.3,'V','Reciprocating engine casing')
    for i,(name,a,b,l,r,x,w) in enumerate(nav['lockers328'],64):
        ident=fit(i,a,b,l,r,'S',name)
        links.append(dict(id='X%03d'%(len(links)+1),kind='open edge',name=name,points=[['B',a,x]],
            grade='14b · Love opening · clear width fitted · closure unknown',
            width=w,spaces=[ident,'B028'],face='f'))
    fit(67,98.15,TRUNK[0],-3.3,3.3,'V','Forward vent, fan and tank strip at third uptake')
    fit(68,TRUNK[1],fore,-3.3,3.3,'V','After vent, fan and tank strip at third uptake')
    fit(69,LIGHT,129,-3.3,3.3,'V','Engine light and air trunk')
    for i in (184,185):
        v=links[i]
        assert v['name']=='Emergency engine access' and 'B029' in v['spaces']
        v['spaces'][v['spaces'].index('B029')]='B069'
        v.update(kind='review',grade='projected route conflicts with B Deck light and air trunk · no opening traced')
    # Retain the ID and position for research. A review is not a portal.
    v=links[1043]
    assert v['spaces']==['B027','B022']
    v.update(kind='review',grade='14b and Love · continuous casing boundary · no opening traced')
