"""Export spatial packs without cutting faces, rebaking transforms or changing the review scene."""
from collections import defaultdict
from math import floor
from mathutils import Vector
import bpy

# Static room fittings only. Paired moving parts, glazing, hull and passage
# surfaces retain their original owners. Do not split at a material boundary.
families={'CabinBunk63','BasinMirrorWash63','Trim130','Case130','CabinSettee63',
          'CabinLocker63','ThirdBerth59','BerthEdge135','ThirdWash59','WashMount135'}
packs=defaultdict(dict)

def remember(key,origin,v,f,first,face):
    # All components of a fitting share its local origin, even if they cross
    # a nominal cell boundary. Compute actual extents from the final meshes.
    name='.'.join((key[0],key[2],key[1]))
    tier='e' if origin.z>-11 else 'f' if origin.z>-14 else 'g'
    group='fit-'+tier+str(floor(origin.y/9))
    vertices,faces=packs[group].setdefault(name,([],[]))
    offset=len(vertices)-first
    vertices.extend(v[first:])
    faces.extend(tuple(i+offset for i in row) for row in f[face:])

def export_fittings(region,objects,export,decks):
    originals={o.name:o for o in objects}
    counts=defaultdict(int)
    for tag,group in sorted(packs.items()):
        name=region+'-deck-'+tag
        original={}
        points=[]
        try:
            for label,(v,f) in group.items():
                ob=originals[label]
                original[ob]=ob.data
                m=bpy.data.meshes.new(label)
                m.from_pydata(v,[],f)
                m.update()
                m.materials.append(ob.data.materials[0])
                ob.data=m
                points.extend(v)
                counts[label]+=len(f)
            bpy.context.view_layer.update()
            export(name,list(original))
            decks[name]=[min(p[2] for p in points),max(p[2] for p in points),
                         min(-p[1] for p in points),max(-p[1] for p in points)]
        finally:
            for ob,base in original.items():
                piece=ob.data
                ob.data=base
                bpy.data.meshes.remove(piece)
    bpy.context.view_layer.update()
    assert counts=={n:len(o.data.polygons) for n,o in originals.items()},counts
