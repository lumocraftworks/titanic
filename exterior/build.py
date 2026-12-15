"""Build section assets from the reopened review scene. Axes match blockout/build.py."""
from pathlib import Path
from types import SimpleNamespace
import bpy, json, math
root=Path(__file__).resolve().parents[1]
out=root/'dist/form'
out.mkdir(parents=True,exist_ok=True)
cfg=json.loads((root/'exterior/controls.json').read_text())
q=SimpleNamespace(**cfg)
assert bpy.app.background
p=json.loads(bpy.data.texts['dimensions.json'].as_string())
assert p==json.loads((root/'blockout/dimensions.json').read_text())
def camber(x):return q.camber*(2*x/q.beam)**2
rows={}
for v in bpy.data.objects['B.Forecastle'].data.vertices:
    rows[v.co.y]=max(rows.get(v.co.y,0),v.co.x)
p['stations']=sorted(rows.items())
(out/'layout.json').write_text(json.dumps(p))
assert abs(q.length-q.widths[-1][0]-p['length'])<.001
assert abs(q.widths[0][0]-p['well_length'])<.001
import sys
sys.path.insert(0,str(root/'exterior'))
from decks import generate
from loft import build_form, hydro
scene=bpy.context.scene
def sheer(s):
    for (a,h),(b,k) in zip(q.sheer,q.sheer[1:]):
        if s<=b:return h+(s-a)*(k-h)/(b-a)
    return q.sheer[-1][1]

scene.unit_settings.system='METRIC'
def export(name,objects):
    bpy.ops.object.select_all(action='DESELECT')
    for ob in objects:
        ob.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(out/(name+'.glb')),export_format='GLB',
        use_selection=True,export_apply=True,export_yup=True,export_texcoords=False)
# Keep the two accurate deck surfaces and the vertical break in the common shell.
base=[]; bow=[]; well=[]
for ob in list(scene.objects):
    n=ob.name
    if ob.type!='MESH' or n.startswith(('Sea proxy','Section skirt','Aft limit')):
        bpy.data.objects.remove(ob,do_unlink=True)
    elif n in ('B.Forecastle','C.Well','Break'): base.append(ob)
    elif n.startswith(('C.','Stair','Break.')): well.append(ob)
    else: bow.append(ob)
# Remove the earlier local rise and apply the ship-wide curve to the bow.
for ob in base+bow+well:
    world=ob.matrix_world
    inverse=world.inverted()
    for vert in ob.data.vertices:
        v=world@vert.co
        v.z+=p['crown']*(v.x/p['stations'][0][1])**2-camber(v.x)
        v.z+=sheer(-v.y)-p['bow_rise']*(max(v.y,0)/p['length'])**2
        if ob.name.startswith('C.'):v.z+=p['well_drop']+q.levels['W']
        vert.co=inverse@v
    ob.data.update()
export('bow',bow)

# Assemble batches per section and material. Positive s runs aft from the break.
batches={}
def face(section,mat,points):
    v,f=batches.setdefault((section,mat),([],[]))
    f.append(tuple(range(len(v),len(v)+len(points))))
    v.extend((x,-s,z+(sheer(s)-camber(x))*max(0,min(1,(z+10)/5))) for x,s,z in points)
def box(sec,m,x,s,z,w,l,h):
    if w>4 and m=='deck':
        n=math.ceil(w/3)
        for i in range(n):box(sec,m,x-w/2+(i+.5)*w/n,s,z,w/n,l,h)
        return
    if l>4.5:
        n=math.ceil(l/4.5)
        for i in range(n):box(sec,m,x,s-l/2+(i+.5)*l/n,z,w,l/n,h)
        return
    a=[(x+i*w/2,s+j*l/2,z) for i,j in [(-1,1),(1,1),(1,-1),(-1,-1)]]
    b=[(u,v,z+h) for u,v,_ in a]
    face(sec,m,b);face(sec,m,a[::-1])
    for i in range(4):face(sec,m,[a[i-1],a[i],b[i],b[i-1]])
