#!/usr/bin/env python3
"""Fill the example-story pictures from each app's current screen gallery, then rebuild the story films.

   python3 scripts/refill-stories.py [slug ...] [--no-video]

One picture per step, taken from the released app with sample data. Old pictures move to ~/Capricorn-Backups.
"""
import json, shutil, subprocess, sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

LAB = Path(__file__).resolve().parent.parent
FLEET = LAB.parent
STORIES = LAB / 'content' / 'stories'
OLD = Path.home() / 'Capricorn-Backups' / '2026-12-24-old-pictures' / 'stories'
REPO = dict(vaultcap='VaultCap', pulsecap='PulseCap', steadycap='SteadyCap', ledgercap='LedgerCap', deeponycap='DeePonyCap',
            scentcap='ScentCap', soulcap='SoulCap', travelcap='TravelCap', masterycap='MasteryCap', cookcap='CookCap')

# Which screen each step shows, in the order of the day.
SHOTS = {
    'cookcap': dict(shahida='book--recipe book--contents book--contents family--profiles plan--meal-planner',
                    rohan='plan--meal-planner cook--cooking-mode plan--shopping-list plan--meal-planner plan--meal-planner',
                    mariam='book--recipe book--recipe plan--shopping-list cook--cooking-mode book--recipe'),
    'deeponycap': dict(ali='collection--stable insights--logs collection--map collection--wishlist insights--stats',
                       fatima='insights--logs collection--map insights--logs collection--wishlist collection--stable',
                       george='collection--stable collection--stable insights--logs collection--wishlist insights--stats'),
    'ledgercap': dict(usman='wealth--home markets--watchlist markets--market wealth--dividends research--paper-trading',
                      nida='wealth--transactions markets--funds wealth--performance markets--watchlist wealth--home',
                      raza='wealth--home wealth--portfolio wealth--dividends markets--announcements wealth--home'),
    'masterycap': dict(ahmed='campus--campus--demo-ur practice--practice records--records campus--school-of-money today--today--demo-ur',
                       ruth='campus--campus--demo practice--practice practice--http-lab records--records today--today--demo',
                       bilqees='campus--campus--demo practice--practice practice--practice records--records today--today--demo'),
    'pulsecap': dict(sara='plan--my-plan train--workout train--workout progress--progress plan--split-builder',
                     daniel='progress--recovery health--rehab train--workout progress--progress today--today',
                     khalid='today--today today--today train--workout progress--progress today--today'),
    'scentcap': dict(hira='first-run--onboarding insights--advisor insights--insights insights--advisor insights--diary',
                     james='first-run--onboarding insights--insights system--settings insights--advisor insights--diary',
                     saad='insights--diary insights--advisor insights--diary insights--insights first-run--onboarding'),  # screens without other companies' bottle photos
    'soulcap': dict(zainab='calm--runner now--now calm--calm journal--journal help--help',
                    tom='calm--runner calm--calm journal--journal help--help',
                    amina='calm--calm journal--journal calm--calm help--help'),
    'steadycap': dict(bilal='today--today you--profile recovery--recovery journal--journal sos--sos today--today',
                      priya='today--today you--profile journal--journal today--today today--today',
                      hamza='today--today learn--knowledge sos--sos journal--journal today--today'),
    'travelcap': dict(sana='trips--dashboard trips--trip-detail trips--trip-detail documents--documents more--budget',
                      hassan='trips--dashboard more--passport trips--trips more--budget trips--dashboard',
                      malik='trips--trips more--packing more--packing trips--trip-detail trips--dashboard'),
    'vaultcap': dict(ayesha='hubs--dashboard,finance--dashboard documents identity--family,--family finance--banks finance--zakat reminders',
                     omar='hubs--dashboard,finance--dashboard finance--cards --backup --security hubs--dashboard,finance--dashboard',
                     margaret='hubs--dashboard,finance--dashboard documents documents reminders --settings'),
}


W, H, FADE, OPEN, HOLD = 1280, 720, 0.6, 3.0, 4.8
OBJ = FLEET.parent / 'cap-objects' / 'out'


