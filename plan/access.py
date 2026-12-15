"""Reference axes in metres. Positive s aft, x starboard. Never edit viewer collisions here."""
from itertools import accumulate

# 1912 Wreck Commissioner's report, Watertight compartments. Positions are
# a fit from the forward waterline, not measured coordinates on the drawing.
FT=.3048
START=-36.65
LENGTHS=[46,45,51,51,54,57,57,57,60,36,69,57,63,54,57,36]
LIMITS=dict(zip('^ABCDEFGHJKLMNOP$', [START]+[round(START+v*FT,4) for v in accumulate(LENGTHS)]))
# Hold, Orlop, F and E door counts. The additional D tunnel door is separate.
DOORS={'C':'0010','D':'1010','E':'1010','F':'1020','G':'1010',
       'H':'1020','J':'1020','K':'1002','L':'1002','M':'1012','N':'1112','O':'1001'}
LEVELS={**dict.fromkeys('T','Boat'),'A':'A',
        **dict.fromkeys('WL','C'),**dict.fromkeys('UdV','D'),
        **dict.fromkeys('EewkNz','E'),**dict.fromkeys('fhlm','F'),**dict.fromkeys('gin','G'),
        **dict(zip('1234567','EDCBACB')),
        'j':'D','B':'B','P':'B','R':'Roof','S':'Roof','Q':'Roof','D':'Roof','F':'Roof',
        'H':'B','J':'A','K':'A','I':'C','M':'C','o':'D','p':'E','q':'F','r':'G'}
def connections(q,nav,layout):
    links=[]
    def link(kind,name,p,r,w,grade='model'):
        links.append(dict(id='X%03d'%(len(links)+1),kind=kind,name=name,points=[p,r],width=w,grade=grade))
    def point(level,s,x):
        return [LEVELS.get(level,level),s,x,level]
    for name,low,high,c,a,b,w,*axis in nav['stairs']:
        def end(l,u):return point(l,c,u) if axis else point(l,u,c)
        link('flight',name,end(low,a),end(high,b),w)
    for sign in [-1,1]:
        x=sign*layout['stair_offset']
        link('flight','Forecastle',point('W',layout['stair_run'],x),point('B',0,x),layout['stair_width'])
        for lo,hi,key in [('T','F','roofLadder'),('A','T','ladder')]:
            x,s=q[key]
            link('ladder',key,point(lo,s,sign*x),point(hi,s,sign*x),None)
    assert len(links)==106
    for l,x,a,b in nav['portals']:
        link('threshold','Passage transfer',point(l,(a+b)/2,x-.05),point(l,(a+b)/2,x+.05),b-a)
    for i,(s,length,width) in enumerate(zip(q['hatchStations'],[12,16.5,12,6.5,12,10],[14,20,20,9,18,18]),1):
        s+=length*FT/2*(1 if i in (4,5) else -1 if i==6 else 0)
        for x in ([-7.4916,7.4916] if i==4 else [0]):
            link('hatch','No. '+str(i),['B' if i in (1,4) else 'C',s,x],['Orlop',s,x],width*FT,'mouth modeled · lower reach inferred')
    for x in [-1.84,0,1.84]:
        for a,b in zip('EDCB','DCBA'):link('lift','First class',[a,49.14,x],[b,49.14,x],None,'inferred')
    for a,b in zip('FEDCB',['E','D','C','B','Boat']):
        link('lift','Second class · no A stop',[a,160.4,0],[b,160.4,0],None,'inferred')
    # A door count does not establish a transverse offset. The engine
    # passages through the bunkers carry their closures at the aft end.
    for letter,counts in DOORS.items():
        for d,count in zip(['Hold','Orlop','F','E'],counts):
            for x in {0:[],1:[0 if d in ('Hold','Orlop') else -5.78],2:[-5.78,5.78]}[int(count)]:
                s=LIMITS[letter]+(9*FT if d=='Hold' and letter in 'EFGHJ' else 0)
                link('bulkhead',letter+' bulkhead',[d,s,x],[d,s,x],None,'count documented · position inferred')
    s=LIMITS['D']+9*FT
    link('bulkhead','D second tunnel closure',['Hold',s,0],['Hold',s,0],None,'position inferred')
    for name,s,x,decks in [
        ('Forward bath stair',57,4.5,'EF'),('Court gallery stair',19,3,'FG'),
        ('Mail stair',14,4,'FG'),('Mail handling',12,4,['G','Orlop']),
        ('Emergency engine access',128,5,['E','D','C','B','A','Boat']),
        ('Firemen’s passage',-16,0,['G','Orlop','Lower','Hold']),
        ('Galley service',114,-6,'DEF'),('Linen service',46,-6,'EF'),
        ('Engineering access',136,-6,['E','F','G','Orlop','Hold']),
        ('Turbine access',151,-6,['E','F','G','Orlop','Hold']),
        ('Cold stores',170,5,['G','Orlop']),('Steering access',220,0,['C','D','E','F','G']),
        ('Forepeak access',-27,0,['C','D','E','F','G','Orlop','Lower','Hold'])]:
        for a,b in zip(decks,decks[1:]):link('proposed',name,[a,s,x],[b,s,x],None,'inferred')
    for letter in 'DEFGHJ':
        s=LIMITS[letter]+5
        for a,b in zip(['E','F','G','Orlop'],['F','G','Orlop','Hold']):
            link('proposed','Stokehold access '+letter,[a,s,-4],[b,s,-4],None,'inferred')
    return links
