import {imagePath} from './imageProps';
import React,{useState} from 'react';
import {workImage} from './projects';
import {assetUrl} from './assetUrl';
import optimizedImages from './optimizedImages.json';

export default function GalleryImage({page,alt,first=false}){
 const [loaded,setLoaded]=useState(false),[failed,setFailed]=useState(false),[attempt,setAttempt]=useState(0);
 const original=workImage(page),optimized=optimizedImages[imagePath(page)];
 const url=path=>assetUrl(path)+(attempt?`?retry=${attempt}`:'');
 const src=optimized?url(optimized.variants.at(-1).src):original+(attempt?`?retry=${attempt}`:'');
 return <div className="gallery-image" aria-busy={!loaded&&!failed}>
  <a href={original} target="_blank" rel="noreferrer" aria-label={alt+'，查看原图'}>
   <img key={attempt} src={src} srcSet={optimized?.variants.map(v=>`${url(v.src)} ${v.width}w`).join(', ')} sizes="(max-width: 650px) calc(100vw - 42px), (max-width: 1260px) calc(100vw - 62px), 1200px" width={optimized?.width} height={optimized?.height} alt={alt} loading={first?'eager':'lazy'} fetchPriority={first?'high':'auto'} decoding="async" onLoad={()=>{setLoaded(true);setFailed(false)}} onError={()=>{setFailed(true);setLoaded(false)}}/>
  </a>
  {!loaded&&<div className="gallery-image-status" role="status">{failed?<><span>图片暂时未能加载</span><button onClick={()=>{setFailed(false);setAttempt(n=>n+1)}}>重新加载</button></>:<span>图片加载中…</span>}</div>}
 </div>;
}
