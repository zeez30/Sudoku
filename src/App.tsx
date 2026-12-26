import { useEffect, useState } from 'react';
import { useGame } from './hooks/useGame';
import Board from './components/Board';
import NumPad from './components/NumPad';
import Controls from './components/Controls';
import GameOver from './components/GameOver';

function GridMark() {
  return <svg className="brand-mark" width="37" height="37" viewBox="0 0 37 37" fill="none" aria-hidden="true">
    <path d="M.8 10V.8H10 M27 .8h9.2V10 M36.2 27v9.2H27 M10 36.2H.8V27" stroke="currentColor" strokeWidth="1.6"/>
    {[0,1,2].flatMap(r=>[0,1,2].map(c=><rect key={r*3+c} x={7+c*8} y={7+r*8} width="5.4" height="5.4" fill={r===1&&c===1?'currentColor':'none'} stroke="currentColor" strokeOpacity={r===1&&c===1?1:.7}/>))}
  </svg>;
}
export default function App() {
  const [analyticsDisabled, setAnalyticsDisabled] = useState(() => {
    try { return localStorage.getItem('site-analytics-disabled') === '1'; }
    catch { return true; }
  });
  const [analyticsError, setAnalyticsError] = useState('');
  const toggleAnalytics = () => {
    try {
      const next = !analyticsDisabled;
      if (next) localStorage.setItem('site-analytics-disabled', '1');
      else localStorage.removeItem('site-analytics-disabled');
      setAnalyticsDisabled(next);
      setAnalyticsError('');
    } catch {
      setAnalyticsError('Could not save a preference. You can also enable Do Not Track or Global Privacy Control in your browser.');
    }
  };
  const {
    grid, selected, setSelected,
    mistakes, status, difficulty, setDifficulty,
    loading, seconds, noteMode, setNoteMode,
    newGame, placeDigit, useHint,
  } = useGame();
  const playing = status === 'playing' && !loading;
  const total = grid.flat().filter(c => c.value !== 0 && !c.isError).length;
  const coordinate = selected ? `R${selected[0]+1} : C${selected[1]+1}` : '—';
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!playing || !selected || e.altKey || e.ctrlKey || e.metaKey ||
          (e.target instanceof HTMLElement && (e.target.closest('input, select, textarea, [contenteditable="true"], [role="dialog"]')))) return;
      const n = /^[1-9]$/.test(e.key) ? Number(e.key) : null;
      if (n !== null) { e.preventDefault(); placeDigit(n); }
      if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') { e.preventDefault(); placeDigit(0); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [placeDigit, playing, selected]);
  return (
    <div className="app-shell">
      <header className="masthead">
        <div className="brand"><GridMark/><div><span className="brand-name">SUDOKU<span>.</span></span><span className="brand-subtitle">THE 9×9 LOGIC GRID</span></div></div>
        <div className="mast-meta"><span className="status-light"/><span>PLAY MODE</span><span className="mast-divider"/> <span>09 × 09</span></div>
      </header>
      <main>
        <div className="intro">
          <div className="intro-main"><p className="eyebrow"><span/>SINGLE PLAYER / LOGIC</p><h1>Find the <em>pattern.</em></h1></div>
          <p>Fill the grid. One of each number in every row, column and 3×3 box. Take your time, or challenge yourself.</p>
        </div>
        <div className="workbench">
          <Controls seconds={seconds} mistakes={mistakes} difficulty={difficulty}
            onDifficulty={d => { setDifficulty(d); newGame(d); }} onNewGame={() => newGame()} loading={loading} />
          <section className="grid-station" aria-label="Sudoku puzzle">
            <div className="grid-topline">
              <div><span className="section-kicker">09×09 / PLAYFIELD</span><h2>Logic grid</h2></div>
              <div className="coordinate"><span>SELECTED CELL</span><strong>{coordinate}</strong></div>
            </div>
            <div className="board-instrument">
              <div className="col-axis" aria-hidden="true">{Array.from({length:9},(_,i)=><span key={i}>{i+1}</span>)}</div>
              <div className="row-axis" aria-hidden="true">{Array.from({length:9},(_,i)=><span key={i}>{i+1}</span>)}</div>
              <div className="board-wrap">
                {loading || !grid.length ? (
                  <div className="waiting-grid">
                    <div className="ghost-grid" aria-hidden="true">{Array.from({length:81},(_,i)=><i key={i} className={`${i%9===2||i%9===5?' major-right':''} ${Math.floor(i/9)===2||Math.floor(i/9)===5?' major-bottom':''}`}/>)}</div>
                    <div className="ready-overlay"><span className="ready-mark">[ 09 ]</span><h2>{loading?'Generating puzzle…':'Ready to play?'}</h2>{!loading&&<p>Select your difficulty and begin a fresh grid.</p>}
                      {!loading&&<button className="action-primary" onClick={()=>newGame()}>Start game <span aria-hidden="true">→</span></button>}</div>
                  </div>
                ) : <Board grid={grid} selected={selected} onSelect={(r,c)=>setSelected([r,c])}/>}
                <GameOver status={status} seconds={seconds} difficulty={difficulty} onNewGame={()=>newGame()}/>
              </div>
            </div>
            <div className="progress-row"><div><span>GRID COMPLETION</span><strong>{total} / 81</strong></div><div className="progress-track" role="progressbar" aria-label="Cells completed" aria-valuemin={0} aria-valuemax={81} aria-valuenow={total}><i style={{width:`${total/81*100}%`}}/></div></div>
            <div className="grid-legend" aria-label="Cell colour guide"><span><i className="legend-given"/>Given</span><span><i className="legend-entry"/>Your entry</span><span><i className="legend-error"/>Mistake</span></div>
          </section>
          <NumPad onDigit={placeDigit} noteMode={noteMode} onToggleNotes={()=>setNoteMode(n=>!n)} onHint={useHint} disabled={!playing}/>
        </div>
      </main>
      <footer className="footer">
        <div><span className="footer-mark">[ 9 ]</span><strong>Made for the love of logic.</strong><span className="footer-tech">PYTHON / DANCING LINKS / REACT</span></div>
        <details className="privacy-panel">
          <summary>Privacy</summary>
          <p>This site uses <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics</a> to count aggregate visits and page views, with general location and device information. It does not use cookies or track puzzle entries, scores or individual visitors across websites. Vercel hosts the site and processes technical request data. Fonts are hosted with the site. For privacy enquiries, email <a href="mailto:syeda@zaidi.dev">syeda@zaidi.dev</a>.</p>
          <p>Browser Do Not Track and Global Privacy Control are honoured. You can also opt out of counting future visits from this browser; a necessary local storage preference remembers your decision.</p>
          <button type="button" className="privacy-opt" onClick={toggleAnalytics} aria-pressed={analyticsDisabled}>{analyticsDisabled?'Allow aggregate analytics on future visits':'Opt out of visitor analytics'}</button>
          {analyticsDisabled&&<p role="status">Visitor analytics are opted out on this browser.</p>}
          {analyticsError&&<p role="status">{analyticsError}</p>}
        </details>
      </footer>
    </div>
  );
}
