"""Pass the original sheet directory or the 2x2 crypto JPEG, then a proof directory.
Use --check in place of the source to check existing WebP files and refresh proofs.
Requires Pillow, numpy and scipy. The printed white borders belong to the artwork.
"""
from pathlib import Path
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

src, proofs = map(Path, sys.argv[1:])
out = Path('public/assets/collage')
proofs.mkdir(parents=True, exist_ok=True)
names = [
    ('portrait-open', 'portrait-lid', 'btc-emblem', 'space-wedge'),
    ('skeleton-key', 'cipher-dial', 'earth-globe', 'chain-ledger',
     'manicule-hand', 'ticker-tape', 'news-scrap'),
    ('eth-emblem',)
]
sheets = sorted(src.glob('collage_sprite_sheet_chroma*.jpg'))
sheets.extend(src.glob('eth_diamond_collage_sprite*.jpg'))
if str(src) == '--check':
    names = []
elif src.is_file():
    sheets = [src]
    names = [('satoshi-bust', 'sol-emblem', 'atom-emblem', 'ton-emblem')]
for sheet, parts in zip(sheets, names, strict=True):
    rgb = np.array(Image.open(sheet), dtype=float)
    r, g, b = rgb.transpose(2, 0, 1)
    # JPEG 4:2:0 smears chroma a few pixels past the matte. Key against the
    # high-resolution luminance edge between bright paper and the green stage.
    spill = g - np.maximum(r, b)
    luma = .299*r + .587*g + .114*b
    matte = np.where(spill > 42, (luma-169)/51, 1).clip(0,1)
    labels, n = ndi.label(matte > .5)
    objects = [(i, s) for i, s in enumerate(ndi.find_objects(labels), 1)
               if np.sum(labels[s] == i) > 5000]
    row_height = rgb.shape[0]//2 if src.is_file() else 380
    objects.sort(key=lambda pair: (pair[1][0].start//row_height, pair[1][1].start))
    for name, (i, box) in zip(parts, objects, strict=True):
        mask = ndi.binary_fill_holes(labels == i)
        alpha = np.where(ndi.binary_dilation(mask), matte, 0)
        alpha[ndi.binary_erosion(mask)] = 1
        paper = rgb.copy()
        edge = ~ndi.binary_erosion(mask, iterations=3)
        paper[edge & (spill > 4)] = (242, 232, 207)
        paper[:,:,1] = np.minimum(paper[:,:,1], np.maximum(paper[:,:,0],paper[:,:,2]))
        rgba = np.dstack((paper,alpha*255)).astype('uint8')
        rgba[alpha == 0] = 0
        im = Image.fromarray(rgba)
        x,y,u,v = im.getbbox()
        im = im.crop((x-2,y-2,u+2,v+2))
        im.save(out / (name+'.webp'), lossless=True, quality=100, method=6, exact=True)
        print(name, im.size)
assets = [Image.open(file) for file in sorted(out.glob('*.webp'))]
assert len(assets) == 16, 'Expected 16 cutouts'
for im in assets:
    r, g, b, a = np.array(im).transpose(2, 0, 1)
    assert not ((a > 0) & (g > np.maximum(r, b))).any(), im.filename
    x, y, u, v = im.getbbox()
    assert min(x, y, im.width-u, im.height-v) >= 2, im.filename
print(len(assets), 'clean cutouts')
for bg in ('dark','kraft'):
    canvas = Image.new('RGB',(1650,365*((len(assets)+3)//4)),'#19191a')
    if bg == 'kraft':
        canvas = Image.open(out/'kraft-paper.jpg').resize(canvas.size)
    clean = canvas.copy()
    for i, im in enumerate(assets):
        if im.height > 355 or im.width > 400:
            proof = clean.crop((0,0,im.width+30,im.height+30))
            proof.paste(im,(15,15),im)
            proof.save(proofs / (Path(im.filename).stem+'-'+bg+'.png'))
            im = im.copy()
            im.thumbnail((400,355))
        canvas.paste(im, (i%4*412+4,i//4*365+6), im)
    canvas.save(proofs / (bg+'.png'))
