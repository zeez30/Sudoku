import { useEffect, useState } from 'react';
import { useGame } from './hooks/useGame';
import Board from './components/Board';
import NumPad from './components/NumPad';
import Controls from './components/Controls';
import GameOver from './components/GameOver';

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

  // handle keyboard digit input
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = parseInt(e.key);
      if (n >= 1 && n <= 9) placeDigit(n);
      if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') placeDigit(0);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [placeDigit]);

  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center px-4 py-6 sm:py-8 gap-4 sm:gap-5">

      {/* title */}
      <h1 className="font-mono font-bold text-3xl text-primary">Sudoku</h1>

      {/* controls bar */}
      <Controls
        seconds={seconds}
        mistakes={mistakes}
        difficulty={difficulty}
        onDifficulty={d => { setDifficulty(d); newGame(d); }}
        onNewGame={() => newGame()}
        loading={loading}
      />

      {/* board + overlay wrapper */}
      <div className="relative">
        {loading ? (
          <div className="flex items-center justify-center rounded-lg bg-surface border border-line"
               style={{ width: 'min(94vw, 450px)', height: 'min(94vw, 450px)' }}>
            <span className="font-mono text-sm text-accent">Generating puzzle...</span>
          </div>
        ) : (
          <Board grid={grid} selected={selected} onSelect={(r, c) => setSelected([r, c])} />
        )}
        <GameOver status={status} seconds={seconds} difficulty={difficulty} onNewGame={() => newGame()} />
      </div>

      {/* number pad */}
      <NumPad
        onDigit={placeDigit}
        noteMode={noteMode}
        onToggleNotes={() => setNoteMode(n => !n)}
        onHint={useHint}
      />

      {/* start prompt if idle */}
      {status === 'idle' && !loading && (
        <button
          onClick={() => newGame()}
          className="font-mono text-sm px-6 py-3 rounded
            bg-line text-primary border border-line
            hover:bg-accent hover:border-accent
            active:scale-95 transition-all"
        >
          Start game
        </button>
      )}
      <details className="w-full max-w-md text-xs text-primary mt-2">
        <summary className="cursor-pointer text-center">Privacy</summary>
        <p className="mt-2 leading-relaxed">This site uses <a className="underline" href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics</a> to count aggregate visits and page views, with general location and device information. It does not use cookies or track puzzle entries, scores or individual visitors across websites. Vercel hosts the site and processes technical request data. The site also loads fonts from Google Fonts. For privacy enquiries, email <a className="underline" href="mailto:syeda@zaidi.dev">syeda@zaidi.dev</a>.</p>
        <p>Browser Do Not Track and Global Privacy Control are honoured. You can also opt out of counting future visits from this browser; a necessary local storage preference remembers your decision.</p>
      <button type="button" onClick={toggleAnalytics} aria-pressed={analyticsDisabled} style={{ textDecoration: 'underline', cursor: 'pointer' }}>{analyticsDisabled ? 'Allow aggregate analytics on future visits' : 'Opt out of visitor analytics'}</button>
      {analyticsDisabled && <p role="status">Visitor analytics are opted out on this browser.</p>}
      {analyticsError && <p role="status">{analyticsError}</p>}
      </details>
    </div>
  );
}
