import type { Difficulty } from '../types';
import { DIFFICULTIES, MAX_MISTAKES } from '../types';
import HowToPlay from './HowToPlay';
interface Props { seconds:number;mistakes:number;difficulty:Difficulty;onDifficulty:(d:Difficulty)=>void;onNewGame:()=>void;loading:boolean }
const fmt=(s:number)=>`${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;
export default function Controls({seconds,mistakes,difficulty,onDifficulty,onNewGame,loading}:Props){
  return <aside className="session-panel" aria-label="Game session">
    <div className="panel-title"><span>01 / SESSION</span><span className="micro-decoration">◆</span><h2>Game setup</h2></div>
    <div className="session-field difficulty-field"><label htmlFor="difficulty">Difficulty</label>
      <select id="difficulty" value={difficulty} disabled={loading} onChange={e=>onDifficulty(e.target.value as Difficulty)}>
        {DIFFICULTIES.map(d=><option key={d} value={d}>{d[0].toUpperCase()+d.slice(1)}</option>)}
      </select>
    </div>
    <div className="readouts">
      <div className="session-field"><span className="label">Time</span><strong className="time-readout">{difficulty==='easy'?'Untimed':fmt(seconds)}</strong><span className="field-detail">{difficulty==='easy'?'Play at your pace':'Time elapsed'}</span></div>
      <div className="session-field"><span className="label">Mistakes</span><div className="mistake-readout"><strong>{mistakes}<span>/{MAX_MISTAKES}</span></strong><div className="mistake-lights" aria-hidden="true">{Array.from({length:MAX_MISTAKES},(_,i)=><i key={i} className={i<mistakes?'used':''}/>)}</div></div><span className="field-detail">3 mistakes ends the game</span></div>
    </div>
    <button type="button" className="action-primary" onClick={onNewGame} disabled={loading}><span>{loading?'Generating…':'New game'}</span><span aria-hidden="true">↻</span></button>
    <HowToPlay/>
  </aside>
}
