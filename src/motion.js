import {useLayoutEffect} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export function usePortfolioMotion(){useLayoutEffect(()=>{
 const media=gsap.matchMedia();
 media.add('(prefers-reduced-motion: no-preference)',()=>{
  gsap.from('.hero-copy > *',{y:35,opacity:0,duration:1.1,stagger:.15,delay:.8,ease:'power3.out'});
  gsap.from('.portrait-scene',{y:70,rotation:8,opacity:0,duration:1.4,delay:1,ease:'power3.out'});
  gsap.fromTo('.story-text b',{color:'#34413a'},{color:'#f0f3e8',stagger:.07,ease:'none',scrollTrigger:{trigger:'.story-text',start:'top 78%',end:'bottom 38%',scrub:1}});
  for(const selector of ['.practice','.selected-heading','.project','.lab-heading','.journey-copy','.contact h2'])gsap.utils.toArray(selector).forEach(el=>gsap.from(el,{y:50,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 93%',once:true}}));
  gsap.to('.contact-star',{rotation:100,ease:'none',scrollTrigger:{trigger:'.contact',start:'top bottom',end:'bottom top',scrub:1.5}});
 });
 const refresh=()=>ScrollTrigger.refresh();document.fonts?.ready.then(refresh);window.addEventListener('load',refresh);
 return()=>{media.revert();window.removeEventListener('load',refresh)};
},[])}
