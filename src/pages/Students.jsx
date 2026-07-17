import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Students() {

    const [students, setStudents] = useState([]);

    useEffect(() => {
        loadStudents();
    }, []);

    const loadStudents = () => {
        axios.get("http://localhost:8080/api/students")
            .then((response) => {
                setStudents(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    };

    const deleteStudent = async (id) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            await axios.delete(`http://localhost:8080/api/students/${id}`);
            loadStudents();
        }
    };

    return (
        <div>

            <h2>Students</h2>

            <Link to="/add-student">
                <button>Add Student</button>
            </Link>

            <br /><br />

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Roll No</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Year</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td>{student.rollNo}</td>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.department}</td>
                            <td>{student.year}</td>

                            <td>
                                <Link to={`/edit-student/${student.id}`}>
                                    <button>Edit</button>
                                </Link>

                                &nbsp;

                                <button
                                    onClick={() => deleteStudent(student.id)}
                                >
                                    Delete
                                </button>
                            </td>

                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default Students;