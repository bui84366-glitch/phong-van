from playwright.sync_api import sync_playwright
from pathlib import Path
p=sync_playwright().start()
b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--disable-dev-shm-usage'])
t=b.new_page(viewport={'width':1366,'height':768})
t.on('pageerror',lambda e:print('ERROR',e.stack))
t.on('console',lambda e:print(e.text[:200]) if e.type=='error' else None)
t.goto('http://127.0.0.1:3000/')
def shot(name,sz=None):
 if sz:t.set_viewport_size({'width':sz[0],'height':sz[1]})
 t.wait_for_timeout(440)
 t.screenshot(path='scratch/'+name+'.png')
def click(name):
 t.locator('[data-action="'+name+'"]:visible').first.click(timeout=1800)
if __name__=='__main__':
 shot('game')
 shot('tall',[390,844])
 shot('wide',[844,390])
 shot('mid',[1280,880])
 click('quest');shot('quest')
 click('route');t.wait_for_timeout(1050);shot('choose')
 click('select-7');click('accept');t.wait_for_timeout(2000);shot('battle');t.wait_for_timeout(1700);shot('reward')
 print(t.evaluate('[p,hero,page]'))
 b.close();p.stop()
