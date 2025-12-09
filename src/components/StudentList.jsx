// Grade calculation function using conditions
const getGrade = (marks) => {
    if (marks >= 90 && marks <= 100) return 'A';
    if (marks >= 80 && marks <= 89) return 'B';
    if (marks >= 70 && marks <= 79) return 'C';
    if (marks >= 60 && marks <= 69) return 'D';
    return 'Fail';
};

// Get grade color for styling
const getGradeColor = (grade) => {
    const colors = {
        'A': '#10b981',
        'B': '#3b82f6',
        'C': '#f59e0b',
        'D': '#f97316',
        'Fail': '#ef4444'
    };
    return colors[grade] || '#6b7280';
};

const StudentList = ({ students, onDeleteStudent }) => {
    if (students.length === 0) {
        return (
            <div className="student-list-card empty">
                <div className="empty-state">
                    <span className="empty-icon">📚</span>
                    <h3>No Students Found</h3>
                    <p>Add some students to see them here!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="student-list-card">
            <div className="card-header">
                <span className="card-icon">📋</span>
                <h2>Student Records</h2>
                <span className="student-count">{students.length} students</span>
            </div>

            <div className="table-container">
                <table className="student-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Marks</th>
                            <th>Grade</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Using map() for list rendering */}
                        {students.map((student, index) => {
                            // Using destructuring
                            const { id, name, email, marks } = student;
                            const grade = getGrade(marks);

                            return (
                                <tr key={id}>
                                    <td className="row-number">{index + 1}</td>
                                    <td className="student-name">
                                        <span className="avatar">{name.charAt(0).toUpperCase()}</span>
                                        {name}
                                    </td>
                                    <td className="student-email">{email}</td>
                                    <td className="student-marks">
                                        <div className="marks-bar">
                                            <div
                                                className="marks-fill"
                                                style={{ width: `${marks}%`, backgroundColor: getGradeColor(grade) }}
                                            />
                                        </div>
                                        <span>{marks}/100</span>
                                    </td>
                                    <td>
                                        <span
                                            className="grade-badge"
                                            style={{ backgroundColor: getGradeColor(grade) }}
                                        >
                                            {grade}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className="delete-btn"
                                            onClick={() => onDeleteStudent(id)}
                                            title="Delete Student"
                                        >
                                            🗑️
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentList;
