"""Separate the cabins and centre reservation from the E Deck store."""
from peak370 import FRONT,REAR,CORE,DOOR,W,TAIL,SIDE,STEP,rooms

def register(byid,spaces,links,add):
    add('D',216.02,REAR,-CORE,CORE,'S','Stern centre enclosure · use unknown')
    row=spaces.pop()
    row.pop('doors')
    byid['D059'].clear()
    byid['D059'].update(row,id='D059',grade='D plate · C–E ladder passes through · D landing unconfirmed')
    # These two projections do not prove access on the intervening deck.
    for n in [202,203]:
        mark=links[n-1]
        assert 'D058' in mark['spaces']
        mark['spaces'][mark['spaces'].index('D058')]='D059'
        mark.update(kind='review',name='Peak ladder · no D landing established',
                    grade='Exhibit 14b · store below D · passage through D unproven')
    links[1065].update(kind='review',name='Stern centre enclosure · closure unresolved',
                       grade='Comparative D plate · no through door established',
                       points=[['D',216.02,0]],spaces=['D058','D059'])
    for k,name in rooms():
        l,r=sorted((k*CORE,k*SIDE))
        add('D',FRONT,STEP,l,r,'C',name)
        room=spaces[-1]
        room.pop('doors')
        room.update(grade='D plate and inquiry · stern cabin inferred · capacity unknown',
                    returnBox=[STEP,REAR,*sorted((k*CORE,k*TAIL))])
        byid[room['id']]=room
        links.append(dict(id='X%03d'%(len(links)+1),kind='door',name=name,
                          spaces=['D058',room['id']],points=[['D',FRONT,k*DOOR,'V']],
                          face='f',width=W,grade='D plate · swing and offset fitted'))
