# Collage assets

The owner supplied the approved cover reference, kraft photograph, two green-screen cutout sheets, the engraved ETH diamond, the Satoshi and chain emblem sheet, two Pardon My Paws screenshots, the ceramic vase avatar and the AEON Pay archive photograph for this portfolio. The reference is used only for layout. The kraft photograph was re-encoded at its original resolution as a progressive JPEG. The avatar and payment JPEGs are unmodified. The artwork and archive remain with their respective rights holders. No rights to reuse those images in other projects are implied.

To rebuild the first twelve cutouts, install Python with Pillow, NumPy and SciPy and run `python scripts/extract.py SOURCE_DIRECTORY PROOF_DIRECTORY` from the project root. The source directory should contain the two original collage_sprite_sheet_chroma JPEGs and the eth_diamond_collage_sprite JPEG. Run the same command again with the supplied 2×2 crypto JPEG as the first argument to extract Satoshi, SOL, ATOM and TON. The script exports lossless transparent WebP files. Run `python scripts/extract.py --check review/v6/proofs` to validate the 16 cutouts and render dark and kraft proofs. All output used by the website is checked in. The grain, ink wear, paper edges, postal waves, layout, tear geometry and synthesized sounds were authored for this project.

The SVPChain clipping is a local screenshot of the supplied TensorMatch frontend on the SVP Chain Testnet trade screen. The screen uses simulated BTC-USD data. The capture adds moving averages, a recent trades table and market statistics for illustration. Only the lossless WebP is served by the portfolio.

## Fonts

- [Anton](https://github.com/googlefonts/AntonFont) via @fontsource/anton 5.3.1, SIL Open Font License 1.1. See [notice](public/fonts/anton.txt).
- [IBM Plex Mono](https://github.com/IBM/plex) via @fontsource/ibm-plex-mono 5.3.2, SIL Open Font License 1.1. See [notice](public/fonts/ibm-plex-mono.txt).
- [Noto Serif SC](https://github.com/notofonts/noto-cjk) via @fontsource/noto-serif-sc 5.3.2, SIL Open Font License 1.1. See [notice](public/fonts/noto-serif-sc.txt). The local editorial.woff2 is a fontTools subset of the simplified Chinese 900 face for the site's text. Body text uses the operating system's sans-serif stack.

To render the eight MP3 files locally, run `python scripts/score.py PATH_TO_UPSTREAM_SFX` with NumPy, SciPy and FFmpeg with libmp3lame. The recorded sound sources, prompt attribution and upstream MIT license are recorded in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