def palettes():
    js = "import('./scripts/minisite/deck-copy.mjs').then(m=>console.log(JSON.stringify(Object.fromEntries(Object.entries(m.DECKS).map(([k,d])=>[k,d.colors])))))"
    return json.loads(subprocess.run(['node', '-e', js], cwd=LAB, check=True, capture_output=True, text=True).stdout)


def font(size, weight):
    f = ImageFont.truetype('/System/Library/Fonts/SFNS.ttf', size)
    f.set_variation_by_axes([100, min(28, max(17, size)), 400, weight])
    return f


def write(d, text, x, y, f, fill, width, lead):
    line = ''
    for word in text.split():
        if line and d.textlength(f'{line} {word}', font=f) > width:
            d.text((x, y), line, font=f, fill=fill)
            y, line = y + lead, word
        else:
            line = f'{line} {word}'.strip()
    d.text((x, y), line, font=f, fill=fill)
    return y + lead


def lines(d, text, f, width):
    n, line = 1, ''
    for word in text.split():
        if line and d.textlength(f'{line} {word}', font=f) > width:
            n, line = n + 1, word
        else:
            line = f'{line} {word}'.strip()
    return n


def scene(slug, blank):
    """The studio the app's object stands in. `blank` keeps the empty side only."""
    im = Image.open(OBJ / f'{slug}_wide2000.png').convert('RGB')
    if blank:
        im = im.crop((0, 0, 560, im.height)).resize((W, H)).filter(ImageFilter.GaussianBlur(40))
        return im
    h = int(im.width * H / W)
    top = (im.height - h) // 2
    return im.crop((0, top, im.width, top + h)).resize((W, H), Image.Resampling.LANCZOS)


def opener(slug, p, c):
    im = scene(slug, False)
    d = ImageDraw.Draw(im)
    f = font(50, 700)
    n = lines(d, p['headline'], f, 560)
    y = (H - n * 58 - 50) // 2
    y = write(d, p['headline'], 72, y, f, c['ink'], 560, 58)
    d.text((72, y + 16), f"{p['name']}, {p['city']}. A made-up example.", font=font(20, 450), fill=c['dim'])
    return im


def step_card(slug, step, shot, c):
    im = scene(slug, True).convert('RGBA')
    s = Image.open(shot).convert('RGB')
    boxes = {'iphone': (300, 620, 40, 9), 'ipad': (690, 520, 22, 11), 'mac': (700, 480, 12, 8)}
    bw, bh, r, b = boxes[step['device'] if step['device'] in boxes else 'iphone']
    k = min(bw / s.width, bh / s.height)
    w, h = round(s.width * k), round(s.height * k)
    s = s.resize((w, h), Image.Resampling.LANCZOS)
    x, y = 860 - w // 2, (H - h) // 2
    x = min(x, W - 56 - b - w)
    sh = Image.new('RGBA', (W, H))
    ImageDraw.Draw(sh).rounded_rectangle((x - b, y + 18, x + w + b, y + h + b + 18), r + b, fill=(0, 0, 0, 90))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(26)))
    big = Image.new('L', (w * 3, h * 3))
    ImageDraw.Draw(big).rounded_rectangle((0, 0, w * 3 - 1, h * 3 - 1), r * 3, fill=255)
    body = Image.new('L', ((w + 2 * b) * 3, (h + 2 * b) * 3))
    ImageDraw.Draw(body).rounded_rectangle((0, 0, body.width - 1, body.height - 1), (r + b) * 3, fill=255)
    im.paste((22, 22, 24, 255), (x - b, y - b), body.resize((w + 2 * b, h + 2 * b), Image.Resampling.LANCZOS))
    im.paste(s, (x, y), big.resize((w, h), Image.Resampling.LANCZOS))
    im = im.convert('RGB')
    d = ImageDraw.Draw(im)
    left = 72
    width = x - b - 48 - left
    ft, fb = font(38 if width > 380 else 34, 700), font(21, 430)
    total = 34 + lines(d, step['title'], ft, width) * 44 + 14 + lines(d, step['text'], fb, width) * 31
    ty = (H - total) // 2
    d.text((left, ty), step.get('time', ''), font=font(20, 600), fill=c['accent'])
    ty = write(d, step['title'], left, ty + 34, ft, c['ink'], width, 44)
    write(d, step['text'], left, ty + 14, fb, c['dim'], width, 31)
    return im


