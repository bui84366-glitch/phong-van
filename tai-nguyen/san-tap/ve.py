"""Vẽ từ hình học, xuất PNG trong suốt bằng Chromium và Pillow."""
from pathlib import Path
from io import BytesIO
import base64
import json
import shutil
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
INK = '#291d32'


def path(d, fill='none', line=INK, width=3):
    return f'<path d="{d}" fill="{fill}" stroke="{line}" stroke-width="{width}"/>'


def dot(x, y, r, fill, line=INK, width=3):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{line}" stroke-width="{width}"/>'


def group(body, transform='', opacity=1):
    return f'<g transform="{transform}" opacity="{opacity}">{body}</g>'


def band(id_, colors):
    stops = ""
    palette = colors.split()
    for i, c in enumerate(palette):
        stops += f'<stop offset="{i/(len(palette)-1)}" stop-color="#{c}"/>'
    return f'<linearGradient id="{id_}" x2="0" y2="1">{stops}</linearGradient>'


def color(id_):
    return f'url(#{id_})'


PALETTE = {
    'rim': 'fffac6 ffcb65 d86b25 a63c1f', 'rim2': 'b44820 d97822 ffda6c',
    'sea': '72fffc 209eca 1a4e9a 262557', 'red': 'ff9c60 f33734 b50d25 800e34',
    'sky': '98ebff 37aeff 1963bc 153887', 'jade': 'd4ff91 7ade65 2aa36a 12615a',
    'amber': 'fff598 ffb342 f06a15 b23917', 'purple': 'f9beff b778f4 6535ac 392762',
    'steel': 'ffffff 9ae2ff 4289c4', 'cloth': 'fffded ffd498 e68745',
    'gray': '9eabb9 5e677f 3e4056', 'wood': 'ffc76a d16a26 893c24',
}


def svg(body, w=100, h=100, scale=1):
    defs = ''.join(band(k, v) for k, v in PALETTE.items())
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w*scale}" height="{h*scale}" '
            f'viewBox="0 0 {w} {h}" stroke-linecap="round" stroke-linejoin="round">'
            f'<defs>{defs}</defs>{body}</svg>')


def draw(page, src):
    data = page.evaluate("""async svg => {
        const img = new Image();
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
        await img.decode();
        const c = document.createElement('canvas');
        c.width = img.width; c.height = img.height;
        c.getContext('2d').drawImage(img,0,0);
        return c.toDataURL();
    }""", src)
    return Image.open(BytesIO(base64.b64decode(data.split(',')[1]))).convert('RGBA')


def head(scarf, hair, skin):
    return (path('M33 65Q25 57 8 62L16 69L9 76Q20 72 36 76', scarf)
            + path('M27 49Q5 46 9 24L17 28Q12 19 19 9Q35 11 37 34', hair)
            + path('M22 30L28 24L36 32L27 41Z', scarf)
            + path('M29 64Q24 56 31 42L78 39Q85 55 73 68L53 78Z', skin)
            + path('M26 67L17 54L23 53Q14 36 37 26L31 21L49 22L56 14L59 21Q79 21 87 46L78 42L77 52L63 39L58 47L51 41L39 57L38 49L34 63Z', hair)
            + path('M27 44Q31 28 52 29L42 32L47 35L35 36Z', '#918bd9','none')
            + path('M49 54L57 57M69 56L75 53', width=4)
            + path('M55 56V61M71 56V60', width=5)
            + path('M29 62Q50 73 73 65L69 78L47 86L27 75Z', scarf)
            + path('M36 70L53 75L46 76Z','#fff8be','none'))


