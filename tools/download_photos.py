# Optional: run "python tools/download_photos.py" once to keep the photos offline.
import re,time,pathlib,urllib.request
root=pathlib.Path(__file__).resolve().parent.parent
js=root/'js/data/images.js'
text=js.read_text(encoding='utf-8')
for name,url in re.findall(r' (\w+):"(https[^"]+)"',text):
    try:
        req=urllib.request.Request(url,headers={'User-Agent':'MeroFurniturePreview/1.0'})
        data=urllib.request.urlopen(req,timeout=30).read()
        (root/f'assets/images/{name}.jpg').write_bytes(data)
        text=text.replace(url,f'assets/images/{name}.jpg'); print('saved',name)
    except Exception as e:
        print('failed',name,e)
    time.sleep(1)
js.write_text(text,encoding='utf-8')
