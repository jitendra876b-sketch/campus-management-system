import { useState } from "react";

function Admission() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        phone: "",
        department: "",
        semester: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(null);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setLoading(true);
        setError("");
        setSuccess(null);

        try {
            const response = await fetch(
                "http://localhost:8080/api/admission",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        ...formData,
                        semester: Number(formData.semester)
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    "Admission submission failed"
                );
            }

            setSuccess(data);

            setFormData({
                firstName: "",
                lastName: "",
                phone: "",
                department: "",
                semester: ""
            });

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admission-page">

            <div className="admission-container">

                <div className="admission-header">
                    <h1>Online Admission</h1>
                    <p>
                        Fill in the form below to apply for admission.
                        Your registration number and college email will
                        be generated automatically.
                    </p>
                </div>

                {error && (
                    <div className="admission-error">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="admission-success">
                        <h2>Admission Successful!</h2>

                        <p>
                            <strong>Student Name:</strong>{" "}
                            {success.firstName} {success.lastName}
                        </p>

                        <p>
                            <strong>Registration Number:</strong>{" "}
                            {success.registrationNumber}
                        </p>

                        <p>
                            <strong>College Email:</strong>{" "}
                            {success.collegeEmail}
                        </p>

                        <p>
                            <strong>Department:</strong>{" "}
                            {success.department}
                        </p>

                        <p>
                            <strong>Semester:</strong>{" "}
                            {success.semester}
                        </p>

                        <p>
                            {success.message}
                        </p>
                    </div>
                )}

                {!success && (
                    <form
                        className="admission-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="form-group">
                            <label>First Name</label>

                            <input
                                type="text"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                placeholder="Enter your first name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Last Name</label>

                            <input
                                type="text"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                placeholder="Enter your last name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Phone Number</label>

                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter 10 digit phone number"
                                pattern="[0-9]{10}"
                                maxLength="10"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Department</label>

                            <input
                                type="text"
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                placeholder="Example: Computer Science"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Semester</label>

                            <select
                                name="semester"
                                value={formData.semester}
                                onChange={handleChange}
                                required
                            >
                                <option value="">
                                    Select Semester
                                </option>

                                <option value="1">Semester 1</option>
                                <option value="2">Semester 2</option>
                                <option value="3">Semester 3</option>
                                <option value="4">Semester 4</option>
                                <option value="5">Semester 5</option>
                                <option value="6">Semester 6</option>
                                <option value="7">Semester 7</option>
                                <option value="8">Semester 8</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                        >
                            {loading
                                ? "Submitting Admission..."
                                : "Submit Admission"
                            }
                        </button>

                    </form>
                )}

            </div>

        </div>
    );
}

export default Admission;