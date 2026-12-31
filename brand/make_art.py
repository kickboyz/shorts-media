# Draws the channel picture and header (brand/profile.png, brand/header.png) from brand/art.html.
import base64,threading,http.server,functools,os
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
h=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT));threading.Thread(target=h.serve_forever,daemon=True).start()
GET="""n=>{const o=document.getElementById('o');if(!n)return o.toDataURL('image/png').split(',')[1];const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(o,0,0,n,n);return c.toDataURL('image/png').split(',')[1]}"""
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.goto(f'http://127.0.0.1:{h.server_port}/brand/art.html');pg.wait_for_function('window.ready',timeout=60000)
    for name,call,size in(('profile','icon()',800),('header','banner()',0)):
        pg.evaluate(call);raw=base64.b64decode(pg.evaluate(GET,size));open(os.path.join(ROOT,'brand',name+'.png'),'wb').write(raw);print(name,len(raw))
    b.close()
