"""Exhibit 14b, the seven stepped wardrobe-suite lobbies. See sprint423."""
# Original wardrobe partitions retained as adjacency seeds.
BANKS={64:(73.19,74.23,75.65,74.42),68:(82.50,83.54,85.05,83.4),
       80:(108.04,109.08,110.27,109.155),57:(73.19,74.23,75.65,74.42),
       61:(82.50,83.54,85.05,83.4),67:(95.51,96.94,97.98,97.04),
       73:(108.04,109.08,110.27,109.155)}
SEED={}
ROOMS={}
GATES={}
FITS={}
LOBBIES={}
PAIRS={}
for n,(a,t,b,old) in BANKS.items():
    k=1 if n%2 else -1
    prefix='Starboard ' if k==1 else 'Port '
    wc,bath,lobby=[prefix+label+' '+str(n) for label in ('WC','bath','bath lobby')]
    PAIRS[n]=(wc,bath,lobby)
    wu,wv,bu,bv=(t,b,a,t) if n==67 else (a,t,t,b)
    SEED[wc]=[a,old,*sorted((11.18*k,13.57*k))]
    SEED[bath]=[old,b,*sorted((11.18*k,13.57*k))]
    LOBBIES[lobby]=[wu,wv,*sorted((11.18*k,11.92*k))]
    ROOMS[wc]=[wu,wv,*sorted((11.92*k,13.57*k))]
    ROOMS[bath]=[bu,bv,*sorted((11.18*k,13.57*k))]
    GATES[wc]=((wu+wv)/2-.08,k*11.92)
    GATES[bath]=(109.555 if n in (73,80) else (bu+bv)/2,k*11.18)
    FITS[wc]=('WC',k*13.09,(wu+wv)/2,.76,.57,-k,0)
    FITS[bath]=('Bath',k*12.70,(bu+bv)/2,1.54,.69,1,1)

def pair(cell,door,n):
    for name in PAIRS[n][:2]:
        cell(name,*ROOMS[name])
        door(*GATES[name],'x',name,.66)

def schedule(rows):
    # Retain X525–530,574–581 after moving the WC front outboard.
    for group,anchor in [((64,68,80),'Port bath lobby 68'),
                         ((57,61,67,73),'Starboard wardrobe 67 fore')]:
        ordered=[next(row for row in rows if row[4]==label)
                 for n in group for label in PAIRS[n][:2]]
        for row in ordered:rows.remove(row)
        i=next(i for i,row in enumerate(rows) if row[4]==anchor)
        rows[i:i]=ordered
