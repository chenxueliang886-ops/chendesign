import {imageProps} from './imageProps';
import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {Plus,Play,Pause} from 'lucide-react';
import {projects} from './projects';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {getSlideDirection} from './reelDirection';
gsap.registerPlugin(ScrollTrigger);
const picks=['ai-membership','vw-app','ai-technician','automaster-gpt','anniversary-13','automaster'].map(id=>projects.find(p=>p.id===id)).filter(Boolean);
export default function FeaturedReel({onOpen,onMore,inactive=false}){
 const [selected,setSelected]=useState(0),[shown,setShown]=useState(0),[loaded,setLoaded]=useState(new Set()),[failed,setFailed]=useState(new Set()),[paused,setPaused]=useState(false),[hover,setHover]=useState(false),[visible,setVisible]=useState(false),[hidden,setHidden]=useState(document.hidden),[reduced,setReduced]=useState(false),[progress,setProgress]=useState(0),[attempt,setAttempt]=useState(0),[moving,setMoving]=useState(false);
 const slideTween=useRef(null),layers=useRef([]),pin=useRef(null),reel=useRef(null),touch=useRef(null),elapsed=useRef(0),buttons=useRef([]);const current=picks[shown];
 useLayoutEffect(()=>{
  const media=gsap.matchMedia();
  media.add('(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)',()=>{
   const banner=reel.current;
   const frame=banner.querySelector('.reel-frame');
   const timeline=gsap.timeline({scrollTrigger:{trigger:pin.current,start:'top 110px',end:()=>'+='+Math.round(window.innerHeight*1.05),pin:pin.current,pinSpacing:true,scrub:.6,anticipatePin:1,invalidateOnRefresh:true}});
   timeline.fromTo(banner,{scale:()=>Math.max(1,Math.min(2,window.innerWidth*.94/banner.offsetWidth)),transformOrigin:'50% 0%',force3D:false},{scale:1,duration:.68,ease:'none',force3D:false}).fromTo(frame,{borderRadius:0},{borderRadius:40,duration:.68,ease:'none'},0).to(banner,{scale:1,duration:.32,ease:'none'});
  });
  media.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)',()=>{
   const timeline=gsap.timeline({scrollTrigger:{trigger:pin.current,start:'top 80%',end:'top 25%',scrub:.4,invalidateOnRefresh:true}});
   timeline.fromTo(reel.current,{scale:1.07,transformOrigin:'50% 0%',force3D:false},{scale:1,duration:1,ease:'none'}).fromTo(reel.current.querySelector('.reel-frame'),{borderRadius:0},{borderRadius:()=>window.innerWidth<=650?24:28,duration:1,ease:'none'},0);
  });
  return()=>media.revert();
 },[]);
 function choose(i){elapsed.current=0;setProgress(0);setSelected((i+picks.length)%picks.length)}
 useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');const change=()=>setReduced(media.matches);change();media.addEventListener('change',change);const hide=()=>setHidden(document.hidden);document.addEventListener('visibilitychange',hide);const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.2});observer.observe(reel.current);return()=>{media.removeEventListener('change',change);document.removeEventListener('visibilitychange',hide);observer.disconnect()}},[]);
 useEffect(()=>()=>slideTween.current?.kill(),[]);
 useEffect(()=>{
  if(!loaded.has(selected)||slideTween.current?.isActive())return;
  const images=layers.current.filter(Boolean);
  if(selected===shown||!loaded.has(shown)||reduced){
   gsap.set(images,{opacity:0,visibility:'hidden',xPercent:0});
   gsap.set(layers.current[selected],{opacity:1,visibility:'visible',xPercent:0});
   setShown(selected);return;
  }
  const outgoing=layers.current[shown],incoming=layers.current[selected];
  const direction=getSlideDirection(shown,selected,picks.length);
  gsap.set(images,{opacity:0,visibility:'hidden',xPercent:0});
  gsap.set(outgoing,{opacity:1,visibility:'visible',xPercent:0});
  gsap.set(incoming,{opacity:1,visibility:'visible',xPercent:direction*100});
  setMoving(true);
  slideTween.current=gsap.timeline({defaults:{duration:.8,ease:'power3.inOut'},onComplete:()=>{
   gsap.set(outgoing,{opacity:0,visibility:'hidden',xPercent:0});
   slideTween.current=null;setShown(selected);setMoving(false);
  }}).to(outgoing,{xPercent:-direction*100},0).to(incoming,{xPercent:0},0);
 },[selected,shown,loaded,reduced]);
 const stopped=inactive||paused||hover||!visible||hidden||reduced||!loaded.has(selected)||failed.has(selected);
 useEffect(()=>{if(stopped)return;let last=performance.now();const timer=setInterval(()=>{const now=performance.now();elapsed.current+=now-last;last=now;setProgress(Math.min(elapsed.current/3000,1));if(elapsed.current>=3000){elapsed.current=0;setProgress(0);setSelected(i=>(i+1)%picks.length)}},100);return()=>clearInterval(timer)},[stopped,selected]);
 function retry(){setFailed(s=>{const n=new Set(s);n.delete(selected);return n});setAttempt(a=>a+1)}
 return <section className="works cinematic-works" id="works"><div className="section-heading"><h2>Work<span>.</span></h2><button className="text-link" onClick={onMore}>More work <Plus size={18}/></button></div><div className="reel-pin" ref={pin}><div className="reel cinematic-reel" ref={reel} onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onFocusCapture={()=>setHover(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setHover(false)}} onTouchStart={e=>touch.current=e.touches[0].clientX} onTouchEnd={e=>{if(touch.current===null)return;const delta=e.changedTouches[0].clientX-touch.current;touch.current=null;if(Math.abs(delta)>45)choose(selected+(delta<0?1:-1))}}><div className="reel-frame"><button className="reel-stage" aria-label={'查看 '+current.name} aria-busy={!loaded.has(selected)} onClick={()=>{if(!moving&&loaded.has(shown))onOpen(current)}}>{picks.map((p,i)=><img ref={el=>layers.current[i]=el} key={p.id+'-'+attempt} className={'reel-layer'+(shown===i&&loaded.has(i)?' is-visible':'')} {...imageProps(p.cover,'(max-width: 1300px) 100vw, 1300px',attempt)} alt={shown===i?p.name+'设计封面':''} aria-hidden={shown!==i} width="1920" height="1080" decoding="async" onLoad={()=>{setLoaded(s=>new Set(s).add(i));setFailed(s=>{const n=new Set(s);n.delete(i);return n})}} onError={()=>{setFailed(s=>new Set(s).add(i));setLoaded(s=>{const n=new Set(s);n.delete(i);return n})}}/>)}<span className="round-plus"><Plus/></span></button>{!loaded.has(selected)&&!failed.has(selected)&&<div className="reel-loading" role="status"><span className="loading-orbit"/><span>正在加载作品</span></div>}{failed.has(selected)&&<div className="reel-failure" role="status"><span>图片加载失败</span><button onClick={retry}>重新加载</button></div>}<div className="reel-progress" aria-hidden="true"><i style={{transform:`scaleX(${progress})`}}/></div></div>
 <div className="reel-dock" role="group" aria-label="选择精选作品" onKeyDown={e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;if(e.target.dataset.index===undefined)return;e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?picks.length-1:(Number(e.target.dataset.index)+(e.key==='ArrowRight'?1:picks.length-1))%picks.length;choose(next);buttons.current[next]?.focus()}}>{picks.map((p,i)=><button ref={el=>buttons.current[i]=el} key={p.id} className="reel-thumb" data-index={i} style={{'--card-tilt':[-11,5,-7,5,-8,6][i]+'deg','--card-order':i}} aria-label={'切换至 '+p.name} aria-pressed={selected===i} onClick={()=>choose(i)}><img {...imageProps(p.cover,'160px')} alt="" width="160" height="160"/><span className="thumb-label">{p.name}</span></button>)}<button className="reel-more-card" onClick={onMore} aria-label="查看全部作品"><Plus size={20}/><span>More<br/>work</span></button></div>
 </div></div><div className="reel-caption"><div aria-live={stopped?'polite':'off'}><span>{current.category}</span><h3>{current.name}</h3></div><button className="play-toggle" onClick={()=>setPaused(!paused)} aria-label={paused?'播放轮播':'暂停轮播'} aria-pressed={paused}>{paused?<Play size={17}/>:<Pause size={17}/>}</button></div></section>
}
