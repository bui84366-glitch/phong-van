import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH', '/usr/bin/chromium'))
    page = browser.new_page(viewport={'width':1280,'height':800}, device_scale_factor=1)
    page.set_content('<style>body {background: #212134;margin:0;display:grid;grid-template-columns: repeat(8,1fr);} img {image-rendering:pixelated;} div {outline:1px solid #433849;background:#304052;} </style>')
    page.add_script_tag(content=Path('ban-thu/icons.js').read_text(encoding='utf-8'))
    count = page.evaluate("""async () => {
        const names = 'coin gem bag scroll sword stats shop map pin star fire bolt dash potion vest boots headband sound mute fullscreen exitfull settings close right up auto chat'.split(' ')
        const urls = new Set()
        for (const name of names) {
            const url = pixelIcon(name)
            if (!url.startsWith('data:image/png;base64,') || url !== pixelIcon(name) || urls.has(url)) throw new Error(name)
            urls.add(url)
            const section = document.createElement('div')
            document.body.append(section)
            for (const width of [96,48,32,24,20]) {
                if (width == 32) section.append(document.createElement('br'))
                const img = new Image()
                img.width = width
                img.src = url
                section.append(img)
                await img.decode()
                if (img.naturalWidth !== 32 || img.naturalHeight !== 32) throw new Error(name)
            }
        }
        return urls.size
    }""")
    print(count, 'unique 32x32 icons checked')
    if len(sys.argv) > 1:
        png = page.screenshot(full_page=True)
        with Path(sys.argv[1]).open('xb') as output:
            output.write(png)
    browser.close()
