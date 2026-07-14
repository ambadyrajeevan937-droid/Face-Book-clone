import { useState } from "react";
import "./register.css";
import { FaArrowLeft } from "react-icons/fa";
import { BsMeta } from "react-icons/bs";
import { FiChevronDown } from "react-icons/fi";
import { AiOutlineQuestionCircle } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    surname: "",
    day: "",
    month: "",
    year: "",
    gender: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [nameError, setNameError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = (e) => {
  e.preventDefault();
  setError("");
setDateError("");

  setError("");
  setDateError("");

  // Date validation
  if (
    form.day === "Day" ||
    form.month === "Month" ||
    form.year === "Year" ||
    form.day === "" ||
    form.month === "" ||
    form.year === ""
  ) {
    setDateError("Please select your complete date of birth.");
    return;
  }

  const value = form.email.trim();

  // 10-digit mobile number
  const phoneRegex = /^[6-9]\d{9}$/;

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!phoneRegex.test(value) && !emailRegex.test(value)) {
    setError("Enter a valid 10-digit mobile number or email address.");
    return;
  }

  const user = {
    firstName: form.firstName,
    surname: form.surname,
    email: value,
    password: form.password,
  };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Registration Successful");

  navigate("/");
};

const [dateError, setDateError] = useState("");
  return (
    <div className="register-page">
      <div className="register-container">

        {/* Header */}

      <div className="top-header">

  <FaArrowLeft
    className="back-icon"
    onClick={() => navigate("/")}
  />

  <div className="meta-title">
    <BsMeta className="meta-icon" />
    <span>Meta</span>
  </div>

</div>

        {/* Title */}

        <h1>Get started on Facebook</h1>

        <p className="subtitle">
          Create an account to connect with friends,
          family and communities of people who
          share your interests.
        </p>

        <form onSubmit={handleSubmit}>

          {/* Name */}

          <label>Name</label>

          <div className="row">

            <input
              type="text"
              name="firstName"
              placeholder="First name"
              value={form.firstName}
              onChange={handleChange}
            />

            <input
              type="text"
              name="surname"
              placeholder="Surname"
              value={form.surname}
              onChange={handleChange}
            />

          </div>
          {nameError && (
  <p className="error-message">{nameError}</p>
)}

          {/* Date */}

          <label className="label-icon">
            Date of birth
            <AiOutlineQuestionCircle />
          </label>

          <div className="row">

            <div className="select-box">
              <select
                name="day"
                value={form.day}
                onChange={handleChange}
              >
                <option>Day</option>

                {[...Array(31)].map((_, i) => (
                  <option key={i + 1}>
                    {i + 1}
                  </option>
                ))}

              </select>

              <FiChevronDown />
            </div>

            <div className="select-box">

              <select
                name="month"
                value={form.month}
                onChange={handleChange}
              >
                <option>Month</option>

                {[
                  "Jan",
                  "Feb",
                  "Mar",
                  "Apr",
                  "May",
                  "Jun",
                  "Jul",
                  "Aug",
                  "Sep",
                  "Oct",
                  "Nov",
                  "Dec",
                ].map((m) => (
                  <option key={m}>{m}</option>
                ))}

              </select>

              <FiChevronDown />

            </div>

            <div className="select-box">

              <select
                name="year"
                value={form.year}
                onChange={handleChange}
              >
                <option>Year</option>

                {Array.from(
                  { length: 100 },
                  (_, i) => 2026 - i
                ).map((y) => (
                  <option key={y}>{y}</option>
                ))}

              </select>

              <FiChevronDown />

            </div>

          </div>
              {/* 👇 Add here */}
          {dateError && (
            <p className="error-message">{dateError}</p>
          )}

          {/* Gender */}

          <label className="label-icon">
            Gender
            <AiOutlineQuestionCircle />
          </label>

          <div className="select-box full">

            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
            >
              <option>Select your gender</option>
              <option>Female</option>
              <option>Male</option>
              <option>Custom</option>
            </select>

            <FiChevronDown />

          </div>

          {/* Email */}

          <label>
            Mobile number or email address
          </label>

          <input
  type="text"
  name="email"
  placeholder="Mobile number or email address"
  value={form.email}
  onChange={handleChange}
/>

{error && (
  <p className="error-message">{error}</p>
)}

          <p className="small-text">
            You may receive notifications from us.
            <a href="/"> Learn why we ask for your contact information</a>
          </p>

          {/* Password */}

          <label>Password</label>

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />

          <p className="small-text">
            People who use our service may have uploaded your contact information to Facebook.
            <a href="/"> Learn more.</a>
          </p>

          <p className="small-text">
            By tapping Submit, you agree to create an account and to Facebook's
            <a href="/"> Terms</a>,
            <a href="/"> Privacy Policy</a> and
            <a href="/"> Cookies Policy</a>.
          </p>

          <p className="small-text">
            The <a href="/">Privacy Policy</a> describes the ways we can use the
            information we collect when you create an account.
          </p>

          <button
            type="submit"
            className="submit-btn"
          >
            Submit
          </button>

         <Link to="/" style={{ textDecoration: "none" }}>
  <button type="button" className="login-btn">
    I already have an account
  </button>
</Link>

        </form>

        <footer className="register-footer">
  <div className="footer-container">

    <ul className="footer-languages">
      <li>English (UK)</li>
      <li><a href="/">മലയാളം</a></li>
      <li><a href="/">தமிழ்</a></li>
      <li><a href="/">ಕನ್ನಡ</a></li>
      <li><a href="/">हिन्दी</a></li>
      <li><a href="/">اردو</a></li>
      <li><a href="/">বাংলা</a></li>
      <li>
        <button className="more-btn">+</button>
      </li>
    </ul>

    <hr className="footer-divider" />

    <ul className="footer-links">
      <li><a href="/">Sign up</a></li>
      <li><a href="/">Log in</a></li>
      <li><a href="/">Messenger</a></li>
      <li><a href="/">Facebook Lite</a></li>
      <li><a href="/">Video</a></li>
      <li><a href="/">Meta Pay</a></li>
      <li><a href="/">Meta Store</a></li>
      <li><a href="/">Meta Quest</a></li>
      <li><a href="/">Ray-Ban Meta</a></li>
      <li><a href="/">Meta AI</a></li>
      <li><a href="/">Instagram</a></li>
      <li><a href="/">Threads</a></li>
      <li><a href="/">Privacy Policy</a></li>
      <li><a href="/">Privacy Centre</a></li>
      <li><a href="/">About</a></li>
      <li><a href="/">Create ad</a></li>
      <li><a href="/">Create Page</a></li>
      <li><a href="/">Developers</a></li>
      <li><a href="/">Careers</a></li>
      <li><a href="/">Cookies</a></li>
      <li><a href="/">AdChoices</a></li>
      <li><a href="/">Terms</a></li>
      <li><a href="/">Help</a></li>
      <li><a href="/">Contact uploading and non-users</a></li>
    </ul>

    <div className="footer-copy">
      Meta © 2026
    </div>

  </div>
</footer>

      </div>
    </div>
  );
}