"""Standalone refit. Run with factory startup. Never load the ship file here."""
import json
import sys
from pathlib import Path
import bpy

root=Path(__file__).resolve().parents[1]
out=root/'output/c-deck-323'
assert bpy.app.background and not bpy.data.filepath,'Start a new background session with --factory-startup'
sys.path.insert(0,str(root/'exterior'))
sys.path.insert(0,str(root))
from fit28 import loose, PULLMAN
from unittest.mock import patch
from fittings import Parts

q=json.loads((root/'exterior/controls.json').read_text())
data=json.loads((out/'trial.json').read_text())
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.unit_settings.system='METRIC'
scene.name='C Deck trial 323'
palette={
    'locker':(.37,.24,.14),'screen':(.78,.71,.57),'floor':(0.41,.30,.19),'deck':(.29,.17,.09),'wall':(.78,.71,.57),
    'chalk':(.86,.81,.71),'header':(.71,.63,.50),'ceiling':(.83,.78,.68),
    'trim':(.39,.23,.11),'lining':(.8,.76,.67),'glass':(.48,.73,.84),
    'buff':(.77,.54,.23),'iron':(.10,.13,.16),'port':(.35,.27,.17)
}
mats={}
def make(name,mat,verts,faces):
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    obj=bpy.data.objects.new(name,mesh)
    scene.collection.objects.link(obj)
    if mat not in mats:
        m=bpy.data.materials.new(mat)
        m.use_nodes=True
        bsdf=m.node_tree.nodes.get('Principled BSDF')
        m.diffuse_color=(*palette.get(mat,(.62,.52,.41)),1.)
        bsdf.inputs['Base Color'].default_value=m.diffuse_color
        m.use_backface_culling=False
        if mat=='glass':
            m.surface_render_method='BLENDED'
            bsdf.inputs['Alpha'].default_value=.14
        mats[mat]=m
    mesh.materials.append(mats[mat])
    return obj

for group,points in json.loads((out/'structure.json').read_text()).items():
    verts=[points[i:i+3] for i in range(0,len(points),3)]
    make('Study323_'+group,group.removeprefix('hall_'),verts,[(i,i+1,i+2) for i in range(0,len(verts),3)])

def deck(x,s,level):
    for (a,low),(b,high) in zip(q['sheer'],q['sheer'][1:]):
        if s<=b:
            return q['levels'][level]+low+(high-low)*(s-a)/(b-a)-q['camber']*(2*x/q['beam'])**2
    raise ValueError(s)

nav={'pullman':[],'upper29':[]}
# Keep the owners of all detailed parts for independent checks. Splitting
# the build by fixture does not change the per-room upper berth schedule.
merged={}
from mathutils.bvhtree import BVHTree
from collections import defaultdict
from math import hypot, sin, cos, tau
from plan.layout313 import inside,edges
wall=bpy.data.objects['Study323_wall'].data
structure=BVHTree.FromPolygons([p.co for p in wall.vertices],[tuple(f.vertices) for f in wall.polygons])
owners=defaultdict(list)
diagnostics={'joints':[],'adjacent':[],'wall_touches':[]}

# The sitting room print marks a round table and a projection against
# the shared partition. Their profiles here are provisional.
def parlour(item,batches):
    name,kind,x,s,w,d,sign,axis=item
    # Only 1 and 3 are shown in these rooms. Suppress the generic
    # optional upper for this comparison only. Leave fit28 untouched.
    if name in ('C-97','C-103','C-105','C-107','C-114') and kind=='Bed':
        with patch('fit28.PULLMAN',PULLMAN-{97,103,105,107,114}):
            loose(nav,batches,deck,[item],'C')
        return
    if kind not in ('Table','Mantel','Oval'):
        loose(nav,batches,deck,[item],'C')
        return
    p=Parts(batches,'Suite344','C',(x,s,deck(x,s,'C')),(sign,0))
    if kind=='Oval':
        for a,b,r in ((0,.046,.16),(.046,.135,.112),(.135,.52,.057),
                      (.52,.596,.083),(.596,.644,.123)):
            p.rod('deck',(0,0,a),(0,0,b),r,True,20)
        p.sweep('deck',[[(w*k*cos(tau*i/24)/2,d*k*sin(tau*i/24)/2,h)
                         for i in range(24)] for k,h in ((.86,.644),(.99,.686),(1,.715))],True)
        return
    if kind=='Table':
        for a,b,r in ((0,.037,.254),(.037,.073,.193),(.073,.142,.11),
                      (.142,.46,.078),(.46,.53,.124),(.53,.626,.099),
                      (.626,.676,w/2-.054),(.676,.72,w/2)):
            p.rod('deck',(0,0,a),(0,0,b),r,True,32)
        return
    p.box('iron',0,-.098,0,w-.14,.091,.94,True)
    p.box('chalk',0,.016,0,w,d-.032,.049,True)
    for k in (-1,1):
        p.box('deck',k*(w/2-.18),0,.049,.22,d-.069,.972,True)
        p.box('chalk',k*(w/2-.18),.018,.06,.25,d-.054,.125,True)
        for y in (-.06,-.02,.02,.06):
            u=k*(w/2-.18)+y
            p.rod('chalk',(u,.17,.214),(u,.17,.866),.009,True,10)
    p.box('deck',0,0,.87,w-.142,d-.05,.22,True)
    p.box('chalk',0,0,1.09,w,d,.049,True)

