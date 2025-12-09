const Summary = ({ students }) => {
    // Calculate statistics using reduce(), Math.max(), Math.min()
    const totalStudents = students.length;

    // Extract marks array using map()
    const marksArray = students.map(student => student.marks);

    // Calculate highest marks using Math.max() with spread operator
    const highestMarks = totalStudents > 0 ? Math.max(...marksArray) : 0;

    // Calculate lowest marks using Math.min() with spread operator
    const lowestMarks = totalStudents > 0 ? Math.min(...marksArray) : 0;

    // Calculate class average using reduce()
    const totalMarks = students.reduce((acc, student) => acc + student.marks, 0);
    const classAverage = totalStudents > 0 ? (totalMarks / totalStudents).toFixed(2) : 0;

    // Find top performer using find()
    const topPerformer = students.find(student => student.marks === highestMarks);

    // Grade distribution using reduce()
    const gradeDistribution = students.reduce((acc, student) => {
        let grade;
        if (student.marks >= 90) grade = 'A';
        else if (student.marks >= 80) grade = 'B';
        else if (student.marks >= 70) grade = 'C';
        else if (student.marks >= 60) grade = 'D';
        else grade = 'Fail';

        acc[grade] = (acc[grade] || 0) + 1;
        return acc;
    }, {});

    const stats = [
        {
            icon: '👥',
            label: 'Total Students',
            value: totalStudents,
            color: '#6366f1'
        },
        {
            icon: '🏆',
            label: 'Highest Marks',
            value: highestMarks,
            color: '#10b981'
        },
        {
            icon: '📉',
            label: 'Lowest Marks',
            value: lowestMarks,
            color: '#ef4444'
        },
        {
            icon: '📊',
            label: 'Class Average',
            value: classAverage,
            color: '#f59e0b'
        }
    ];

    return (
        <div className="summary-card">
            <div className="card-header">
                <span className="card-icon">📈</span>
                <h2>Class Summary</h2>
            </div>

            <div className="stats-grid">
                {/* Using map() for list rendering */}
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="stat-item"
                        style={{ borderColor: stat.color }}
                    >
                        <span className="stat-icon">{stat.icon}</span>
                        <div className="stat-info">
                            <span className="stat-value" style={{ color: stat.color }}>
                                {stat.value}
                            </span>
                            <span className="stat-label">{stat.label}</span>
                        </div>
                    </div>
                ))}
            </div>

            {totalStudents > 0 && (
                <>
                    <div className="top-performer">
                        <h3>🌟 Top Performer</h3>
                        {topPerformer && (
                            <div className="performer-info">
                                <span className="performer-avatar">
                                    {topPerformer.name.charAt(0).toUpperCase()}
                                </span>
                                <div className="performer-details">
                                    <span className="performer-name">{topPerformer.name}</span>
                                    <span className="performer-marks">{topPerformer.marks} marks</span>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="grade-distribution">
                        <h3>📊 Grade Distribution</h3>
                        <div className="distribution-bars">
                            {['A', 'B', 'C', 'D', 'Fail'].map(grade => (
                                <div key={grade} className="distribution-item">
                                    <span className="grade-label">{grade}</span>
                                    <div className="distribution-bar">
                                        <div
                                            className="distribution-fill"
                                            style={{
                                                width: `${totalStudents > 0 ? ((gradeDistribution[grade] || 0) / totalStudents) * 100 : 0}%`
                                            }}
                                        />
                                    </div>
                                    <span className="grade-count">{gradeDistribution[grade] || 0}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Summary;
