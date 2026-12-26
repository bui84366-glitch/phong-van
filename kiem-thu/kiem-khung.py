"""Đối chiếu ảnh riêng với từng ô trên sân luyện."""
from pathlib import Path
from PIL import Image, ImageChops, ImageStat
root = Path(__file__).resolve().parents[1]/'tai-nguyen/nhan-vat/san-50'
for name,cols,folders,expected in [('dung',5,['anh','nghi'],55),('dong',8,['dong'],40),('vai',12,['vai'],180)]:
    atlas = Image.open(root/(name+'.webp')).convert('RGBA')
    files = [p for folder in folders for p in sorted((root/folder).glob('*.png'))]
    assert len(files)==expected and atlas.size==(256*cols,192*(expected//cols))
    seen = set()
    errors = []
    for n,p in enumerate(files):
        src = Image.open(p).convert('RGBA')
        assert src.size==(256,192)
        x,y = n%cols*256,n//cols*192
        cell = atlas.crop((x,y,x+256,y+192))
        assert cell.getchannel('A').tobytes()==src.getchannel('A').tobytes(),p
        for color in ('black','white'):
            bg = Image.new('RGBA',src.size,color)
            diff = ImageChops.difference(Image.alpha_composite(bg,src),Image.alpha_composite(bg,cell))
            errors.append(sum(ImageStat.Stat(diff).sum[:3])/max(1,ImageStat.Stat(cell).sum[3]*3/255))
        bounds = cell.getbbox()
        assert bounds and bounds[0]>0 and bounds[1]>0 and bounds[2]<256 and bounds[3]<192,p
        assert cell.tobytes() not in seen,p
        seen.add(cell.tobytes())
    assert max(errors)<10, name  # Sai số màu trung bình do nén WebP, thang 255.
    print(name,len(seen),max(errors))
