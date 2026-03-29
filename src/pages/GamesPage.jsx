import { Link } from 'react-router-dom';
import '../styles/games.css';

function GamesPage() {
    return (
        <main className="games-page">
            <section className="games-hero">
                <h1 className="games-title">Selection</h1>
                <p className="games-subtitle">
                    Choose a Sudoku puzzle from the mock selection list below.
                </p>
            </section>

            <section className="games-grid">
                <article className="mode-card">
                    <div className="mode-card__tag">6×6</div>
                    <h2>Warm-Up</h2>
                    <p className="mode-card__author">by Alice</p>
                    <p>
                        A smaller board with half of the cells prefilled. This mock puzzle links to Easy mode.
                    </p>

                    <ul className="mode-card__list">
                        <li>Easy mode</li>
                        <li>6×6 board</li>
                        <li>18 visible cells</li>
                    </ul>

                    <Link className="mode-card__button" to="/games/easy">
                        Open Easy Puzzle
                    </Link>
                </article>

                <article className="mode-card">
                    <div className="mode-card__tag">9×9</div>
                    <h2>Classic Challenge</h2>
                    <p className="mode-card__author">by Bob</p>
                    <p>
                        A standard Sudoku board with fewer prefilled cells. This mock puzzle links to Normal mode.
                    </p>

                    <ul className="mode-card__list">
                        <li>Normal mode</li>
                        <li>9×9 board</li>
                        <li>28–30 visible cells</li>
                    </ul>

                    <Link className="mode-card__button" to="/games/normal">
                        Open Normal Puzzle
                    </Link>
                </article>
            </section>
        </main>
    );
}

export default GamesPage;