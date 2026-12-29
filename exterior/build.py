"""Build section assets from the reopened review scene. Axes match blockout/build.py."""
from pathlib import Path
from types import SimpleNamespace
from mathutils import Vector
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

assert abs(q.length-q.widths[-1][0]-p['length'])<.001
assert abs(q.widths[0][0]-p['well_length'])<.001
import sys
sys.path.insert(0,str(root/'exterior'))
from decks import generate
from loft import side_seam,build_form, hydro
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
        use_selection=True,export_apply=name.split('-deck-')[0] not in ('bridge','after','amidships','fine-bridge','fine-after'),export_yup=True,export_texcoords=False)
# Keep the two accurate deck surfaces in the common shell.
base=[]; bow=[]; well=[]
for ob in list(scene.objects):
    n=ob.name
    if ob.type!='MESH' or n.startswith(('B.No1','C.No2','C.Bunker','Break','Stair','Sea proxy','Section skirt','Aft limit','Capstan.','B.Forecastle.','C.Well.','Break.post','Break.line')):
        bpy.data.objects.remove(ob,do_unlink=True)
    elif n in ('B.Forecastle','C.Well'): base.append(ob)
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


# Assemble batches per section and material. Positive s runs aft from the break.
batches={}
from dining_profile import height as dining_height
def face(section,mat,points):
    # The Orlop store above the forepeak tank follows the full local
    # sheer of G. The gradual fade below the hull decks is for machinery.
    peak526=section=='peak526'
    if peak526:section='shell'
    if section=='galley':
        section='shell'
        points=[(x,s,z+dining_height(cfg,s)-q.levels['d']) for x,s,z in points]
    v,f=batches.setdefault((section,mat),([],[]))
    f.append(tuple(range(len(v),len(v)+len(points))))
    # Carry full sheer and crown through the D landings and their slab undersides.
    v.extend((x,-s,z+(sheer(s)-camber(x))*(1 if peak526 else max(0,min(1,(z+17)/3.3)))) for x,s,z in points)
from panels341 import panels
def box(sec,m,x,s,z,w,l,h):
    for X,S,W,L,sides in panels(sec,m,x,s,w,l):
        panel_faces(sec,m,X,S,z,W,L,h,sides)

def panel_faces(sec,m,x,s,z,w,l,h,sides):
    a=[(x+i*w/2,s+j*l/2,z) for i,j in [(-1,1),(1,1),(1,-1),(-1,-1)]]
    b=[(u,v,z+h) for u,v,_ in a]
    face(sec,m,b);face(sec,m,a[::-1])
    for i in range(4):
        if sides[i]:face(sec,m,[a[i-1],a[i],b[i],b[i-1]])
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
from rails import edges,run
def rail(section,x,s,e,z):
    stops=[s]+[k for k in (65,128,184) if s<k<e]+[e]
    for a,b in zip(stops,stops[1:]):
        run(batches,sec(a),a,b,lambda u:(x,u,z+sheer(u)-camber(x)))
# A common lower shell meets separate upper sides at the well breaks.
extra=[(u,width(u)) for u,z in q.sheer if all(abs(u-a)>.001 for a,b in widths)]
widths=sorted(widths+extra,key=lambda pt:pt[0])
loft_v,loft_f,stations,curve,counter_form=build_form(q,widths,sheer)
# Share the exact trial waterline ring with the viewer's ocean cutout.
p['waterline']=[[x,y] for x,y,z in loft_v if x>=0 and abs(z-q.water)<1e-5]
p['waterline'].sort(key=lambda pt:pt[1])
assert len(p['waterline'])==len(stations) and p['waterline'][0][0]==p['waterline'][-1][0]==0
print('Hydrostatics',hydro())
from skin import Skin,plating
skin=Skin(batches,loft_v,loft_f,curve,sheer)
def absolute(m,pts,section='shell',part=None):
    # face() applies deck rise. These coordinates already include it.
    v,f=batches.setdefault((section,m,part) if part else (section,m),([],[]))
    f.append(tuple(range(len(v),len(v)+len(pts))))
    v.extend((x,-s,z) for x,s,z in pts)
def upper(s):
    # Match the original foredeck camber at the sheer strake.
    return sheer(s)-camber(curve(s))
