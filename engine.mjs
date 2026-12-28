import {isMode} from './modes.mjs';
export function letterFor(number,mode){return mode===75||mode===100?'BINGO'[Math.floor((number-1)/(mode/5))]:'';}
export function drawNumber(mode,drawn,random=Math.random){const used=new Set(drawn);const remaining=Array.from({length:mode},(_,i)=>i+1).filter(n=>!used.has(n));return remaining.length?remaining[Math.floor(random()*remaining.length)]:null;}
export function validGame(game){return game && isMode(game.mode) && Array.isArray(game.drawn) && game.drawn.every(n=>Number.isInteger(n)&&n>=1&&n<=game.mode)&&new Set(game.drawn).size===game.drawn.length;}
