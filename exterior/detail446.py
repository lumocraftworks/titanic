"""White Star sheet 004. Joinery opposite the E-1 berth and forward of E-2."""
from detail441 import place


def install(ctx):
    _,nav,*_=ctx
    nav['fit446']=[]
    place(ctx,446,1,'Dressing table',8.805,9.195,1.330,2.040,'in')
    a,b=next(row[1:3] for row in nav['lowerRooms'] if row[5]=='E Deck · E-2')
    # Use the E-4 basin width to keep a sightline to the unassigned light.
    place(ctx,446,2,'Washstand',9.910,10.658,b-a-.565,b-a-.080,'door')
