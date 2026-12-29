"""E Deck slides at N and O. Pocket hand and support geometry are fitted."""
from slides287 import HEIGHT,SILL,lateral
N=177.6244
WIDTH=4.5*.3048
SLOT=(N+.037,N+.297)

O=194.0836
O_SLOT=(O+.037,O+.297)
def install(ctx):
    from passage import N_IN,N_OUT,N_LANE,O_IN,O_OUT,ST_IN,ST_OUT
    slide(ctx,N,N_IN,N_OUT,N_LANE,WIDTH,SLOT,1.32,'after','N bulkhead',544,'X176')
    # Payne gives 11 ft 3 in port, 4 ft clear at O. Park aft of the
    # shaft escape trial. Keep its possible side exit free of the slot.
    slide(ctx,O,O_IN,O_OUT,11.25*.3048,4*.3048,O_SLOT,1.17,'stern','O bulkhead',551,'X179')
    # Payne, N starboard. Keep the secondary door estimate distinct from the
    # fitted passage axis. The pocket is inboard on the aft face.
    slide(ctx,N,ST_IN,ST_OUT,12.25*.3048,3*.3048,SLOT,2.08,'after','N bulkhead',553,'X177',hand=1)

def slide(ctx,station,inner,outer,lane,width,slot,stop,region,label,study,key,hand=-1):
    from lower36 import Wing
    from doors29 import leaves
    w=Wing(ctx,'E',hand,2.6232)
    a,b=lane-width/2,lane+width/2
    # Keep the pocket wholly aft of the possible electrical escape.
    # The plate slides toward the centreline. No new walking surface.
    front,back=slot
    w.piece(station-.037,station+.32,stop,inner,-.12,.12,'deck')
    w.piece(station-.037,front,stop,inner-.041,0,2.19)
    w.piece(back,station+.32,stop,inner-.041,0,2.19)
    w.piece(front,back,stop,stop+.05,0,2.19)
    w.piece(station-.037,station+.32,stop,inner-.041,2.19,.036)
    w.end(station,inner+.041,a-.06)
    w.end(station,b+.06,outer-.041)
    for x in (a-.03,b+.03):
        w.nav['obstacles'].append(['E',station-.075,station+.075,*w.bounds(x-.03,x+.03)])
        w.piece(station-.075,station+.075,x-.03,x+.03,0,HEIGHT+SILL+.064,'iron')
    w.piece(station-.037,station+.037,a-.06,b+.06,HEIGHT+SILL+.064,w.head-HEIGHT-SILL-.064)
    w.nav['obstacles'].append(['E',station+.046,station+.315,*w.bounds(inner,a)])
    def graded(x,s,k):
        return w.deck(x,s,k)+w.z(s)-w.q.levels[k]
    lateral(w.batches,graded,station,hand*lane,'E',region,label,study,key,
            face=1,opening_width=width)
    w.nav['leaves'].append(leaves[-1])
