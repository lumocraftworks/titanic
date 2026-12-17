# Study 132 · Main dynamo fields

[The Shipbuilder, June 1911, Central Station, figures 122–124](https://www.encyclopedia-titanica.org/the-electrical-equipment.html) describes each main Allen set as direct coupled to a compound-wound continuous-current dynamo with **ten main poles and interpoles**. The auxiliary machines in the next section have a different rating and are excluded.

## Reading the installation

[Study 123](sprint123.md) aligned the engine and dynamo. The solid cylinder still occupied the entire field and armature space. Keep the 1.36 m axis, four existing bed centres, outer radii and the sixteen forward fasteners. Open the engine-facing annulus to reveal ten main pole shoes at 36° pitch, narrower interpoles and coil packs. The bright rectangular sections represent winding envelopes. The forward fastener count has no bearing on pole count.

One interpole midway between each pair of main poles is a comparative arrangement. The article establishes their presence but gives no count in the text. The angular datum, coil proportions, exposed end view, hub length, 661 mm armature radius and 684 mm pole face radius are modeling choices. Their 23 mm nominal radial difference allows separation in this mesh. It is not a measured electrical air gap. An as-fitted end elevation is needed to settle these details and the placement of brush gear. No wiring, new access or shaft-line changes are assumed.

## Inspection

Use FIELD132 on the centre aisle to see the annulus behind the coupling. Run `node viewer/check-132.mjs` against the rebuilt after hold for four bores, four armatures, 40 main shoes, 40 inferred interpoles, 80 coil packs and 2.30 m outward and return walks at each set. Repeat `node viewer/check-123.mjs` for the adjacent engines.

[Main dynamo field and coupling](views/review133/133-FIELD132.jpg)
