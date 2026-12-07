import {assetUrl} from './assetUrl';
export const musicTrack={title:'Clear Air',artist:'Kevin MacLeod',url:'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100626',src:assetUrl('/audio/clear-air.mp3'),licenseUrl:'https://creativecommons.org/licenses/by/4.0/'};
// Local background music, played after a visitor clicks the music button.
export function createMusicPlayer(src,{onState,onError}){
 const audio=new Audio(src);audio.loop=true;audio.volume=.08;audio.preload='metadata';
 let disposed=false;
 const playing=()=>{if(!disposed)onState(true)};
 const paused=()=>{if(!disposed)onState(false)};
 const failed=()=>{if(!disposed){onState(false);onError('音乐加载失败，请稍后点击重试。')}};
 audio.addEventListener('playing',playing);audio.addEventListener('pause',paused);audio.addEventListener('error',failed);
 return {
  async play(){if(disposed)return;try{await audio.play();if(disposed)audio.pause()}catch(error){if(!disposed){onState(false);onError(error.name==='NotAllowedError'?'请再次点击音乐按钮开始播放。':'音频无法播放，请检查文件格式。')}throw error}},
  pause(){audio.pause()},
  dispose(){disposed=true;audio.removeEventListener('playing',playing);audio.removeEventListener('pause',paused);audio.removeEventListener('error',failed);audio.pause();audio.removeAttribute('src');audio.load()}
 };
}
