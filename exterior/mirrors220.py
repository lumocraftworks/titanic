"""Viewer surfaces, explicitly attached to modeled looking glasses only."""
plates=[]

def plate(part,face,bottom,width,height,family,material='iron',corner=0):
    # Every current mirror faces local +Y. Record its actual front surface
    # and owner, in the same axes used by the exported glTF.
    origin=part.origin+part.left*face
    plates.append(dict(owner=f'{part.section}.{part.name}.{material}',family=family,
                       center=[round(v,6) for v in (origin.x,origin.z+bottom+height/2,origin.y)],
                       normal=[part.left.x,0,part.left.y],width=width,height=height,corner=corner))
