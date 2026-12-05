import re, json, os
from xml.etree import ElementTree as ET

base = "pptx_unzip/ppt"
ns = {"a":"http://schemas.openxmlformats.org/drawingml/2006/main",
      "p":"http://schemas.openxmlformats.org/presentationml/2006/main",
      "r":"http://schemas.openxmlformats.org/officeDocument/2006/relationships"}

slides = sorted([f for f in os.listdir(f"{base}/slides") if re.match(r"slide\d+\.xml$", f)],
                key=lambda x: int(re.findall(r"\d+", x)[0]))
result = []
for s in slides:
    n = int(re.findall(r"\d+", s)[0])
    tree = ET.parse(f"{base}/slides/{s}")
    texts = [t.text for t in tree.iter("{http://schemas.openxmlformats.org/drawingml/2006/main}t") if t.text and t.text.strip()]
    # relationships -> media
    rels = {}
    relpath = f"{base}/slides/_rels/{s}.rels"
    if os.path.exists(relpath):
        rt = ET.parse(relpath)
        for rel in rt.getroot():
            rels[rel.get("Id")] = rel.get("Target").split("/")[-1]
    # find blip embeds in slide
    embeds = [b.get("{http://schemas.openxmlformats.org/officeDocument/2006/relationships}embed") for b in tree.iter("{http://schemas.openxmlformats.org/drawingml/2006/main}blip")]
    imgs = []
    for e in embeds:
        if e and e in rels:
            m = rels[e]
            if m not in imgs: imgs.append(m)
    result.append({"slide": n, "text": " | ".join(texts)[:500], "images": imgs})

with open("slide_map.json","w") as f:
    json.dump(result, f, ensure_ascii=False, indent=1)
for r in result:
    print(f"S{r['slide']:02d} imgs[{len(r['images'])}]: {r['text'][:150]}")
