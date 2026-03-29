import { useEffect } from 'react';
import { useSudoku } from '../context/SudokuContext';
import GameBoard from '../components/GameBoard';
import Timer from '../components/Timer';
import '../styles/game-page.css';

function NormalGamePage() {
    const {
        gameState,
        setMode,
        newGame,
        resetGame,
        tickTimer,
    } = useSudoku();

    const visibleCount = gameState.initialBoard
        .flat()
        .filter((cell) => cell.fixed).length;

    useEffect(() => {
        if (gameState.mode !== 'normal') {
            setMode('normal');
        }
    }, [gameState.mode, setMode]);

    useEffect(() => {
        const timerId = setInterval(() => {
            tickTimer();
        }, 1000);

        return () => clearInterval(timerId);
    }, []);

    return (
        <main className="game-page">
            <section className="game-header">
                <div className="game-panel game-panel--intro">
                    <h1 className="game-title">Normal Game</h1>
                    <p className="game-subtitle">
                        Normal mode uses a standard 9×9 Sudoku board with fewer visible cells.
                    </p>
                </div>

                <div className="game-panel game-panel--stats">
                    <Timer
                        secondsElapsed={gameState.secondsElapsed}
                        status={gameState.status}
                    />

                    <div className="game-stats">
                        <div className="game-stat">
                            <span className="game-stat__label">Mode</span>
                            <span className="game-stat__value">{gameState.mode}</span>
                        </div>

                        <div className="game-stat">
                            <span className="game-stat__label">Board Size</span>
                            <span className="game-stat__value">{gameState.size} × {gameState.size}</span>
                        </div>

                        <div className="game-stat">
                            <span className="game-stat__label">Visible Cells</span>
                            <span className="game-stat__value">{visibleCount}</span>
                        </div>
                    </div>

                    {gameState.status === 'won' && (
                        <p className="game-message">
                            Congratulations! You completed the puzzle.
                        </p>
                    )}

                    <div className="game-controls">
                        <button className="game-button game-button--secondary" onClick={() => setMode('normal')}>
                            Switch to Normal Mode
                        </button>
                        <button className="game-button game-button--primary" onClick={newGame}>
                            New Game
                        </button>
                        <button className="game-button game-button--ghost" onClick={resetGame}>
                            Reset Board
                        </button>
                    </div>
                </div>
            </section>

            <div className="game-board-wrap">
                <GameBoard
                    board={gameState.board}
                    size={gameState.size}
                    selectedCell={gameState.selectedCell}
                />
            </div>
        </main>
    );
}

export default NormalGamePage;