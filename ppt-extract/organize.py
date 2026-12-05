import json, os, shutil
from PIL import Image
os.environ.setdefault("PYTHONWARNINGS","ignore")
mapping = json.load(open("slide_map.json"))
os.makedirs("by_slide", exist_ok=True)
report = []
for r in mapping:
    n = r["slide"]
    d = f"by_slide/S{n:02d}"
    os.makedirs(d, exist_ok=True)
    for img in r["images"]:
        src = f"pptx_unzip/ppt/media/{img}"
        if not os.path.exists(src): continue
        dst = f"{d}/{img}"
        shutil.copy2(src, dst)
        try:
            im = Image.open(src)
            w,h = im.size
        except Exception:
            w=h=0
        sz = os.path.getsize(src)
        report.append((n, img, w, h, sz))
# print notable: images >=300px width
for n,img,w,h,sz in report:
    tag = "BIG" if w>=400 and h>=300 else "small"
    if w>=400 and h>=280:
        print(f"S{n:02d} {img} {w}x{h} {sz//1024}KB")
