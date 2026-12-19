from pathlib import Path
import base64,re,mimetypes,json
d=Path(".")
def read(name):return (d/name).read_text()
def uri(name):return 'data:'+mimetypes.guess_type(name)[0]+';base64,'+base64.b64encode((d/name).read_bytes()).decode()
html=read('index.html').replace('<link rel="stylesheet" href="style.css">','<style>'+read('style.css')+'</style>')
three='data:text/javascript;base64,'+base64.b64encode((d/'three.js').read_bytes()).decode()
scene="import * as T from '"+three+"'\nconst {BoxGeometry,Vector3}=T;\n"+read('round.js').split("from './three.js';")[1].split('export {')[0]+"\nconst Round=RoundedBoxGeometry;\n"+read('scene.js').split('\n',2)[2]

js=read('app.js').replace("import('./scene.js')","import('data:text/javascript;base64,"+base64.b64encode(scene.encode()).decode()+"')")
js=js.replace("'frames/'+k+'.webp'",'baked[k]')
js='const baked='+json.dumps([uri('frames/'+str(i)+'.webp') for i in range(49)])+';\n'+js
html=html.replace('<script src="app.js"></script>','<script>'+js+'</script>')
for name in ('type.woff2','italic.woff2','frames/0.webp','analytics.jpg','library.jpg','civic.jpg','scanner.jpg','campus.jpg','prism.jpg','ripple.svg'):html=html.replace(name,uri(name))
html=html.replace('</body>','<!--'+read('LICENSE.txt')+read('font-license.txt')+read('italic-license.txt')+'--></body>')
Path('Aditya-Scroll-Studio-v8.html').write_text(html)

