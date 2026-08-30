import { useState } from "react";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    usn: "",
    branch: "",
    year: "",
    event: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
  e.preventDefault();

  if (
    !formData.name ||
    !formData.email ||
    !formData.usn ||
    !formData.branch ||
    !formData.year ||
    !formData.event
  ) {
    alert("Please fill all the fields.");
    return;
  }

  try {
    const response = await fetch(
      "https://techverse-apxw.onrender.com/api/registrations",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );

    const data = await response.json();

    if (response.ok) {
      console.log("Registration saved:", data);
      setSubmitted(true);
    } else {
      alert(data.message || "Registration failed");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Something went wrong. Please try again.");
  }
}

  function handleReset() {
    setSubmitted(false);

    setFormData({
      name: "",
      email: "",
      usn: "",
      branch: "",
      year: "",
      event: "",
    });
  }

  if (submitted) {
    return (
      <div className="success-message">
        <div className="success-icon">✓</div>

        <h2>Registration Successful!</h2>

        <p>
          Thank you, {formData.name}. Your registration has been received.
        </p>

        <button className="primary-btn" onClick={handleReset}>
          Register Again
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="registration-form">
      <div className="form-group">
        <label>Full Name</label>

        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Email</label>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>USN</label>

        <input
          type="text"
          name="usn"
          placeholder="Enter your USN"
          value={formData.usn}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Branch</label>

          <select
            name="branch"
            value={formData.branch}
            onChange={handleChange}
          >
            <option value="">Select branch</option>
            <option value="CSE">CSE</option>
            <option value="ISE">ISE</option>
            <option value="ECE">ECE</option>
            <option value="AIML">AI & ML</option>
            <option value="EEE">EEE</option>
            <option value="ME">Mechanical</option>
          </select>
        </div>

        <div className="form-group">
          <label>Year</label>

          <select
            name="year"
            value={formData.year}
            onChange={handleChange}
          >
            <option value="">Select year</option>
            <option value="1">1st Year</option>
            <option value="2">2nd Year</option>
            <option value="3">3rd Year</option>
            <option value="4">4th Year</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Event</label>

        <select
          name="event"
          value={formData.event}
          onChange={handleChange}
        >
          <option value="">Select an event</option>
          <option value="Web Development Workshop">
            Web Development Workshop
          </option>
          <option value="AI Workshop">
            AI & Generative AI Workshop
          </option>
          <option value="Hackathon">
            Hackathon 2026
          </option>
        </select>
      </div>

      <button type="submit" className="submit-btn">
        Submit Registration →
      </button>
    </form>
  );
}

export default RegistrationForm;
