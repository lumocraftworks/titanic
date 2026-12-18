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
    space((15.24,FORE,-14,14),'C','Forward transverse bank D-1 to D-8 · reserve','D065')
    space((a,24,-14,p),'C','Port D-10 and D-12 · reserve','D009')
    space((a,24,k,14),'C','Starboard D-9 and D-11 · reserve','D010')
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
    groups={**dict.fromkeys(range(1,9),'D065'),9:'D010',10:'D009',11:'D010',12:'D009',38:left,39:right}
    with (Path(__file__).resolve().parents[1]/'docs/spaces/d291.csv').open() as f:
        for row in DictReader(f):
            label=row['ref']
            if not label.startswith('D-'):continue
            n=int(label[2:])
            if n not in groups:continue
            x=round((int(row['entry_v'])-2015)/(60.40 if row['side']=='P' else 60.66),4)
            junction=P if x<p else S if x>k else C
            assert byid[junction]['box'][2]<x<byid[junction]['box'][3]
            if n in (38,39):
                point('door',label,[junction,groups[n]],a,x,'f','printed entry · width and swing fitted',PAIR_WIDTH)
                continue
            point('review',label+' · printed entrance only',[junction,groups[n]],
                  FORE if n<=8 else a,x,'f' if n<=8 else 'a','opening position estimated · no fitted leaf')
