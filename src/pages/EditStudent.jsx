import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditStudent() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [student, setStudent] = useState({
        rollNo: "",
        name: "",
        email: "",
        department: "",
        year: ""
    });

    useEffect(() => {
        axios.get(`http://localhost:8080/api/students/${id}`)
            .then((response) => {
                setStudent(response.data);
            })
            .catch((error) => {
                console.log(error);
                alert("Student not found");
            });
    }, [id]);

    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.put(`http://localhost:8080/api/students/${id}`, student)
            .then(() => {
                alert("Student Updated Successfully");
                navigate("/students");
            })
            .catch((error) => {
                console.log(error);
                alert("Update Failed");
            });
    };

    return (
        <div>
            <h2>Edit Student</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="rollNo"
                    value={student.rollNo}
                    onChange={handleChange}
                    placeholder="Roll Number"
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="name"
                    value={student.name}
                    onChange={handleChange}
                    placeholder="Student Name"
                    required
                />

                <br /><br />

                <input
                    type="email"
                    name="email"
                    value={student.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="department"
                    value={student.department}
                    onChange={handleChange}
                    placeholder="Department"
                    required
                />

                <br /><br />

                <input
                    type="number"
                    name="year"
                    value={student.year}
                    onChange={handleChange}
                    placeholder="Year"
                    required
                />

                <br /><br />

                <button type="submit">
                    Update Student
                </button>

            </form>
        </div>
    );
}

export default EditStudent;