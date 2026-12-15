"""Run in Blender for wire guides or with Python + Pillow for the review sheet."""
from pathlib import Path
import sys

root = Path(__file__).resolve().parent
# Pairs are forward and starboard in metres. See docs/forecastle.md.
sx, sy = 1144 / (92 * .3048), 1580 / 38.1
samples = [(10515,975),(10650,952),(10850,908),(10950,878),(11050,843),
           (11150,802),(11250,756),(11350,704),(11450,641),(11550,568),
           (11650,484),(11750,387),(11850,286),(11950,180),(12050,64),(12095,0)]
edge = [((x-10515)/sy,w/(2*sx)) for x,w in samples]
paths = {}
def line(name,*pts):
    paths[name] = pts

def box(name,y,x,length,width):
    a,b,c,d=y-length/2,y+length/2,x-width/2,x+width/2
    line(name,(a,c),(b,c),(b,d),(a,d),(a,c))

for sign,side in [(-1,'Port'),(1,'Starboard')]:
    line('B.Edge.'+side,*[(y,sign*x) for y,x in edge])
    line('C.Well.'+side,(-15.24,sign*13.1),(0,sign*edge[0][1]))
    box('B.Stair.'+side,-.9,sign*5.25,1.8,1.1)
    for i,(y,x) in enumerate([(17.25,3.8),(25.6,2.45)]):
        box('B.Capstan.'+side+str(i+1),y,sign*x,.45,.45)
line('B.Break',(0,-edge[0][1]),(0,edge[0][1]))
line('Axis',(-15.24,0),(38.1,0))
box('B.Hatch01',13.75,0,3.56,4.23)
box('C.Hatch02',-2.3,0,5.0,6.2)
box('C.Bunker',-9.3,0,3.65,6.2)

if 'bpy' in sys.modules or 'blender' in Path(sys.executable).name.lower():
    import bpy
    if not bpy.app.background:
        raise RuntimeError('Run in a fresh background process')
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene=bpy.context.scene
    scene.unit_settings.system='METRIC'
    scene.unit_settings.scale_length=1
    scene['status']='Plan guides only. Z=0 is a projection. See docs/forecastle.md'
    for key,pts in paths.items():
        mesh=bpy.data.meshes.new(key)
        mesh.from_pydata([(x,y,0) for y,x in pts],[(i,i+1) for i in range(len(pts)-1)],[])
        scene.collection.objects.link(bpy.data.objects.new(key,mesh))
    dest=str(root/'forecastle.blend')
    bpy.ops.wm.save_as_mainfile(filepath=dest)
    bpy.ops.wm.open_mainfile(filepath=dest)
    assert set(bpy.context.scene.objects.keys())==set(paths)
    assert abs(bpy.data.objects['B.Edge.Port'].dimensions.y-38.1)<.001
else:
    from PIL import Image, ImageDraw, ImageFont
    img=Image.new('RGB',(3000,1780),'#faf9f4')
    d=ImageDraw.Draw(img)
    ink,teal,rust,grey='#142f41','#006e71','#a64a25','#496373'
    def label(x,y,s,size=20,color=ink,bold=False,anchor='lm'):
        font=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial'+(' Bold' if bold else '')+'.ttf',size*2)
        d.text((2*x,2*y),s,font=font,fill=color,anchor=anchor)
    def stroke(pts,color=ink,w=2):
        d.line([(2*x,2*y) for x,y in pts],fill=color,width=w*2)
    def xy(y,x):
        return (515+20*y,465+20*x)
    label(62,47,'RMS TITANIC    /    APRIL 1912                                        REFERENCE     01     /     PLAN VIEW',17,teal,True)
    label(60,104,'Forecastle and forward well',46,ink,True)
    label(1438,101,'PORT ABOVE     /     FORWARD  +Y  →',18,grey,True,'rm')
    for a,b,s,color in [(210,515,'≈ 50 ft   /   15.24 m',rust),(515,1277,'125 ft   /   38.10 m',teal)]:
        stroke([(a,185),(a,160),(b,160),(b,185)],color)
        label((a+b)/2,186,s,21,color,True,'mm')
    for k,fill in [('B.Edge.','#dfeeed'),('C.Well.','#f5e7da')]:
        pts=list(paths[k+'Port'])+list(reversed(paths[k+'Starboard']))
        d.polygon([(a*2,b*2) for a,b in (xy(*p) for p in pts)],fill=fill)
    for key,pts in paths.items():
        if key=='Axis':
            for u in range(185,1300,18):stroke([(u,465),(u+10,465)],grey,1)
        elif 'Capstan' in key:
            u,v=xy(*pts[0]);d.ellipse((2*u-3,2*v-3,2*u+25,2*v+25),fill=teal)
        else:stroke([xy(*p) for p in pts],rust if key.startswith('C') else teal,3)
    label(240,267,'C DECK',24,rust,True)
    label(240,298,'Forward well',21,rust)
    label(550,267,'B DECK',24,teal,True)
    label(550,298,'Forecastle',21,teal)
    for x,s in [(329,'Bunker'),(469,'No. 2'),(790,'No. 1')]:
        label(x,446,s,16,ink,True,'mm')
        label(x,485,'hatch',17,ink,False,'mm')
    label(535,438,'A   Break',19,ink,True)
    label(1310,408,'B   Stem',19,ink,True,'rm')
    label(650,491,'CL',17,grey,True)
    stroke([(790,422),(790,379),(825,351)])
    label(835,351,'C   Hatch centre',20,ink,True)
    label(835,378,'≈ 13.8 m forward',19,grey)
    stroke([(497,582),(396,613),(275,613)])
    label(275,638,'Paired stairs to well',19,ink,True)
    stroke([(860,549),(925,650),(1090,650)])
    label(1100,630,'Capstan centres',19,ink,True)
    label(1100,650,'Symbols only',18,grey)
    label(535,664,'Starboard   +X',18,grey)
    for i in range(2):
        stroke([(1140+i*100,700),(1240+i*100,700)],ink if i==0 else teal,8)
    for x,s in [(1140,'0'),(1240,'5'),(1340,'10 m')]:label(x,683,s,17,ink,False,'mm')
    stroke([(60,740),(1440,740)],grey,1)
    label(62,778,'LOCAL DATUM',17,teal,True)
    label(62,811,'A = (0, 0)    ·    B = (0, 38.1 m)    ·    1 unit = 1 m',20)
    label(62,848,'NARA 5722336   /   B and C plans   ·   1912 inquiry',18,grey)
    label(780,778,'PROVISIONAL',17,rust,True)
    label(780,811,'Edge widths, hatch sizes and stair positions are estimates.',20)
    label(780,848,'Deck levels projected together. Sheer and camber unresolved.',18,grey)
    img.resize((1500,890),Image.Resampling.LANCZOS).save(root/'forecastle.png')
