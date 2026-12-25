from after374 import cells,M,X,W

def register(byid,spaces,links,add):
    for k,d,name,s in cells():
        add('D',*sorted((s,M)),*sorted((k*1.78,k*4.40)),'C',name)
        room=spaces[-1]
        room.pop('doors')
        room.update(grade='Comparative D plate · two berths, mirror fit provisional')
        byid[room['id']]=room
        links.append(dict(id='X%03d'%(len(links)+1),kind='door',name=name,
                          spaces=['D058',room['id']],points=[['D',s,k*X,'V']],
                          face='f',width=W,grade='D comparison · offset and hand fitted'))
