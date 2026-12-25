"""Dựng 7 chuyển động bằng đường cong, xuất atlas 4 × 3 và SpriteFrames."""
import json
from math import cos, sin, pi
import shutil
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright
from ve import ROOT, draw, group, path, svg

OUT = ROOT/'phan-than'
CLIPS = {
    'hien-ao': ('Gọi ảo ảnh', 300, 'Hai viền rẽ sang hai bên, không vẽ bóng chân.'),
    'tan-ao': ('Tan ảo ảnh', 350, 'Ảo ảnh hết hạn hoặc bị thu hồi. Không phát khi đòn xuyên qua.'),
    'hien-bong': ('Gọi bóng', 300, 'Khói mở ngang tại từng bóng mới, khớp nhịp xuất hiện.'),
    'tan-bong': ('Tan khói', 400, 'Một lần tại nơi bóng biến mất, kể cả khi hết hạn.'),
    'doi-cho': ('Đổi chỗ', 250, 'Hai đầu đổi chỗ thành công. Lật ngang ở đầu bên kia.'),
    'lao': ('Lao hợp kích', 200, 'Sau lưng bóng đang lao sang phải. Lật khi đi trái. Dừng khi chạm hoặc hủy.'),
    'cham-cuoi': ('Cú cuối', 300, 'Chỉ tại điểm va chạm cuối được xác nhận. Bỏ qua khi hụt.'),
}
BLUE = '#235688'
TEAL = '#75fff3'
LIGHT = '#f4ffff'
GOLD = '#ffbc36'
RED = '#9c3225'


def place(mark, x, y, angle=0, scale=1):
    return group(mark, f'translate({x} {y}) rotate({angle}) scale({scale})')


def spark(x, y, size, a=0, warm=False):
    shape = path('M0 -10Q1 -1 6 0Q1 1 0 10Q-1 1 -6 0Q-1 -1 0 -10Z',
                 '#fffca8' if warm else LIGHT, RED if warm else BLUE, 1.6)
    return place(shape, x, y, a, size)


def illusion(t, end):
    ink = ''
    for sign in (-1,1):
        drift = 9 + (1-(1-t)**2)*34
        for n in range(2):
            x = 64 + sign*(drift-8*n)
            y = 65 - 14*t + 6*n
            curve = (f'M{x} {y-37} q{sign*24} 25 0 74 '
                     f'q{sign*(12-5*sin(pi*t))} -41 0 -74')
            ink += path(curve, TEAL if n else LIGHT, BLUE,1.5)
        for i in range(4):
            y = 32 + i*22 - 16*t
            x = 64+sign*(drift+9*sin(3*t+i*2))
            ink += spark(x,y,.28+.65*sin(pi*(t+i*.23))**2,sign*15)
    if end:
        ink = ''
        for i in range(17):
            phase = i*2.4
            x = 64 + (17+26*t)*cos(phase+t*1.3)
            y = 77+29*sin(phase)-36*t
            shard = path('M0 -11L5 1L-1 9L-4 -2Z',LIGHT if i%3 else TEAL,BLUE,1.6)
            ink += place(shard,x,y,phase*57+95*t,(1-.7*t)*(.6+i%3*.2))
    return ink


def puff(x,y,r,angle):
    cloud = path('M-19 6Q-25 -4 -15 -10Q-14 -20 -3 -18Q7 -24 14 -12Q25 -10 21 3Q24 13 11 15Q3 23 -6 17Q-16 20 -19 6Z',
                 '#aac5da','#354964',2.4)
    cloud += path('M-18 4Q-22 -4 -12 -8Q-12 -18 -3 -15Q7 -21 12 -10Q21 -10 18 1Q13 -5 9 2Q1 8 -9 3Q-15 -1 -18 4Z',
                  '#fffce9','none')
    cloud += path('M-11 -6Q-3 -14 5 -9Q10 -5 5 0Q7 -7 -1 -6Z','#cddeea','none')
    return place(cloud,x,y,angle,r/22)


def smoke(t, end):
    ink = ''
    u = 1-(1-t)**2
    for i in range(10):
        a = i*pi/5+.23
        x = 64+cos(a)*(10+37*u)
        y = 69+sin(a)*(17+23*u)-t*13
        if not end:
            x = 64+(-1 if i<5 else 1)*(6+37*u+7*sin(a*4))
            y = 36+(i%5)*16-13*t
        radius = (1-.93*t)*(.68+.32*sin(min(1,t*5)*pi/2))*(18+(i*7)%12)
        ink += puff(x,y,radius,20*cos(a)+t*45*sin(a))
    for i in range(8):
        a = i*pi/4+.3
        ink += puff(64+cos(a)*(30+25*u),64+sin(a)*(25+25*u),6-4*t,90*t)
    return ink


def swap(t):
    ink = ''
    for i in range(2):
        angle = 180*i + 235*t
        arc = path('M-48 4Q-36 -44 13 -32L10 -42L36 -19L4 -14L12 -24Q-27 -31 -48 4Z',
                   TEAL if i else GOLD,BLUE if i else RED,2)
        arc += path('M-38 -11Q-15 -35 10 -29','none',LIGHT,2)
        arc += path('M-42 17Q-40 -2 -22 -10','none',LIGHT,2)
        ink += place(arc,64,64,angle)
        a = (angle-25)*pi/180
        ink += spark(64+47*cos(a),64+47*sin(a),.85,angle,i==0)
    return ink


