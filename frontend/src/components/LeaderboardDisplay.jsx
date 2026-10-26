import { useEffect, useState } from "react"

import LeaderboardTable from "./LeaderboardTable"
import LeaderboardFilter from "./LeaderboardFilter";
import LeaderboardPagination from "./LeaderboardPagination";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function LeaderboardDisplay({ gamemode, currentUserName, onBack, currentUserId, howManyRounds, didAlreadyPost }) {

    const [currentRows, setCurrentRows] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchLeaderboardForGamemode = async () => {
            setLoading(true);
            try {

                const backendMode = gamemode === 'revle' ? 'DAILY' : 'FIVE_ROUNDS';
                const springPage = currentPage - 1;

                const response = await fetch(`${API_BASE_URL}/api/leaderboard?gameMode=${backendMode}&page=${springPage}&size=10`)

                if (response.ok) {
                    const data = await response.json();
                    console.log("Successful fetch.");
                    console.log(data);
                    setCurrentRows(data.content);
                    setTotalPages(data.totalPages);

                } else {
                    console.error("Fetch failed with status: ", response.status);
                }
            } catch (error) {
                console.error(error.message);
            } finally {
                setLoading(false);
            }
        };
        fetchLeaderboardForGamemode();
    }, [gamemode, currentPage])

    const getPlayersPlace = async () => {
        setLoading(true);
        try {

            const backendMode = gamemode === 'revle' ? 'DAILY' : 'FIVE_ROUNDS';

            const queryParam = currentUserId ? `entryId=${currentUserId}` : `playerName=${encodeURIComponent(currentUserName)}`;

            const response = await fetch(`${API_BASE_URL}/api/leaderboard/user-rank?gameMode=${backendMode}&${queryParam}`)

            if (response.ok) {
                const data = await response.json();
                console.log("Successful fetch. Rank: ", data);
                if (data > 0) {
                    const targetPage = Math.ceil(data / 10);
                    setCurrentPage(targetPage)
                } else {
                    setCurrentPage(1);
                }

            } else {
                console.error("Fetch failed with status: ", response.status);
            }
        } catch (error) {
            console.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    // Filter state: 'top10' | 'yourPlace'
    const [filterMode, setFilterMode] = useState('top10');

    const handleFilterChange = async (mode) => {
        console.log("Filter change clicked:", mode, "currentUserName is:", currentUserName);
        if (mode === "top10") {
            setFilterMode(mode);
            setCurrentPage(1); // Reset to first page on filter switch
        } else if (mode === "yourPlace") {
            setFilterMode(mode);
            await getPlayersPlace();
        }
    };

    return (
        <>
            <div className="gamemode-name-container">
                <span className="game-result">Leaderboard of {gamemode}</span>
            </div>
            <div className="leaderboard-container">
                <LeaderboardFilter
                    activeMode={filterMode}
                    onFilterChange={handleFilterChange}
                    currentUserName={currentUserName}
                />
                <LeaderboardTable
                    rows={currentRows}
                    currentEntryId={currentUserId}
                    currentUserName={currentUserName}
                    currentPage={currentPage}
                    howManyRounds={howManyRounds}
                />
                <LeaderboardPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPrev={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    onNext={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    onPageChange={(page) => setCurrentPage(page)}
                />
            </div>
            {!didAlreadyPost && <button className="back-to-summary" onClick={onBack}>Back to summary</button>}
        </>
    )
}

export default LeaderboardDisplay