import { useRef } from 'react';
import type { Cell } from '../types';

interface Props {grid:Cell[][];selected:[number,number]|null;onSelect:(r:number,c:number)=>void}
function related(r:number,c:number,sel:[number,number]):boolean{
  const [sr,sc]=sel;
  return r===sr||c===sc||(Math.floor(r/3)===Math.floor(sr/3)&&Math.floor(c/3)===Math.floor(sc/3));
}
export default function Board({grid,selected,onSelect}:Props){
  const boardRef=useRef<HTMLDivElement>(null);
  if(!grid.length)return null;
  return <div className="board" ref={boardRef} role="group" aria-label="9 by 9 Sudoku board">
    {grid.map((row,r)=>row.map((cell,c)=>{
      const isSelected=selected?.[0]===r&&selected?.[1]===c;
      const isRelated=selected?related(r,c,selected):false;
      const sameValue=selected&&cell.value!==0&&cell.value===grid[selected[0]][selected[1]].value;
      const className=['cell',isSelected?'selected':sameValue?'same-value':isRelated?'related':'',cell.isGiven?'given':'entry',cell.isError?'error':'',(c===2||c===5)?'major-right':'',(r===2||r===5)?'major-bottom':''].filter(Boolean).join(' ');
      const label=`Row ${r+1}, column ${c+1}, ${cell.value?String(cell.value):'empty'}${cell.isGiven?', given':''}${cell.isError?', mistake':''}${cell.notes.length?', notes '+cell.notes.join(', '):''}`;
      return <button type="button" key={`${r}-${c}`} data-cell={r*9+c} className={className} aria-label={label} aria-pressed={isSelected} tabIndex={isSelected||(!selected&&r===0&&c===0)?0:-1}
        onClick={()=>onSelect(r,c)}
        onKeyDown={e=>{
          const steps:Record<string,[number,number]>={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]};
          if(!steps[e.key])return;
          e.preventDefault();const [dr,dc]=steps[e.key];const nr=(r+dr+9)%9,nc=(c+dc+9)%9;
          onSelect(nr,nc);boardRef.current?.querySelector<HTMLButtonElement>(`[data-cell="${nr*9+nc}"]`)?.focus();
        }}>
        {cell.value!==0?<span className="cell-value">{cell.value}</span>:cell.notes.length>0?<span className="pencil-grid" aria-hidden="true">{[1,2,3,4,5,6,7,8,9].map(n=><span key={n}>{cell.notes.includes(n)?n:''}</span>)}</span>:null}
      </button>
    }))}
  </div>
}