def pictures():
    ninja = head('#ff493b','#302754','#ffdfa4')
    pale = head('#aceeff','#3974a4','#e2ffff')
    twin = head('#ffab24','#443467','#ffdfa4')
    burst = path('M15 63L26 51L16 31L37 35L42 13L56 32L83 19L75 46L90 59L65 64L53 88L41 70L16 78Z','#ffcf46','#8d301e')
    fist = (path('M27 62L32 47L31 35Q32 27 41 30Q46 21 54 27Q65 20 69 30Q80 29 79 40L74 53L64 61L58 76L28 72Z',color('cloth'),width=4)
            + path('M43 30V42M55 28V42M68 31L66 43M39 42Q54 48 72 43')
            + path('M27 59Q17 38 33 39L50 42Q55 50 39 52L43 58', '#ffe2ae')
            + path('M27 57L62 68L56 82L20 70Z',color('red'),width=4)
            + path('M27 64L49 71','#fff','#fff499',3))
    rice = (path('M18 59L37 29Q48 15 60 26L81 55Q90 75 70 77L30 77Q10 76 18 59Z',color('cloth'),width=4)
            + path('M22 57Q48 68 76 56L56 28Q48 22 40 32Z','#fffdf0','none')
            + path('M36 78L37 52Q49 47 62 52L64 78Z','#23413b')
            + path('M42 69L45 55L53 55L45 69Z','#507465','none')
            + path('M32 51L34 48M48 38L51 36M65 46L67 49M55 43L56 44','none','#ca8d5c',2.8))
    leaf = (path('M29 68C4 34 54 36 74 17C84 55 64 88 29 68Z',color('jade'),width=4)
            + path('M20 80Q38 56 68 31L51 51L63 51M36 62L37 51','none','#163c42',4)
            + path('M27 57Q26 45 49 40L39 45Z','#fbffb9','none'))
    log = (path('M28 26H72V74H28Z',color('wood'),width=4)
           + path('M35 34H60M45 60H67M54 54H63M31 67H39M42 42H49M55 45H68','none','#8f421f')
           + path('M49 27L37 13L44 9L59 27Z',color('wood'))
           + '<ellipse cx="73" cy="50" rx="14" ry="24" fill="#ffdc89" stroke="#351c2a" stroke-width="4"/>'
           + path('M78 64C65 78 61 37 73 34C84 31 82 61 74 58Q70 56 73 47','none','#a65223'))
    star = (path('M50 12L62 37L89 50L62 62L50 88L37 62L11 50L37 38Z',color('steel'),width=4)
            + path('M50 19V50L60 39ZM81 50H50L61 60ZM50 81V50L40 61ZM19 50H50L39 40Z','#3a5681','none')
            + dot(50,50,9,'#ffdb6b') + dot(50,50,3,INK))
    swap = (path('M17 53Q18 20 59 26L57 14L84 38L56 49L59 39Q36 34 17 53Z', '#fff9cf',width=4)
            + path('M83 47Q82 80 41 74L43 86L16 62L44 51L41 61Q64 66 83 47Z','#82f6ff',width=4))
    chat = path('M18 45Q18 22 49 22Q82 22 82 45Q82 69 52 68L32 81L33 65Q18 60 18 45Z',color('cloth'),width=4)
    bag = (path('M39 31V21Q50 13 61 21V31','#6c3428',width=5)
           + path('M24 44Q19 25 38 26H62Q81 25 76 44L81 72Q49 84 19 72Z',color('wood'),width=4)
           + path('M24 43Q52 59 76 43V32Q49 23 24 32Z','#fa9d45')
           + path('M31 62L50 67L69 62M32 34L62 34','none','#ffcf72')
           + path('M42 45H58V58L50 63L42 58Z','#ffd862'))
    return {
        'danh': ('Đánh','red',burst+group(fist,'rotate(14 50 50)')),
        'nhay': ('Nhảy','sky',path('M49 16L81 49H64V63H36V49H18Z',color('cloth'),width=4)
                 + path('M36 71H64V79H36Z','#ffb836')),
        'ne': ('Né','sea',path('M31 22L63 51L30 79L45 53L15 53L48 45Z','#affeef')
               + path('M50 17L86 50L48 83L66 50Z','#fffad9',width=4)),
        'com': ('Cơm nắm','amber',rice),
        'noi': ('Trò chuyện','amber',chat+''.join(dot(x,46,3,INK) for x in (35,50,65))),
        'tui': ('Túi đồ','amber',bag),
        'la': ('Giữ lá','sea',leaf),
        'phan-than': ('Phân thân','sky',group(pale,'translate(0 1) scale(.76)')+group(ninja,'translate(20 18) scale(.78)')),
        'bien-than': ('Biến thân','purple',ninja+path('M76 9L81 24L94 29L81 34L76 50L71 34L58 29L71 24Z','#ffffac')),
        'the-than': ('Thế thân','jade',group(log,'rotate(-36 50 50)')),
        'phi-tieu': ('Phi tiêu','sky',group(star,'rotate(22 50 50)')),
        'phan-than-bong': ('Phân thân bóng','purple',group(twin,'translate(0 0) scale(.65)')+group(twin,'translate(35 0) scale(.65)')+group(ninja,'translate(13 27) scale(.73)')),
        'hop-kich': ('Hợp kích','red',''.join(
            group(path('M40 13H60V24H69L50 43L31 24H40Z',color('cloth'),width=3.5),
                  f'rotate({a} 50 50)') for a in (0,120,240)) + dot(50,50,7,'#ffed52')),
        'doi-cho': ('Đổi chỗ','sea',swap),
    }


