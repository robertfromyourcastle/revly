
function LeaderboardTable({ rows, currentEntryId, currentUserName, currentPage, howManyRounds }) {
    return (
        <table className="leaderboard-table">
            <thead>
                <tr>
                    <th>Rank</th>
                    <th>Name</th>
                    <th>Score</th>
                    <th>Played At</th>
                </tr>
            </thead>
            <tbody>
                {rows.length > 0 ? (
                    rows.map((row, index) => {
                        const isHighlighted = currentEntryId ? row.id === currentEntryId : row.playerName === currentUserName

                        return (
                            <tr
                                key={row.id}
                                className={isHighlighted ? 'highlight-user' : ''}
                            >
                                <td>{((currentPage - 1) * 10) + index + 1}</td>
                                <td title={row.playerName}>{row.playerName}</td>
                                <td>{howManyRounds}/{row.score}</td>
                                <td>{new Date(row.playedAt).toLocaleDateString()}</td>
                            </tr>
                        )
                    })
                ) : (
                    <tr>
                        <td colSpan={4}>No leaderboard records found.</td>
                    </tr>
                )}
            </tbody>
        </table>
    )
}

export default LeaderboardTable