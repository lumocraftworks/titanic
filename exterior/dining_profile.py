"""D Deck centreline before common sheer. Taper limits inferred, see study 24."""
def height(q,s):
    a,b=q['diningTaper']
    z=q['levels']
    return z['d']+(z['j']-z['d'])*min(1,max(0,(s-a)/(b-a)))
