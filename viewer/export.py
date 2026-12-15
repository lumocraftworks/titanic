"""Run against the saved Blender blockout, leaving the authoring file untouched."""
import bpy, json
from pathlib import Path
root=Path(__file__).resolve().parents[1]
out=root/'dist'
out.mkdir(exist_ok=True)
assert bpy.app.background
scene=bpy.context.scene
assert scene.unit_settings.scale_length==1
bpy.ops.object.select_all(action='DESELECT')
for obj in scene.objects:
    if obj.type=='MESH' and obj.name!='Sea proxy':
        obj.select_set(True)
# Record the actual outer profile in forward/half-width pairs for walking limits.
vertices=bpy.data.objects['B.Forecastle'].data.vertices
rows={}
for v in vertices:
    rows[v.co.y]=max(rows.get(v.co.y,0),v.co.x)
p=json.loads(bpy.data.texts['dimensions.json'].as_string())
assert p==json.loads((root/'blockout/dimensions.json').read_text()),'Rebuild the blockout first'
p['stations']=sorted(rows.items())
(out/'layout.json').write_text(json.dumps(p))
bpy.ops.export_scene.gltf(filepath=str(out/'forecastle.glb'),export_format='GLB',
    use_selection=True,export_apply=True,export_yup=True,export_texcoords=False)
