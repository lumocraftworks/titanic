"""The D-41 recess, upper racquets flight and E turn. Study 346."""
from forward299 import CROSS,STBD,HALF

# x starboard, station aft. Keep the lower E to F flight and its
# return on the Gallery datum. The lower end of this run lies under D-41.
# Put the first riser just ahead of the F passage head at 22.1764
# so its raised edge never breaks through the walking surface.
FOOT=22.10
AXIS=4.80
WIDTH=1.04
TOP=CROSS[0]
INBOARD=4.22
NOTCH=23.067
WARD=3.688
STEP=24.43
ROOM=('D-41',1,STBD[0],3.02,20.365,23.83,22.58)

def build(q,nav,area,block,base,top,underside,wall,side,end,cover,floor):
    from rooms326 import GAP
    name,k,out,back,a,b,t=ROOM
    nav['room346']=ROOM
    nav['notch346']=[NOTCH,INBOARD,WARD,STEP]
    nav['fit346']=[]
    def place(kind,x,s,w,d):
        nav['fit346'].append([name,kind,x,s,w,d])
        nav['obstacles'].append(['d',s-d/2,s+d/2,x-w/2,x+w/2])
    # The numbered berth lies inboard, opposite the stippled symbol.
    place('Berth',3.498,a+1.042,.77,1.954)
    place('Settee',out-.327,a+.91,.515,1.68)
    place('Washstand',back+.34,b-.73,.542,.79)
    place('Dressing table',4.30,a+.265,.71,.39)
    place('Wardrobe',(WARD+INBOARD)/2,(b+STEP)/2,.416,.46)

    def landing(s):return q.levels['CourtE']
    def lower(l,r,u,v,head):
        block('chalk',l,r,u,v,landing,head)
        nav['obstacles'].append(['CourtE',u,v,l,r])
    # The old stair cut was directly above the lower flight. Deck
    # over the whole return, stopping at the actual corner of D-41.
    floor(3.32,5.95,15.4,19.44)
    floor(3.32,out,19.44,a)
    floor(back,out,a,NOTCH)
    floor(back,INBOARD,NOTCH,b)
    cover(back,out,a,TOP)
    area('d',a,NOTCH,back,out)
    area('d',NOTCH,b,back,INBOARD)
    side(back,a,b)
    end(a,back,out)
    # W is a small projection behind the washstand. Unlike the
    # comparative D plan, Love shows no closing door across this recess.
    floor(back,INBOARD,b,TOP)
    area('d',b,STEP,back,WARD)
    area('d',STEP,TOP,back,INBOARD)
    end(b,back,WARD)
    side(WARD,b,STEP)
    end(STEP,WARD,INBOARD)
    end(NOTCH,INBOARD,out)
    side(out,a,t-GAP/2)
    side(out,t+GAP/2,NOTCH)
    block('chalk',out-HALF,out+HALF,t-GAP/2,t+GAP/2,lambda s:base(s)+2.04,top)

    # Return on E. Join the underside of the rising D passenger deck.
    for x in (3.32,5.95):
        lower(x-HALF,x+HALF,15.4,FOOT,underside)
    lower(3.32,5.95,15.4-HALF,15.4+HALF,underside)
    for l,r in [(3.32,INBOARD),(out,5.95)]:
        lower(l,r,FOOT-HALF,FOOT+HALF,underside)
    for x in (INBOARD,out):
        lower(x-HALF,x+HALF,FOOT,NOTCH,underside)
        lower(x-HALF,x+HALF,NOTCH,TOP+HALF,top)
        nav['obstacles'].append(['d',NOTCH,TOP+HALF,x-HALF,x+HALF])
    lower(INBOARD,out,TOP-HALF,TOP+HALF,underside)