def rings(sec,m,x,s,levels,n=24):
    last=None
    for z,r,t,offset in levels:
        ring=[(x+r*math.cos(i*math.tau/n),s+offset-t*math.sin(i*math.tau/n),z) for i in range(n)]
        if last:
            for i in range(n):face(sec,m,[last[i-1],last[i],ring[i],ring[i-1]])
        else:face(sec,m,ring[::-1])
        last=ring
    face(sec,m,last)
def interp(grid,u):
    for (a,b),(c,d) in zip(grid,grid[1:]):
        if u<=c+.0001:return b+(u-a)/(c-a)*(d-b)
    raise ValueError(u)
end=q.widths[-1][0]
widths=[[-y,w] for y,w in reversed(p['stations'])]+q.widths
def width(s):return interp(widths,s)
def sec(s):return 'bridge' if s<65 else 'amidships' if s<128 else 'after' if s<184 else 'stern'
def rail(section,x,s,e,z):
    count=max(1,math.ceil((e-s)/2))
    for i in range(count+1):box(section,'chalk',x,s+(e-s)*i/count,z,.065,.065,1.03)
    for h in [.5,1.03]:box(section,'iron',x,(s+e)/2,z+h,.065,e-s,.065)
# A common lower shell meets separate upper sides at the well breaks.
extra=[(u,width(u)) for u,z in q.sheer if all(abs(u-a)>.001 for a,b in widths)]
widths=sorted(widths+extra,key=lambda pt:pt[0])
loft_v,loft_f,stations,curve=build_form(q,widths,sheer)
print('Hydrostatics',hydro())
def absolute(m,pts,section='shell'):
    # face() applies deck rise. These coordinates already include it.
    v,f=batches.setdefault((section,m),([],[]))
    f.append(tuple(range(len(v),len(v)+len(pts))))
    v.extend((x,-s,z) for x,s,z in pts)
def upper(s):
    # Match the original foredeck camber at the sheer strake.
    return sheer(s)-camber(curve(s))
for s,t in zip(stations,stations[1:]):
    w,v=curve(s),curve(t)
    wellface=0<(s+t)/2<15.24 or 182.88<(s+t)/2<198.96
    for sign in (-1,1):
        def side(u):
            z=upper(u)
            base=-3.38+sheer(u)*.7
            high=z+(-2.7432 if wellface else 0)
            return [(sign*curve(u),u,k) for k in (base,max(base,high-.085),high)]
        a,b=side(s),side(t)
        # Close small steps at the breaks and keep empty well decks unobstructed.
        absolute('hull',[a[0],a[1],b[1],b[0]][::sign])
        absolute('buff',[a[1],a[2],b[2],b[1]][::sign])
        if s>=15.24 or t<=0:
            if not wellface and (t<=0 or s>=198.96):
                absolute('chalk',[a[2],(*a[2][:2],a[2][2]+.94),(*b[2][:2],b[2][2]+.94),b[2]][::sign])
        if s>=15.24:
            z=-2.7432 if 182.88< (s+t)/2 <198.96 else 0
            for i in range(6):
                a,b=sign*i/6,sign*(i+1)/6
                face('shell','deck',[(a*w,s,z),(a*v,t,z),(b*v,t,z),(b*w,s,z)][::sign])
            for h in [.48,1]:
                face(sec(s),'iron',[(sign*w,s,z+h),(sign*v,t,z+h),(sign*v,t,z+h+.07),(sign*w,s,z+h+.07)])
            if s<198.96 and not wellface:continue
            count=math.ceil((t-s)/2)
            for i in range(count):
                u=s+(t-s)*i/count
                box(sec(u),'chalk',sign*width(u),u,z,.07,.07,1.05)
routes=generate(q,box,face,rings,rail,sec,width)
from fittings import install_cranes,covered_stair,services,cargo_winches
def deck_z(x,s,level):return q.levels[level]+sheer(s)-camber(x)
from boats import boats
boats(q,routes,batches,deck_z)
install_cranes(q,routes,batches,deck_z)
covered_stair(q,routes,batches,deck_z)
services(q,batches,deck_z)
from ventilation import ventilators
ventilators(batches,deck_z)
cargo_winches(routes,batches,deck_z)
(out/'routes.json').write_text(json.dumps(routes,ensure_ascii=False))
# Dated departure views show round ports along the upper hull and breaks
# below the superstructure. They are shallow geometric markers, not holes.
def port(sign,u,z,rx,rz,mat='glass'):
    pts=[]
    for i in range(12):
        theta=math.tau*i/12
        s=u+rx*math.cos(theta)
        pts.append((sign*(curve(s)+.018),s,upper(s)+z+rz*math.sin(theta)))
    absolute(mat,pts[::(-sign)])
