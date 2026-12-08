import React from 'react';
import {imageProps} from './imageProps';
import './HeroPortrait.css';

export default function HeroPortrait(){
 return <div className="portrait-scene hero-portrait">
  <svg className="hero-portrait-orbit" viewBox="0 0 600 900" fill="none" aria-hidden="true" focusable="false">
   <defs><linearGradient id="portrait-orbit-light"><stop stopColor="#c7ed91" stopOpacity="0"/><stop offset=".4" stopColor="#dfffaa"/><stop offset=".85" stopColor="#ecffcf"/><stop offset="1" stopColor="#c7ed91" stopOpacity="0"/></linearGradient></defs>
   <path d="M-25 510 C65 393 550 380 555 255 C557 225 527 214 510 214" stroke="url(#portrait-orbit-light)" strokeWidth="2"/>
   <path d="M24 506 C135 375 482 390 613 503" stroke="url(#portrait-orbit-light)" strokeWidth="1.5" opacity=".65"/>
   <path d="M510 174 C512 210 514 212 550 214 C514 216 512 218 510 254 C508 218 506 216 470 214 C506 212 508 210 510 174Z" fill="#e6ffb0"/>
  </svg>
  <img className="hero-person-full" {...imageProps('/hero-person-full.png','(max-width: 650px) 380px, 480px')} alt="陈学亮全身人物形象，站在青柠色发光展台上" fetchPriority="high" decoding="async"/>
 </div>;
}
