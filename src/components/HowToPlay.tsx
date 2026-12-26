import { useEffect, useRef, useState } from 'react';
export default function HowToPlay(){
 const [open,setOpen]=useState(false);
 const trigger=useRef<HTMLButtonElement>(null),dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{
  if(open){dialog.current?.showModal();}else{dialog.current?.close();}
 },[open]);
 return <>
  <button className="rules-button" type="button" ref={trigger} onClick={()=>setOpen(true)} aria-haspopup="dialog"><span className="question-icon">?</span> How to play <span aria-hidden="true">→</span></button>
  <dialog className="rules-dialog" ref={dialog} aria-labelledby="rules-title" onCancel={()=>setOpen(false)} onClose={()=>{setOpen(false);trigger.current?.focus()}} onClick={e=>{if(e.target===e.currentTarget)setOpen(false)}}>
   <div className="rules-content" role="dialog"><span className="section-kicker">INSTRUCTION / 01</span><h2 id="rules-title">How to play</h2>
    <ol><li>Select a cell, then tap a number (or press 1–9 on a keyboard) to fill it in.</li><li>Every row, column and 3×3 box must contain the digits 1–9 exactly once.</li><li><strong>Notes</strong> pencils in candidate numbers instead of filling the cell.</li><li><strong>Hint</strong> reveals the correct number for the selected cell.</li><li>Three mistakes ends the game. Easy mode has no timer.</li></ol>
    <button className="action-primary" type="button" onClick={()=>setOpen(false)}>Got it <span aria-hidden="true">→</span></button>
   </div>
  </dialog>
 </>
}