# On each C promenade four lights precede the shell doors and eight follow.
from covered import reveals
reveals(q,batches,deck=lambda x,s:q.levels['C']+sheer(s)-camber(x),curve=curve)
from grand import wells,heads304
shaftCuts={v for key,a,m,b,w,r in wells(q) for v in (a,b)}
_,_,_,service_s,_,service_x,service_w,_=q.stewards
service_a,service_b=service_s-service_w/2,service_s+service_w/2
spiral_x,spiral_r,_=q.galley['spiral']
spiral_a=q.galley['bands'][2]
spiral_b=spiral_a+2*spiral_r
import lights27
register=json.loads((root/'exterior/openings.json').read_text())
lights=lights27.apertures(q,register,sheer)
skin.cabins={(o['hand'],o['s']) for o in lights}
paint=q.paint56
cuts=sorted({s for s,_ in paint['edgeDepth']}|{o['s']+k*o['w'] for o in lights for k in [-1,1]}|{spiral_a,spiral_b}|set(stations)|{service_a,service_b}|shaftCuts|{157.9,161.5,183.18,187.15}|{u+k for u in q.coveredLights for k in (-.39,.39)})
# End each chord at the freeing port jambs on both sides of the C sill.
cuts=sorted(set(cuts)|{s+k for s in q.forwardDrains+q.afterDrains for k in (-.495,.495)})
import landing634
cuts=sorted(set(cuts)|{u+k for u in landing634.CENTRES for k in (-landing634.HALF,landing634.HALF)})
from counter56 import counter
counter_panel=counter(register['counter56'],cuts,curve,upper,absolute,counter_form)
for s,t in zip(cuts,cuts[1:]):
    w,v=curve(s),curve(t)
    wellface=0<(s+t)/2<15.24 or 182.88<(s+t)/2<198.96
    for sign in (-1,1):
        # Paint and deck cuts have separate datums. The stripe follows the
        # elevation through the white strake, crossing neither deck nor sill.
        def side(u):
            z=upper(u)
            base=side_seam(sheer(u))
            # The lower knuckle lies slightly below the C deck datum.
            low=z+q.levels['C']-min(1,max(0,(u-216)/4))*(counter_form.depth+q.levels['C'])
            assert base<low
            return [(sign*curve(u),u,k) for k in (base,low,z)]
        left,right=side(s),side(t)
        def joint(row):
            u=row[0][1]
            if u<=206:return counter_form.surface(*row[0])
            X,S,Z=counter_form.joints[u]
            return sign*X,S,Z
        absolute('hull',[joint(left),counter_form.surface(*left[1]),
                         counter_form.surface(*right[1]),joint(right)][::sign])
        a,b=left[1:],right[1:]
        def upper_side(points):
            # Split each remaining rectangle above or below an aperture.
            # The isolated low ports at the well ends lie below the stripe.
            l,h,H,L=points
            y,Y=[upper(u)-interp(paint['edgeDepth'],u) for u in (s,t)]
            w=paint['stripe']
            if h[2]<=y-w and H[2]<=Y-w:
                counter_panel('hull',points,sign)
            elif l[2]>=y and L[2]>=Y:
                absolute('chalk',points[::sign],part='UpperSide')
            else:
                assert l[2]<y-w<y<h[2] and L[2]<Y-w<Y<H[2], (s,t,points,y,Y)
                p0,p1=(*l[:2],y-w),(*l[:2],y)
                r0,r1=(*L[:2],Y-w),(*L[:2],Y)
                counter_panel('hull',[l,p0,r0,L],sign)
                absolute('yellow',[p0,p1,r1,r0][::sign],part='Sheer')
                counter_panel('chalk',[p1,h,H,r1],sign)
        light=next((o for o in lights if o['hand']==sign and abs((s+t)/2-o['s'])<o['w']),None)
        if light:
            def tip(row,k):return (*row[0][:2],light['z']+k*light['h'])
            upper_side([a[0],tip(a,-1),tip(b,-1),b[0]])
            upper_side([tip(a,1),a[1],b[1],tip(b,1)])
        elif (door:=next((u for u in landing634.CENTRES if abs((s+t)/2-u)<landing634.HALF),None)) is not None:
            # The closed landing leaf carries the stripe across this cut.
            def jamb(row,k):
                return (*row[0][:2],sheer(door)+landing634.DATUM+k*landing634.RISE)
            upper_side([a[0],jamb(a,-1),jamb(b,-1),b[0]])
            upper_side([jamb(a,1),a[1],b[1],jamb(b,1)])
        elif any(abs((s+t)/2-u)<.39 for u in q.coveredLights):
            def sill(row,h):
                return (*row[0][:2],row[0][2]+h)
            upper_side([a[0],sill(a,1.33),sill(b,1.33),b[0]])
            upper_side([sill(a,2.19),a[1],b[1],sill(b,2.19)])
        elif not wellface:upper_side([a[0],a[1],b[1],b[0]])
        if s>=15.24 or t<=0:
            if not wellface and (t<=0 or s>=198.96):
                lip=paint['lip']
                # Return the white edge over the deck, including at the
                # fine ends. Keep its depth independent of the buff band.
                def cap(row,inset):
                    x,u,h=row[1]
                    return sign*max(0,abs(x)-inset),u,h+lip
                absolute('chalk',[a[1],cap(a,0),cap(b,0),b[1]][::sign])
                absolute('chalk',[cap(a,0),cap(a,.065),cap(b,.065),cap(b,0)][::sign])
        if s>=15.24:
            z=-2.7432 if 182.88< (s+t)/2 <198.96 else 0
            # Leave the full stairwell open over the C to B half landing.
            start=3 if 157.9<=s<161.5 else 0
            if 183.18<=s<187.15:start=2.9
            if service_a<=s<service_b:start=service_x
            for _,lo,_,hi,span,_ in wells(q):
                if lo<=s<hi:start=span
            if sign==-1 and spiral_a<=s<spiral_b:
                start=-spiral_x+spiral_r
                inside=spiral_x+spiral_r
                face('shell','deck',[(inside,s,z),(inside,t,z),(0,t,z),(0,s,z)])
            for i in range(6):
                def pt(u,r,k):return sign*(start+(r-start)*k/6),u,z
                face('shell','deck',[pt(s,w,i),pt(t,v,i),pt(t,v,i+1),pt(s,w,i+1)][::sign])
