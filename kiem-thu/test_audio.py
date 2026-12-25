import os
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH', '/usr/bin/chromium'), args=['--autoplay-policy=user-gesture-required'])
    page=browser.new_page()
    errors=[]
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.set_content('<button onclick="audioGame.toggle()">Test</button>')
    page.evaluate('''() => {window.AudioContext = class extends AudioContext {
      constructor() {super();window.context=this;window.an=this.createAnalyser();an.fftSize=8192;}
      createDynamicsCompressor() {const c=super.createDynamicsCompressor();c.connect(an);return c;}
    }
    window.peak=()=>{ const f=new Float32Array(an.fftSize); an.getFloatTimeDomainData(f); return Math.max(...f.map(Math.abs)); };
    }''')
    page.add_script_tag(path='ban-thu/audio.js')
    assert page.evaluate('!window.context && !audioGame.unlock() && !window.context')
    page.click('button')
    page.wait_for_timeout(500)
    print(page.evaluate('[context.state,peak()]'))
    assert page.evaluate('context.state==="running" && peak()>0')
    page.evaluate('''async () => { audioGame.setBattle(true);for (const event of 'step land warn fail wind water earth guard clone vanish wood burst jump hit slash star fire dash bolt heal coin win lose level accept talk open close hurt'.split(' ')) {
        audioGame.sfx(event);
        await new Promise(resolve=>setTimeout(resolve,80));
    }}''')
    print('During SFX: ',page.evaluate('peak()'))
    assert page.evaluate('peak() > 0 && peak() < 1')
    page.click('button')
    page.wait_for_timeout(200)
    print('After mute:',page.evaluate('context.state'))
    assert page.evaluate('context.state==="suspended"')
    page.evaluate('audioGame.setEnabled(true)')
    page.wait_for_timeout(200)
    assert page.evaluate('context.state==="running" && peak()>0')
    print('Simulating hidden page')
    page.evaluate('''() => {Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event("visibilitychange"));}''')
    page.wait_for_timeout(130)
    assert page.evaluate('context.state==="suspended"')
    page.evaluate('''() => {delete document.hidden; document.dispatchEvent(new Event("visibilitychange"));}''')
    page.wait_for_timeout(130)
    assert page.evaluate('context.state==="running"')
    print('Errors:',errors)
    assert not errors
    source=Path('ban-thu/audio.js').read_text(encoding='utf-8')
    for battle in [False,True]:
        test=browser.new_page()
        test.set_content('<p>Rendering</p>')
        secs = 92 if not battle else 29
        test.evaluate('''secs => {window.AudioContext = class extends OfflineAudioContext {
        constructor() {super(1,secs*22050,22050);window.context=this;}
        resume() {return Promise.resolve();}
        }}''',secs)
        test.add_script_tag(content=source.replace("ctx.onstatechange = schedule;","window.testStep = playStep;"))
        print('Battle?',battle,test.evaluate('''async (battle) => {
        audioGame.setBattle(battle);
        audioGame.setEnabled(true);
        const beat=30/(battle?138:88);
        for(let i=0;i<(battle?128:256);i++)testStep(.1+beat*i,i,beat);
        const result=(await context.startRendering()).getChannelData(0);
        let peak=0,squared=0, maxAv=0, minAv=1, tmp=0;
        for(let i=0;i<result.length;i++){
          const v=result[i];
          peak=Math.max(peak,Math.abs(v));
          squared+=v*v;
          tmp+=v*v;
          if ((i+1)%22050===0 && i<result.length-22050*4){maxAv=Math.max(maxAv,Math.sqrt(tmp/22050)); minAv=Math.min(minAv,Math.sqrt(tmp/22050));tmp=0;}
        }
        return {peak,rms:Math.sqrt(squared/result.length),minAv,maxAv};
        }''',battle))
    browser.close()
