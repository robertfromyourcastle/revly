
function LeaderboardPagination({ currentPage, totalPages, onPrev, onNext, onPageChange }) {

    const getPageNumbers = () => {
        if (totalPages <= 3) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }

        let start = currentPage - 1;
        let end = currentPage + 1;

        if (currentPage === 1) {
            start = 1;
            end = 3;
        } else if (currentPage === totalPages) {
            start = totalPages - 2;
            end = totalPages;
        }

        const pages = [];
        for (let i = start; i <= end; i++) {
            pages.push(i);
        }
        return pages;
    };

    return (
        <div className="pagination">
            <button onClick={onPrev} disabled={currentPage === 1} className="prev-btn">
                Prev
            </button>
            <div className="page-numbers">
                {getPageNumbers().map((pageNum) => (
                    <button
                        key={pageNum}
                        className={`page-number-btn ${pageNum === currentPage ? 'active' : ''}`}
                        onClick={() => onPageChange(pageNum)}
                    >
                        {pageNum}
                    </button>
                ))}
            </div>
            <button onClick={onNext} disabled={currentPage >= totalPages} className="next-btn" >
                Next
            </button>
        </div>
    )
}

export default LeaderboardPagination