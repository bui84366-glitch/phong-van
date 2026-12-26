"""Mở NV-05 từ gốc kho và kiểm cả hai hướng trong Chromium."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
from shutil import which
from playwright.sync_api import sync_playwright
from PIL import Image
import json

class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass

server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=which('chromium'))
    p=browser.new_page()
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
    p.goto(f'http://127.0.0.1:{server.server_port}/tai-nguyen/nhan-vat/nv05/')
    p.wait_for_function('el("state").textContent.includes("Ảnh Sơn")',timeout=8000)
    for width in (320,390,1024):
        p.set_viewport_size(dict(width=width,height=1000))
        assert p.evaluate('document.documentElement.scrollWidth')==width
    for flip in (False,True):
        p.locator('#left').set_checked(flip)
        print(p.evaluate("""()=>{
          const result=[]
          const c=document.createElement('canvas')
          c.width=320;c.height=340
          const ctx=c.getContext('2d',{willReadFrequently:true})
          for(const mode of [0,1,2]){
            const seen=new Set(),shapes=new Map()
            for(let id=1;id<=18;id++)for(let j=0;j<3;j++)for(let t=0;t<3;t++){
              const a=paint(ctx,id,j,t,mode)
              const px=ctx.getImageData(0,0,320,340).data
              let n=0,bottom=0
              for(let k=3;k<px.length;k+=4)if(px[k]>80){
                const x=(k>>2)%320
                bottom=Math.floor((k>>2)/320)
                if(x<2||x>317||bottom<2)throw Error('Mép '+[mode,id,j,t])
                n++
              }
              if(n<12500||bottom<296||bottom>307)throw Error('Chân '+[mode,id,j,t,n,bottom])
              if(mode===0&&t===0){
                if(!a.prop)throw Error("Thiếu điểm gắn "+id)
                const other=document.createElement("canvas")
                other.width=320;other.height=340
                const layer=other.getContext("2d")
                paint(layer,id,j,-1,mode)
                const body=layer.getImageData(0,0,320,340).data
                let key=""
                for(let y=80;y<307;y+=3)for(let x=0;x<320;x+=3)key+=body[4*(y*320+x)+3]>100?"1":"0"
                if(shapes.has(key))throw Error("Trùng dáng "+[id,j,shapes.get(key)])
                shapes.set(key,[id,j])
              }
              if(mode!==2)seen.add(c.toDataURL())
            }
            if(mode!==2&&seen.size!==162)throw Error('Trùng ảnh '+seen.size)
            result.push([mode,162])
          }
          return result
        }"""))
    for flag in ('anchors','mono','blind','mark'):
        p.check('#'+flag)
    p.select_option('#hair',index=2)
    p.locator('section button').last.click()
    for control in ('save','data'):
        with p.expect_download() as f:
            p.click('#'+control)
        file=f.value.path()
        if control=='save':
            im=Image.open(file)
            assert im.size==(320,340) and im.mode=='RGBA' and not im.getpixel((0,0))[3]
        else:
            a=json.loads(file.read_text())
            assert a['hair']==3 and a['outfit']==3 and a['flip'] and a['prop']
    assert not errors,errors
    browser.close()
server.shutdown()
