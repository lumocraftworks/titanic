"""Render the homepage aerial from exterior/Outfit.blend."""

import json
from pathlib import Path

import bpy
from mathutils import Vector

root = Path(__file__).resolve().parents[1]
scene = bpy.context.scene
waterline = json.loads((root / "exterior/controls.json").read_text())["water"]

for obj in scene.objects:
    if obj.type in {"CAMERA", "LIGHT"}:
        obj.hide_render = True

for material in bpy.data.materials:
    if not material.name.startswith("Study."):
        continue
    color = material.diffuse_color[:]
    material.use_nodes = True
    surface = material.node_tree.nodes.get("Principled BSDF")
    surface.inputs["Base Color"].default_value = color
    surface.inputs["Roughness"].default_value = (
        0.23 if material.name == "Study.glass" else 0.56
    )

bpy.ops.mesh.primitive_plane_add(size=2500, location=(0, -90, waterline))
ocean = bpy.context.object
ocean.name = "Open water"
material = bpy.data.materials.new("Atlantic water")
material.use_nodes = True
ocean.data.materials.append(material)
nodes = material.node_tree.nodes
links = material.node_tree.links
surface = nodes.get("Principled BSDF")
surface.inputs["Roughness"].default_value = 0.26
surface.inputs["IOR"].default_value = 1.333

position = nodes.new("ShaderNodeNewGeometry")
swells = nodes.new("ShaderNodeTexNoise")
swells.inputs["Scale"].default_value = 0.072
swells.inputs["Detail"].default_value = 3
links.new(position.outputs["Position"], swells.inputs["Vector"])
color = nodes.new("ShaderNodeValToRGB")
color.color_ramp.elements[0].position = 0.12
color.color_ramp.elements[0].color = (0.009, 0.043, 0.069, 1)
color.color_ramp.elements[1].position = 0.89
color.color_ramp.elements[1].color = (0.034, 0.125, 0.156, 1)
links.new(swells.outputs["Fac"], color.inputs["Fac"])
links.new(color.outputs["Color"], surface.inputs["Base Color"])

ripples = nodes.new("ShaderNodeTexNoise")
ripples.inputs["Scale"].default_value = 0.72
ripples.inputs["Detail"].default_value = 4
links.new(position.outputs["Position"], ripples.inputs["Vector"])
bump = nodes.new("ShaderNodeBump")
bump.inputs["Strength"].default_value = 0.42
bump.inputs["Distance"].default_value = 0.24
links.new(ripples.outputs["Fac"], bump.inputs["Height"])
links.new(bump.outputs["Normal"], surface.inputs["Normal"])

scene.world = bpy.data.worlds.new("Hazy daylight")
scene.world.use_nodes = True
sky = scene.world.node_tree.nodes.get("Background")
sky.inputs["Color"].default_value = (0.48, 0.65, 0.86, 1)
sky.inputs["Strength"].default_value = 0.38

sun = bpy.data.lights.new("Late afternoon sun", "SUN")
sun.energy = 2.9
sun.angle = 0.12
sun.color = (1.0, 0.83, 0.64)
light = bpy.data.objects.new(sun.name, sun)
scene.collection.objects.link(light)
light.rotation_euler = Vector((-0.64, -0.45, -0.75)).to_track_quat("-Z", "Y").to_euler()

camera = bpy.data.cameras.new("Aerial")
camera.type = "ORTHO"
camera.ortho_scale = 292
camera.clip_end = 2000
rig = bpy.data.objects.new(camera.name, camera)
scene.collection.objects.link(rig)
rig.location = (245, 70, 180)
rig.rotation_euler = (Vector((0, -93, 0)) - rig.location).to_track_quat("-Z", "Y").to_euler()
scene.camera = rig

scene.render.engine = "CYCLES"
scene.cycles.samples = 24
scene.cycles.use_denoising = True
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.render.resolution_x = 1920
scene.render.resolution_y = 1020
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "WEBP"
scene.render.image_settings.quality = 88
scene.render.filepath = str(root / "site/titanic-aerial.webp")
bpy.ops.render.render(write_still=True)
