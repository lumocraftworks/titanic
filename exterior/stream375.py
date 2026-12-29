"""Export spatial packs without cutting faces, rebaking transforms or changing the review scene."""
from collections import defaultdict
from math import floor
from mathutils import Vector
import bpy

# Static room fittings only. Paired moving parts, glazing, hull and passage
# surfaces retain their original owners. Do not split at a material boundary.
families={'CabinBunk63','BasinMirrorWash63','Trim130','Case130','CabinSettee63',
          'CabinLocker63','ThirdBerth59','BerthEdge135','ThirdWash59','WashMount135'}
bedroom={'Bed382','Rack386','Settee386','Cabinet386','Cabinet387'}
bridge=bedroom|{'PermanentBerth496','PermanentEdge496','PermanentWash496','PermanentMount496','CabinBunk63','BasinMirrorWash63','Edge134','WashMount134','ThirdBerth59',
        'BerthEdge139','ThirdWash59','Baths.Cubicle seat','Baths.Curtain','Baths.Cairo screen'}
bridge.update('Accommodation.'+kind+'.'+deck for deck in ('B','T')
              for kind in ('Bed','Basin','Sofa','Bath','Desk','Seat'))
# Boiler faces and instruments use one common origin on the firing side.
firing={'Furnace92','Smokebox92','Pressure96','Level96','Order96'}
mid_b={'Parlour.Bed','GalleryFurniture','Wardrobe43'} | {
    'Accommodation.'+kind+'.B' for kind in ('Bed','Basin','Sofa','Bath','Desk','Seat')}
mid_c={'Cabin26Bed'}
mid_crew={'CabinBunk63','CabinSettee63','BasinMirrorWash63','CabinLocker63',
          'Waiters155','WaitersEdge155','Steward170','CrewEdge170','Cook170'}
spatial={'after':families,'bridge':bridge|firing,'amidships':mid_b|mid_c|mid_crew|firing}
packs=defaultdict(lambda:defaultdict(dict))

def remember(key,origin,v,f,first,face):
    # All components of a fitting share its local origin, even if they cross
    # a nominal cell boundary. Compute actual extents from the final meshes.
    name='.'.join((key[0],key[2],key[1]))
    tier='e' if origin.z>-11 else 'f' if origin.z>-14 else 'g'
    if key[0]=='bridge':
        if key[2] in firing:tier='fire'
        elif key[2] in bedroom:
            tier='b'
        elif key[2].startswith('Accommodation.'):
            tier=key[2][-1].lower()
        elif key[2].startswith('Baths.'):
            tier='bath'
    elif key[0]=='amidships':
        if key[2] in mid_b:tier='b'
        elif key[2] in mid_c:tier='c'
        elif key[2] in firing:tier='fire'
    # Dense B Deck bays otherwise bring four nine-metre blocks into
    # view at once. Keep the same nine-metre reach in the viewer.
    width=5 if tier=='b' else 9
    # Keep the faces of Nos. 5 and 4 together in their original packs.
    # The loader uses measured extents rather than these file labels.
    cell=floor(origin.y/width)
    if tier=='fire' and cell in (4,6):cell+=1
    group='fit-'+tier+str(cell)
    vertices,faces=packs[key[0]][group].setdefault(name,([],[]))
    offset=len(vertices)-first
    vertices.extend(v[first:])
    faces.extend(tuple(i+offset for i in row) for row in f[face:])

def export_fittings(region,objects,export,decks):
    originals={o.name:o for o in objects}
    counts=defaultdict(int)
    for tag,group in sorted(packs[region].items()):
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
            if tag.startswith('fit-fire'):
                # Keep the whole face in view from the stokehold and galleries.
                decks[name][:2]=[-22.5,-15]
        finally:
            for ob,base in original.items():
                piece=ob.data
                ob.data=base
                bpy.data.meshes.remove(piece)
    bpy.context.view_layer.update()
    assert counts=={n:len(o.data.polygons) for n,o in originals.items()},counts
