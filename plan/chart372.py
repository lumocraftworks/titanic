"""Retain the historical marker IDs. Record the actual cabin entrances."""
from reserve372 import FORE,AFT,HALF

def register(byid,spaces,links,add):
    room=byid['D037']
    room.update(auxFlat372=[FORE,AFT,-HALF,HALF],
                grade='Inquiry and Shipbuilder · two emergency sets · flat extent inferred · turbine access unresolved')
    for old,new,room in [(820,1701,'D051'),(821,1708,'D052')]:
        mark=links[old-1]
        entry=links[new-1]
        assert room in mark['spaces'] and room in entry['spaces'] and entry['kind']=='door'
        mark.update(name='Superseded cabin-bank mark · use '+entry['id'],
                    grade='Study 372 · passage entrance replaces former cabin estimate')
