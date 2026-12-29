"""Recesses in the forecastle slab. The lower hull is a separate loft."""
import bpy
from math import cos,sin,tau
from fittings import Parts

def recesses(q,batches,deck):
    slab=bpy.data.objects['B.Forecastle']
    bpy.context.view_layer.objects.active=slab
    for mod in list(slab.modifiers):
        bpy.ops.object.modifier_apply(modifier=mod.name)
    def cut(path,low=-1,high=3):
        n=len(path)
        mesh=bpy.data.meshes.new('Recess cutter')
        mesh.from_pydata([(x,y,h) for h in [low,high] for x,y in path],[],
                         [tuple(reversed(range(n))),tuple(range(n,2*n))]+
                         [(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)])
        mesh.update()
        cutter=bpy.data.objects.new('Recess cutter',mesh)
        bpy.context.scene.collection.objects.link(cutter)
        mod=slab.modifiers.new('Opening','BOOLEAN')
        mod.object=cutter
        mod.operation='DIFFERENCE'
        mod.solver='EXACT'
        bpy.ops.object.modifier_apply(modifier=mod.name)
        bpy.data.objects.remove(cutter,do_unlink=True)
        bpy.data.meshes.remove(mesh)
    d=Parts(batches,'Recess','bow',(0,0,0))
    def wall(a,b):
        n=len(a)
        d.add('iron',a+b,[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)])
    path=[(-1.82,32.66),(1.82,32.66),(1.82,34.1),(.42,36.87),(-.42,36.87),(-1.82,34.1)]
    # The steel liner occupies the clearance inside the timber cut.
    cut([(x*1.006,34.1+(y-34.1)*1.006) for x,y in path])
    lip=[(x,y,deck(x,-y,'B')) for x,y in path]
    base=[(x,y,z-q.anchorDrop) for x,y,z in lip]
    wall(lip,base)
    d.add('port',base,[tuple(range(6))])
    for y in [32.98,34.3,35.6]:
        w=1 if y<35 else .55
        d.box('deck',0,y,deck(0,-y,'B')-q.anchorDrop-.012,2*w,.155,.08,True)
    for side in [-1,1]:
        x=1.62*side
        y=31.73
        z=deck(x,-y,'B')
        def ring(r,h):
            return [(x+r*cos(i*tau/24),y+r*sin(i*tau/24),z+h) for i in range(24)]
        cut([p[:2] for p in ring(.248,0)])
        for a,b in zip([(.39,-.04),(.39,.11),(.32,.2),(.244,.2)],
                       [(.39,.11),(.32,.2),(.244,.2),(.232,-.83)]):
            wall(ring(*a),ring(*b))
        d.add('port',ring(.232,-.83),[tuple(range(24))])
        # The continuous cable is laid from the windlass in anchor.py.

    # Studies 546 and 615. Only remove C inside the two coamings.
    # Keep D closed below, with no change to weather-deck collision.
    from hatch546 import rim,TRIM
    # Study 580. Remove the forecastle deck solely within the coaming.
    from hood580 import TRIM as trim580
    cut([(x,y-q.hatchStations[0]) for x,y in rim(7*.3048,6*.3048,trim580)])
    slab=bpy.data.objects['C.Well']
    bpy.context.view_layer.objects.active=slab
    for mod in list(slab.modifiers):
        bpy.ops.object.modifier_apply(modifier=mod.name)
    for i,half in [(1,8.25),(2,6)]:
        s=q.hatchStations[i]
        cut([(x,y-s) for x,y in rim(10*.3048,half*.3048,TRIM)],-5,-1)