def dash(t):
    ink = ''
    for i in range(7):
        y = 33+i*10+sin(7*t+i)*3
        x = 105-((i*3)%4)*9+10*sin(i+5*t)
        length = 42+28*(.5+.5*cos(i*4+7*t))
        thick = 6 if i in (2,4) else 3
        ink += path(f'M{x} {y}l-17 -{thick}L{x-length} {y+3}l{length-20} {thick-2}Z',
                    LIGHT if i%2 else GOLD,RED,1.8)
    for i in range(3):
        ink += spark(24+(i*13+44*(1-t))%42,31+31*i,.5,72,True)
    return ink


def impact(t):
    ink = ''
    for i in range(12):
        a = i*30+7
        r = 8+40*t
        length = (46 if i%2 else 25)*(1-t)
        blade = path(f'M{r-6} 0l6 -6L{r+length} 0L{r} 5Z',GOLD,RED,2)
        blade += path(f'M{r-4} 0L{r} -3L{r+length*.75} 0Z',LIGHT,'none')
        ink += place(blade,64,64,a)
        if i%2:
            theta = (a+15)*pi/180
            ink += spark(64+(23+29*t)*cos(theta),64+(23+29*t)*sin(theta),.7,a,True)
    return ink+spark(64,64,3.2*(1-t),12,True)


def make_sheet(page,name):
    body = ''
    for i in range(12):
        t = i/12
        if name.endswith('-ao'):
            frame = illusion(t,name=='tan-ao')
        elif name.endswith('-bong'):
            frame = smoke(t,name=='tan-bong')
        else:
            frame = {'doi-cho':swap,'lao':dash,'cham-cuoi':impact}[name](t)
        alpha = min(1, (1-t)*3)
        body += group(frame,f'translate({128*(i%4)} {128*(i//4)})',alpha)
    draw(page,svg(body,512,384)).save(OUT/(name+'.png'))


def resource():
    # Đường dẫn tương đối để có thể chép cả thư mục vào một dự án Godot trống.
    lines = ['[gd_resource type="SpriteFrames" format=3]','']
    animations = []
    ids = {name: name.replace('-', '_') for name in CLIPS}
    for name in CLIPS:
        lines.append(f'[ext_resource type="Texture2D" path="{name}.png" id="{ids[name]}"]')
    for name, (_, ms, _) in CLIPS.items():
        frames = []
        for i in range(12):
            key = f'{ids[name]}_{i}'
            lines += ['',f'[sub_resource type="AtlasTexture" id="{key}"]',
                      f'atlas = ExtResource("{ids[name]}")',
                      f'region = Rect2({128*(i%4)}, {128*(i//4)}, 128, 128)',
                      'filter_clip = true']
            frames.append('{"duration": 1.0, "texture": SubResource("'+key+'")}')
        animations.append('{\n"frames": [\n'+',\n'.join(frames)+
                          '],\n"loop": false,\n"name": &"'+name+'",\n"speed": '+str(12000/ms)+'\n}')
    lines += ['','[resource]','animations = ['+', '.join(animations)+']','']
    (OUT/'phan-than.tres').write_text('\n'.join(lines),encoding='utf8')


def preview():
    sheets = [Image.open(OUT/(name+'.png')) for name in CLIPS]
    font = ImageFont.truetype('DejaVuSans-Bold.ttf',17)
    frames = []
    for k in range(12):
        board = Image.new('RGB',(864,400),'#121e33')
        pen = ImageDraw.Draw(board)
        for j,(name,(label,ms,_)) in enumerate(CLIPS.items()):
            x,y = 108+216*((j+1)%4),100+200*((j+1)//4)
            pen.rounded_rectangle((x-101,y-93,x+101,y+93),16,'#233550')
            pen.text((x,y+49),label,font=font,anchor='mm',fill='#fff3da')
            pen.text((x,y+73),f'{ms} ms',font=font,anchor='mm',fill='#8ee4e2')
            u,v = k%4*128,k//4*128
            img = sheets[j].crop((u,v,u+128,v+128))
            board.paste(img,(x-64,y-90),img)
        for y,txt,fill in [(52,'PHONG VÂN','#ffcc69'),(96,'PHÂN THÂN','#fff3da'),(141,'Xem chậm × 4','#8ee4e2')]:
            pen.text((108,y),txt,font=font,anchor='mm',fill=fill)
        frames.append(board)
    # Mỗi cột chạy theo thời lượng của chính hiệu ứng, lấy mẫu 100 ms.
    film = []
    for k in range(20):
        view = frames[0].copy()
        for j,(_,ms,_) in enumerate(CLIPS.values()):
            x,y = 216*((j+1)%4),200*((j+1)//4)
            i = k*100*12//(ms*4)
            box = (x+44,y+10,x+172,y+138)
            if i<12:
                view.paste(frames[i].crop(box),box)
            else:
                view.paste('#233550',box)
        film.append(view)
    film[0].save(ROOT/'phan-than.gif',save_all=True,append_images=film[1:],duration=100,loop=0)


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    with sync_playwright() as api:
        browser = api.chromium.launch(executable_path=shutil.which('chromium'))
        page = browser.new_page()
        for name in CLIPS:
            make_sheet(page,name)
        browser.close()
    data = {name:{'ten':label,'durationMs':ms,'note':note,'src':name+'.png',
                  'anchor':[64,64],'frames':12,'columns':4,'rows':3,'loop':False}
            for name,(label,ms,note) in CLIPS.items()}
    (OUT/'hieu-ung.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    resource()
    preview()
