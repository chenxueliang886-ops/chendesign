import React,{useEffect,useRef,useState} from 'react';
// Local CSS artwork inspired by the reference's softly floating chromatic prism shards.
const shards=Array.from({length:64},(_,i)=>({
 x:(i*61.803398875)%100,y:(i*37.271+13)%100,
 size:12+(i*17)%35,tilt:-22+(i*13)%40,
 duration:18+(i*7)%24,delay:-(i*3.13)%35,opacity:.18+(i%5)*.075
}));
export default function PrismBackground(){
 const root=useRef(null);const [running,setRunning]=useState(false);
 useEffect(()=>{const hero=root.current.parentElement;let visible=false;const update=()=>setRunning(visible&&!document.hidden);const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()});observer.observe(hero);document.addEventListener('visibilitychange',update);
 const move=e=>{root.current?.style.setProperty('--prism-x',`${(e.clientX/window.innerWidth-.5)*16}px`);root.current?.style.setProperty('--prism-y',`${(e.clientY/window.innerHeight-.5)*10}px`)};
 const reset=()=>{root.current?.style.setProperty('--prism-x','0px');root.current?.style.setProperty('--prism-y','0px')};
 hero.addEventListener('pointermove',move,{passive:true});hero.addEventListener('pointerleave',reset);
 return()=>{observer.disconnect();document.removeEventListener('visibilitychange',update);hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',reset)};
 },[]);
 return <div className={'prism-background'+(running?' is-running':'')} aria-hidden="true" ref={root}>{shards.map((s,i)=><i key={i} className="prism-shard" style={{left:s.x+'%',top:s.y+'%','--static-x':s.x+'%','--shard-size':s.size+'px','--shard-tilt':s.tilt+'deg','--shard-duration':s.duration+'s','--shard-delay':s.delay+'s','--shard-opacity':s.opacity}}/>)}</div>;
}
