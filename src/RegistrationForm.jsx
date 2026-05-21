import { useState } from "react";

function RegistrationForm() {

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  // Handle Input Change
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Form Validation
  const validate = () => {

    let newErrors = {};

    // First Name
    if (!formData.firstName) {
      newErrors.firstName = "First Name is required";
    }

    // Last Name
    if (!formData.lastName) {
      newErrors.lastName = "Last Name is required";
    }

    // Email
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (
      !/\S+@\S+\.\S+/.test(formData.email)
    ) {
      newErrors.email = "Invalid Email Format";
    }

    // Password
    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    // Confirm Password
    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        "Confirm Password is required";
    }

    // Password Match
    if (
      formData.password &&
      formData.confirmPassword &&
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    return newErrors;
  };

  // Submit Form
  const handleSubmit = (e) => {

    e.preventDefault();

    const validationErrors = validate();

    if (
      Object.keys(validationErrors).length > 0
    ) {
      setErrors(validationErrors);
      setSuccess("");
    } else {

      setErrors({});

      setSuccess(
        "Registration Successful!"
      );

      console.log(formData);

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    }
  };

  return (
    <div style={styles.container}>

      <form style={styles.form} onSubmit={handleSubmit}>

        <h2>User Registration Form</h2>

        {/* First Name */}
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          style={styles.input}
        />

        <p style={styles.error}>
          {errors.firstName}
        </p>

        {/* Last Name */}
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          style={styles.input}
        />

        <p style={styles.error}>
          {errors.lastName}
        </p>

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
        />

        <p style={styles.error}>
          {errors.email}
        </p>

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
        />

        <p style={styles.error}>
          {errors.password}
        </p>

        {/* Confirm Password */}
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          style={styles.input}
        />

        <p style={styles.error}>
          {errors.confirmPassword}
        </p>

        <button type="submit" style={styles.button}>
          Register
        </button>

        {/* Success Message */}
        {
          success && (
            <p style={styles.success}>
              {success}
            </p>
          )
        }

      </form>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    marginTop: "50px",
  },

  form: {
    width: "350px",
    padding: "30px",
    boxShadow: "0 0 10px gray",
    borderRadius: "10px",
  },

  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "5px",
    fontSize: "16px",
  },

  button: {
    width: "100%",
    padding: "10px",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "10px",
  },

  error: {
    color: "red",
    fontSize: "14px",
    marginBottom: "10px",
  },

  success: {
    color: "green",
    marginTop: "15px",
    textAlign: "center",
  },
};

export default RegistrationForm;