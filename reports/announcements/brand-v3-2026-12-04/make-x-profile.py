#!/usr/bin/env python3
"""X（@taiwandotmd）頭貼與封面，從識別 v3 的高解析度渲染裁出來。

用法：
  python3 make-x-profile.py --hq <hq-bake/out 目錄> --out <輸出目錄>

需要的渲染（docs/brand/tile 的 scenes，用 hq-bake 重渲，不放大網站上的小圖）：
  mark-light.png  2048 × 2048（scene mark-light，F=1）
  wall.png        9600 × 3840（scene wall，F=2，20 × 8 片，磚距 446 px）

X 規格：頭貼建議 400 × 400、顯示成圓形；封面 1500 × 500（3:1）。
這裡出大一點的檔（頭貼 1000、封面 3000 × 1000），X 上傳時會自己縮。
"""
import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

CREAM = (246, 237, 212)  # tile-island #f6edd4（釉白），整片磚頭貼的底

# 《島嶼釉記》牆的磚縫中線（wall.png，F=2，用磚縫顏色 #cfc7b5 量的）：
# 內部磚縫 x = 784, 1230, …；y = 584, 1030, …，每 446 px 一條。這裡寫成第 0 條的外推位置
GROUT_X0, GROUT_Y0, PITCH = 338, 138, 446


def wall_band(wall, col0, row0, cols, rows):
    """沿磚縫中線裁出 cols × rows 片，四邊都切在磚縫上。"""
    x = GROUT_X0 + col0 * PITCH
    y = GROUT_Y0 + row0 * PITCH
    return wall.crop((x, y, x + cols * PITCH, y + rows * PITCH))


def avatar_fullbleed(mark, size):
    return mark.convert('RGB').resize((size, size), Image.LANCZOS)


def avatar_whole_tile(mark, size, ratio=0.66):
    """整片磚放在圓裡：磚邊長＝直徑 × ratio（≤ 0.707 才不會被圓切到）。"""
    bg = Image.new('RGB', (size, size), CREAM)
    side = round(size * ratio)
    tile = mark.convert('RGB').resize((side, side), Image.LANCZOS)
    off = (size - side) // 2
    sh = Image.new('L', (size, size), 0)
    ImageDraw.Draw(sh).rectangle(
        (off + size * 0.012, off + size * 0.022, off + side + size * 0.012, off + side + size * 0.022),
        fill=95,
    )
    sh = sh.filter(ImageFilter.GaussianBlur(size * 0.018))
    bg.paste(Image.new('RGB', (size, size), (60, 48, 30)), (0, 0), sh)
    bg.paste(tile, (off, off))
    return bg


def circle(img):
    m = Image.new('L', img.size, 0)
    ImageDraw.Draw(m).ellipse((0, 0, img.size[0] - 1, img.size[1] - 1), fill=255)
    out = Image.new('RGBA', img.size, (0, 0, 0, 0))
    out.paste(img, (0, 0), m)
    return out


def mock_profile(header, avatar, scale=2):
    """X 桌機個人頁的頭兩層：封面 600 × 200，頭貼直徑約 134、左 16、壓在封面下緣。"""
    W, H = 600 * scale, 330 * scale
    page = Image.new('RGB', (W, H), (255, 255, 255))
    page.paste(header.resize((W, 200 * scale), Image.LANCZOS), (0, 0))
    d = 134 * scale
    ring = Image.new('RGBA', (d + 8 * scale, d + 8 * scale), (0, 0, 0, 0))
    ImageDraw.Draw(ring).ellipse((0, 0, ring.size[0] - 1, ring.size[1] - 1), fill=(255, 255, 255, 255))
    ring.alpha_composite(circle(avatar.resize((d, d), Image.LANCZOS)), (4 * scale, 4 * scale))
    page.paste(ring, (12 * scale, 129 * scale), ring)
    return page


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--hq', required=True)
    ap.add_argument('--out', required=True)
    a = ap.parse_args()
    hq, out = Path(a.hq), Path(a.out)
    out.mkdir(parents=True, exist_ok=True)

    mark = Image.open(hq / 'mark-light.png')
    wall = Image.open(hq / 'wall.png').convert('RGB')

    av = {
        '滿版': avatar_fullbleed(mark, 1000),
        '整片磚': avatar_whole_tile(mark, 1000),
    }
    hd = {
        '島嶼釉記全景': wall_band(wall, 1, 1, 18, 6),  # 18 × 6 片
        '近看': wall_band(wall, 4, 2, 12, 4),  # 12 × 4 片，含一排島
    }
    for k, im in av.items():
        im.save(out / f'X 頭貼_{k}.jpg', quality=92, subsampling=0)
    for k, im in hd.items():
        im.resize((3000, 1000), Image.LANCZOS).save(out / f'X 封面_{k}.jpg', quality=90, subsampling=0)

    prev = out / '預覽'
    prev.mkdir(exist_ok=True)
    for hk, h in hd.items():
        for ak, v in av.items():
            mock_profile(h, v).save(prev / f'個人頁_{hk}＋{ak}.jpg', quality=85)
    # 時間軸上的小頭貼（48 px）兩款並排
    strip = Image.new('RGB', (2 * 48 * 3 + 3 * 24, 48 * 3 + 48), (255, 255, 255))
    for i, v in enumerate(av.values()):
        c = circle(v.resize((48 * 3, 48 * 3), Image.LANCZOS))
        strip.paste(c, (24 + i * (48 * 3 + 24), 24), c)
    strip.save(prev / '時間軸小頭貼_滿版與整片磚.png')
    print('ok', sorted(p.name for p in out.glob('*.jpg')))


if __name__ == '__main__':
    main()
