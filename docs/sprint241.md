# Study 241 · The nine Boat Deck entrance windows

Use ARCH241 at the port centre light, then RETURN241 outside starboard. Walk aft to the entrance doors and return toward the upper landing. Look through the lower divisions while seated and the upper divisions while standing. Both sides must see through the same arch.

## Evidence and limits

[Bob Read, figures 7–11](https://rms-titanic.fr/otb/glossaire/titanic_windows_boat_deck_first_cl_entrance_%26_gymnasium.pdf#page=6) compares the positions of storm rails and lamps. Retain five windows to port, four to starboard and the existing 30 × 64 inch fitted profile from [study 18](sprint18.md). Numbering from forward, 2 and 4 have full opening sash hardware. The port interpretation has stronger photographic support. Starboard is tentative. The glass remains in its shut position. This study gives the windows a view through the wall, without simulating sash movement.

The [Project 401 gallery](https://titanichg.com/project-401) shows a stair hall with four round-headed windows, a return and blue seating. The differing bar pattern is worth checking against a labeled close view. The image alone does not identify the deck or justify changing the three lower divisions here. Record the seating fabric, wood finish and painted outer trim for later investigation.

## Correcting three obstructions

The original exterior test ended at the glass. All 36 four-offset probes on the old shell met opaque lining. Divide the 128 mm wall into solid piers, low walls and heads. Use the sash arc to fill the spandrels, and keep the collision line continuous. Stop the raised panel fields and their rails at the reveals. The first export exposed a third obstruction where the horizontal ceiling at the dome springing crossed the arched lights. Retain the central springing and raise the outer bays to 2.53 m above the local centre datum. The step at 5.36 m, wood sections, hardware relief and clearances are fitted model choices.

[The Shipbuilder, figures 71 and 73](https://www.encyclopedia-titanica.org/passenger-accommodation.html) and the [existing landing register](spaces/grand215.csv) guide the lift fronts and stair hall. Add crossing pins to all 15 lift fronts, collars around the landing guards, annular seats on the suspension rod and tapered clock hands with a central spindle. The pose is illustrative. Neither the exact time nor the profile of each casting has been established.

## Repeatable checks

Run `node viewer/check-241.mjs` on the export. Each arch gets eight open and six blocked probes from each side at three loading stages, 756 total. Include the near joinery and the adjoining ceiling in the final stage. Check the lift fronts, operation and clock relief with checks 215, 218 and 222. Rounded returns, lower landings and the separate boarding lobby remain subject to the limits in [study 215](sprint215.md).
