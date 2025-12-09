import { useState } from 'react';
import { AddStudent, StudentList, Filter, Summary } from './components';
import './App.css';

// Sample data (optional)
const sampleStudents = [
  { id: 1, name: "Arun", email: "arun@mail.com", marks: 88 },
  { id: 2, name: "Meena", email: "meena@mail.com", marks: 95 },
  { id: 3, name: "Rahul", email: "rahul@mail.com", marks: 72 },
  { id: 4, name: "Priya", email: "priya@mail.com", marks: 65 },
  { id: 5, name: "Vikram", email: "vikram@mail.com", marks: 45 }
];

// Grade calculation helper function
const getGrade = (marks) => {
  if (marks >= 90 && marks <= 100) return 'A';
  if (marks >= 80 && marks <= 89) return 'B';
  if (marks >= 70 && marks <= 79) return 'C';
  if (marks >= 60 && marks <= 69) return 'D';
  return 'Fail';
};

function App() {
  // useState for managing students list
  const [students, setStudents] = useState(sampleStudents);

  // useState for search and filter
  const [searchTerm, setSearchTerm] = useState('');
  const [gradeFilter, setGradeFilter] = useState('all');

  // Add student handler - using spread operator
  const handleAddStudent = (newStudent) => {
    setStudents(prevStudents => [...prevStudents, newStudent]);
  };

  // Delete student handler - using filter
  const handleDeleteStudent = (id) => {
    setStudents(prevStudents => prevStudents.filter(student => student.id !== id));
  };

  // Filter students using filter() method
  const filteredStudents = students.filter(student => {
    // Destructuring
    const { name, email, marks } = student;

    // Search filter (by name or email)
    const matchesSearch =
      name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.toLowerCase().includes(searchTerm.toLowerCase());

    // Grade filter
    const studentGrade = getGrade(marks);
    const matchesGrade = gradeFilter === 'all' || studentGrade === gradeFilter;

    return matchesSearch && matchesGrade;
  });

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">🎓</span>
            <h1>Student Score Manager</h1>
          </div>
          <p className="tagline">Track, Analyze, and Manage Student Performance</p>
        </div>
        <div className="header-decoration"></div>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="dashboard-grid">
            {/* Left Column - Add Student & Summary */}
            <div className="left-column">
              <AddStudent onAddStudent={handleAddStudent} />
              <Summary students={students} />
            </div>

            {/* Right Column - Filter & Student List */}
            <div className="right-column">
              <Filter
                searchTerm={searchTerm}
                gradeFilter={gradeFilter}
                onSearchChange={setSearchTerm}
                onGradeFilterChange={setGradeFilter}
              />
              <StudentList
                students={filteredStudents}
                onDeleteStudent={handleDeleteStudent}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>© 2024 Student Score Management System | Built with React & Vite</p>
      </footer>
    </div>
  );
}

export default App;
