import '../styles/scores.css';

const mockScores = [
    { rank: 1, player: 'Alice', completed: 6657, mode: 'Normal', time: '03:30' },
    { rank: 2, player: 'Bob', completed: 35, mode: 'Easy', time: '02:15' },
    { rank: 3, player: 'Cat', completed: 30, mode: 'Normal', time: '04:00' },
    { rank: 4, player: 'David', completed: 24, mode: 'Easy', time: '02:40' },
    { rank: 5, player: 'Ellen', completed: 8, mode: 'Normal', time: '04:55' },
];

function ScoresPage() {
    return (
        <main className="scores-page">
            <section className="scores-hero">
                <h1 className="scores-title">Scores</h1>
                <p className="scores-subtitle">
                    This page has mock score information, including usernames and the number of Sudoku puzzles they have completed.
                </p>
            </section>

            <section className="scores-table-card">
                <table className="scores-table">
                    <thead>
                    <tr>
                        <th>Rank</th>
                        <th>Player</th>
                        <th>Sudokus Completed</th>
                        <th>Mode</th>
                        <th>Best Time</th>
                    </tr>
                    </thead>
                    <tbody>
                    {mockScores.map((score) => (
                        <tr key={score.rank}>
                            <td>{score.rank}</td>
                            <td>{score.player}</td>
                            <td>{score.completed}</td>
                            <td>{score.mode}</td>
                            <td>{score.time}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </section>
        </main>
    );
}

export default ScoresPage;