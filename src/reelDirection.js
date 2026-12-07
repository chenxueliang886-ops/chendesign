export function getSlideDirection(from,to,count){
 if(to===(from+1)%count)return 1;
 if(to===(from+count-1)%count)return -1;
 return to>from?1:-1;
}
