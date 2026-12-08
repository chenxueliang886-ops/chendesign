from pathlib import Path
from PIL import Image
import json
root=Path(__file__).resolve().parents[1]
s=(root/'src/projects.js').read_text();projects=json.loads(s.split('export const projects = ',1)[1].split('\n];',1)[0]+']')
s=(root/'src/brands.js').read_text();brands=json.loads(s.split('export const brands = ',1)[1].split('\n];',1)[0]+']')
def path(p):return p if isinstance(p,str) and p.startswith('/') else f'/works-v2/page-{p:02}.webp'
paths={'/portrait.png'}|{b['src'] for b in brands}
for p in projects:paths.add(path(p['cover']));paths.update(path(x) for x in p['pages'])
manifest=json.loads((root/'src/optimizedImages.json').read_text());before=after=0;large=[]
for original in sorted(paths):
 p=root/('public'+original);before+=p.stat().st_size
 if original in manifest:
  after+=(root/('public'+manifest[original]['variants'][-1]['src'])).stat().st_size;continue
 with Image.open(p) as im:
  if p.stat().st_size>500*1024:large.append((original,round(p.stat().st_size/1024)))
  variants=[]
  for w in sorted(set(min(w,im.width) for w in (480,960,1920))):
   dest=root/'public/optimized/site'/Path(original.lstrip('/')).parent/f'{p.stem}-{w}.webp';dest.parent.mkdir(parents=True,exist_ok=True)
   im.resize((w,round(im.height*w/im.width)),Image.Resampling.LANCZOS).save(dest,'WEBP',quality=88,method=6)
   variants.append({'src':'/'+str(dest.relative_to(root/'public')),'width':w})
  manifest[original]={'width':im.width,'height':im.height,'variants':variants}
  after+=(root/('public'+variants[-1]['src'])).stat().st_size
(root/'src/optimizedImages.json').write_text(json.dumps(manifest,indent=2)+'\n')
report={'referenced_images':len(paths),'large_images':large,'original_bytes':before,'optimized_largest_bytes':after}
(root/'tmp/image-audit.json').write_text(json.dumps(report,indent=2))
print(json.dumps(report))
