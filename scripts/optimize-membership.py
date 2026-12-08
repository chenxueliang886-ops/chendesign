from pathlib import Path
from PIL import Image
import json
root=Path(__file__).resolve().parents[1]
out=root/'public/optimized/ai-membership'
out.mkdir(parents=True,exist_ok=True)
manifest={}
for p in sorted((root/'public/projects/ai-membership').glob('*.png')):
    with Image.open(p) as im:
        variants=[]
        for target in (960,1920):
            w=min(target,im.width);h=round(im.height*w/im.width)
            dest=out/f'{p.stem}-{w}.webp'
            im.resize((w,h),Image.Resampling.LANCZOS).save(dest,'WEBP',quality=88,method=6)
            variants.append({'src':f'/optimized/ai-membership/{dest.name}','width':w})
        manifest[f'/projects/ai-membership/{p.name}']={'width':im.width,'height':im.height,'variants':variants}
(root/'src/optimizedImages.json').write_text(json.dumps(manifest,indent=2)+'\n')
original=sum(p.stat().st_size for p in (root/'public/projects/ai-membership').glob('*.png'))
for size in (960,1920):
 total=sum(p.stat().st_size for p in out.glob(f'*-{size}.webp'))
 print(size,'total KB',round(total/1024),'reduction',round((1-total/original)*100,1),'%')
