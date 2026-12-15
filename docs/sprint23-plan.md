# Sprint 23 proposal · Second-class stairs and public rooms

Start on the Boat Deck, follow the second-class staircase to B, walk around the library on C and enter the dining saloon on D. Return by the after stair and compare the port and starboard routes. Do not use a saved viewpoint to bridge a break in the walk.

## Evidence and first checks

The [British inquiry’s accommodation report](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places the second-class stair and smoking room aft of the restaurant. It describes a main staircase and lift from the Boat Deck to F, a separate staircase from B to G, stairs at both ends of the library, and a 70 ft second-class dining saloon. These constraints establish the route endpoints and room order. They leave the individual door centres, leaf swings and stair turns open.

Compare the [B](https://titanicverein.ch/wp-content/uploads/2012/12/planbdeck.pdf), [C](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf) and [D](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) comparative plates with Titanic plans, inquiry evidence and dated photographs. Identify the vessel and refit before transferring any Olympic or Britannic feature. Record the registration error in metres at the stair trunks, side windows, bulkheads and after well. Retain conflicting readings.

## Build and verify in order

1. **Two vertical routes.** Stack the deck outlines and check stair orientation, landings, wells, riser count, headroom and handrail returns. Trace the lift independently. Check the modeled A Deck bypass and every E, F and G landing against evidence before opening any connection.
2. **B Deck.** Reconcile the boundary at station 154.60 m with Sprint 22. Test the two entrances, both promenade returns and the smoking room. Recheck the two inferred doors at station 164.60 m, x ±4 m. Adjacency to the restaurant does not establish passenger access through it.
3. **C Deck.** Walk both sides of the library and reach each stair independently. Distinguish the two assumed central library doors from the documented stair approaches. Check the alley doors, class boundaries, wind screens and both exits to the after well.
4. **D Deck.** The current reservation from 154.69 to 176.03 m spans 21.34 m, consistent with 70 ft (21.336 m). Check the absolute position separately. Join the saloon around its stair and lift, resolve the proposed forward lobby door, and trace service access separately from passenger aisles.
5. **Room detail.** After the walls pass, register columns, beams and interior reveals against the ship exterior. Use dated evidence for library cases, smoking-room furniture, dining tables, chair spacing, rails and door fittings. Preserve adjustable estimates. Keep the existing inspection lighting and use no textures.

For each pass, update the [reservations](spaces/spaces.csv) and [access records](spaces/access.csv), regenerate the Blender scenes, reopen and validate the GLBs, then walk both directions at 1×, 3× and 6× with keyboard and touch. Test that closed divisions stay closed. Compare seated and standing captures at the same positions. Commit each verified group. Stop revising a disputed detail when no independent evidence resolves it and record the alternatives.

## Viewer performance follow-up

Measure first entry, reversal and repeated crossings at stations 65, 128 and 184 m. Separate network wait, GLB parsing, batching and first GPU draw. Track the longest frame, visible loading pauses and peak resident geometry on a phone and desktop. If a region still stalls, split the measured heavy section by deck and pre-batch static meshes at export. Keep the collision guard at the edge of unloaded regions.
