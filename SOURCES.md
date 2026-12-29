# Sources and attribution

## Primary text

This edition adapts *Interactive Optics — 2nd edition* by Aurèle J.L. Adam,
Sander Konijnenberg, H. Paul Urbach, and Thomas H.A. van der Reep, published by
[TU Delft OPEN Books](https://books.open.tudelft.nl/home/catalog/book/232) under
CC BY 4.0. The QuadriviumPress edition is distributed under CC BY-SA 4.0.

## Figures and external resources

Figure captions and nearby source notes retain creator, license, and external
resource attribution. New contributors should record third-party sources next
to the material they support and must not remove existing credit.

| Supplier | License | URL |
|---|---|---|
| PhET Interactive Simulations (University of Colorado Boulder) | CC-BY 4.0 | https://phet.colorado.edu/ |
| OpenLyceum simulations | AGPL-3.0 | https://github.com/OpenLyceum |

## Embedded simulations

Interactive figures embed simulations hosted by their authors, in an iframe,
with a caption link back to the running simulation; no simulation code is
copied into this repository. Directives come from
[`myst-media/simulation.mjs`](https://github.com/QuadriviumPress/bindery/blob/main/packages/myst-media/simulation.mjs) (the same plugin pattern as
`modernPhysics`): `{phet}`, `{phet-legacy}`, `{openlyceum}`, and `{simulation}`.

- **PhET Interactive Simulations** (University of Colorado Boulder), CC-BY 4.0.
- **OpenLyceum**, AGPL-3.0.

| Chapter | Simulations |
|---|---|
| 1. Basics | Waves Intro (PhET); Radio Waves (OpenLyceum); Color Vision (PhET) |
| 2. Geometrical Optics | Geometric Optics (PhET); Bending Light (PhET); Optics Lab (OpenLyceum) |
| 3. Optical Instruments | Geometric Optics Basics (PhET) |
| 4. Polarization | Light Propagation — intro and wave-plates screens (OpenLyceum) |
| 5. Waves | Fourier: Making Waves (PhET); Field Boundary (OpenLyceum) |
| 6. Interference and Coherence | Interferometry Lab — Michelson and Fabry–Pérot (OpenLyceum); Wave Interference, slits screen (PhET); Light Propagation, polarization screen (OpenLyceum) |
| 7. Diffraction | Optics Lab, diffraction screen (OpenLyceum); Wave Interference, diffraction screen (PhET) |
| 8. Lasers | Interferometry Lab, Fabry–Pérot screen (OpenLyceum); Lasers (PhET, Java) |
| 10. Fiber Optics | Bending Light, prisms / TIR screen (PhET) |
| 11. Ray Matrices | Optics Lab (OpenLyceum) |

## Simulation screenshots

PDF, Word, and print editions show a screenshot in place of each simulation.
The files in `images/simulations/` are unmodified copies, saved on
2026-12-28 so builds do not depend on the hosts. They keep the licenses listed
above. To refresh one, download it again from its source.

| File | Source |
|---|---|
| `bending-light.png` | <https://phet.colorado.edu/sims/html/bending-light/latest/bending-light-600.png> |
| `color-vision.png` | <https://phet.colorado.edu/sims/html/color-vision/latest/color-vision-600.png> |
| `FieldBoundary.png` | <https://cdn.jsdelivr.net/gh/OpenLyceum/Baton@main/screenshots/FieldBoundary.png> |
| `fourier-making-waves.png` | <https://phet.colorado.edu/sims/html/fourier-making-waves/latest/fourier-making-waves-600.png> |
| `geometric-optics.png` | <https://phet.colorado.edu/sims/html/geometric-optics/latest/geometric-optics-600.png> |
| `geometric-optics-basics.png` | <https://phet.colorado.edu/sims/html/geometric-optics-basics/latest/geometric-optics-basics-600.png> |
| `InterferometryLab.png` | <https://cdn.jsdelivr.net/gh/OpenLyceum/Baton@main/screenshots/InterferometryLab.png> |
| `lasers.png` | <https://phet.colorado.edu/sims/lasers/lasers-600.png> |
| `LightPropagation.png` | <https://cdn.jsdelivr.net/gh/OpenLyceum/Baton@main/screenshots/LightPropagation.png> |
| `OpticsLab.png` | <https://cdn.jsdelivr.net/gh/OpenLyceum/Baton@main/screenshots/OpticsLab.png> |
| `RadioWaves.png` | <https://cdn.jsdelivr.net/gh/OpenLyceum/Baton@main/screenshots/RadioWaves.png> |
| `wave-interference.png` | <https://phet.colorado.edu/sims/html/wave-interference/latest/wave-interference-600.png> |
| `waves-intro.png` | <https://phet.colorado.edu/sims/html/waves-intro/latest/waves-intro-600.png> |
