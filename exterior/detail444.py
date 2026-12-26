"""E Deck washstands at the inner rooms' transverse end partitions."""

def turn(x,s,sign,light):
    # Walk past berth 3 before turning outboard, leaving the cabinet to
    # the inside. Keep all seven entrances and daylight endpoints in place.
    return [(x,s+sign*.54),(8.57,s+sign*.72),(8.57,s+sign*2.74),
            (9.39,s+sign*2.84),(9.39,light),(11.60,light)]

def install(ctx):
    from detail441 import place
    nav=ctx[1]
    nav['fit444']=[]
    for number in (3,5,7,9,16,18,20):
        length=next(b-a for _,a,b,_,_,label in nav['lowerRooms']
                    if label=='E Deck · E-'+str(number))
        # Use the narrower E-4 case. A shared water service is unconfirmed.
        place(ctx,444,number,'Washstand',8.390,9.138,length-.565,length-.080,'door')
