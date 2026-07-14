import { useState } from "react";


import "./login.css";
import { FaFacebook, FaArrowLeft } from "react-icons/fa";
import { BsMeta } from "react-icons/bs";
import { Link, useNavigate } from "react-router-dom";


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
  e.preventDefault();

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("Please register first.");
    return;
  }

  if (
    email === user.email &&
    password === user.password
  ) {
    alert("Login Successful");

    navigate("/home");
  } else {
    alert("Invalid Email or Password");
  }
};

  return (
    <div className="page-wrapper">
      {/* Main Login Body Container */}
      <div className="login-container">
        {/* Left Section */}
        <div className="left">
          <div className="left-content">
            <FaFacebook className="logo" />
            <h1>
              Explore
              <br />
              the
              <br />
              things
              <br />
              <span>you love.</span>
            </h1>
          </div>

          <div className="images">
            <img
              src="https://static.xx.fbcdn.net/rsrc.php/y0/r/U45qBJmWVHU.webp"
              alt="Facebook artwork"
              className="fb-artwork"
            />
          </div>
        </div>

        <div className="divider"></div>

        {/* Right Section */}
        <div className="right">
          <form className="login-box" onSubmit={handleLogin}>
            <div className="title">
              <FaArrowLeft className="back-icon" />
              <h2>Log in to Facebook</h2>
            </div>

            <input
              type="text"
              placeholder="Email address or mobile number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="password-box">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="show"
                onClick={() => setShowPassword(!showPassword)}
              >
              </span>
            </div>

            <button type="submit" className="login-btn">
              Log in
            </button>

            <a href="/" className="forgot-link">Forgotten password?</a>

            <Link to="/register">
  <button type="button" className="create-btn">
    Create new account
  </button>
</Link>

            <div className="meta">
              <BsMeta />
              <span>Meta</span>
            </div>
          </form>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="login-footer">
        <div className="footer-content">
          {/* Languages Selector Row */}
          <ul className="languages-list">
            <li className="active">English (UK)</li>
            <li><a href="/">മലയാളം</a></li>
            <li><a href="/">தமிழ்</a></li>
            <li><a href="/">ಕನ್ನಡ</a></li>
            <li><a href="/">हिन्दी</a></li>
            <li><a href="/">اردو</a></li>
            <li><a href="/">বাংলা</a></li>
            <li><button className="lang-more-btn">+</button></li>
          </ul>
          
          <hr className="footer-divider" />
          
          {/* Navigation Links Row */}
          <ul className="links-list">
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

          <div className="copyright">
            Meta © 2026
          </div>
        </div>
      </footer>
    </div>
  );
}