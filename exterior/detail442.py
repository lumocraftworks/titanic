"""White Star sheet 004. E-1/E-2 and the inner rooms with a daylight return."""
from detail441 import place

def install(ctx):
    _,nav,*_=ctx
    nav['fit442']=[]
    def add(number,kind,l,r,u,v,face='out'):
        place(ctx,442,number,kind,l,r,u,v,face)
    # The first pair has a straight division and a shared forward bulkhead.
    a,b=next(row[1:3] for row in nav['lowerRooms'] if row[5]=='E Deck · E-1')
    add(1,'Wardrobe',7.585,8.195,.066,.456)
    add(1,'Washstand',8.350,9.162,b-a-.565,b-a-.080,'door')
    add(2,'Wardrobe',9.350,9.960,.066,.456)
    add(2,'Wardrobe',11.015,11.625,.066,.456,'in')
    # From the branch towards berths 1 and 2 the order is W then D.T.
    # The W.B. marks at the other end need a separate return-width study.
    for number in (3,5,7,9,16,18,20):
        add(number,'Wardrobe',7.585,7.900,.065,.675)
        add(number,'Dressing table',7.585,7.975,.795,1.505)
    assert len(nav['fit442'])==18
    from detail444 import install as basins
    basins(ctx)
