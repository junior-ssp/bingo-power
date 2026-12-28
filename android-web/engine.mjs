import {isMode} from './modes.mjs';
export function letterFor(number,mode){return mode===75||mode===100?'BINGO'[Math.floor((number-1)/(mode/5))]:'';}
export function drawNumber(mode,drawn,random=Math.random){const used=new Set(drawn);const remaining=Array.from({length:mode},(_,i)=>i+1).filter(n=>!used.has(n));return remaining.length?remaining[Math.floor(random()*remaining.length)]:null;}
export function validGame(game){return game && isMode(game.mode) && Array.isArray(game.drawn) && game.drawn.every(n=>Number.isInteger(n)&&n>=1&&n<=game.mode)&&new Set(game.drawn).size===game.drawn.length;}

export function generateCard(mode,random=Math.random){
  const take=(count,max)=>{const pool=Array.from({length:max},(_,i)=>i+1);const out=[];while(out.length<count){out.push(...pool.splice(Math.floor(random()*pool.length),1));}return out;};
  if(mode===30)return take(9,30);
  if(mode===75){const out=[];for(let r=0;r<5;r++){for(let c=0;c<5;c++){if(r===2&&c===2){out.push(null);continue;}const start=c*15+1;const pool=Array.from({length:15},(_,i)=>start+i).filter(n=>!out.includes(n));out.push(pool[Math.floor(random()*pool.length)]);} }return out;}
  if(mode===80)return take(16,80);
  if(mode===90){const card=Array(27).fill(null);const used=new Set();for(let r=0;r<3;r++){const cols=take(5,9).sort((a,b)=>a-b);for(let c=1;c<=9;c++){if(!cols.includes(c))continue;const numbers=Array.from({length:10},(_,i)=>(c-1)*10+i+1).filter(n=>!used.has(n));const n=numbers[Math.floor(random()*numbers.length)];used.add(n);card[r*9+(c-1)]=n;}}return card;}
  return take(25,100);
}

export function isWinner(card,drawn,mode,pattern='full'){
  const called=new Set(drawn);
  if(mode===90){
    const rows=[0,1,2].map(r=>card.slice(r*9,r*9+9).filter(n=>n!==null));
    const complete=rows.map(row=>row.every(n=>called.has(n)));
    if(pattern==='single-line')return complete.some(Boolean);
    if(pattern==='two-lines')return complete.filter(Boolean).length>=2;
    return rows.every(row=>row.every(n=>called.has(n)));
  }
  if(mode===75){
    const grid=card.map(n=>n===null||called.has(n));
    const size=5;
    for(let r=0;r<size;r++)if(Array.from({length:size},(_,c)=>grid[r*size+c]).every(Boolean))return true;
    for(let c=0;c<size;c++)if(Array.from({length:size},(_,r)=>grid[r*size+c]).every(Boolean))return true;
    if(pattern==='diagonal'||pattern==='full')if(Array.from({length:size},(_,i)=>grid[i*size+i]).every(Boolean)||Array.from({length:size},(_,i)=>grid[i*size+(size-1-i)]).every(Boolean))return true;
  }
  if(pattern==='line'&&[30,80,100].includes(mode)){const size=Math.sqrt(card.length);for(let r=0;r<size;r++)if(Array.from({length:size},(_,c)=>card[r*size+c]).every(n=>n===null||called.has(n)))return true;for(let c=0;c<size;c++)if(Array.from({length:size},(_,r)=>card[r*size+c]).every(n=>n===null||called.has(n)))return true;}
  return card.every(n=>n===null||called.has(n));
}
