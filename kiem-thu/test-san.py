"""Kiểm sân và hai trang phối đồ bằng Chromium, chạy từ gốc kho."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright
from shutil import which

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/tai-nguyen/nhan-vat/san-50/'
with sync_playwright() as w:
    browser = w.chromium.launch(executable_path=which('chromium'))
    p = browser.new_page(viewport={'width':390,'height':844})
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.set_default_timeout(5000)
    for path in ['phoi.html','tai-ve/Phoi-do-Phong-Van.html']:
        p.goto(url+path+'#c5-1')
        p.wait_for_function("choice.textContent.includes('49/324')")
        p.locator('button').last.click()
        p.select_option('#hair',index=2)
        assert p.url.endswith('#c5-2-2')
        p.reload()
        p.wait_for_function("choice.textContent.includes('54/324')")
        p.goto('about:blank')
        p.goto(url+path)
        p.wait_for_function("choice.textContent.includes('54/324')")
        assert p.evaluate("""()=>{
          let frames=new Set()
          for(let f=0;f<2;f++)for(let i=0;i<18;i++)for(let j=0;j<3;j++)for(let t=0;t<3;t++){
            $('body').selectedIndex=f;$('v').value=clans[i][0];family(i);active=j;$('hair').selectedIndex=t;draw()
            if(location.hash!=='#c'+i+'-'+j+'-'+t+(f?'-f':''))return -1
            frames.add(document.querySelector('button[aria-pressed=true] canvas').toDataURL())
          }
          return frames.size
        }""")==324
        assert p.evaluate('document.documentElement.scrollWidth')==390
        print(path,324)
    p.goto(url+'kiem.html')
    p.evaluate("document.querySelectorAll('img').forEach(im=>im.loading='eager')")
    p.wait_for_function("Array.from(document.images).every(im=>im.complete)")
    assert p.evaluate('Array.from(document.images).filter(im=>im.naturalWidth===256).length')==275
    p.goto(url)
    p.wait_for_function('ready')
    assert p.evaluate("""()=>{
      for(const id of main){
        $('who').value=id;reset();input('hit');tick(.01)
        const frames=new Set()
        for(let i=0;i<100;i++){frames.add(poseAt(player));tick(.01)}
        if(![4,5,6,-1].every(f=>frames.has(f)))return false
        input('jump');tick(.02)
        if(poseAt(player)!==1)return false
        while(player.y)tick(.02)
        if(poseAt(player)!==4)return false
      }
      $('who').value=1
      reset();input('dodge');press('j','hit');input('skill');tick(.01)
      if(player.attack||player.energy!==100)return false
      for(let i=0;i<20;i++)tick(.02)
      if(!player.attack)return false
      reset();press('j','hit')
      for(let i=0;i<600;i++)tick(.02)
      return count===10&&!!finished
    }""")
    assert p.evaluate("""()=>{
      $('mode').selectedIndex=5
      for(let id=31;id<=40;id++){
        $('who').value=id;reset()
        player.life=800;enemy.x=700;enemy.next=1.1
        input('skill')
        if(player.energy!==70)return false
        for(let i=0;i<100&&count===0;i++)tick(.01)
        if(!count||![player.life===980,enemy.burn>time,player.inv>time,player.x>550,
          enemy.next>2.5,enemy.root>time&&enemy.burn>time,player.buff>time,
          enemy.seal>time,player.buff>time,enemy.root>time][id-31])return false
        if(id===39){
          const hp=enemy.life
          enemy.attack=null;enemy.x=player.x+105;enemy.next=time
          for(let j=0;j<90;j++)tick(.01)
          if(player.life!==800||enemy.life>=hp)return false
        }
      }
      return true
    }""")
    p.goto(url+'../mau-51-60/duyet.html')
    assert p.evaluate('Array.from(document.images).filter(im=>im.naturalHeight===362).length')==10
    p.select_option('article select',index=1)
    p.reload()
    assert p.locator('article select').first.input_value()=='Giữ'
    with p.expect_download() as f:
        p.click('#save')
    assert len(f.value.path().read_text().splitlines())==10
    phone = browser.new_page(is_mobile=True,has_touch=True,viewport={'width':320,'height':640})
    phone.on('pageerror',lambda e: errors.append(str(e)))
    phone.set_default_timeout(5000)
    for path in ['', 'phoi.html','kiem.html','../mau-51-60/duyet.html']:
        phone.goto(url+path)
        for width,height in [(320,640),(390,844),(844,390)]:
            phone.set_viewport_size(dict(width=width,height=height))
            measured=phone.evaluate('document.documentElement.scrollWidth')
            assert measured<=width,(path,width,measured)
        if path=='':
            phone.wait_for_function('ready')
            phone.tap('#hit')
            phone.wait_for_function('count===1')
            phone.tap('#pause')
            assert phone.evaluate('paused')
            phone.tap('#pause')
            phone.tap('#jump')
            phone.wait_for_function('player.y>0')
        elif path=='phoi.html':
            phone.wait_for_function('choice.textContent.includes("/324")')
            phone.select_option('#body',index=1)
            phone.locator('button').last.tap()
            phone.reload()
            phone.wait_for_function('choice.textContent.includes("169/324")')
            assert phone.locator("#body").input_value()=="Nữ"
        phone.wait_for_load_state("networkidle")
        print('Cảm ứng',path or 'sân')
    phone.close()
    assert not errors, errors
    print('Sân đạt')
    browser.close()
server.shutdown()