def stamp(t):
    return f'00:{int(t // 60):02d}:{t % 60:06.3f}'


def film(slug, dest, p, c):
    cards = [opener(slug, p, c)] + [step_card(slug, s, dest / f"{s['shot'].split('/')[-1]}.png", c) for s in p['day']]
    cards[0].save(dest / 'poster.jpg', quality=88)
    args, chain, last, at = [], '', '0:v', OPEN
    for i, im in enumerate(cards):
        im.save(dest / f'_c{i}.png')
        args += ['-loop', '1', '-framerate', '30', '-t', str((HOLD if i else OPEN) + FADE), '-i', str(dest / f'_c{i}.png')]
        if i:
            chain += f'[{last}][{i}:v]xfade=transition=smoothleft:duration={FADE}:offset={at:.2f}[x{i}];'
            last, at = f'x{i}', at + HOLD
    base = ['ffmpeg', '-loglevel', 'error', '-y']
    subprocess.run(base + args + ['-filter_complex', chain.rstrip(';'), '-map', f'[{last}]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '23',
                                  '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', str(dest / 'story.mp4')], check=True)
    subprocess.run(base + ['-i', str(dest / 'story.mp4'), '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '36', '-row-mt', '1', '-cpu-used', '4', '-an', str(dest / 'story.webm')], check=True)
    cues, t = [('WEBVTT\n'), f"{stamp(0)} --> {stamp(OPEN)}\n{p['headline']}\n"], OPEN
    for s in p['day']:
        cues.append(f"{stamp(t)} --> {stamp(t + HOLD)}\n{s.get('time', '')} {s['title']}. {s['text']}\n")
        t += HOLD
    (dest / 'story.vtt').write_text('\n'.join(cues))
    for i in range(len(cards)):
        (dest / f'_c{i}.png').unlink()


def find(slug, want, device):
    root = FLEET / REPO[slug] / 'docs' / 'screenshots' / 'gallery' / 'light'
    for dev in (device, 'iphone'):
        files = sorted(p for p in (root / dev).glob('*') if p.suffix in ('.webp', '.png'))
        for w in want.split(','):
            for f in files:
                if w in f.stem and (f.stem.endswith('-ur') == w.endswith('-ur')):
                    return f
    raise SystemExit(f'{slug}: no picture for {want} on {device}')


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')] or list(SHOTS)
    colors = palettes()
    for slug in args:
        bundle = json.loads((STORIES / f'{slug}.json').read_text())
        for p in bundle['personas']:
            short = p['id'].split('-')[-1]
            want = SHOTS[slug][short].split()
            assert len(want) == len(p['day']), (slug, short, len(want), len(p['day']))
            dest = STORIES / slug / short
            keep = OLD / slug / short
            if dest.exists() and not keep.exists():
                keep.parent.mkdir(parents=True, exist_ok=True)
                shutil.move(str(dest), str(keep))
            shutil.rmtree(dest, ignore_errors=True)
            dest.mkdir(parents=True)
            names = []
            for step, w in zip(p['day'], want):
                src, name = find(slug, w, step['device']), step['shot'].split('/')[-1]
                pic = Image.open(src).convert('RGB')
                tall = round(pic.width * {'iphone': 2532 / 1170, 'ipad': 1640 / 2360, 'mac': 1800 / 2880}[src.parent.name])
                pic.crop((0, 0, pic.width, min(pic.height, tall))).save(dest / f'{name}.png')  # some pictures show the whole page
                subprocess.run(['cwebp', '-quiet', '-q', '84', str(dest / f'{name}.png'), '-o', str(dest / f'{name}.webp')], check=True)
                names.append(name)
            if '--no-video' not in sys.argv:
                film(slug, dest, p, colors[slug])
            for n in names:
                (dest / f'{n}.png').unlink()
            print(slug, short, len(names), 'pictures')


main()
