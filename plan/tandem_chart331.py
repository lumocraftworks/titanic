"""Keep the 24 established opening IDs and resolve the old group envelopes."""
from tandem331 import LIMITS
from branches320 import W,lining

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
        assert abs(gate['points'][0][2]-x)<.38,(name,gate,x)
        # Only the inner cabin immediately aft of each branch inherits
        # the former bank ID. D009/010 retain the unbuilt forward ends.
        keep=bank if not outer and t<a else None
        left,right=(l-W,r+.04) if key[0]=='P' and not outer else (
             (l-.04,r+W) if not outer else (l,r+W) if key[0]=='P' else (l-W,r))
        room=reserve(keep,round(a-W,5),round(b+W,5),left,right,name,
                     'Love 006 · number and entry side printed · dimensions and swing fitted')
        if outer:
            for row in byid[room]['strip']:
                i=1 if x<0 else 2
                row[i]=round(lining(key,x,row[0]),4)
        gate.update(kind='door',name=name,points=[['D',t,x,'d']],width=width,
                    grade='Love 006 · fitted entry and hand',spaces=[branch,room])
    # Retire no earlier review marker. The starboard remainder had only
    # the two printed entries at branch 3, both now assigned to cabins.
    links.append(dict(id='X%03d'%(len(links)+1),kind='review',width=None,
        name='Fourth starboard crossway · racquets fit unresolved',
        grade='Love 006 · review at shell-light station only · no route',
        spaces=['D010','D008'],points=[['D',19.9,6.68]],face='p'))

    # Register both entrance recesses and the narrower forward
    # landing. Keep established alley IDs, append the two side arches.
    from forward299 import PORT,STBD,STEP,ARCH,SCREEN
    end=LIMITS[0][1]
    def reshape(key,start,stop,extra=None):
        o=byid[key]
        l,r=o['box'][2:]
        def strip(a,b,left,right):
            add('D',a,b,left,right,o['kind'],o['name'])
            return spaces.pop()['strip']
        o.update(box=[start,stop,l,r],strip=strip(start,stop,l,r))
        if extra:
            a,b,left,right=extra
            o['returnBox']=extra
            if b==start:
                o['strip']=strip(a,b-.001,left,right)+o['strip']
            else:
                assert a==start
                o['strip']=strip(a,b-.001,min(l,left),max(r,right))+strip(b,stop,l,r)
    # Keep the central bath and uptake reserve closed. Extend its
    # three contiguous strips to the after line shared with D-34/35.
    baths=byid['D011']
    for box in ['box','returnBox','aftBox']:
        assert baths[box][1]==48
        baths[box][1]=end
    reshape('D013',STEP,byid['D013']['box'][1],[end,STEP,PORT[1],STBD[0]])
    baths['strip'][-1]=byid['D013']['strip'][0].copy()
    for key,alley,idx,x,hand in [('D012','D007',1226,PORT[1],'port'),
                                 ('D014','D008',699,STBD[0],'starboard')]:
        reshape(alley,byid[alley]['box'][0],end)
        reshape(key,end,byid[key]['box'][1],[end,STEP,*sorted((x,-SCREEN if x<0 else SCREEN))])
        mouth=links[idx-1]
        assert mouth['id']=='X%d'%idx and mouth['spaces']==[alley,'D013']
        mouth['points'][0][1]=end
        mouth.update(name='Longitudinal alley to entrance · '+hand,spaces=[alley,key],
                     grade='Love 006 · continuous passage · boundary fitted')
        links.append(dict(id='X%03d'%(len(links)+1),kind='open edge',
            name='Arched opening to lift landing · '+hand,points=[['D',sum(ARCH)/2,x,'d']],
            grade='Love 006 · arch printed · span, height and profile fitted',
            spaces=[key,'D013'],width=round(ARCH[1]-ARCH[0],4),face='s' if x<0 else 'p'))
