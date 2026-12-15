"""Generate a standalone Blender review model. Run in background with factory startup."""
import bpy, json, sys, ast, math
from pathlib import Path
from mathutils import Vector
from types import SimpleNamespace
root=Path(__file__).resolve().parent
cfg=root/'dimensions.json'
p=SimpleNamespace(**json.loads(cfg.read_text()))
# Read only the scan measurements, without executing the reference scene builder.
tree=ast.parse((root.parent/'reference/forecastle.py').read_text())
samples=next(ast.literal_eval(n.value) for n in tree.body if isinstance(n,ast.Assign)
             and getattr(n.targets[0],'id','')=='samples')
assert bpy.app.background
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.unit_settings.system='METRIC'
s.render.engine='CYCLES'
s.cycles.samples=10
s.cycles.max_bounces=3
s.cycles.use_denoising=True
s.render.resolution_x=1440
s.render.resolution_y=810
s.render.resolution_percentage=100
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
bpy.data.texts.load(str(cfg))
s['Review']='Proxy geometry only. Edit dimensions.json and run build.py to update all stations.'
def group(name):
    c=bpy.data.collections.new(name)
    s.collection.children.link(c)
    return c
decks=group('01   Decks and break')
blocks=group('02   Clearance proxies')
rails=group('03   Edge and stair guides')
stage=group('04   Presentation only')
cams=group('05   Review cameras')
def material(name,rgb):
    m=bpy.data.materials.new(name)
    m.diffuse_color=(*rgb,1)
    m.use_nodes=True
    b=m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value=(*rgb,1)
    b.inputs['Roughness'].default_value=.76
    return m
sand=material('B  |  Sand',(.63,.46,.30))
stone=material('C  |  Limestone',(.48,.48,.42))
white=material('Chalk',(.81,.82,.77))
slate=material('Slate',(.065,.115,.15))
blue=material('Opening envelope',(.09,.29,.34))
ochre=material('Equipment envelope',(.73,.265,.095))
water=material('Horizon',(.055,.16,.22))
def mesh(c,name,v,f,m,bevel=0):
    data=bpy.data.meshes.new(name)
    data.from_pydata(v,[],f)
    data.update()
    o=bpy.data.objects.new(name,data)
    c.objects.link(o)
    data.materials.append(m)
    if bevel:
        mod=o.modifiers.new('Readable edges','BEVEL')
        mod.width=bevel
        mod.segments=2
    return o
