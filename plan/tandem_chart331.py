"""Keep the 24 established opening IDs and resolve the old group envelopes."""
from tandem331 import LIMITS
from branches320 import W

def register(nav,byid,spaces,links,add):
    def reserve(ident,a,b,l,r,name,grade):
        add('D',a,b,l,r,'C',name)
        room=spaces[-1]
        room.pop('doors')
        room['grade']=grade
        if ident:
            spaces.pop()
            byid[ident].update({key:value for key,value in room.items() if key!='id'})
            return ident
        byid[room['id']]=room
        return room['id']

    for ident in ('D009','D010'):
        o=byid[ident]
        reserve(ident,o['box'][0],LIMITS[-1][0],*o['box'][2:],o['name'],
                'Love 006 · forward of third cabin group · division unresolved')
    for name,key,a,b,l,r,t,x,width,outer,hinge in nav['tandem331']:
        # Initial chart registration matched the Love entry to the side
        # passage. Keep that review point's identity on the fitted leaf.
        (gate,)=[v for v in links if v['name']==name+' · entry on printed plan']
        (branch,)= [i for i in gate['spaces'] if byid[i]['kind']=='R']
        (bank,)= [i for i in gate['spaces'] if byid[i]['kind']=='C']
        assert gate['kind']=='review' and abs(gate['points'][0][1]-t)<.001
        assert abs(gate['points'][0][2]-x)<{'D-17':.558,'D-24':.467,'D-25':.414}.get(name,.38),(name,gate,x)
        # Only the inner cabin immediately aft of each branch inherits
        # the former bank ID. D009/010 retain the unbuilt forward ends.
        keep=bank if not outer and t<a else None
        left,right=(l-W,r+.04) if key[0]=='P' and not outer else (
             (l-.04,r+W) if not outer else (l,r+W) if key[0]=='P' else (l-W,r))
        room=reserve(keep,round(a-W,5),round(b+W,5),left,right,name,
                     'Love 006 · number and entry side printed · dimensions and swing fitted')
        gate.update(kind='door',name=name,points=[['D',t,x,'d']],width=width,
                    grade='Love 006 · fitted entry and hand',spaces=[branch,room])
    # Retire no earlier review marker. The starboard remainder had only
    # the two printed entries at branch 3, both now assigned to cabins.
    links.append(dict(id='X%03d'%(len(links)+1),kind='review',width=None,
        name='Fourth starboard crossway · racquets fit unresolved',
        grade='Love 006 · review at shell-light station only · no route',
        spaces=['D010','D008'],points=[['D',19.9,6.68]],face='p'))