def button(picture, round_, state):
    _, tone, glyph = picture
    pressed = state == 'nhan'
    blocked = state == 'cho'

    def frame(inset, fill, border=INK, width=2):
        size = 100 - 2*inset
        if round_:
            return dot(50,50,size/2,fill,border,width)
        return (f'<rect x="{inset}" y="{inset}" width="{size}" height="{size}" rx="{18-inset*.55}"'
                f' fill="{fill}" stroke="{border}" stroke-width="{width}"/>')

    rim = 'gray' if blocked else 'rim2' if pressed else 'rim'
    body = frame(3,color(rim),width=4)
    body += frame(10,color('gray' if blocked else tone),'#65273a' if not blocked else INK,3)
    shine = 'M19 39Q51 -8 81 39Q61 27 19 39Z' if round_ else 'M15 30Q14 15 23 15H77Q85 15 85 22V26Q47 21 15 30Z'
    body += group(path(shine,'white','none'),opacity=.55)
    scale = (.83 if round_ else .90) - (.1 if pressed else 0)
    offset = 50*(1-scale)
    body += group(glyph,f'translate({offset} {offset + 3*pressed}) scale({scale})',.47 if blocked else 1)
    if pressed:
        body += frame(9,'none','#ffffaf',4)
    if blocked:
        body += group(dot(72,72,16,'#282537','#fff1c1',3)
                      + path('M72 62V72L79 76','none','#fff1c1',4))
    return svg(body,scale=1)


def panels():
    def box(w,h,fill,stroke=INK,r=9,b=3):
        return f'<rect x="2" y="2" width="{w-4}" height="{h-4}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{b}"/>'

    def plate(w,h,fill):
        return box(w,h,color('rim'),r=13)+group(box(w-12,h-12,fill,b=2),'translate(6 6)')

    yield 'ten', 232, 94, plate(232,94,color('jade'))
    yield 'mang', 336, 42, plate(336,42,'#4b2131')
    for id_, shade in [('mau','red'),('chakra','sky')]:
        yield id_, 318, 24, box(318,24,color(shade),'none',5)+path('M8 6H309','none','#ffffff80',3)
    yield 'nhiem-vu', 416, 106, group(box(416,106,'#142034','#f6c171',12,2),opacity=.84)
    yield 'dich', 124, 20, box(124,20,'#432037',r=3)
    yield 'mau-dich', 118, 14, box(118,14,color('red'),'none',1)
    yield 'muc-tieu', 44, 32, path('M3 4H41L22 29Z',color('amber'),width=4)
    yield 'minh', 36, 26, path('M3 4L18 9L33 4L18 23Z','#78ffe6',width=4)
    yield 'can', 228, 228, (group(dot(114,114,109,'#142034','#fff4bd',6),opacity=.55)
                            + ''.join(group(path('M102 26L114 14L126 26Z','#ffeeb3','none'),
                                            f'rotate({a} 114 114)',.9) for a in range(0,360,90)))
    yield 'num', 96, 96, dot(48,48,45,color('amber'),'#ffe898',4)
    yield 'o-trong', 100, 100, plate(100,100,color('gray'))


