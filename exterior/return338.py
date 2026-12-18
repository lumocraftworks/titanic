"""Forward limit of the centre fairing. See studies 335 and 338."""
PEAK=211.4572  # station P from the inquiry, plan/access.py

def clip(front,back,face):
    # The original 207–214 m GLB has diagonals from A to C.
    # Keep both exposed planes. Don't stretch the exposed end or
    # cap this exterior skin with a false red plate through the shaft.
    def cut(a,b):
        t=(PEAK-a[1])/(b[1]-a[1])
        assert 0<t<1
        return tuple(x+t*(y-x) for x,y in zip(a,b))
    for i in range(len(front)):
        a,b,c,d=front[i-1],front[i],back[i],back[i-1]
        seam=cut(a,c)
        face('red',[seam,cut(b,c),c])
        face('red',[cut(a,d),seam,c,d])
