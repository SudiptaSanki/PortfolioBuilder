# Hesperia Geothermal

Four-page geothermal operator template — oversized edge-to-edge `HESPERIA` top band
over a background-less cutout steam turbine and wellhead that separates on scroll.

- **Live:** https://8wvj9m.csb.app/
- **Editor:** https://codesandbox.io/s/8wvj9m
- **Stack:** static HTML + CSS + vanilla ES modules, no dependencies
- **Type:** Switzer + Commit Mono, self-hosted and inlined as woff2 data URIs
- **Palette:** Deep Basalt `#0B1215` · Cool Mist `#F0F4F8` · Signal Magenta `#EC4899` · Electric Cyan `#06B6D4`

## Pages

| File | What is on it |
| --- | --- |
| `index.html` | Top-band wordmark, scroll-explode cutaway (6 parts), "pour" enthalpy gauge (MWe / bar / kJ/kg / well column), three-step loop, control-room toasts + Web Audio steam valve and turbine drone |
| `turbines.html` | 16 transparent cutout parts (6 rotors, 5 wellheads, 5 exchangers), chips, search, skeleton, empty state, pagination, part modal / mobile bottom sheet, trim-bench range sliders, breadcrumbs |
| `reservoir.html` | 14 × 10 thermal gradient heat map with layer switch and cell readout, ASCII seismic borehole log reveal, twin pointer-following pressure gauges, popover + tooltip, five-core carousel |
| `dispatch.html` | 3-step stepper with validation, toggle switches, accordion, review panel, success state |

## Verify

```bash
LD_LIBRARY_PATH=/workspace/tools/atklibs/root/usr/lib/x86_64-linux-gnu:/workspace/tools/atklibs/extra \
  node verify/verify.mjs            # PHASE=pages|interact|all, BASE=https://… for live
```

Last run: 49/49 page checks (4 pages × 3 viewports, 0 px overflow, clean console) and
98/98 interaction checks across desktop and phone, plus 24/24 checks against the live
sandbox (`verify/proof.mjs`).

## Deploy

```bash
node verify/deploy.mjs   # CodeSandbox Define API, static template, 17 files
```
