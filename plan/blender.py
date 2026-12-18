"""Make a separately linkable planning layer, in the same axes as Outfit."""
import bpy,sys,json,math
from pathlib import Path
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'plan'))
from build import spaces,links,levels,q,floor,interp,nav
from mathutils import Vector
scene=bpy.context.scene
scene.unit_settings.system='METRIC'
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
def collection(name,parent):
    c=bpy.data.collections.new(name)
    parent.children.link(c)
    return c
decks={d:collection('%02d  %s'%(i,d),scene.collection) for i,d in enumerate(levels)}
markers={d:collection('Openings · '+d,c) for d,c in decks.items()}
colors={'O':'54a5a0','P':'d2a456','S':'b57768','C':'8f9fbd','R':'6bafce','V':'727682','H':'a38b67','M':'99674f'}
def point(x,s,z):
    return x,-s,z
def camber(x,d):return q['camber']*(2*x/q['beam'])**2 if d not in ('Tunnel','Hold','Orlop','Lower') else 0
def height(d,s):
    if d=='Hold':return (floor('Lower' if s<-8.9132 else 'Orlop',s)-floor(d,s))-.14
    if d=='Roof':return .15
    if d in ('Platform','Boat'):return .19
    above={'Lower':'Orlop','Orlop':'G','G':'F','F':'E','E':'D','D':'C','C':'B','B':'A','A':'Boat'}
    return floor(above[d],s)-floor(d,s)-.14 if d in above else 1.75
def shape(o):
    d=o['deck']
    v=[];faces=[]
    for s,l,r,z in o['strip']:
        h=height(d,s)
        if d=='Tunnel':h=q['crew37']['height']
        if d=='A' and o['kind']=='P':
            if 'Smoking room' in o['name'] or 'smoking room' in o['name']:
                h=q['levels']['S']-q['levels']['A']-.14
            elif any(k in o['name'].lower() for k in ['lounge','reading']):
                h=q['levels']['R']-q['levels']['A']-.14
        if d=='Boat' and o['kind']!='O':h=2.79
        if o['kind']=='O':h=.1
        if d=='B' and (s<0 or s>=198.96):h=.09
        if d=='C' and 0<=s<=15.24 and o['kind']=='O':h=.09
        assert h>.025,(d,s,h)
        start=len(v)
        # Leave the firemen's passage clear through the forward holds.
        cut=d=='Hold' and o['id'] in ['Hold002','Hold003','Hold004']
        if cut:
            w=min(.80,r*.8) if s>-13 else .02
            top=min(h-.01,q['levels']['Pipe']+q['crew37']['height']-z) if s>-13 else .02
            assert 0<top<h
            pts=[(l,0),(-w,0),(-w,top),(w,top),(w,0),(r,0),(r,h),(l,h)]
        else:pts=[(l,0),(r,0),(r,h),(l,h)]
        n=len(pts)
        v.extend(point(x,s,z+t-camber(x,d)) for x,t in pts)
        if not start:faces.append(tuple(range(n)))
        else:
            for i in range(n):
                a=start+i;b=start+(i+1)%n
                faces.append((a-n,a,b,b-n))
    faces.append(tuple(range(len(v)-1,len(v)-n-1,-1)))
    m=bpy.data.meshes.new(o['id'])
    m.from_pydata(v,[],faces)
    m.update()
    assert not m.validate(),o['id']
    obj=bpy.data.objects.new(o['id']+' · '+o['name'],m)
    decks[d].objects.link(obj)
    obj['Room']=o['name'];obj['Basis']=o['grade'];obj['Openings']=' '.join(o['access'])
    obj['PlanID']=o['id']
    obj.color=tuple((v/255)**2.2 for v in bytes.fromhex(colors[o['kind']]))+(1,)
    obj.hide_render=True
for o in spaces:shape(o)
# Wire overlays can be shown independently of the broad room envelopes.
from access import LEVELS
fits={d:collection('Inferred subdivisions · '+d,decks[d]) for d in 'DEFG'}
for i,(k,a,b,l,r,name) in enumerate(nav['lowerRooms'],1):
    d=LEVELS[k]
    verts=[]
    for h in (0,2.02):
        for x,s in ((l,a),(r,a),(r,b),(l,b)):
            z=floor(d,s)
            if d not in ('D','E'):
                z+=q['levels'][k]-levels[d]
                if k=='f':
                    u,v=q['forwardGrade']
                    z+=(q['levels']['m']-q['levels']['f'])*max(0,min(1,(s-u)/(v-u)))
            verts.append(point(x,s,z-camber(x,d)+h))
    ident=f'R36-{i:03}'
    mesh=bpy.data.meshes.new(ident)
    mesh.from_pydata(verts,[(j+t,(j+1)%4+t) for t in (0,4) for j in range(4)]+[(j,j+4) for j in range(4)],[])
    obj=bpy.data.objects.new(ident+' · '+name,mesh)
    fits[d].objects.link(obj)
    obj.hide_render=True
    obj.show_in_front=True
    obj['FitID']=ident
    obj['Basis']='Inferred outline. Wire height is a display aid.'

n=0
for link in links:
    for i,(d,s,x,*local) in enumerate(link['points']):
        obj=bpy.data.objects.new(link['id']+'.'+str(i+1)+' '+link['name'],None)
        markers[d].objects.link(obj)
        obj.empty_display_type='CUBE' if link['grade'].startswith('model') and 'inferred' not in link['grade'] else 'SPHERE'
        obj.empty_display_size=.23
        if link.get("length"):
            obj.empty_display_type="CUBE"
            obj.empty_display_size=1
            obj.scale=(link["width"]/2,link["length"]/2,.06)
            obj["Projection"]="Vertical allowance only. Check every intervening deck."
        z=floor(d,s)
        if local and local[0] in q['levels'] and local[0] not in ['W','E']:
            # Replace the variable atlas datum for explicit stair levels.
            z=q['levels'][local[0]]+(0 if d in ('Hold','Tunnel') else interp(q['sheer'],s))
        obj.location=point(x,s,z-camber(x,d)+.27)
        obj.show_in_front=True
        obj['AccessID']=link['id'];obj['Basis']=link['grade'];obj['Spaces']=' '.join(link['spaces'])
        n+=1
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        v=area.spaces.active
        v.shading.color_type='OBJECT'
        v.region_3d.view_distance=260
        v.region_3d.view_location=(0,-96,-7)
        v.region_3d.view_rotation=Vector((0,0,-1)).to_track_quat('-Z','Y')
        v.region_3d.view_perspective='ORTHO'
for d,c in decks.items():c.hide_viewport=d!='F'
scene['Purpose']='Planning envelopes only. Toggle decks in the Outliner. Cubes = model controls, spheres = estimates. See docs/sprint24.md.'
dest=str(root/'exterior/Spaces.blend')
bpy.ops.wm.save_as_mainfile(filepath=dest,compress=True)
bpy.ops.wm.open_mainfile(filepath=dest)
assert sum('FitID' in o for o in bpy.data.objects)==len(nav['lowerRooms'])
assert sum('PlanID' in o for o in bpy.data.objects)==len(spaces)
assert sum('AccessID' in o for o in bpy.data.objects)==n
print('Reopened',len(spaces),'envelopes and',n,'access markers')
