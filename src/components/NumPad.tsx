interface Props{onDigit:(n:number)=>void;noteMode:boolean;onToggleNotes:()=>void;onHint:()=>void;disabled:boolean}
export default function NumPad({onDigit,noteMode,onToggleNotes,onHint,disabled}:Props){
  return <aside className="input-panel" aria-label="Number input">
    <div className="panel-title"><span>02 / INPUT</span><span className="micro-decoration">◆</span><h2>Number pad</h2></div>
    <div className="mode-line"><span className={noteMode?'note-indicator active':'note-indicator'}/><span>{noteMode?'Notes active':'Entry mode'}</span></div>
    <div className="number-keys">
      {[1,2,3,4,5,6,7,8,9].map(n=><button type="button" key={n} onClick={()=>onDigit(n)} disabled={disabled} aria-label={`Enter ${n}`}>{n}</button>)}
    </div>
    <div className="input-actions">
      <button type="button" disabled={disabled} onClick={onToggleNotes} aria-pressed={noteMode} className={noteMode?'active':''}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 18 3.7-1 11-11-3.7-3.7-11 11L5 18zM13 5l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg><span>Notes</span><span className="action-detail">Pencil marks</span></button>
      <button type="button" disabled={disabled} onClick={()=>onDigit(0)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m4 14 9-9 7 7-7 7H9l-5-5zM10 19l-4-4M12 19h8" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg><span>Erase</span><span className="action-detail">Clear cell</span></button>
      <button type="button" disabled={disabled} onClick={onHint}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2v3M12 19v3M2 12h3M19 12h3M7 7l-2-2m12 12 2 2M7 17l-2 2M17 7l2-2" stroke="currentColor" strokeWidth="1.6"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6"/></svg><span>Hint</span><span className="action-detail">Reveal digit</span></button>
    </div>
    <div className="keyboard-guide"><span>KEYBOARD</span><p><kbd>↑ ↓ ← →</kbd> Navigate<br/><kbd>1–9</kbd> Enter digit<br/><kbd>Del</kbd> Erase</p></div>
  </aside>
}