for sign in [-1,1]:
    for a,b,step,z,r in [(-31,-1,2.45,.42,.125),(18,180,1.95,-1.55,.205),(201,227,2.55,.46,.14)]:
        for i in range(int((b-a)/step)+1):port(sign,a+step*i,z,r,r)
# Rigging-plan rake is referenced to the keel, independent of local sheer.
def funnel(u,inner):
    rz=24.5*.3048/2;rx=19*.3048/2
    tilt=math.atan(1/6)
    bottom=8.25+sheer(u)
    highest=q.keel+(165+2/12 if inner else 163+8/12)*.3048
    center=highest-rz*math.sin(tilt)
    def pt(theta,z,f=1):
        along=f*rz*math.cos(theta)
        return (rx*f*math.sin(theta),u+(z-bottom)/6+along*math.cos(tilt),z-along*math.sin(tilt))
    for mat,a,b in [('buff',bottom-.85,center-5.1),('iron',center-5.1,center)]:
        for i in range(48):
            l=i*math.tau/48;r=(i+1)*math.tau/48
            absolute(mat,[pt(l,a),pt(r,a),pt(r,b),pt(l,b)])
    for i in range(48):
        l=i*math.tau/48;r=(i+1)*math.tau/48
        absolute('iron',[pt(l,center),pt(r,center),pt(r,center,.955),pt(l,center,.955)])
        absolute('iron',[pt(l,center,.955),pt(r,center,.955),pt(r,center-5,.955),pt(l,center-5,.955)])
    absolute('iron',[pt(i*math.tau/48,center-5,.955) for i in range(48)])
    if u==q.funnels[2]:return
    for sign in [-1,1]:
        x=sign*(rx+.09)
        rings(sec(u),'iron',x,u,[(8.15,.14,.14,0),(center-5-sheer(u),.14,.14,(center-5-bottom)/6)],12)
for i,u in enumerate(q.funnels):funnel(u,i in (1,2))
# Estimated transverse sections of the bossings and stern frame.
# The inner half of each fairing penetrates the shell. No blades are inferred.
def boss(x,sections):
    prev=None
    for u,c,z,rx,rz in sections:
        ring=[(x*c+rx*math.cos(t*math.tau/32),u,q.keel+z+rz*math.sin(t*math.tau/32)) for t in range(32)]
        if prev:
            for i in range(32):
                absolute('red',[prev[i-1],prev[i],ring[i],ring[i-1]])
        else:absolute('red',ring[::-1])
        prev=ring
    absolute('red',prev)
for sign in (-1,1):
    boss(sign,[(181,4,3.75,.4,.7),(189,4.75,3.75,1.15,1.95),
               (195,5.1,3.75,1.55,2.12),(202,5.65,3.75,1.4,1.63),
               (207,6,3.75,1.03,1.09),(210,6.1,3.75,.86,.86)])
boss(0,[(207,0,3.75,.63,1.28),(214,0,3.75,.85,1.1),(217,0,3.75,.72,.72)])
boss(0,[(213,0,.6,.27,.42),(218,0,.6,.28,.4),(221.42,0,.64,.24,.36)])
# Rudder outline estimated separately from the NARA side elevation.
profile=[(221.35,-6.8),(222.4,-7.4),(223,-9.4),(225.75,-13.6),
         (226.05,-16.7),(225.65,-19.9),(224.35,-22.55),(222.15,-23.35),(221.35,-23.38)]
for sign in [-1,1]:absolute('red',[(sign*.16,y,z) for y,z in profile][::sign])
for i,(y,z) in enumerate(profile):
    a,b=profile[i-1]
    absolute('red',[(-.16,a,b),(.16,a,b),(.16,y,z),(-.16,y,z)])