heads304(q,face,curve)
# W includes both fore decks in walk.js. Keep these physical flights out of
# the deck switch table while sharing all construction with the other stairs.
fore=[['Forecastle','W','B',side*p['stair_offset'],p['stair_run'],0,p['stair_width']] for side in (-1,1)]
q.bSide={1:register['starboard']['bays'],-1:register['port']['bays']}
routes=generate(q,box,face,rings,rail,sec,width,fore)
from fittings import install_cranes,covered_stair,services,cargo_winches
def deck_z(x,s,level):return q.levels[level]+sheer(s)-camber(x)
from hatches import install_hatches
install_hatches(q,p,routes,batches,deck_z,box)
(out/'layout.json').write_text(json.dumps(p))
edges(batches,p,q,width,deck_z)
from officers import fit as fit_officers
fit_officers(q,batches,deck_z)
from courts import furnishings
furnishings(q,batches,deck_z)
from court236 import fittings236
fittings236(q,batches,deck_z)
from boats import boats
boats(q,routes,batches,deck_z)
install_cranes(q,routes,batches,deck_z)
covered_stair(q,routes,batches,deck_z)
services(q,batches,deck_z)
from ventilation import ventilators,roof_machinery
ventilators(batches,deck_z)
roof_machinery(q,batches,routes,deck_z)
from skylights import glazing
glazing(batches,deck_z)
cargo_winches(routes,batches,deck_z)
from anchor import anchors
from recess import recesses
recesses(q,batches,deck_z)
anchors(batches,p,deck_z,routes,q)
from ground_tackle import ground_tackle
from mooring import mooring
mooring(batches,routes,deck_z,width,q)
from aftergear import aftergear,docking
aftergear(batches,routes,deck_z)
docking(batches,routes,deck_z)
from skin import openings,fasteners
skin.register_counter(counter_form.run.x[0],q.bowFairing[1])
ground_tackle(batches,routes,deck_z,q,skin)
openings(skin,register,q)
plating(q,skin,register)
fasteners(q,skin,register)
from names import lettering
lettering(skin,paint,cuts,upper,counter_form)
from edges import edges as deck_edges
deck_edges(q,face,box,curve,deck_z,batches,cuts)
from joinery import joinery
joinery(batches,deck_z,register,q)
from baywork import repeat
repeat(q,batches,deck_z,curve)
from outfit18 import outfit
outfit(q,batches,deck_z)
from suites import trim as suite_trim,gallery
gallery(q,batches,deck_z,routes)
suite_trim(q,batches,deck_z)
from expansion import expansion
expansion(q,batches,deck_z)
from bridge import instruments
instruments(batches,routes,deck_z,q.wingCab)
from structure import structure
structure(q,batches,deck_z,routes,fore)
import passenger
passenger.furnish(q,batches,deck_z,register,sheer)
import cabins26
cabins26.fit(q,routes,batches,deck_z)
routes['cabinLights']=lights
import fit28
fit28.furnish(routes,batches,deck_z)
lights27.fit(q,batches,lights,deck_z,curve)
from front627 import front627
front627(q,batches,deck_z,width,box)
import reception25
reception25.fit(q,routes,batches,deck_z)
passenger.lining(q,routes,box,batches,deck_z)
import second_class
second_class.furnish(q,routes,batches,deck_z,register,sheer)
import galley
galley.fit(q,routes,batches,deck_z)
import reserve372
reserve372.install(q,routes,box,batches,deck_z)
import restaurant
restaurant.fit(q,routes,batches,deck_z,register)
import salon
salon.furnish(q,batches,deck_z,routes)
from wellstairs import trim
trim(q,batches,deck_z)
import crew45
crew45.build(q,routes,batches,deck_z,box)
from lower import finish,sidelights
sidelights(batches,register,sheer)
from saloon import furnish,chairs
furnish(q,batches,deck_z,register,sheer)
finish(q,batches,deck_z)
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
    band=center-18.5*.3048*math.cos(tilt)
    for mat,a,b in [('buff',bottom-.85,band),('iron',band,center)]:
        for i in range(48):
            l=i*math.tau/48;r=(i+1)*math.tau/48
            absolute(mat,[pt(l,a),pt(r,a),pt(r,b),pt(l,b)])
    for i in range(48):
        l=i*math.tau/48;r=(i+1)*math.tau/48
        absolute('iron',[pt(l,center),pt(r,center),pt(r,center,.955),pt(l,center,.955)])
        absolute('iron',[pt(l,center,.955),pt(r,center,.955),pt(r,center-5,.955),pt(l,center-5,.955)])
    absolute('iron',[pt(i*math.tau/48,center-5,.955) for i in range(48)])
    from funnels import attachments
    attachments(batches,sec(u),q.funnels.index(u)+1,u,bottom,center,band,pt,q,deck_z,routes)
