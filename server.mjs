import http from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {generateCard} from './engine.mjs';

const root=process.cwd();
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json'};
const rooms=new Map();
const clients=new Map();
const randomId=()=>Math.random().toString(36).slice(2,10);
const code=()=>String(Math.floor(100000+Math.random()*900000));
const send=(res,status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data));};
const body=req=>new Promise(resolve=>{let text='';req.on('data',chunk=>text+=chunk);req.on('end',()=>{try{resolve(text?JSON.parse(text):{});}catch{resolve(null);}});});
const state=(room)=>({code:room.code,mode:room.mode,pattern:room.pattern,drawn:[...room.drawn],players:room.players.map(p=>({id:p.id,name:p.name,card:p.card}))});
function broadcast(room){for(const [res,id] of clients){if(id.room!==room.code)continue;res.write(`data: ${JSON.stringify(state(room))}\n\n`);}}

const server=http.createServer(async(req,res)=>{
  const url=new URL(req.url,'http://localhost');
  if(url.pathname==='/'||!url.pathname.startsWith('/api/')){
    const pathname=decodeURIComponent(url.pathname);
    const target=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
    if(!target.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
    try{const data=await readFile(target);res.writeHead(200,{'Content-Type':types[path.extname(target)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(data);}catch{res.writeHead(404);res.end('Nao encontrado');}
    return;
  }
  const parts=url.pathname.split('/').filter(Boolean);
  if(req.method==='POST'&&parts[0]==='api'&&parts[1]==='rooms'&&parts.length===2){
    const input=await body(req);if(!input||!Number.isInteger(input.mode)){send(res,400,{error:'Modalidade invalida'});return;}
    let roomCode=code();while(rooms.has(roomCode))roomCode=code();
    const hostId=randomId();const room={code:roomCode,mode:input.mode,pattern:input.pattern||'full',drawn:[],players:[{id:hostId,name:input.name||'Organizador',card:generateCard(input.mode)}]};
    rooms.set(roomCode,room);send(res,201,{roomCode,playerId:hostId,card:room.players[0].card});
    return;
  }
  if(req.method==='POST'&&parts[0]==='api'&&parts[1]==='rooms'&&parts[3]==='join'){
    const input=await body(req);const room=rooms.get(parts[2]);if(!room||!input){send(res,404,{error:'Sala nao encontrada'});return;}
    const player={id:randomId(),name:String(input.name||'Participante').slice(0,30),card:generateCard(room.mode)};room.players.push(player);broadcast(room);send(res,201,{playerId:player.id,card:player.card});
    return;
  }
  if(req.method==='POST'&&parts[0]==='api'&&parts[1]==='rooms'&&parts[3]==='draw'){
    const input=await body(req);const room=rooms.get(parts[2]);if(!room||input?.playerId!==room.players[0]?.id){send(res,403,{error:'Somente o organizador pode sortear'});return;}
    const remaining=Array.from({length:room.mode},(_,i)=>i+1).filter(n=>!room.drawn.includes(n));
    if(!remaining.length){send(res,409,{error:'Todos os numeros foram sorteados'});return;}
    const number=remaining[Math.floor(Math.random()*remaining.length)];room.drawn.push(number);broadcast(room);send(res,200,{number,state:state(room)});return;
  }
  if(req.method==='GET'&&parts[0]==='api'&&parts[1]==='rooms'&&parts[3]==='events'){
    const room=rooms.get(parts[2]);if(!room){res.writeHead(404);res.end();return;}res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache','Connection':'keep-alive'});res.write(`data: ${JSON.stringify(state(room))}\n\n`);const key=randomId();clients.set(res,{room:room.code,key});req.on('close',()=>clients.delete(res));return;
  }
  send(res,404,{error:'Rota nao encontrada'});
});
const port=Number(process.env.PORT)||5173;
server.listen(port,'0.0.0.0',()=>console.log(`BINGO POWER Wi-Fi: http://0.0.0.0:${port}`));
