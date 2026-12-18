"""Forward D crossway, P4 and S4. See studies 291 and 353."""
from forward299 import PORT,STBD,FORE,HALF,CROSS
from notch346 import ROOM as STARBOARD
AFT=STARBOARD[4]
ROOM=('D-40',-1,PORT[1],-3.04,AFT,23.83,22.805)
LIMIT=12.35
LIGHTS=(19.85,19.90)

def ends():
    for key,k,entry,s in [('P4',-1,PORT[0],LIGHTS[0]),('S4',1,STBD[1],LIGHTS[1])]:
        yield key,k,entry,k*LIMIT,s,FORE,AFT

def build(q,nav,area,side,end,block,base,top,floor,cover,edge):
    from rooms326 import GAP
    name,k,out,back,a,b,t=ROOM
    nav['room353']=ROOM
    nav['fit353']=[]
    def place(kind,x,s,w,d):
        nav['fit353'].append([name,kind,x,s,w,d])
        nav['obstacles'].append(['d',s-d/2,s+d/2,x-w/2,x+w/2])
    place('Berth',out+.478,a+1.042,.77,1.954)
    place('Settee',back-.327,a+1.005,.515,1.83)
    place('Washstand',back-.34,b-.65,.542,.79)
    place('Dressing table',out+1.23,a+.265,.71,.39)
    place('Wardrobe',out+.39,b-.26,.61,.37)
    # Port E passage supplies the slab to x=edge. Bath 1
    # supplies the aft wall of D-40. Do not double either face.
    area('d',a,b,out,back)
    cover(out,back,a,b)
    floor(edge,back,a,b)
    side(back,a,b)
    side(out,a,t-GAP/2)
    side(out,t+GAP/2,CROSS[0])
    block('chalk',out-HALF,out+HALF,t-GAP/2,t+GAP/2,lambda s:base(s)+2.04,top)

    # At the D-41 end, the E spectator return already has a roof.
    floor(edge,3.32,FORE,a)
    area('d',FORE,a,out,STBD[0])
    cover(out,STBD[0],FORE,a)
    from fore361 import build as forward_bank
    forward_bank(q,nav,area,side,end,block,base,top,floor)
    end(a,out,back)
    from pair357 import build as pair
    pair(nav,area,side,end,block,base,top,floor,cover,back,STARBOARD[3],a,b)
    nav['cross353']=[]
    for key,hand,entry,lining,s,u,v in ends():
        l,r=sorted((entry,lining))
        shared=q.passage['centre']-q.passage['width']/2 if hand<0 else entry
        floor(*sorted((shared,lining)),u,v)
        cover(l,r,u,v)
        from bank360 import build as bank
        bank(nav,area,side,end,block,base,top,floor,cover,entry,
             shared if hand<0 else q.passage['starboard'][0]+q.passage['starboard'][1]/2,hand)
        area('d',u,v,l,r)
        nav['obstacles'].append(['d',u,v,lining-.02,lining+.02])
        nav['cross353'].append([key,entry,s,lining-hand*.98])