for i,u in enumerate(q.funnels):funnel(u,i in (1,2))
# Estimated transverse sections of the bossings and stern frame.
# The inner half of each fairing penetrates the shell.
def boss(x,sections):
    prev=None
    for u,c,z,rx,rz in sections:
        ring=[(x*c+rx*math.cos(t*math.tau/32),u,q.keel+z+rz*math.sin(t*math.tau/32)) for t in range(32)]
        if prev:
            if x==0 and prev[0][1]==207:
                from return338 import clip
                clip(prev,ring,absolute)
            else:
                for i in range(32):
                    absolute('red',[prev[i-1],prev[i],ring[i],ring[i-1]])
        elif x!=0:absolute('red',ring[::-1])
        prev=ring
    absolute('red',prev)
for sign in (-1,1):
    boss(sign,[(181,5.43,3.75,.71,.85),(189,5.27,3.75,1.15,1.95),
               (195,5.1,3.75,1.55,2.12),(202,5.65,3.75,1.4,1.63),
               (207,6,3.75,1.03,1.09),(210,6.1,3.75,.86,.86)])
boss(0,[(207,0,3.75,.63,1.28),(214,0,3.75,.85,1.1),(217,0,3.75,.72,.72)])
# Sheet 1, aft elevation. Pixel distances from stock axis in the
# double-size crop starting at 375,1500 pt. See docs/sprint11.md.
trace=[(16,0),(27,30),(51,70),(93,132),(118,172),(145,220),(160,263),
       (169,307),(172,362),(172,405),(168,450),(158,500),(142,539),
       (119,572),(92,594),(64,606),(34,614),(12,617)]
