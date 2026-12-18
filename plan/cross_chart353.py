"""Keep Love 006 openings to the forward banks distinct from tested doors."""
from csv import DictReader
from pathlib import Path
from cross353 import FORE,AFT,ROOM,PORT,STBD,HALF,LIGHTS
from notch346 import ROOM as STARBOARD
from rooms326 import WIDTH
from pair357 import WIDTH as PAIR_WIDTH

def register(byid,spaces,links,add):
    def space(bounds,kind,name,old=None):
        add('D',*bounds,kind,name)
        row=spaces[-1]
        row.pop('doors')
        row['grade']='Love 006 · reserve only' if old or 'reserve' in name else 'Love 006 · lining fitted'
        if old:
            spaces.pop()
            row['id']=old
            byid[old].clear()
            byid[old].update(row)
        else:byid[row['id']]=row
        return row['id']
    def point(kind,name,groups,s,x,face,grade,width=None,old=None):
        if old:
            link=links[old-1]
            assert link['id']=='X'+str(old)
        else:
            link=dict(id='X%03d'%(len(links)+1))
            links.append(link)
        link.update(kind=kind,name=name,spaces=groups,points=[['D',s,x,'d']],
                    width=width,face=face,grade='Love 006 · '+grade)
    name,_,out,back,a,b,t=ROOM
    p,i=PORT
    j,k=STBD
    import fore361
    byid['D006']['box'][1]=fore361.FRONT
    byid['D006']['grade']='Inquiry · covered promenade · aft wall and light ownership fitted'
    import bank360
    space((a,24,-bank360.DIV,p),'C','D-10','D009')
    space((a,24,k,bank360.DIV),'C','D-9','D010')
    for ident in ('D009','D010'):byid[ident]['grade']='Love 006 · lining fitted'
    room=space((a,b,out,back),'C',name)
    left=space((a,b,back,0),'C','D-38')
    P=space((FORE,a,-14,p),'R','Forward crossway P4')
    C=space((FORE,a,i,j),'R','Forward crossway between alleys')
    S=space((FORE,a,k,14),'R','Forward crossway S4')
    # Retain the old pair ID on port. Append D-39 after the published
    # crossway IDs and replace the two former review markers in place.
    right=space((a,b,0,STARBOARD[3]),'C','D-39')
    point('review','Former X1086 · inside forward bank',['D065'],18.33,-5.51,'p',
          'old estimate conflicts with printed cabin bank · no through route',old=1086)
    for x,u,v,s,old in [(p,P,'D007',LIGHTS[0],None),(i,'D007',C,(a+FORE)/2,None),
                        (j,C,'D008',(a+FORE)/2,None),(k,'D008',S,LIGHTS[1],1664)]:
        point('open edge','Forward crossway · alley junction',[u,v],s,x,'s',
              'continuous crossway · boundary fitted',round(a-FORE-2*HALF,4),old)
    point('door',name,['D007',room],t,out,'s','door printed · swing and width fitted',WIDTH)
    port=space((a,24,-bank360.LIMIT,-bank360.DIV),'C','D-12')
    star=space((a,24,bank360.DIV,bank360.LIMIT),'C','D-11')
    forward={}
    for label,_,_,_,l,r,_,x,_,outer,hand in fore361.rooms():
        ident=space((fore361.FRONT,FORE,round(l,4),round(r,4)),'C',label,'D065' if label=='D-4' else None)
        byid[ident]['grade']='Love 006 · lining fitted'
        forward[int(label[2:])]=ident
    groups={**forward,9:'D010',10:'D009',11:star,12:port,38:left,39:right}
    with (Path(__file__).resolve().parents[1]/'docs/spaces/d291.csv').open() as f:
        for row in DictReader(f):
            label=row['ref']
            if not label.startswith('D-'):continue
            n=int(label[2:])
            if n not in groups:continue
            x=round((int(row['entry_v'])-2015)/(60.40 if row['side']=='P' else 60.66),4)
            junction=P if x<p else S if x>k else C
            assert byid[junction]['box'][2]<x<byid[junction]['box'][3]
            if 9<=n<=12:
                fitted=next(r[7] for r in bank360.rooms() if r[0]==label)
                point('door',label,[junction,groups[n]],a,fitted,'f','printed entry · centre and swing fitted',bank360.WIDTH)
                continue
            if n in (38,39):
                point('door',label,[junction,groups[n]],a,x,'f','printed entry · width and swing fitted',PAIR_WIDTH)
                continue
            fitted=next(r[7] for r in fore361.rooms() if r[0]==label)
            point('door',label,[junction,groups[n]],FORE,fitted,'a','printed entry · centre and swing fitted',fore361.WIDTH)
