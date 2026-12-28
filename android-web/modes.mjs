// Modalidades do guia fornecido pelo usuário. Painel de sorteios não é cartela.
export const MODES = [
  {balls:30,name:'Rápido',card:'3 × 3 · 9 números',columns:3},
  {balls:75,name:'Clássico',card:'5 × 5 · 24 números e centro livre',columns:5},
  {balls:80,name:'Alternativo',card:'4 × 4 · 16 números',columns:4},
  {balls:90,name:'Europeu',card:'3 × 9 · 15 números',columns:9},
  {balls:100,name:'Estendido',card:'5 × 5 · 25 números · proposta do guia',columns:5}
];
export const isMode = value => MODES.some(mode => mode.balls === value);
export const getMode = value => MODES.find(mode => mode.balls === value);
export function panelColumns(value){
  const mode=getMode(value);if(!mode)throw new RangeError('Modalidade inválida');
  const size=value/mode.columns;
  return Array.from({length:mode.columns},(_,index)=>({
    label:value===75||value===100?'BINGO'[index]:`${index*size+1}–${(index+1)*size}`,
    numbers:Array.from({length:size},(_,row)=>index*size+row+1)
  }));
}