profile=[(q.steering['axis']+x/39.37,q.steering['foot']+(617-y)/39.37) for x,y in trace]
# Scale the traced outline from the leading stock tangent to the trailing extremity.
from propulsion import rudder
rudder(q,batches,profile,deck_z(0,q.steering['axis'],'C'))
from propulsion import propulsion
propulsion(q,batches)
import plant26
plant26.install(q,routes,batches)
from spars import spars
spars(q,batches,deck_z,routes)
import parlour30
parlour30.fit(routes,batches,deck_z)
import gym31
gym31.fit(routes,batches,deck_z)
import baths33
baths33.fit(q,routes,batches,deck_z)
import racquets33
racquets33.fit(q,batches,deck_z)
import quarters32
quarters32.joinery(routes,batches,deck_z)
from furniture32 import furnish as furnish_quarters
furnish_quarters(routes,batches,deck_z)
import doors29
doors29.accommodation(routes,batches,deck_z)
import third34
third34.fit(q,routes,batches,deck_z)
import ends46
# The after machinery floor ends inside the lower knuckle, forward of
# the poop edge. Use the same sampled chords as the visible shell.
lower_edge=[(s-counter_form.run(s),curve(s)) for s in cuts if s>=206]
assert all(a[0]<b[0] for a,b in zip(lower_edge,lower_edge[1:]))
ends46.build(q,p,routes,batches,deck_z,box,width,lambda s:interp(lower_edge,s))
import watch47
watch47.build(q,routes,batches,deck_z,box)
from joinery import grand_entrances
grand_entrances(batches,deck_z)
import lower36
lower36.build(q,routes,box,batches,deck_z,face)
import cabins40
cabins40.fit(routes,box,batches,deck_z,q.sheer,q.bSide)
import mid42
mid42.build(q,routes,box,batches,deck_z)
import peaks52
peaks52.build(q,routes,box,batches,deck_z,face)
import entrances54
entrances54.fit(batches,deck_z)
import public55
public55.fit(q,routes,batches,deck_z)
import suite102, standard103, third104, suite107, plant109
for study in (suite102,standard103,third104,suite107,plant109):study.build(q,routes,batches,deck_z)
import post174, port170
port170.attendants((q,routes,box,batches,deck_z,face))
post174.registered((q,routes,box,batches,deck_z,face))
# Retain the published assembly numbers when adding machinery and secondary doors.
import mess282
mess282.fit(batches,deck_z)
routes['leaves']=sorted(doors29.leaves,key=lambda d:3 if d.get('secondary') else 2 if d['family']=='BunkerLeaf' else int(d['label'] in ('Bulkhead N','Bulkhead O')))
# Study 287. Append after all existing door families and retain their IDs.
import slides287
slides287.slides(q,batches,deck_z)
routes['leaves'].extend(row for row in doors29.leaves if row.get('gate287'))
# Study 289. Keep assembly and animation IDs in the published order.
import house289
first289=len(doors29.leaves)
house289.build(q,routes,box,batches,deck_z)
routes['leaves'].extend(doors29.leaves[first289:])
# Append the new bath slide after all existing numbered assemblies.
routes['leaves'].extend(row for row in doors29.leaves if row.get('gate305'))
import sanitary316
first316=len(doors29.leaves)
sanitary316.leaves(q,batches,deck_z)
routes['leaves'].extend(doors29.leaves[first316:])
import pantry325
pantry325.leaves(routes,batches,deck_z)
import baths324,rooms326
baths324.build(q,routes,batches,deck_z)
first326=len(doors29.leaves)
rooms326.outfit(q,routes,batches,deck_z)
routes['leaves'].extend(doors29.leaves[first326:])
import tandem331
tandem331.outfit(q,routes,batches,deck_z)
import berths332
berths332.outfit(q,routes,batches,deck_z)
import support349
support349.install(q,routes,box)
import returns349
first349=len(doors29.leaves)
returns349.install(q,routes,box,batches,deck_z)
# Append after the last registered lower room to keep earlier R36 numbers.
import gangway409
gangway409.install(q,routes,box,batches,deck_z,face,skin,register,sheer,absolute)
import branch413
branch413.install(q,routes,box,batches,deck_z,face,skin,register,sheer,absolute)
routes['leaves'].extend(doors29.leaves[first349:])
import core363, prom366
core363.outfit(q,routes,batches,deck_z)
import rooms364, rooms365
rooms364.outfit(q,routes,batches,deck_z)
rooms365.outfit(q,routes,batches,deck_z)
import rooms367, rooms368, core369, peak370
rooms367.outfit(q,routes,batches,deck_z)
rooms368.outfit(q,routes,batches,deck_z)
core369.outfit(q,routes,batches,deck_z)
peak370.install(q,routes,box,batches,deck_z)
import after374
after374.install(q,routes,box,batches,deck_z)
prom366.build(q,batches,deck_z)
import cross519
cross519.doors(q,routes,batches)
import refrigerator520
refrigerator520.install(q,routes,batches)
import reserve521
reserve521.doors(q,routes,batches)
import baggage529
baggage529.install(q,routes,batches,deck_z)
import mailreturn530
mailreturn530.build(q,routes,batches)
import n544
n544.install((q,routes,box,batches,deck_z,face))
import bays558
bays558.append((q,routes,box,batches,deck_z,face))
import turbine565
turbine565.append((q,routes,box,batches,deck_z,face))
import fan569
fan569.append((q,routes,box,batches,deck_z,face))
import pump578
pump578.append(q,routes,batches)
import coal593
coal593.append(q,routes,batches)
import medical608
medical608.interior(q,routes,batches,deck_z)
import surgery613
surgery613.build(q,routes,batches,deck_z,box)
assert len(routes['leaves'])==len(doors29.leaves)
# Match the D after branch linings to the existing study 244 collars.
import branches308
branches308.reveals(skin,register,sheer,deck_z,absolute)
rooms364.reveals(skin,register,sheer,deck_z,absolute)
rooms365.reveals(skin,register,sheer,deck_z,absolute)
rooms367.reveals(skin,register,sheer,deck_z,absolute)
import branches320
import shelter362
shelter362.reveals(q,skin,register,sheer,deck_z,absolute)
branches320.reveals(q,skin,register,sheer,deck_z,absolute)
import mirrors220
routes['mirrors220']=mirrors220.plates
import fixtures395
fixtures395.write(out)
# Append to preserve all existing numeric stair IDs.
routes['stairs'].append(['Engine gallery aft','ER','EP',*q.plant['stairAft']])
routes['stairs'].append(surgery613.FLIGHT)
colors={'port':(.21,.25,.26),'deck':(.63,.46,.30),'iron':(.055,.08,.10),'buff':(.66,.34,.13),
        'chalk':(.82,.82,.76),'glass':(.10,.20,.24),'hull':(.04,.065,.09),
        'yellow':(.86,.5,.055),'red':(.31,.08,.05)}
