import React from 'react';

// Draw the brand mark instead of relying on platform-specific emoji fonts.
export default function BrandStar(){
 return <svg className="brand-star" viewBox="0 0 100 100" aria-hidden="true" focusable="false" fill="currentColor">{[0,45,90,135].map(angle=><rect key={angle} x="44" y="4" width="12" height="92" transform={`rotate(${angle} 50 50)`}/>)}</svg>;
}
