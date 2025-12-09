const Filter = ({ searchTerm, gradeFilter, onSearchChange, onGradeFilterChange }) => {
    return (
        <div className="filter-card">
            <div className="card-header">
                <span className="card-icon">🔍</span>
                <h2>Search & Filter</h2>
            </div>

            <div className="filter-controls">
                <div className="search-box">
                    <span className="search-icon">🔎</span>
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                    {searchTerm && (
                        <button
                            className="clear-btn"
                            onClick={() => onSearchChange('')}
                        >
                            ✕
                        </button>
                    )}
                </div>

                <div className="grade-filter">
                    <span className="filter-icon">🎯</span>
                    <select
                        value={gradeFilter}
                        onChange={(e) => onGradeFilterChange(e.target.value)}
                    >
                        <option value="all">All Grades</option>
                        <option value="A">Grade A (90-100)</option>
                        <option value="B">Grade B (80-89)</option>
                        <option value="C">Grade C (70-79)</option>
                        <option value="D">Grade D (60-69)</option>
                        <option value="Fail">Fail (&lt;60)</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default Filter;