sections={'bow':bow,'shell':base,'well':well}
materials={}
for key,rgb in colors.items():
    m=bpy.data.materials.new('Study.'+key);m.diffuse_color=(*rgb,1);m.roughness=.85;materials[key]=m
pane=bpy.data.materials.new('Study.pane')
pane.use_nodes=True
bsdf=pane.node_tree.nodes.get('Principled BSDF')
bsdf.inputs['Base Color'].default_value=(.56,.73,.79,1)
bsdf.inputs['Alpha'].default_value=.14
pane.diffuse_color=(.56,.73,.79,.14)
pane.surface_render_method='BLENDED'
materials['pane']=pane
m=bpy.data.meshes.new('Hull stations')
m.from_pydata(loft_v,[],[f for f,_ in loft_f]);m.update()
import ports237
loft_normals=[v.normal.copy() for v in m.vertices]
loft_f=ports237.cut(q,register,sheer,skin,loft_v,loft_f,loft_normals)
m.clear_geometry()
m.from_pydata(loft_v,[],[f for f,_ in loft_f]);m.update()
m.materials.append(materials['hull']);m.materials.append(materials['red'])
for poly,(_,below) in zip(m.polygons,loft_f):
    poly.material_index=int(below)
    poly.use_smooth=True
# At the top of the loft match the tangent of the vertical strake.
# Preserve the deliberate rake of the stem and stern beyond the wells.
normals=loft_normals
for i,(x,y,z) in enumerate(loft_v):
    s=-y
    if -12<=s<=203 and abs(z-side_seam(sheer(s)))<1e-5:
        slope=(curve(s+.01)-curve(s-.01))/.02
        normals[i]=Vector((1 if x>0 else -1,slope,0)).normalized()
