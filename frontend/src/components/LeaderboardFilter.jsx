
function LeaderboardFilter({ activeMode, onFilterChange, currentUserName }) {
    const isNameEmpty = !currentUserName || currentUserName.trim() === "";

    return (
        <div className="filter-group">
            <button
                className={activeMode === 'top10' ? 'active' : ''}
                onClick={() => onFilterChange('top10')}
            >
                Show Top 10
            </button>
            <button
                className={activeMode === 'yourPlace' ? 'active' : ''}
                onClick={() => onFilterChange('yourPlace')}
                disabled={isNameEmpty}
                title={isNameEmpty ? "Enter a name first to see your place" : ""}
            >
                Show Your Place
            </button>
        </div>
    )
}

export default LeaderboardFilter