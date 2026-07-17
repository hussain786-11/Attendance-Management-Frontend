import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddStudent() {

    const navigate = useNavigate();

    const [student, setStudent] = useState({
        rollNo: "",
        name: "",
        email: "",
        department: "",
        year: ""
    });

    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        await axios.post(
            "http://localhost:8080/api/students",
            student
        );

        alert("Student Added Successfully");

        navigate("/students");
    };

    return (
        <div className="container">

            <h2>Add Student</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="rollNo"
                    placeholder="Roll Number"
                    value={student.rollNo}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="name"
                    placeholder="Student Name"
                    value={student.name}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={student.email}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={student.department}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    name="year"
                    placeholder="Year"
                    value={student.year}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <button type="submit">
                    Add Student
                </button>

            </form>

        </div>
    );
}

export default AddStudent;