m.normals_split_custom_set_from_vertices(normals)
hull=bpy.data.objects.new('Hull | station loft',m)
scene.collection.objects.link(hull);base.append(hull)
from approach340 import peak
peak(q,routes,batches,m)
from roof562 import roof as roof562
rims628=roof562(batches,m,deck_z)
from store628 import build as store628
store628(q,routes,batches,m,deck_z,rims628)
# The dry store limits depend on the triangulated hull.
(out/'routes.json').write_text(json.dumps(routes,ensure_ascii=False))
from seal562 import seal as seal562
seal562(batches,m,deck_z)
from hold563 import bottom as bottom563
bottom563(q,batches,m)
from flat570 import finish as flat570
flat570(q,batches,m)
for (section,key,*part),(v,f) in batches.items():
    name='.'.join([section,*part,key])
    mesh=bpy.data.meshes.new(name);mesh.from_pydata(v,[],f);mesh.update()
    mesh.materials.append(materials[key])
    if '.Rivets.' in name or '.FunnelStuds.' in name:
        for poly in mesh.polygons:poly.use_smooth=True
    ob=bpy.data.objects.new(name,mesh);scene.collection.objects.link(ob)
    if '.FunnelStuds.' in name:
        section='caps-'+section
    # Keep the full berth and guards in the region. Caps, collars and
    # bolts load at inspection range, with their original picking names.
    elif '.Rivets.' in name or '.Detail.' in name or '.CasingEdge492.' in name:
        assert section!='shell'
        section='fine-'+section
    sections.setdefault(section,[]).append(ob)
chairs(q,deck_z,scene,sections['amidships'],materials)
passenger.seats(deck_z,scene,sections,materials,q.passenger)
second_class.seats(deck_z,scene,sections['after'],materials)
from boats import frame_sets
frame_sets(q,routes,deck_z,scene,sections,materials)
bpy.context.view_layer.update()
# Keep complete regional exports for offline files and geometry audits.
# For the hosted viewer, partition whole objects in world coordinates.
# Batches spanning multiple levels stay in the always-visible structure.
import stream375
decks={}
# Keep visible hull, deck equipment, movable leaves and their frames in
# stern main at all eye heights. Only complete interior families can move.
stern463={
    'cabins':{'Third.Settle','Third.Wall bench','Third.Form','Third.Table','Third.Piano stool',
              'Berth370','Berth374','BerthEdge374','BasinMirror370','BasinMirror374',
              'Second365Pair','SecondFit364','Inboard368','Second365Basin','Second365Bath','Bath378'},
    'lower':{'CabinBunk63','ThirdBerth59','Edge129','BerthEdge135','BasinMirrorWash63',
             'AftBerth159','AftEdge159','ThirdWash59','WashMount129','WashMount135',
             'Case130','Trim130','SternBerth181','SternEdge181','BerthEdge104','Edge124','WashMount104'},
    'hold':{'HoldFrame204','Brine165','Cold208','Seal161','Hold5','Hold6','TunnelFrame','ShaftControl624','Aft632'}
}
# Keep whole stationary sets together, including their control faces.
# The gallery is open to the engine room, so use height alone here.
engine507={'Protection140','Feeder64','Allen123','Dynamo','Field132','HallDuplex'}
for region in ('bridge','amidships','after','stern'):
    parts={key:[] for key in ('main','upper','cabins','lower','hold')}
    fittings=[]
    for ob in sections[region]:
        if region=='stern':
            family=ob.name.partition('.')[2].rsplit('.',1)[0]
            key=next((k for k,names in stern463.items() if family in names),'main')
            parts[key].append(ob)
            continue
        if ob.name.partition('.')[2].rsplit('.',1)[0] in stream375.spatial.get(region,()):
            fittings.append(ob)
            continue
        heights=[(ob.matrix_world @ Vector(corner)).z for corner in ob.bound_box]
        lo,hi=min(heights),max(heights)
        key='main'
        for label,bottom,top in [('hold',-30,-12),('lower',-17,-6),('cabins',-10,-1),('upper',-5,2)]:
            if bottom<=lo and hi<=top:
                key=label
                break
        # The first Hold pump door extends the entire amidships moving
        # batch down to ER. Keep its frame and leaf together in the lower
        # file, whose actual bounds now also cover the firing floor.
        if region in ('amidships','bridge') and ob.name.startswith((region+'.LowerLeaf.',region+'.FixedJamb.LowerLeaf.')):
            assert hi<=-6,ob.name
            key='lower'
        if region=='after' and ob.name.partition('.')[2].rsplit('.',1)[0] in engine507:
            assert key=='hold' and hi<=-15.5,ob.name
            key='engine'
            parts.setdefault(key,[])
        # Keep the after promenade fittings together over the full B to
        # Boat viewing range, but do not load them in the machinery spaces.
        if region=='after' and ob.name.startswith(('after.Grand.Cupola.','after.A.Wire.','after.Salon.')):
            key='prom'
            parts.setdefault(key,[])
        if region=='amidships' and ob.name.startswith(('amidships.Salon.','amidships.ChairFrames.')):
            # Preserve long sightlines across open rooms, even at the door.
            key='prom'
            parts.setdefault(key,[])
        if region=='amidships' and ob.name.startswith(('amidships.Salon.Armchair.',
                'amidships.Salon.Settee.','amidships.Salon.Library.','amidships.Salon.Plaster.',
                'amidships.ChairFrames.')):
            # The opaque deck hides these fittings from C. Leave the windows
            # and outer panelling with the wider promenade viewing envelope.
            key='lounge'
            parts.setdefault(key,[])
        if region=='amidships' and ob.name.startswith(('amidships.Gymnasium.','amidships.Exercise.')):
            key='gym'
            parts.setdefault(key,[])
        if (region=='after' and lo>=-8 or region=='amidships' and lo>=-8.1) and key=='lower':
            # D Deck dining and pantry fixtures do not extend to the turbine spaces.
            key='service'
            parts.setdefault(key,[])
        if region in stream375.spatial and key=='main' and lo>=0 and not ob.name.startswith('bridge.Grand'):
            # Retain the staircase canopy for views up the well from below.
            key='weather'
            parts.setdefault(key,[])
        parts[key].append(ob)
    decks[region]={}
    for key,objects in parts.items():
        if not objects: continue
        name=region+'-deck-'+key
        export(name,objects)
        heights=[(ob.matrix_world @ Vector(corner)).z for ob in objects for corner in ob.bound_box]
        decks[region][name]=[min(heights),max(heights)]
        if key=='engine':
            decks[region][name]=[-30,-15.5]
        if key=='weather':
            # Keep the exposed upper works from C and D, even looking up.
            decks[region][name][0]=min(-6,min(heights))
        if key=='prom':
            decks[region][name]=[min(-3,min(heights)),max(8,max(heights))]
    if fittings:stream375.export_fittings(region,fittings,export,decks[region])
