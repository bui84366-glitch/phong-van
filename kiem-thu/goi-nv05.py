"""Xuất bộ lớp dùng chung và trang xem ngoại tuyến từ bản đang kiểm."""
from base64 import b64encode,b64decode
from pathlib import Path
from playwright.sync_api import sync_playwright
from zipfile import ZipFile, ZIP_DEFLATED
from shutil import which
import json, mimetypes, re, sys

root = Path(__file__).resolve().parents[1]
src = root/'tai-nguyen/nhan-vat/nv05'
out = Path(sys.argv[1]).resolve()
out.mkdir(exist_ok=True,parents=True)
def inline(m):
    return '<script>\n'+(src/m[1]).read_text()+'\n</script>'
def uri(path):
    return 'data:'+mimetypes.guess_type(path)[0]+';base64,'+b64encode((src/path).read_bytes()).decode()
html=re.sub(r'<script src="([^"]+)"></script>',inline,(src/'index.html').read_text())
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=which('chromium'))
    p=browser.new_page(viewport={'width':1080,'height':1440})
    # Đọc danh sách tệp từ chính trang để tránh hai danh mục lệch nhau.
    p.set_content(html.split('Promise.all(files.map')[0]+'</script>')
    assets={f:uri(f) for f in p.evaluate('files')}
    html=html.replace('<script>', '<script>window.embedded='+json.dumps(assets)+'</script><script>',1)
    view=out/'Phong-Van-NV05.html'
    view.write_text(html)
    p.close()
    p=browser.new_page(viewport={"width":1080,"height":1440})
    p.on("pageerror",lambda e:print(e))
    p.set_content(view.read_text())
    p.wait_for_function('el("state").textContent.includes("Ảnh Sơn")')
    p.evaluate("""()=>{
      const box=document.createElement('canvas')
      box.width=320;box.height=340
      window.box=box;window.ctx=box.getContext('2d')
    }""")
    def png():
        return b64decode(p.evaluate('box.toDataURL().split(",")[1]'))
    catalog={'size':[320,340],'neck':[160,136],'foot':[160,302],'heads':[],'outfits':[]}
    with ZipFile(out/'Phong-Van-NV05.zip','w',ZIP_DEFLATED) as z:
        for t in range(3):
            name=f'toc/{t+1}.png'
            p.evaluate("""t=>{
                ctx.clearRect(0,0,320,340)
                const [x,y,s]=heads[t]
                ctx.drawImage(images[materials[0]],t*256,0,256,256,x+32,y,s,s)
            }""",t)
            z.writestr(name,png())
            catalog['heads'].append(name)
        for i in range(1,19):
            for j in range(3):
                a=p.evaluate("""([i,j])=>{
                    const {role,prop}=paint(ctx,i,j,-1,0)
                    const [village,clan,mark]=clans[i-1]
                    return {village,clan,role,prop,mark,slot:i-1}
                }""",[i,j])
                a['file']=f'than/{i:02}-{j+1}.png'
                z.writestr(a['file'],png())
                catalog['outfits'].append(a)
        for f in ['huy-hieu-64.png','dau-toc-64.png']:
            z.write(src/'../gia-toc-02'/f,f)
        z.writestr('nv05.json',json.dumps(catalog,ensure_ascii=False,indent=2))
        ref=(src/"README.md").read_text()
        z.writestr("DOI-CHIEU.md","# Tham khảo · NV-05\n\n"+ref[ref.index("Đã tra số tập"):ref.index("Làng Lá dùng lại")])
        z.writestr('MO-TRUOC.txt','''Phong Vân · NV-05 · Bản thử
Ghép thân trước rồi đặt một trong ba lớp đầu tóc ở cùng gốc trên trái. Mỗi lớp 320 × 340 pixel. Cổ (160,136), chân (160,302). Tọa độ tính từ góc trên trái.
Mã 01–18 là thứ tự tộc, số sau dấu gạch là bộ 1–3. Tọa độ prop chỉ điểm nhận diện đã nằm trong ảnh, chưa tách vật thể chuyển động.
Mỗi bảng dấu và huy hiệu có 6 cột và 3 hàng, mỗi ô 64 × 64. Đọc slot từ 0 theo hàng. Dấu là lớp tùy chọn, cần thử lại vị trí khi xoay người.
Đọc tài liệu đầy đủ tại https://github.com/bui84366-glitch/phong-van/tree/main/tai-nguyen/nhan-vat/nv05
''')
    p.evaluate("""()=>{
      const grid=document.createElement('main')
      grid.style='display:grid;grid-template-columns:repeat(3,1fr);gap:12px'
      for(let i=1;i<=18;i++){
        const card=document.createElement('article')
        card.style='background:#1b3944;border-radius:10px;padding:10px'
        const label=document.createElement('b')
        label.textContent=String(i).padStart(2,'0')+' · '+clans[i-1][1]+'   /   '+clans[i-1][0]
        card.append(label)
        const row=document.createElement('div')
        for(let j=0;j<3;j++){
          const canvas=document.createElement('canvas')
          canvas.width=320;canvas.height=340;canvas.style.width='33.33%'
          paint(canvas.getContext('2d'),i,j,j,0)
          row.append(canvas)
        }
        card.append(row);grid.append(card)
      }
      document.body.innerHTML='<b>PHONG VÂN　 /　 NV-05</b><h1>18 gia tộc · 54 bộ nam</h1>'
      document.body.append(grid)
    }""")
    p.locator('body').screenshot(path=out/'54-bo.png')
    browser.close()
