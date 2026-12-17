# Study 210 · The stowed upper berths in B-97 and B-98

Look aft from B-97 on starboard at x 9.93 m, station 134.94 m, yaw 2.10 and pitch −0.11. On port in B-98 use x −9.93 m and yaw −2.10. The two end cabins open off the [short alleys beside the after Grand](sprint206.md).

## What the evidence supports

* **Capacity.** [National Archives, exhibit 14b](https://catalog.archives.gov/id/5722336), [page 2 scan](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), columns 5,090–5,480, rows 7,460–7,730 and 8,370–8,655. Both end rooms carry a 3. The numerals establish capacity alone.
* **Berth arrangement.** The [1911 accommodation description](https://www.encyclopedia-titanica.org/passenger-accommodation.html) supports a hinged upper above one of two lower beds in a typical three-berth room. Keep the [study 43](sprint43.md) transverse beds and stow the upper on the after partition. This wall choice preserves the modeled port side light. Exact bed locations, pillow ends and installation remain inferred for both rooms.
* **Visible detail.** [The Shipbuilder, figure 109](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/96b-FirstClassThreeBerthStateroomOnCDeck-500.jpg) shows a framed underside and small wire holder beneath a stowed upper. The [caption](https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-06-PassengerAccommodation.html) identifies a C Deck arrangement. Use it as a sister-ship comparison, as in [study 207](sprint207.md). It cannot identify the hardware or prove a basket in either Titanic B Deck room. No change to washstands or water-service claims.

## Correcting the unsupported panel

In the 337d13a export, four rear-face probes at x ±11.83 m offset by ±0.81 m measured the back of the panel at station 136.090 m and the wall at 136.150 m. That left a 60 mm gap. The pivot centre was 91 mm from the centre plane of a 100 mm thick panel. With a 17 mm radius the unsupported rod cleared the face by 24 mm.

Bridge the gap with two standards per berth. A saddle carries each collar around the existing pivot. Return the upper catches over the panel to the standards. Fit perimeter rails, a central stile and a tapered holder with three horizontal wires and thirteen ribs toward the modeled pillow. The standards enter the wall by 4 mm and the holder seats by 2.5 mm to avoid visible seams. These joints are modeling allowances. The mechanism is fixed in the stowed pose. Deployment, bedding support, the means of climbing in and exact hardware require better evidence.

## Reproducible checks

Run `node viewer/check-210.mjs` after exporting. Probe both ends of each assembly in the GLB, including the bearing seats, rear supports, visible catches, panel surround, wall mounts and individual basket wires. Check the port light from seated and standing height and the end doors at 1×, 3× and 6×. Compare the original 200 assembly triangles against the new total, with fewer than 3,000 additional triangles. The original regional batches, fixtures’ floor footprints, door positions and room boundaries stay unchanged. [Study 198](sprint198.md) covers the wider window audit.

![B-97 berth bearings](views/review213/213-HINGE210.jpg)