def run(page):
    directory = ROOT/'png'
    directory.mkdir(exist_ok=True)
    manifest = {'ti_le':2, 'nut':{}, 'khung':{}}
    for i, (name, picture) in enumerate(pictures().items()):
        states = {}
        for state in ['thuong', 'nhan', 'cho']:
            file = f'png/{name}-{state}.png'
            draw(page, button(picture,i<6,state)).save(ROOT/file)
            states[state] = file
        manifest['nut'][name] = {'ten':picture[0], 'dang':'tron' if i<6 else 'vuong', **states}
    for name,w,h,body in panels():
        file = f'png/{name}.png'
        draw(page, svg(body,w,h)).save(ROOT/file)
        manifest['khung'][name] = {'tep':file,'rong':w,'cao':h}
    (ROOT/'giao-dien.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    board(manifest)


def board(manifest):
    out = Image.new('RGB',(1200,760),'#101b30')
    pen = ImageDraw.Draw(out)

    def label(x,y,msg,size=19,fill='#fff5d9',anchor='mm'):
        font = ImageFont.truetype('DejaVuSans-Bold.ttf',size)
        pen.text((x,y),msg,fill=fill,font=font,anchor=anchor)

    def stamp(file,x,y,w):
        img = Image.open(ROOT/file)
        img = img.resize((w,round(img.height*w/img.width)),Image.Resampling.LANCZOS)
        out.paste(img,(x-img.width//2,y-img.height//2),img)

    label(42,49,'PHONG VÂN',27,'#ffcf72','lm')
    label(1155,49,'SÂN HỌC VIỆN    /    01     GIAO DIỆN',18,'#89eadb','rm')
    pen.rounded_rectangle((40,91,1160,221),20,'#233550')
    for name,x,y,w in [('mang',362,136,290),('mang',352,176,270),('mau',346,136,236),
                       ('chakra',296,176,136),('ten',166,156,190),('can',1035,156,116),
                       ('num',1053,149,52),('minh',891,146,29),('muc-tieu',770,134,36),
                       ('dich',770,163,92),('mau-dich',753,163,54)]:
        stamp(manifest['khung'][name]['tep'],x,y,w)
    label(166,141,'Hạ Phong',21,'#132936')
    label(166,171,'1.200',19,'#132936')
    label(556,136,'Máu',18,'#ffafa4','lm')
    label(556,176,'Chakra',18,'#9be7ff','lm')
    label(770,193,'Mục tiêu',14)
    label(891,193,'Cá nhân',14)
    for i, data in enumerate(manifest['nut'].values()):
        x = 120 + 160*(i%7)
        y = 307 + 225*(i//7)
        stamp(data['thuong'],x,y,100)
        label(x,y+75,data['ten'],16)
        for j,k in enumerate(('nhan','cho')):
            stamp(data[k],x-29+58*j,y+130,50)
    label(600,722,'Hàng lớn  ·  Sẵn sàng                         Hàng nhỏ  ·  Đang nhấn   /   Đang chờ',18,'#a5c7e8')
    out.save(ROOT/'giao-dien.png')


if __name__ == '__main__':
    with sync_playwright() as api:
        browser = api.chromium.launch(executable_path=shutil.which('chromium'))
        run(browser.new_page())
        browser.close()
