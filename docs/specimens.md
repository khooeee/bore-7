# Bench notes for the planned experiments

These are paper designs for the [puzzles after Night one](puzzles.md). The [playable glass model](../README.md#what-the-game-models) is unchanged. Use the readings below to check that each puzzle gives useful feedback and has more than one solution. Show the player the effect on the specimen before the numbers.

## Contact film

[Tests on flexible circuits](https://www.mdpi.com/1996-1944/17/7/1658) used metal-coated polymer spheres in insulating adhesive, including a film with beads about 5 µm across. Squeezing a bead between opposing pads completes a path. Contact between adjacent lines is a known fault in fine-pitch joints.

**Teaching model.** Use a fixed, repeating screen so the same settings always produce the same faults. Measure in µm. Centre four opposing pad pairs at 0, 24, 48 and 72. Each pad extends 6 either side of its centre. Start a row of 5 µm beads at 0. Repeat it every 6, 8 or 16. The screen continues past the last pad. In the drawing each row represents many beads along a track.

- Close the flat faces to 6, 4 or 3 µm separation. At 6 the beads cannot span the gap. At either closer stop, a row under a pad connects it to the pad opposite. Count a row if its centre is over the pad.
- For a squashed bead of height `h`, estimate its width as `5 × √(5 / h)` by conserving the volume of an ellipsoid. At 4 the width is about 5.59. At 3 it would be about 6.45. If the width reaches the row spacing, show neighbouring beads touching and current crossing between tracks.
- Check every pad and the gaps between pads. At spacing 16, rows at 16 and 32 both miss the pad at 24. At spacing 6 and stop 3 the rows form a chain even over insulation. The passing pairs of spacing and stop are **6 and 4**, **8 and 4**, **8 and 3**.

This is a map of electrical paths. The press geometry, positions and thresholds are invented. The sketch omits contact resistance, resin flow, damage to coatings and differences between individual beads. Stop widening the drawing when beads touch.

## Glass fibre sleeve

[Compression tests on wound pipes](https://doi.org/10.1088/2053-1591/aeb7c4) found higher peak axial loads at ±25° than at ±45°. In [torsion tests on wound tubes](https://open.metu.edu.tr/handle/11511/65821), ±45° gave the best torsional stiffness among the angles studied. Picture a rectangle drawn on the tube wall. As the tube twists, the rectangle skews. One diagonal stretches while the other shortens. A mirrored pair catches that distortion whichever way the foot turns.

**Teaching model.** The jig measures movement under two separate loads. The following stiffness contributions are invented for this sleeve. Peak load and stiffness are different measurements. None of these numbers are fitted to the pipe tests.

| One mirrored pair, measured from the tube axis | Axial stiffness (kN/mm) | Torsional stiffness (N·m per degree) |
| --- | ---: | ---: |
| ±15° | 4 | 5 |
| ±30° | 2.5 | 13 |
| ±45° | 1.5 | 16 |

Add each column for one to four pairs. Divide 11 kN by the first sum for shortening in mm. Divide 80 N·m by the second for twist in degrees. Accept at most 1 mm and 2° using unrounded readings. Show two decimals.

| Test sleeve | Shortening | Twist | Observation |
| --- | ---: | ---: | --- |
| Four 15° | 0.69 mm | 4.00° | Foot turns |
| Four 45° | 1.83 mm | 1.25° | Cabin sags |
| Two 15°, two 45° | 1.00 mm | 1.90° | Holds |
| One 15°, three 30° | 0.96 mm | 1.82° | Holds |

The game fixes tube size, tape thickness, fibre content and cure. It ignores layer order, local buckling, joint failure, combined loading and cold damage. The fixture limits belong to the fictional lander. These two tests alone could never qualify flight hardware.

## Buoy collar

The rings use syntactic foam, a resin filled with hollow spheres. The fictional cartridges approximate the densities and service ratings of [SynFoam SG grades 12 through 30](https://www.synfoam.com/Products/SynFoam_SG), rounded to convenient values. Each mould holds one litre, so a density of 320 kg/m³ gives a 320 g ring. Use service pressure for screening. Falling short of that rating gives no prediction of the pressure at which a sample will actually crush.

| Ring mass | 200 g | 240 g | 320 g | 400 g | 480 g |
| --- | ---: | ---: | ---: | ---: | ---: |
| Service pressure | 1.4 MPa | 2.8 MPa | 5.2 MPa | 10 MPa | 16 MPa |

**Mission assumptions.** The locker specifies a 2 MPa minimum service rating for each ring. The tank uses water at 1 kg/L. With the recorder aboard, the hull displaces 9 L and has a mass of 10,200 g. The rings add 2 L. The detachable weight adds an effective 240 g in water after accounting for its own displacement.

- With both rings fitted, the displaced water has a mass of 11,000 g. Subtract the hull and both rings to get the mass the buoy can still lift. The tank shows that balance in grams. Gravity multiplies both weight and buoyancy by the same factor.
- To clear the lip the balance must be negative with the weight attached. To rise it must be positive after release. Neutral floats in place. Together these require a combined ring mass strictly between 560 and 800 g.
- Give the two ring mounts equal distances from the centre of buoyancy. The radio makes the bare hull slightly top-heavy, equivalent to 40 g at the top mount. After release the lower ring must outweigh the upper one by more than 40 g so that the centre of mass sits below the centre of buoyancy. Show both centres on the cutaway.

For a 240 g top and 480 g bottom, the balance goes from −160 g to +80 g. Reversing the rings leaves both readings unchanged and tips the radio down. All passing top/bottom pairs in grams are **240/400**, **240/480** and **320/400**. Ignore water absorption, compressibility, currents, drag and the time to cure. The survey hull provides drive and its own long-lived power supply.

**Fictional link.** The buoy’s underwater speaker and microphone face the ocean. The radio on its other end presses against the ice. [Subglacial communication estimates](https://www.cambridge.org/core/journals/annals-of-glaciology/article/assessing-the-utility-of-acoustic-communication-for-wireless-sensors-deployed-beneath-ice-sheets/07F3C32654374C60C84CEA7815B1FAF8) show how much the material along the path matters. Assume the ridge has a surveyed patch of clean ice, a compatible surface beacon and enough power for occasional short recordings. The beacon handles the link to orbit. The game makes no claim that the mast’s 462 kHz signal travels through seawater or that this would work through arbitrary ice.