for item in data['fixtures']:
    batches={}
    parlour(item,batches)
    n,k,x,s,*_=item
    coords=[]
    polys=[]
    for (section,mat,part),(verts,faces) in batches.items():
        # The second berths no longer have a wall for this overhead rack.
        if part=='Rack252':continue
        vv,ff=merged.setdefault(("port" if x<0 else "starboard",mat),([],[]))
        base=len(vv)
        polys.extend(tuple(len(coords)+i for i in face) for face in faces)
        coords.extend(verts)
        vv.extend(verts)
        ff.extend(tuple(base+i for i in face) for face in faces)
    poly=data['cells'][n]
    def clearance(point):
        u,v,_=point
        v=-v
        if not inside(poly,v,u):return -1
        mm=10
        for (a,b),(c,d) in edges(poly):
            ds,dx=c-a,d-b
            at=min(1,max(0,((u-b)*dx+(v-a)*ds)/(ds*ds+dx*dx)))
            mm=min(mm,hypot(v-a-ds*at,u-b-dx*at))
        return mm
    mm=min(map(clearance,coords))
    if mm<.05:diagnostics['joints'].append([n,k,x,s,round(mm,5)])
    bvh=BVHTree.FromPolygons(coords,polys)
    if bvh.overlap(structure):diagnostics['wall_touches'].append([n,k,x,s,round(mm,5)])
    for other,label in owners[n]:
        if bvh.overlap(other):
            diagnostics['adjacent'].append([n,k,x,s,*label])
    owners[n].append((bvh,(k,x,s)))
(out/'contacts.json').write_text(json.dumps(diagnostics,indent=2))

for (side,mat),(verts,faces) in merged.items():
    make('Fitted323_'+side+'_'+mat,mat,verts,faces)

# Closed faces are centred at the measured opening, with a separate node
# per leaf. The detailed panel needs a 44 mm pivot offset in the test viewer.
def build_leaf(key,w,h,hand):
    # Keep the two-sided panel treatment used by doors29. Put the
    # handles on the latch edge and keep both sides on one moving node.
    moving={}
    door=Parts(moving,key,'test',(0,0,0))
    door.box('deck',0,0,0,w,.036,h)
    for face in [-1,1]:
        for bottom,height in ((.14,.41),(.69,.42),(1.24,.67)):
            door.box('deck',0,face*.021,bottom,w-.16,.019,height)
            for j in [-1,1]:
                door.box('deck',j*(w/2-.08),face*.033,bottom,.026,.018,height)
            for edge in [bottom,bottom+height]:
                door.box('deck',0,face*.033,edge,w-.14,.018,.024)
        door.box('port',0,face*.034,.18,w-.23,.007,.33)
        for j in range(8):
            door.box('deck',0,face*.041,.19+j*.04,w-.23,.016,.019)
        u=-hand*(w/2-.068)
        door.box('buff',u,face*.026,.872,.054,.02,.198)
        door.rod('buff',(u,0,.99),(u,face*.073,.99),.021)
        door.rod('buff',(u,face*.073,.99),(u+hand*.115,face*.073,.99),.015)
    vv,ff,mm=[],[],[]
    for (_,mat,_),(verts,faces) in moving.items():
        offset=len(vv)
        vv.extend(verts)
        ff.extend(tuple(offset+i for i in face) for face in faces)
        mm.extend([mat]*len(faces))
    obj=make(key,'deck',vv,ff)
    for mat in ('port','buff'):
        if mat not in mats:
            m=bpy.data.materials.new(mat)
            m.diffuse_color=(*palette[mat],1)
            mats[mat]=m
        obj.data.materials.append(mats[mat])
    for face,mat in zip(obj.data.polygons,mm):
        face.material_index=('deck','port','buff').index(mat)
    return obj

# Reuse only the local panel and hardware. Each moving node, its
# cambered sill, head, location and live pivot still belong to one door.
leaves={}
for key,r in data['doors'].items():
    w,h=r['w'],r['h']
    axis=r['axis']=='s'
    shape=w,h,r['hand']
    if shape in leaves:
        obj=bpy.data.objects.new(key,leaves[shape])
        scene.collection.objects.link(obj)
    else:
        obj=build_leaf(key,*shape)
        leaves[shape]=obj.data
    # Close the band above the leaf with an independent head.
    top=deck(r['x'],r['s'],'C')+2.195
    y=r['z']+h+.005
    head=make('Head_'+key,'deck',[(u*data['links'][key][3]/2,v*.035,height)
         for height in (y,top) for u,v in ((-1,-1),(1,-1),(1,1),(-1,1))],
         [(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])
    head.location=(r['x'],-r['s'],0)
    if not axis:head.rotation_euler.z=-1.5707963267948966
    obj.location=(r['x'],-r['s'],r['z'])
    if not axis:obj.rotation_euler.z=-1.5707963267948966
assert not set(nav['pullman']).intersection(('C-97','C-103','C-105','C-107','C-114'))
assert len(data['doors'])==157 and len(data['fixtures'])==525
print('Study 323',len(scene.objects),'objects',len(nav['upper29']),'usual upper berths',len(nav['pullman']),'optional')
bpy.ops.wm.save_as_mainfile(filepath=str(out/'C-Deck-trial.blend'))
bpy.ops.wm.open_mainfile(filepath=str(out/'C-Deck-trial.blend'))
assert all(bpy.context.scene.objects.get(n) for n in data['doors'])
assert len({bpy.context.scene.objects[n].data.name for n in data['doors']})==len(leaves)
print(len(leaves),'shared panel meshes for',len(data['doors']),'moving doors')
for group in ('layout','port','starboard'):
    for o in bpy.context.scene.objects:
        piece=o.name.split('_')[1] if o.name.startswith('Fitted323_') else 'layout'
        o.select_set(piece==group)
    assert bpy.context.selected_objects
    bpy.ops.export_scene.gltf(filepath=str(out/(group+'.glb')),export_format='GLB',
                              export_yup=True,export_texcoords=False,use_selection=True)
