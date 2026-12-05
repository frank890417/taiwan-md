#!/usr/bin/env python3
"""Taiwan.md iOS App 圖示：花磚標誌（識別 v3）。

  python3 apps/ios/tools/app-icon/build-app-icon.py [--sheet <比較圖.png>] [--version A|B]

一次寫出：
  A 版（照手冊「App 圖示整片就是磚，不另加底色」，整片磚滿版）
      --version A（預設）→ App/Resources/Assets.xcassets/AppIcon.appiconset/
  B 版（磚縮進圓角遮罩的安全區，底色用「紙」：淺 #ffffff、深 #0f1b1f）
      暫存在 tools/app-icon/staging-b/AppIcon.appiconset/，不進 Assets；
      要換成 B：--version B 會把 B 寫進 Assets、A 改存 staging-a/
  App 內的標誌 Mark.imageset：渲染版 256（PreparingView 72pt、AboutView 64pt，都在 64 px 以上）
  --sheet：A／B 並排比較圖（主畫面模擬 60pt@3x 實際大小、亮暗各一；1024 放大看四角被切多少）

每張圖示三種外觀（iOS 18 起）：預設＝淺色預設、深色＝深色預設（照手冊〈App 與分頁〉主畫面・深）、
染色＝渲染版轉灰階（手冊禁用例「大尺寸用平塗版」，所以不用 mono 平塗 SVG）。全部 RGB、不帶 alpha。

圓角遮罩用 squircle.swift（SwiftUI RoundedRectangle .continuous）畫，半徑比例 0.2246 是對照
iOS 27.0 模擬器 runtime 內建的 AppIconMask@3x~iphone.png 擬合出來的（180 px 上總誤差約 22 px）。

來源：public/brand/tile/render/mark-{light,dark}-{1024,256}.png、public/brand/tile/taiwanmd-tile-tokens.json。
不改 docs/brand/tile/ 的產線。花磚與標誌的授權見 docs/brand/tile/NOTICE.md（Taiwan.md App 在使用範圍內）。
需要 python3 + Pillow + numpy，與 Xcode 命令列工具（swiftc）。
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
IOS = os.path.abspath(os.path.join(HERE, '..', '..'))
REPO = os.path.abspath(os.path.join(IOS, '..', '..'))
RENDER = os.path.join(REPO, 'public/brand/tile/render')
TOKENS = os.path.join(REPO, 'public/brand/tile/taiwanmd-tile-tokens.json')
ASSETS = os.path.join(IOS, 'App/Resources/Assets.xcassets')

SIZE = 1024
RADIUS = 0.2246          # 圓角半徑／邊長，擬合 iOS 內建 AppIconMask@3x~iphone.png
HOME_PX = 180            # 主畫面圖示 60pt @3x
B_CORNER_CLEAR = 0.04    # B 版：磚角到遮罩邊的對角淨空，佔圖示邊長的比例
TINT_LO, TINT_HI = 24, 245  # 染色版灰階的黑白點（磚底瓶綠壓到約一成五灰，島與花保持亮）

tokens = json.load(open(TOKENS))
SURFACE = {m: tokens['modes'][m]['surface'] for m in ('light', 'dark')}  # 紙：#ffffff／#0f1b1f


def hex_rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def src(mode, px=1024):
    im = Image.open(os.path.join(RENDER, f'mark-{mode}-{px}.png')).convert('RGBA')
    ground = hex_rgb(tokens['modes'][mode]['tokens']['tile-ground'])
    flat = Image.new('RGBA', im.size, ground + (255,))
    return Image.alpha_composite(flat, im).convert('RGB')


def tint(im):
    """渲染版轉灰階給 iOS 染色外觀：系統取亮度上色，磚底暗、島與花亮。"""
    lum = np.asarray(im.convert('L')).astype(float)
    out = np.clip((lum - TINT_LO) / (TINT_HI - TINT_LO), 0, 1) * 255
    return Image.fromarray(out.round().astype(np.uint8), 'L').convert('RGB')


def squircle(px, workdir):
    """iOS 連續曲率圓角遮罩（L 模式，255＝留下）。"""
    exe = os.path.join(workdir, 'squircle')
    if not os.path.exists(exe):
        subprocess.run(['xcrun', 'swiftc', '-O', '-o', exe, os.path.join(HERE, 'squircle.swift')], check=True)
    out = os.path.join(workdir, f'mask-{px}.png')
    subprocess.run([exe, str(px), str(RADIUS), out], check=True)
    return Image.open(out).convert('L')


def inscribed_margin(mask):
    """遮罩裡最大的置中正方形：沿對角線找第一個完全不透明的點。"""
    a = np.asarray(mask)
    for i in range(a.shape[0] // 2):
        if a[i, i] >= 254:
            return i
    raise RuntimeError('mask has no opaque diagonal')


def build_b(tile, ground, mask):
    m_in = inscribed_margin(mask)
    m = m_in + round(B_CORNER_CLEAR * SIZE / 2 ** 0.5)
    side = SIZE - 2 * m
    canvas = Image.new('RGB', (SIZE, SIZE), ground)
    canvas.paste(tile.resize((side, side), Image.LANCZOS), (m, m))
    return canvas, m, side


def contents_json(names):
    imgs = [{'filename': names['light'], 'idiom': 'universal', 'platform': 'ios', 'size': '1024x1024'}]
    for look in ('dark', 'tinted'):
        imgs.append({'appearances': [{'appearance': 'luminosity', 'value': look}],
                     'filename': names[look], 'idiom': 'universal', 'platform': 'ios', 'size': '1024x1024'})
    return {'images': imgs, 'info': {'author': 'xcode', 'version': 1}}


def write_set(dirpath, icons):
    if os.path.isdir(dirpath):
        shutil.rmtree(dirpath)
    os.makedirs(dirpath)
    names = {'light': 'icon-1024.png', 'dark': 'icon-1024-dark.png', 'tinted': 'icon-1024-tinted.png'}
    for look, im in icons.items():
        assert im.mode == 'RGB' and im.size == (SIZE, SIZE), (look, im.mode, im.size)
        im.save(os.path.join(dirpath, names[look]), optimize=True)
    with open(os.path.join(dirpath, 'Contents.json'), 'w') as f:
        json.dump(contents_json(names), f, indent=2)
        f.write('\n')


def write_mark():
    d = os.path.join(ASSETS, 'Mark.imageset')
    if os.path.isdir(d):
        shutil.rmtree(d)
    os.makedirs(d)
    shutil.copyfile(os.path.join(RENDER, 'mark-light-256.png'), os.path.join(d, 'mark.png'))
    shutil.copyfile(os.path.join(RENDER, 'mark-dark-256.png'), os.path.join(d, 'mark-dark.png'))
    with open(os.path.join(d, 'Contents.json'), 'w') as f:
        json.dump({'images': [
            {'filename': 'mark.png', 'idiom': 'universal'},
            {'appearances': [{'appearance': 'luminosity', 'value': 'dark'}],
             'filename': 'mark-dark.png', 'idiom': 'universal'},
        ], 'info': {'author': 'xcode', 'version': 1}}, f, indent=2)
        f.write('\n')


# ── 四角的花被切掉多少 ──────────────────────────────────────────────
def corner_flowers(tile_light):
    """從淺色預設的渲染圖切出四角的四分之一朵花（磚底瓶綠以外、從角落連過來的區塊，含葉脈間的洞）。"""
    a = np.asarray(tile_light).astype(float)
    g = np.median(np.concatenate([a[450:570, 40:200].reshape(-1, 3), a[420:540, 800:980].reshape(-1, 3)]), axis=0)
    fg = np.sqrt(((a - g) ** 2).sum(-1)) > 60
    lab = Image.fromarray((fg * 255).astype(np.uint8)).convert('RGB')
    for c in [(1, 1), (SIZE - 2, 1), (1, SIZE - 2), (SIZE - 2, SIZE - 2)]:
        ImageDraw.floodfill(lab, c, (255, 0, 0), thresh=0)
    ImageDraw.floodfill(lab, (100, 512), (0, 0, 255), thresh=0)  # 磚底
    L = np.asarray(lab)
    red = (L[..., 0] == 255) & (L[..., 1] == 0) & (L[..., 2] == 0)
    hole = (L[..., 0] == 0) & (L[..., 1] == 0) & (L[..., 2] == 0)
    core_rgb = np.array(hex_rgb(tokens['modes']['light']['tokens']['tile-core']), float)
    core = (np.sqrt(((a - core_rgb) ** 2).sum(-1)) < 45) & red
    yy, xx = np.mgrid[0:SIZE, 0:SIZE]
    h = SIZE // 2
    quads = {'左上': (slice(0, h), slice(0, h), (0, 0)), '右上': (slice(0, h), slice(h, SIZE), (0, SIZE - 1)),
             '左下': (slice(h, SIZE), slice(0, h), (SIZE - 1, 0)), '右下': (slice(h, SIZE), slice(h, SIZE), (SIZE - 1, SIZE - 1))}
    out = {}
    for k, (ys, xs, (cy, cx)) in quads.items():
        f = np.zeros((SIZE, SIZE), bool)
        f[ys, xs] = red[ys, xs] | hole[ys, xs]
        # 花心只算角落 100 px 內的奶油黃（更遠的是凸線陰影被誤認成同色）
        c = core & (np.hypot(yy - cy, xx - cx) < 100)
        out[k] = (f, c)
    return out


def loss(flowers, mask, offset=0, side=SIZE):
    """每角花被遮罩裁掉的比例（面積加權，遮罩邊緣的半透明照比例算）。"""
    cut = 1 - np.asarray(mask).astype(float) / 255
    res = {}
    for k, (f, c) in flowers.items():
        if side != SIZE:
            f = np.asarray(Image.fromarray(f.astype(np.uint8) * 255).resize((side, side), Image.LANCZOS)) > 127
            c = np.asarray(Image.fromarray(c.astype(np.uint8) * 255).resize((side, side), Image.LANCZOS)) > 127
            F = np.zeros((SIZE, SIZE), bool); F[offset:offset + side, offset:offset + side] = f
            C = np.zeros((SIZE, SIZE), bool); C[offset:offset + side, offset:offset + side] = c
            f, c = F, C
        res[k] = ((cut * f).sum() / f.sum(), (cut * c).sum() / max(c.sum(), 1))
    return res


# ── 比較圖 ────────────────────────────────────────────────────────
FONT_CANDIDATES = [
    '/System/Library/PrivateFrameworks/FontServices.framework/Versions/A/Resources/Reserved/PingFangUI.ttc',
    '/System/Library/Fonts/Hiragino Sans GB.ttc',
    '/System/Library/Fonts/STHeiti Medium.ttc',
]


def font(px, bold=False):
    for p in FONT_CANDIDATES:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, px, index=(1 if bold and 'Hiragino' in p else 0))
            except OSError:
                continue
    return ImageFont.load_default()


def masked(icon, mask_px):
    im = icon.resize((mask_px.width, mask_px.width), Image.LANCZOS).convert('RGBA')
    im.putalpha(mask_px)
    return im


def wallpaper(w, h, dark):
    top, bot = ((28, 40, 52), (8, 12, 18)) if dark else ((196, 214, 228), (236, 226, 214))
    t = np.linspace(0, 1, h)[:, None, None]
    arr = (np.array(top) * (1 - t) + np.array(bot) * t) * np.ones((1, w, 1))
    return Image.fromarray(arr.astype(np.uint8), 'RGB').convert('RGBA')


def home_mock(icon, mask180, dark):
    """主畫面一角：4 欄 × 2 列，60pt@3x＝180 px，欄距 87pt。我們的圖示在第一列第二格，其他是灰色佔位。"""
    pitch_x, pitch_y, pad = 261, 300, 40
    w, h = pad * 2 + pitch_x * 4 - (pitch_x - HOME_PX), pad + pitch_y * 2
    wp = wallpaper(w, h, dark)
    ph = Image.new('RGBA', (HOME_PX, HOME_PX), (255, 255, 255, 70) if dark else (255, 255, 255, 150))
    ph.putalpha(Image.fromarray((np.asarray(mask180).astype(float) * (70 if dark else 150) / 255).astype(np.uint8)))
    mine = masked(icon, mask180)
    d = ImageDraw.Draw(wp)
    f = font(36)
    for r in range(2):
        for c in range(4):
            x, y = pad + c * pitch_x, pad + r * pitch_y
            if (r, c) == (0, 1):
                sh = Image.new('RGBA', wp.size, (0, 0, 0, 0))
                sh.paste((0, 0, 0, 60), (x, y + 6), mine.getchannel('A'))
                wp = Image.alpha_composite(wp, sh.filter(ImageFilter.GaussianBlur(8)))
                wp.alpha_composite(mine, (x, y))
                d = ImageDraw.Draw(wp)
                t = 'Taiwan.md'
                tw = d.textlength(t, font=f)
                d.text((x + (HOME_PX - tw) / 2, y + HOME_PX + 14), t, font=f, fill=(255, 255, 255) if dark else (20, 20, 20))
            else:
                wp.alpha_composite(ph, (x, y))
                bw = 110
                d.rounded_rectangle((x + (HOME_PX - bw) / 2, y + HOME_PX + 26, x + (HOME_PX + bw) / 2, y + HOME_PX + 44), 9,
                                    fill=(255, 255, 255, 60) if dark else (0, 0, 0, 40))
    return wp


def enlarge(icon, mask1024, losses, corner_px=None):
    """1024 放大：被遮罩裁掉的區域蓋一層半透明紅＋斜線，畫出遮罩邊，四角標裁掉比例。"""
    base = icon.convert('RGBA')
    cut = 255 - np.asarray(mask1024)
    hatch = np.zeros((SIZE, SIZE), np.uint8)
    yy, xx = np.mgrid[0:SIZE, 0:SIZE]
    hatch[((xx + yy) % 18) < 3] = 255
    red = Image.new('RGBA', base.size, (214, 40, 60, 0))
    red.putalpha(Image.fromarray((cut.astype(float) * 0.62).astype(np.uint8)))
    base = Image.alpha_composite(base, red)
    hl = Image.new('RGBA', base.size, (255, 255, 255, 0))
    hl.putalpha(Image.fromarray(((cut.astype(float) / 255) * hatch * 0.55).astype(np.uint8)))
    base = Image.alpha_composite(base, hl)
    edge = Image.fromarray(np.asarray(mask1024)).filter(ImageFilter.FIND_EDGES)
    edge = edge.point(lambda v: 255 if v > 40 else 0).filter(ImageFilter.MaxFilter(5))
    line = Image.new('RGBA', base.size, (255, 0, 140, 0))
    line.putalpha(edge)
    base = Image.alpha_composite(base, line)
    d = ImageDraw.Draw(base)
    f = font(34, bold=True)
    spots = {'左上': (24, 196), '右上': (SIZE - 24, 196), '左下': (24, SIZE - 236), '右下': (SIZE - 24, SIZE - 236)}
    for k, (fl, co) in losses.items():
        t1 = f'花 裁 {fl * 100:.0f}%'
        t2 = f'花心 裁 {co * 100:.0f}%'
        x, y = spots[k]
        for i, t in enumerate((t1, t2)):
            tw = d.textlength(t, font=f)
            tx = x if x < SIZE / 2 else x - tw
            ty = y + i * 46
            d.rounded_rectangle((tx - 10, ty - 6, tx + tw + 10, ty + 40), 8, fill=(255, 255, 255, 225))
            d.text((tx, ty), t, font=f, fill=(150, 10, 40))
    if corner_px is not None:
        m, side = corner_px
        d.rectangle((m, m, m + side - 1, m + side - 1), outline=(0, 140, 255, 255), width=3)
    return base


def sheet(path, A, B, b_geom, masks, lossA, lossB):
    col_w, gut, top = 1024, 64, 190
    W = 56 * 2 + col_w * 2 + gut
    mockL = home_mock(A['light'], masks[180], False)
    mh = mockL.height
    H = top + (mh + 70) * 2 + SIZE + 260
    S = Image.new('RGBA', (W, H), (250, 249, 246, 255))
    d = ImageDraw.Draw(S)
    fh, fb, fs = font(52, True), font(30), font(26)
    m, side = b_geom
    heads = [
        ('A　整片磚滿版（照手冊）', '手冊〈App 與分頁〉：App 圖示整片就是磚，不另加底色。'),
        ('B　磚縮進安全區', f'底色用「紙」：淺 {SURFACE["light"]}、深 {SURFACE["dark"]}；磚 {side}/1024（{side / SIZE * 100:.1f}%）'),
    ]
    for i, (h1, h2) in enumerate(heads):
        x = 56 + i * (col_w + gut)
        d.text((x, 40), h1, font=fh, fill=(19, 34, 42))
        d.text((x, 116), h2, font=fb, fill=(67, 82, 88))
    for i, V in enumerate((A, B)):
        x = 56 + i * (col_w + gut)
        y = top
        for dark in (False, True):
            mock = home_mock(V['dark' if dark else 'light'], masks[180], dark)
            S.alpha_composite(mock, (x, y))
            d.text((x, y + mh + 14), ('主畫面・深（深色外觀）' if dark else '主畫面・淺（預設外觀）') + '　60pt@3x＝180 px，實際大小',
                   font=fs, fill=(93, 108, 113))
            y += mh + 70
        big = enlarge(V['light'], masks[1024], (lossA, lossB)[i], b_geom if i else None)
        S.alpha_composite(big, (x, y))
        lo = (lossA, lossB)[i]
        cap = '1024 放大：紅色斜線＝iOS 圓角遮罩裁掉的部分；桃紅線＝遮罩邊' + ('；藍框＝磚的位置' if i else '')
        d.text((x, y + SIZE + 16), cap, font=fs, fill=(93, 108, 113))
        avg = sum(v[0] for v in lo.values()) / 4
        avgc = sum(v[1] for v in lo.values()) / 4
        d.text((x, y + SIZE + 56), f'四角平均：花被裁 {avg * 100:.1f}%，花心（奶油黃）被裁 {avgc * 100:.1f}%', font=fb, fill=(176, 18, 95) if avg > 0.005 else (47, 122, 62))
    notes = [
        f'遮罩：SwiftUI RoundedRectangle(.continuous)，半徑＝邊長×{RADIUS}，對照 iOS 27.0 模擬器內建 AppIconMask@3x~iphone.png 擬合。',
        'iPhone 18 Pro（iOS 27.0）模擬器主畫面的圖示是 192 px（64pt@3x），邊緣與這個遮罩相差約 1 px。',
        '花的面積從淺色預設渲染圖切出（磚底以外、從角落連過來的區塊）；花心＝角上奶油黃的圓心。',
    ]
    for i, t in enumerate(notes):
        d.text((56, H - 118 + i * 34), t, font=font(22), fill=(93, 108, 113))
    S.convert('RGB').save(path, optimize=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--sheet')
    ap.add_argument('--version', choices=['A', 'B'], default='A')
    args = ap.parse_args()

    work = tempfile.mkdtemp(prefix='twmd-appicon-')
    mask1024, mask180 = squircle(SIZE, work), squircle(HOME_PX, work)

    light, dark = src('light'), src('dark')
    A = {'light': light, 'dark': dark, 'tinted': tint(light)}
    bl, m, side = build_b(light, hex_rgb(SURFACE['light']), mask1024)
    bd, _, _ = build_b(dark, hex_rgb(SURFACE['dark']), mask1024)
    bt, _, _ = build_b(tint(light), (0, 0, 0), mask1024)
    B = {'light': bl, 'dark': bd, 'tinted': bt}

    live = os.path.join(ASSETS, 'AppIcon.appiconset')
    keep, stash = (A, B) if args.version == 'A' else (B, A)
    other = 'b' if args.version == 'A' else 'a'
    write_set(live, keep)
    write_set(os.path.join(HERE, f'staging-{other}', 'AppIcon.appiconset'), stash)
    gone = os.path.join(HERE, f'staging-{args.version.lower()}')
    if os.path.isdir(gone):
        shutil.rmtree(gone)
    write_mark()

    flowers = corner_flowers(light)
    lossA = loss(flowers, mask1024)
    lossB = loss(flowers, mask1024, m, side)
    print(f'Assets 用 {args.version} 版；另一版在 tools/app-icon/staging-{other}/')
    print(f'B：磚 {side}px（{side / SIZE * 100:.1f}%），邊距 {m}px，遮罩內最大置中正方形邊距 {inscribed_margin(mask1024)}px')
    for name, lo in (('A', lossA), ('B', lossB)):
        print(name, '  '.join(f'{k} 花裁 {v[0] * 100:.1f}% 花心裁 {v[1] * 100:.1f}%' for k, v in lo.items()))
    if args.sheet:
        sheet(args.sheet, A, B, (m, side), {1024: mask1024, 180: mask180}, lossA, lossB)
        print('比較圖', args.sheet)
    shutil.rmtree(work, ignore_errors=True)


if __name__ == '__main__':
    sys.exit(main())
