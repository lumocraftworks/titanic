"""D-43 return and boiler uptake with no passenger floor."""
import core369 as c

def register(byid,spaces,links,add):
    from core363 import WIDTH
    room=byid['D104']
    assert list(room['box'])==[c.A,c.B,c.L,c.R]
    room.update(name=c.NAME,kind='S',grade='Love 006 · alley opening · use unknown')
    gate=next(g for g in links if g['id']=='X1644')
    gate.update(name=c.NAME,kind='door',spaces=['D104','D008'],width=WIDTH,
                points=[['D',c.STATION,c.R,'d']],face='s',
                grade='Love 006 · opening at alley · width and swing estimated')
    byid['D011'].update(kind='V',grade='Comparative C D E plates · sealed casing · duct details inferred')
    marker=next(g for g in links if g['id']=='X1654')
    marker.update(grade='No D Deck approach established · maintenance review only')
