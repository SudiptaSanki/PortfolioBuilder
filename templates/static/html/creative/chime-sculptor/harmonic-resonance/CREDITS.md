# Credits — Harmonic Resonance (Clara Whitfield, chime sculptor)

Persona disclosure: Clara Whitfield and Whitfield Sound Works are fictional.
The pieces, prices, clients and places in this portfolio are illustrative;
the acoustics (frequencies, cents, partial ratios, decibel practice) are real
and stated carefully. The site's own footer says the same.

## Sound ruling (owner's need-test)
The profession IS sound, so user-started audio passes the need-test.
The tuner on index.html synthesises each tube's tone in the browser from its
measured partial series (ratios ×1.00, ×2.00, ×2.74, ×4.07, ×5.43) using the
Web Audio API. Rules kept: no AudioContext exists before the visitor taps
"Sound on"; no autoplay; no hover audio; master gain 0.16 through a
compressor; a clear off switch that also stops the breeze simulation.
Every playback surface is labelled as synthesis, not a recording.
The stub's "432 Hz" badge was removed and addressed plainly on about.html:
the workshop tunes to A440 and makes no healing claims of any kind.

## Tuner arithmetic (checked by probe)
- Target frequencies are equal temperament at A440 (C4 261.63 … C5 523.25 Hz).
- Measured frequencies are the fictional bench record; deviation in cents is
  computed in script.js as round(1200 × log2(measured ÷ target)) and lands
  at −2 or +2 cents for all six tubes — inside the stated ±3 cents tolerance.
- Partial-table Hz values are computed in script.js as ratio × measured Hz.
- Cut lengths are presented as bench cut lengths (tuned by filing); no
  formula is claimed for them.

## Photographs
All from Pexels. Each photo page was opened and its licence seen as
**Free** (Pexels licence) before download. Captions on the site are literal:
these are reference photographs of chimes, bells and bench work — they are
not photographs of the register's named pieces.

| File | Photographer | Pexels page | What it shows |
|---|---|---|---|
| assets/chime-garden.jpg | Alex Midence | https://www.pexels.com/photo/13420578/ | Tubular metal wind chime hanging under a roof edge, garden behind |
| assets/bells-frame.jpg | Paul Seling | https://www.pexels.com/photo/6071227/ | Bronze bells racked on a steel frame fixed to a building wall |
| assets/bells-sky.jpg | Gavin Rain | https://www.pexels.com/photo/14081492/ | Bronze bells hanging against a clear blue sky |
| assets/bench-grinding.jpg | Anamul Rezwan | https://www.pexels.com/photo/1145434/ | Worker cutting metal with an angle grinder, sparks flying |
| assets/chime-wood.jpg | stayhereforu | https://www.pexels.com/photo/13284764/ | Wind chime hanging from wood in a leafy, rustic space |
| assets/chime-winter.jpg | Alexey Demidov | https://www.pexels.com/photo/9314037/ | Wind chime among snow-covered pine branches |

## Drawings & marks
The tuner's rank of six tubes is an original inline SVG drawn for this
template (beam, cords, tube lengths scaled from the bench record).
The favicon is an original three-tube mark. No third-party icons or artwork.

## Type
Marcellus, Archivo and IBM Plex Mono — Google Fonts, SIL Open Font
Licence 1.1. Loaded from the Google Fonts CDN at runtime; the pages fall
back to local serif/sans/mono stacks when it is unreachable.