def box(c,name,x,y,z,w,l,h,m,b=.015):
    obj=mesh(c,name,[(i*w/2,j*l/2,k*h) for k in [0,1] for i,j in
             [(-1,-1),(1,-1),(1,1),(-1,1)]],
             [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m,b)
    obj.location=(x,y,z)
    return obj
def beam(name,a,b,size,mat=slate):
    vec=Vector(b)-Vector(a)
    o=box(rails,name,*a,size,size,vec.length,mat,.005)
    o.rotation_euler=vec.to_track_quat('Z','Y').to_euler()
def fence(name,points,h):
    for i,(x,y,z) in enumerate(points):
        box(rails,name+'.post',x,y,z-.025,.065,.065,h+.025,white,.004)
        if i:
            for level in [.48,1]:
                beam(name+'.line',Vector(points[i-1])+Vector((0,0,h*level)),
                     Vector(points[i])+Vector((0,0,h*level)),.065 if level==1 else .04)
L,W=p.length,p.well_length
stations=[((u-10515)/1580*L,w*28.0416/2288*p.width_factor) for u,w in samples]
grid=[(-W,p.well_half_width),*stations]
def width(y):
    for (a,b),(c,d) in zip(grid,grid[1:]):
        if y<=c+1e-6:
            return b+(d-b)*(y-a)/(c-a)
    raise ValueError(y)
def height(x,y,well=False):
    return ( -p.well_drop if well else p.bow_rise*(y/L)**2 )-p.crown*(x/stations[0][1])**2
def surface(well):
    name='C.Well' if well else 'B.Forecastle'
    rows=grid[:2] if well else stations
    v=[]; f=[]; n=24
    for j,(y,w) in enumerate(rows):
        for i in range(n+1 if w else 1):
            x=w*(2*i/n-1)
            v.append((x,y,height(x,y,well)))
        if j:
            for i in range(n):
                k=(j-1)*(n+1)+i
                f.append((k,k+1,k+n+2,k+n+1) if w else (k,k+1,len(v)-1))
    obj=mesh(decks,name,v,f,stone if well else sand)
    obj.modifiers.new('Deck slab','SOLIDIFY').thickness=.15
    for sign in [-1,1]:
        pts=[]
        for (a,b),(c,d) in zip(rows,rows[1:]):
            count=math.ceil((c-a)/2)
            for i in range(count):
                y=a+(c-a)*i/count
                x=sign*max(0,width(y)-.07)
                pts.append((x,y,height(x,y,well)))
        y,w=rows[-1]; x=sign*max(0,w-.07)
        pts.append((x,y,height(x,y,well)))
        fence(name,pts,p.edge_height)
    return obj
B=surface(False)
C=surface(True)
# Flat vertical cut faces close the study without inferring underwater offsets.
def wall(name,y,w,top,bottom):
    v=[(x,y,z) for i in range(25) for x in [w*(i/12-1)] for z in [bottom(x),top(x)]]
    return mesh(decks,name,v,[(i,i+2,i+3,i+1) for i in range(0,48,2)],white)
wall('Break',0,width(0),lambda x:height(x,0),lambda x:height(x,0,True)-.15)
wall('Aft limit',-W,width(-W),lambda x:height(x,-W,True)+p.aft_wall,lambda x:height(x,-W,True)-.2)
for sign in [-1,1]:
    for j,((a,b),(c,d)) in enumerate(zip(grid,grid[1:])):
        verts=[(sign*x,y,z) for x,y in [(b,a),(d,c)] for z in [-11,height(x,y,j==0)-.05]]
        mesh(stage,'Section skirt',verts,[(0,2,3,1) if sign>0 else (1,3,2,0)],slate)
    x=sign*p.stair_offset
    z=height(x,0,True)
    for i in range(p.steps):
        run=p.stair_run/p.steps
        box(rails,'Stair',x,-(i+.5)*run,z-.04,p.stair_width,run,
            .04+p.well_drop*(1-i/p.steps),white,.008)
    for side in [-1,1]:
        u=x+side*p.stair_width/2
        fence('Stair',[(u,0,z+p.well_drop),(u,-p.stair_run,z)],p.edge_height)
    for j,(y,offset) in enumerate(p.capstans_y_offset):
        x=sign*offset
        bpy.ops.mesh.primitive_cylinder_add(vertices=32,radius=p.drum_radius,depth=p.drum_height+.08,
            location=(x,y,height(x,y)+p.drum_height/2-.04))
        o=bpy.context.object
        o.name='Capstan.%d.%s'%(j+1,'Port' if sign<0 else 'Starboard')
        o.data.materials.append(ochre)
        blocks.objects.link(o)
        s.collection.objects.unlink(o)
        o.modifiers.new('Edge','BEVEL').width=.035
a=p.stair_offset-p.stair_width/2
b=a+p.stair_width
for lo,hi in [(-width(0),-b),(-a,a),(b,width(0))]:
    n=math.ceil((hi-lo)/2)
    fence('Break',[(x,0,height(x,0)) for i in range(n+1) for x in [lo+(hi-lo)*i/n]],p.edge_height)
for key,(y,w,l,h) in p.hatches_y_width_length_height.items():
    end=min(y+l/2,0) if key.startswith('C') else y+l/2
    start=y-l/2
    z=height(0,y,key.startswith('C'))
    box(blocks,key,0,(start+end)/2,z-.1,w,end-start,h+.045,blue,.035)
    box(blocks,key+'.Top',0,(start+end)/2,z+h-.055,w+.05,end-start,.055,white)
box(stage,'Sea proxy',0,0,-11,6000,6000,.1,water,0)
world=bpy.data.worlds.new('Daylight')
s.world=world
world.use_nodes=True
nodes=world.node_tree.nodes
links=world.node_tree.links
bg=nodes.get('Background')
tc=nodes.new('ShaderNodeTexCoord')
sep=nodes.new('ShaderNodeSeparateXYZ')
ramp=nodes.new('ShaderNodeValToRGB')
links.new(tc.outputs['Normal'],sep.inputs[0])
scale=nodes.new('ShaderNodeMath')
scale.operation='MULTIPLY'
scale.inputs[1].default_value=-2.6
links.new(sep.outputs['Z'],scale.inputs[0])
links.new(scale.outputs[0],ramp.inputs[0])
ramp.color_ramp.elements[0].color=(.87,1.08,1.28,1)
ramp.color_ramp.elements[1].color=(.22,.53,.9,1)
links.new(ramp.outputs[0],bg.inputs[0])
sun=bpy.data.lights.new('Sun','SUN')
sun.energy=3.5
sun.angle=.12
o=bpy.data.objects.new('Sun',sun)
stage.objects.link(o)
o.rotation_euler=Vector((.85,.65,-.87)).to_track_quat('-Z','Y').to_euler()
def camera(name,pos,direction,lens):
    data=bpy.data.cameras.new(name)
    o=bpy.data.objects.new(name,data)
    cams.objects.link(o)
    o.location=pos
    o.rotation_euler=Vector(direction).to_track_quat('-Z','Y').to_euler()
    data.lens=lens
    data.clip_end=4000
    return o
bpy.context.view_layer.update()
views=[]
for name,xy,deck,look in [('Bow',p.bow_xy,B,(.035,-1,-.135)),('Well',p.well_xy,C,(-.36,1,.045))]:
    hit,point,_,_=deck.ray_cast(Vector((*xy,10)),Vector((0,0,-1)))
    assert hit
    for pose,h in [('seated',p.seated),('standing',p.standing)]:
        cam=camera(name+'_'+pose,point+Vector((0,0,h)),look,p.lens_mm)
        cam['Eye above deck (m)']=h
        views.append(cam)
views.append(camera('Overview',(46,-21,49),(-46,32,-50),44))
s.camera=views[0]
for i,cam in enumerate(views):
    marker=s.timeline_markers.new(cam.name,frame=i+1)
    marker.camera=cam
s.frame_end=len(views)
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        area.spaces.active.region_3d.view_perspective='CAMERA'
        area.spaces.active.overlay.show_overlays=False
        area.spaces.active.shading.color_type='MATERIAL'
bpy.ops.object.select_all(action='DESELECT')
dest=str(root/'forecastle.blend')
bpy.ops.wm.save_as_mainfile(filepath=dest)
bpy.ops.wm.open_mainfile(filepath=dest)
s=bpy.context.scene
for i in range(1,6):
    s.frame_set(i)
    print('View',i,s.camera.name,tuple(s.camera.location))
    if '--render-views' in sys.argv:
        s.render.filepath=str(root/(s.camera.name+'.png'))
        bpy.ops.render.render(write_still=True)
