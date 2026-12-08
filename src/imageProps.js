import {assetUrl} from './assetUrl';
import optimizedImages from './optimizedImages.json';
export const imagePath = page => typeof page==='string'&&page.startsWith('/')?page:`/works-v2/page-${String(page).padStart(2,'0')}.webp`;
export function imageProps(page,sizes='(max-width: 650px) 100vw, 600px',attempt=0){
 const original=imagePath(page),meta=optimizedImages[original];
 const url=p=>assetUrl(p)+(attempt?`?retry=${attempt}`:'');
 if(!meta)return {src:url(original)};
 return {src:url(meta.variants.at(-1).src),srcSet:meta.variants.map(v=>`${url(v.src)} ${v.width}w`).join(', '),sizes,width:meta.width,height:meta.height};
}
