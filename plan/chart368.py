"""Separate the hatch projections from the fitted D Deck inboard accommodation."""
from rooms368 import bands, layout, CASING
from returns306 import CASE,INNER
from rooms364 import WIDTH

def register(byid,spaces,links,add):
    byid['D085']['grade']='Comparative D plate · fitted between the projected hatch faces'
    for sign,wall,edge,a,b in bands():
        fore=sign<0
        key='D054' if fore else 'D086'
        hatch=links[125 if fore else 126]
        assert key in hatch['spaces']
        t=next(p[1] for p in hatch['points'] if p[0]=='D')
        assert abs(t+(-sign)*hatch['length']/2-edge)<.001
        start,end=(CASE,edge) if fore else (edge,round(t+hatch['length']/2,4))
        add('D',start,end,-INNER,INNER,'V',hatch['name']+' hatch trunk')
        hold=spaces.pop()
        hold.pop('doors')
        hold.update(id=key,grade='Cargo opening projected from C · adjacent enclosed strip unidentified')
        # Preserve the narrow intervening strip as an unentered reservation.
        # The plan does not establish a continuation of the hatch into it.
        hold['returnBox']=[min(wall,edge),max(wall,edge),0,CASING]
        byid[key].clear()
        byid[key].update(hold)
    for name,code,k,x,sign,wall,edge,a,b,l,r in layout():
        add('D',min(wall,edge),max(wall,edge),l,r,'C',name)
        room=spaces[-1]
        room.pop('doors')
        room['grade']='Comparative D plate · berth numeral read · fit and swing inferred'
        byid[room['id']]=room
        entry=dict(kind='door',name=name,points=[['D',wall,x,'j']],width=WIDTH,
            grade='Comparative D plate · cross passage entrance · axis and swing estimated',
            spaces=['D085',room['id']],face='a' if sign<0 else 'f')
        if sign<0:
            # Repurpose the two review markers, no longer assigned to a hatch.
            old=links[821+int(k>0)]
            assert old['kind']=='review' and 'D054' in old['spaces']
            old.update(entry)
        else:links.append(dict(entry,id='X%03d'%(len(links)+1)))
