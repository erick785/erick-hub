# Third-Party Licenses

This repository incorporates and adapts open-source prompts and animation timing from third-party projects. All original copyright notices and license texts are preserved below.

## Vincentwei1021/mg-styles-15

- **Repository**: https://github.com/Vincentwei1021/mg-styles-15
- **License**: MIT License
- **Copyright**: Copyright (c) 2026 Vincentwei1021
- **Files in this repository**:
  - `docs/prompts/06-collage.md` — Verbatim upstream prompt from `prompts/06-collage.md` (with source attribution header)
  - `docs/prompts/rubric.md` — Verbatim upstream review rubric from `rubric.md` (with source attribution header)
  - `docs/prompts/erick-hub-collage.md` — Derivative work adapted from `prompts/06-collage.md` for `erick-hub`

  - `src/collage/` — Impact, anticipation, finger taps and page-peel timing adapted from `demos/06-collage/index.html` and its cue sheet.

### License Text

```text
MIT License

Copyright (c) 2026 Vincentwei1021

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Recorded sound effects and music

The four supplied 48 kHz mono recordings come from [mg-styles-15, demo 06-collage](https://github.com/Vincentwei1021/mg-styles-15/tree/main/demos/06-collage/assets/sfx). The upstream [audio.py](https://github.com/Vincentwei1021/mg-styles-15/blob/main/demos/06-collage/audio.py) identifies these as public-domain field recordings from Wikimedia Commons. The onset times follow that cue sheet. The MIT notice above applies to the upstream code.

| Recording | Onsets in seconds | Local derivatives in `public/assets/audio/` |
| --- | --- | --- |
| pages.wav | 13.84, 25.97, 23.28 | slap-1.mp3, slap-2.mp3, slap-3.mp3 |
| tape.wav | 9.09, 2.99 | tear-pinch.mp3, tear-rip.mp3 |
| scissors.wav | 1.02 | snip.mp3 |
| crumple.wav | 2.89 | crumple.mp3 |

`scripts/score.py` slices, filters, fades and normalizes the supplied recordings and encodes them with FFmpeg. The stamp combines a page hit with synthesized impacts. The script also generates the original eight-bar instrumental `bgm-lofi-90bpm.mp3` from synthesized piano, bass, drums, and simulated vinyl noise, using the 90 BPM F major direction of the upstream demo. No external music recording is embedded.
