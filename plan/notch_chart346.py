"""Keep existing flight and approach IDs through the D-41 refit."""
from notch346 import FOOT,NOTCH,INBOARD,ROOM,TOP,WARD,STEP
from forward299 import PORT,STBD,CROSS
from rooms326 import WIDTH

def register(byid,links,spaces,add,fit):
    name,_,out,back,a,b,t=ROOM
    left=PORT[1]
    end=CROSS[1]
    def reshape(deck,n,*parts,label=None):
        o=byid[deck+str(n).zfill(3)]
        for key in ['returnBox','aftBox']:o.pop(key,None)
        fit(n,*parts,deck=deck,name=label)
        o['grade']='Love 006 · comparative D and E · fit inferred'
    reshape('D',65,(15.24,a,left,out),(a,b,left,back),
            label='Forward inboard rooms · reserve')
    reshape('D',66,(TOP,end,INBOARD,out),(NOTCH,TOP,INBOARD,out))
    reshape('D',84,(TOP,end,left,INBOARD),(b,STEP,back,WARD),(STEP,TOP,back,INBOARD))
    # E088 covers only the existing passage and its short after extension.
    e=byid['E053']['box']
    reshape('E',53,(FOOT,*e[1:]),(21.42,FOOT,e[2],3.32))
    reshape('E',88,(15.7,FOOT,3.32,e[3]),(15.7,21.42,e[3],6.4))
    flight=links[101]
    assert flight['name']=='Racquets D'
    flight.update(spaces=['E088','D066'],grade='Love 006 · stair in notch · lower end inferred')
    for n,x,one,two in [(700,out,'D066','D008'),(1596,INBOARD,'D084','D066')]:
        link=links[n-1]
        assert link['id']=='X'+str(n) and link['kind']=='open edge'
        link.update(spaces=[one,two],name='Racquets stair head · open passage',
                    points=[['D',sum(CROSS)/2,x]],width=.92,face='s',
                    grade='Love 006 · landing division fitted')
    add('D',a,NOTCH,back,out,'C',name)
    o=spaces[-1]
    assert o['id']=='D144'
    o.pop('doors')
    byid[o['id']]=o
    reshape('D',144,(a,NOTCH,back,out),(NOTCH,b,back,INBOARD),(b,STEP,WARD,INBOARD))
    links.append(dict(id='X%03d'%(len(links)+1),kind='door',name=name,face='s',
                      width=WIDTH,spaces=['D008',o['id']],points=[['D',t,out,'d']],
                      grade='Love 006 · opening printed · swing and width fitted'))