rings('shell','red',0,221.14,[(-23.55,.27,.32,0),(-6.75,.27,.32,0)],20)
rings('shell','buff',0,q.mainmast,[(-2.75,.48,.48,0),(46,.13,.13,4)])
for x in [-1,1]:
    for u,offset in [(215.65,6.48),(223.9,4.12)]:
        rings('stern','iron',x*offset,u,[(0,.52,.52,0),(.92,.52,.52,0)])
# Foremast and stays are reference envelopes too. Preserve the local bow station.
rings('shell','buff',0,-3.55,[(0,.48,.48,0),(47,.14,.14,4.1)])
def stay(a,b):
    from mathutils import Vector
    start,end=Vector(a),Vector(b)
    direction=(end-start).normalized()
    u=direction.cross(Vector((0,0,1))).normalized()*.033
    v=direction.cross(u)
    for offset in (u,v):
        face('shell','iron',[start-offset,end-offset,end+offset,start+offset])
stay((0,.55,46),(0,q.mainmast+4,45))
for x in [-1,1]:
    stay((0,q.mainmast+4,45),(x*8,208,1))
    stay((0,q.mainmast+4,45),(x*9.7,167,5.63))
    stay((0,.55,46),(x*10,26,6))
    # Anchor the provisional stays on the casings, clear of step approaches.
    for u,(fore,aft),half in zip(q.funnels,[(29,48),(63,79.85),(100.3,116.25),(136.7,150.4)],[6.75,3.12,3,2.98]):
        for end in [fore,aft]:
            stay((x*2.65,u+2.08,21.8),(x*half,end,8.36))
colors={'port':(.21,.25,.26),'deck':(.63,.46,.30),'iron':(.055,.08,.10),'buff':(.66,.34,.13),
        'chalk':(.82,.82,.76),'glass':(.10,.20,.24),'hull':(.04,.065,.09),
        'red':(.31,.08,.05)}
sections={'shell':base,'well':well}
materials={}
for key,rgb in colors.items():
    m=bpy.data.materials.new('Study.'+key);m.diffuse_color=(*rgb,1);m.roughness=.85;materials[key]=m
m=bpy.data.meshes.new('Hull stations')
m.from_pydata(loft_v,[],[f for f,_ in loft_f]);m.update()
m.materials.append(materials['hull']);m.materials.append(materials['red'])
for poly,(_,below) in zip(m.polygons,loft_f):
    poly.material_index=int(below)
    poly.use_smooth=True
hull=bpy.data.objects.new('Hull | station loft',m)
scene.collection.objects.link(hull);base.append(hull)
for (section,key,*part),(v,f) in batches.items():
    name='.'.join([section,*part,key])
    mesh=bpy.data.meshes.new(name);mesh.from_pydata(v,[],f);mesh.update()
    mesh.materials.append(materials[key])
    ob=bpy.data.objects.new(name,mesh);scene.collection.objects.link(ob)
    sections.setdefault(section,[]).append(ob)
for name,obs in sections.items():export(name,obs)
refs=bpy.data.collections.new('Frame controls | NARA estimates')
scene.collection.children.link(refs)
for n,col in q.frames:
    ob=bpy.data.objects.new(str(abs(n))+('F' if n>0 else 'A' if n<0 else ' midship'),None)
    ob.location=(0,38.1+(col-12120)*259.08/(12096-1566),q.keel)
    ob.empty_display_size=.8;refs.objects.link(ob)
bpy.data.texts.load(str(root/'exterior/controls.json'))
scene['Study']='Exterior study only. See docs/outfit.md for sister-ship evidence and fairing limits.'
bpy.ops.object.select_all(action='DESELECT')
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        region=area.spaces.active.region_3d
        region.view_perspective='PERSP';region.view_distance=310;region.view_location=(0,-96,0)
dest=str(root/'exterior/Outfit.blend')
bpy.ops.wm.save_as_mainfile(filepath=dest)
bpy.ops.wm.open_mainfile(filepath=dest)
assert 'shell.hull' in bpy.data.objects