(out/'decks.json').write_text(json.dumps(decks))
# Retain the two originals for geometry audits only. A whole object
# remains in one file even if its extents straddle the height boundary.
# The viewer still uses both corners for visibility and prefetching.
for region in ('bridge','after'):
    name='fine-'+region
    original=sections.pop(name)
    export(name,original)
    halves={'low':[],'high':[]}
    for ob in original:
        zs=[(ob.matrix_world @ Vector(c)).z for c in ob.bound_box]
        halves['low' if min(zs)+max(zs)<0 else 'high'].append(ob)
    for part,obs in halves.items():
        assert obs
        sections[name+'-'+part]=obs
fine={}
for name,obs in sections.items():
    export(name,obs)
    if name.startswith(('fine-','caps-','room-')):
        # Browser world axes are starboard, up, aft.
        fine[name]=[[[round(fn(v[i] for v in [(ob.matrix_world @ Vector(corner)) for corner in ob.bound_box])*sign,3)
                      for i,sign,fn in [(0,1,a),(2,1,a),(1,-1,b)]]
                     for a,b in [(min,max),(max,min)]] for ob in obs]
(out/'fine.json').write_text(json.dumps(fine))
refs=bpy.data.collections.new('Frame controls | NARA estimates')
scene.collection.children.link(refs)
for n,col in q.frames:
    ob=bpy.data.objects.new(str(abs(n))+('F' if n>0 else 'A' if n<0 else ' midship'),None)
    ob.location=(0,38.1+(col-12120)*259.08/(12096-1566),q.keel)
    ob.empty_display_size=.8;refs.objects.link(ob)
bpy.data.texts.load(str(root/'exterior/controls.json'))
scene['Study']='Exterior and route study. See docs/sprint18.md, docs/skin.md, docs/outfit.md and docs/form.md for evidence and limits.'
bpy.ops.object.select_all(action='DESELECT')
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        region=area.spaces.active.region_3d
        region.view_perspective='PERSP';region.view_distance=310;region.view_location=(0,-96,0)
dest=str(root/'exterior/Outfit.blend')
bpy.ops.wm.save_as_mainfile(filepath=dest,compress=True)
bpy.ops.wm.open_mainfile(filepath=dest)
assert 'shell.hull' in bpy.data.objects
