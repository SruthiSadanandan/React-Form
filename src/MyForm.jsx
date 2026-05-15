import { useState } from "react";

function MyForm() {

    const [data, setData] = useState({
        fname: "",
        lname: "",
        email: "",
        phone: "",
        password: "",
        degree: "",
        gender: "",
        college: ""

    });

    const [error, setError] = useState("");

    const handleChange = (e) => {

        setData({
            ...data,
            [e.target.name]: e.target.value
        });

        setError("");
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (
            !data.fname ||
            !data.email ||
            !data.phone ||
            !data.password ||
            !data.degree ||
            !data.gender ||
            !data.college ||
            !data.lname
        ) {

            setError("All fields are required");

            return;
        }

        if (!/\S+@\S+\.\S+/.test(data.email)) {

            setError("Invalid email format");

            return;
        }

        if (data.password.length < 6) {

            setError(
                "Password must contain at least 6 characters"
            );

            return;
        }
        if (!/^\d{10}$/.test(data.phone)) {

            setError("Invalid phone number");
        }

        setError("");

        console.log(data);

        alert("Form submitted successfully");

        setData({
            fname: "",
            lname: "",
            email: "",
            phone: "",
            password: "",
            degree: "",
            gender: "",
            college: ""
        });
    };

    return (

        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#f4f4f4",
                padding: "20px"
            }}
        >

            <div
                style={{
                    width: "400px",
                    // backgroundColor: "white",
                    padding: "30px",
                    borderRadius: "10px",
                    border: "1px solid #ddd",
                    // boxShadow: "0 0 10px rgba(0,0,0,0.2)"
                }}
            >

                <h2
                    style={{
                        textAlign: "center",
                        marginBottom: "20px", color: "black"
                    }}
                >
                    Sruthi's Student Registration Form
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="fname"
                        placeholder="Enter Name"
                        value={data.fname}
                        onChange={handleChange}
                        style={inputStyle}
                    />
                    <input
                        type="text"
                        name="lname"
                        placeholder="Enter Last Name"
                        value={data.lname}
                        onChange={handleChange}
                        style={inputStyle}
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={data.email}
                        onChange={handleChange}
                        style={inputStyle}
                    />

                    <input
                        type="tel"
                        name="phone"
                        placeholder="Enter Phone Number"
                        value={data.phone}
                        onChange={handleChange}
                        style={inputStyle}
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={data.password}
                        onChange={handleChange}
                        style={inputStyle}
                    />

                    <input
                        type="text"
                        name="college"
                        placeholder="Enter College Name"
                        value={data.college}
                        onChange={handleChange}
                        style={inputStyle}
                    />
                    <select
                        name="degree"
                        value={data.degree}
                        onChange={handleChange}
                        style={inputStyle}
                    >

                        <option value="">Select</option>

                        <option value="BTech">
                            B.Tech
                        </option>

                        <option value="BSc">
                            B.Sc
                        </option>

                        <option value="BCA">
                            BCA
                        </option>

                        <option value="MCA">
                            MCA
                        </option>

                        <option value="MBA">
                            MBA
                        </option>

                    </select>

                    <div
                        style={{
                            marginBottom: "15px"
                        }}
                    >

                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Male"
                                checked={data.gender === "Male"}
                                onChange={handleChange}
                            />

                            Male
                        </label>

                        <label
                            style={{
                                marginLeft: "20px"
                            }}
                        >
                            <input
                                type="radio"
                                name="gender"
                                value="Female"
                                checked={data.gender === "Female"}
                                onChange={handleChange}
                            />

                            Female
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Others"
                                checked={data.gender === "Others"}
                                onChange={handleChange}
                            />

                            Others
                        </label>
                    </div>




                    {
                        error && (
                            <p
                                style={{
                                    color: "red",
                                    textAlign: "center",
                                    marginBottom: "15px"
                                }}
                            >
                                {error}
                            </p>
                        )
                    }

                    <button
                        type="submit"
                        style={{
                            width: "100%",
                            padding: "12px",
                            backgroundColor: "#0a213a",
                            color: "white",
                            border: "none",
                            borderRadius: "15px",
                            fontSize: "16px",
                            cursor: "pointer"
                        }}
                    >
                        Submit
                    </button>

                </form>

            </div>

        </div>
    );
}

const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "16px",
    boxSizing: "border-box",
    backgroundColor: "#f9f9f9",
    color: "black",
};

export default MyForm;