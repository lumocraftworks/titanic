// Blender exports separate float32 normal arrays. Snap only shading normals
// to 12 fractional bits for better network compression. Maximum vector error
// is sqrt(3)/8192. Vertex positions and topology remain byte-identical.
export function packNormals(glb) {
  const end = 20 + glb.readUInt32LE(12)
  const { meshes, accessors, bufferViews } = JSON.parse(glb.toString('utf8', 20, end))
  const normals = new Set(meshes.flatMap(mesh => mesh.primitives.map(p => p.attributes.NORMAL)))
  for (const id of normals) {
    if (id === undefined) continue
    const a = accessors[id], view = bufferViews[a.bufferView]
    if (a.type !== 'VEC3' || a.componentType !== 5126 || a.sparse || view.buffer !== 0 ||
        (view.byteStride && view.byteStride !== 12) || view.byteLength !== a.count * 12 ||
        a.byteOffset || a.min || a.max) throw Error('Unexpected shell normal layout')
    const offset = glb.byteOffset + end + 8 + (view.byteOffset ?? 0)
    const values = new Float32Array(glb.buffer, offset, a.count * 3)
    for (let i = 0; i < values.length; i++) values[i] = Math.round(values[i] * 4096) / 4096
  }
}
