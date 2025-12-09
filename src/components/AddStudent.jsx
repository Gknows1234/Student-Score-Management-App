import { useState } from 'react';

const AddStudent = ({ onAddStudent }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        marks: ''
    });

    const [errors, setErrors] = useState({});

    // Handle input change using destructuring
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    // Validation function
    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        if (formData.marks === '') {
            newErrors.marks = 'Marks are required';
        } else if (isNaN(formData.marks) || formData.marks < 0 || formData.marks > 100) {
            newErrors.marks = 'Marks must be between 0 and 100';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            // Create new student object using spread operator
            const newStudent = {
                ...formData,
                marks: Number(formData.marks),
                id: Date.now() // Unique ID for each student
            };

            onAddStudent(newStudent);

            // Reset form
            setFormData({
                name: '',
                email: '',
                marks: ''
            });
        }
    };

    return (
        <div className="add-student-card">
            <div className="card-header">
                <span className="card-icon">👨‍🎓</span>
                <h2>Add New Student</h2>
            </div>

            <form onSubmit={handleSubmit} className="student-form">
                <div className="form-group">
                    <label htmlFor="name">
                        <span className="label-icon">📝</span>
                        Student Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter student name"
                        className={errors.name ? 'error' : ''}
                    />
                    {errors.name && <span className="error-message">{errors.name}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="email">
                        <span className="label-icon">📧</span>
                        Email Address
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter email address"
                        className={errors.email ? 'error' : ''}
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="marks">
                        <span className="label-icon">📊</span>
                        Marks (out of 100)
                    </label>
                    <input
                        type="number"
                        id="marks"
                        name="marks"
                        value={formData.marks}
                        onChange={handleChange}
                        placeholder="Enter marks (0-100)"
                        min="0"
                        max="100"
                        className={errors.marks ? 'error' : ''}
                    />
                    {errors.marks && <span className="error-message">{errors.marks}</span>}
                </div>

                <button type="submit" className="submit-btn">
                    <span className="btn-icon">➕</span>
                    Add Student
                </button>
            </form>
        </div>
    );
};

export default AddStudent;
