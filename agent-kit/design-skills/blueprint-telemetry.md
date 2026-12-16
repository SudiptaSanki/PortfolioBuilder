# Design Skill: Blueprint Telemetry

Use for aerospace, rail/aviation engineers, robotics teams, hardware labs, CAD builders, and geospatial developers.

## Palette Tokens (60-30-10)
- Background (60%): `#060b14` (deep blueprint navy)
- Surface (30%): `#0d1726`
- Primary Text: `#e2e8f0`
- Muted Text: `#94a3b8`
- Accent (10%): `#38bdf8` (cyan instrument trace) + `#f59e0b` (amber alert markers)

## Visual Craft
- Subtle coordinate grid backdrop (`rgba(56, 189, 248, 0.05)`) kept below `6%` opacity behind calm reading space.
- Instrument readouts in monospace `tabular-nums`: lat/long coordinates, tolerance metrics, and CAD dimensions.
- Interactive Canvas/SVG telemetry plots must cap frame rate gracefully on mobile (`<= 30fps` when battery-constrained).

## Recommended Effects Shelf Pairing
- Backgrounds: `Canvas & Shaders` (live wave oscilloscope, grid field)
- Depth: `3D & Perspective` (isometric layer stack, pointer depth scene)
- Process: `Timelines & How It Works` (S-curve SVG route timeline)
