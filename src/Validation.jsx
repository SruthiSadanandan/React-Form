import { useState } from "react";

function Validation() {

    const [data, setData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!data.name || !data.email || !data.password) {
            setError("All fields are required");
            return;
        }

        if (!data.email.includes("@")) {
            setError("Invalid email");
            return;
        }

        if (data.password.length < 6) {
            setError("Password must contain at least 6 characters");
            return;
        }

        setError("");

        console.log(data);

        alert("Form submitted successfully");
    };

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginTop: "50px"
            }}
        >

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={data.name}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={data.email}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={data.password}
                    onChange={handleChange}
                />

                <br /><br />

                <button type="submit">
                    Submit
                </button>

            </form>

            {error && (
                <p style={{ color: "red" }}>
                    {error}
                </p>
            )}

        </div>
    );
}

export default Validation;