import {PATTERNS,LEGIT} from './patterns.js';
export function scoreMessage(text=''){
 let score=0;const reasons=[];
 for(const p of [...PATTERNS,...LEGIT]) if(p.re.test(text)){score+=p.w;reasons.push(p.reason)}
 score=Math.max(0,Math.min(100,score));
 const level=score>=60?'high':score>=30?'medium':'low';
 return {score,level,reasons};
}
