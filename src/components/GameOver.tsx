import type { GameStatus,Difficulty } from '../types';
interface Props {status:GameStatus;seconds:number;difficulty:Difficulty;onNewGame:()=>void}
const fmt=(s:number)=>`${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;
export default function GameOver({status,seconds,difficulty,onNewGame}:Props){
  if(status!=='won'&&status!=='lost')return null;
  const won=status==='won';
  return <div className="result-overlay" role="status">
    <div className="ready-overlay"><span className={won?'ready-mark':'ready-mark error'}>{won?'[ ✓ ]':'[ ! ]'}</span><h2>{won?'Puzzle solved':'Game over'}</h2><p>{won?(difficulty==='easy'?'Nice work!':`Completed in ${fmt(seconds)}`):'Too many mistakes'}</p><button type="button" className="action-primary" onClick={onNewGame}>Play again <span aria-hidden="true">↻</span></button></div>
  </div>
}
