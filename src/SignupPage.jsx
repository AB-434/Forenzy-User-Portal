import React, { useState } from "react";
import "./css/SignupPage.css";
import { MdLockOutline } from "react-icons/md";
import { RiQrScan2Line } from "react-icons/ri";
import { CiSearch } from "react-icons/ci";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { login as loginUser, register as registerUser } from './utils/auth';
import logo from './assets/forenzy.png'

export default function SignupPage(props) {

  let [firstName, setFirstName] = useState("");
  let [lastName, setLastName] = useState("");
  let [email, setEmail] = useState("");
  let [company, setCompany] = useState("");
  let [password, setPassword] = useState("");
  let [checkBox, setCheckBox] = useState(false);
  let [showPassword, setShowPassword] = useState(false);

  let [login, setLogin] = useState(props.login !== undefined ? props.login : true);

  const navigate = useNavigate();

  let handleChanges = (event) => {
    let val = event.target.value;
    let ipname = event.target.name;

    if (ipname === "email") setEmail(val);
    else if (ipname === "password") setPassword(val);
    else if (ipname === "firstname") setFirstName(val);
    else if (ipname === "lastname") setLastName(val);
    else if (ipname === "company-name") setCompany(val);
    else if (ipname === "check-box") setCheckBox(event.target.checked);
  };

  let handleSubmit = async (e) => {
    e.preventDefault();
    
    if(login){
      // Login
      const result = await loginUser(email, password);
      if(result.success){
        if(props.updateAuthState) props.updateAuthState();
        navigate('/dashboard');
      } else {
        alert(result.error);
      }
    } else {
      // Register
      const result = await registerUser(firstName, lastName, email, company, password);
      if(result.success){
        if(props.updateAuthState) props.updateAuthState();
        navigate('/plans');
      } else {
        alert(result.error);
      }
    }
  };

  let iconSize = 30;

  return (
    <div className="container">
      {/* Left Section */}
      <div className="left-section">
        <h1>Protect your business from the attack of global hackers</h1>
        <ul>
          <li>
            <div className="list-items">
              <span className="icon">
                <MdLockOutline size={iconSize} />
              </span>
              <p>
                Count with suggestion from our security specialists to solve
                vulnerabilities and avoid fees and extortion.
              </p>
            </div>
          </li>
          <li>
            <div className="list-items">
              <span className="icon">
                <RiQrScan2Line size={iconSize} />
              </span>
              <p>
                Scan your systems for new vulnerabilities as soon as they are
                discovered.
              </p>
            </div>
          </li>
          <li>
            <div className="list-items">
              <span className="icon">
                <CiSearch size={iconSize} />
              </span>
              <p>
                Find the weak points in your web application, including the
                infrastructure and areas that require authentication.
              </p>
            </div>
          </li>
        </ul>
      </div>

      {/* Right section(Toggle Signup/Login) */}
      <div className="right-section">
        <div className="form-card">
          {login ? (
            <>
              <img className="logo" src={logo} alt=""/>
              <h2>Login</h2>
              <form method="post" onSubmit={handleSubmit}>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={handleChanges}
                  name="email"
                  required
                />
                <div className="password-input-container">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={handleChanges}
                    name="password"
                    required
                  />
                  <span className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                  </span>
                </div>
                <button name="login" type="submit">LogIn</button>
              </form>
              <p className="login-text" onClick={() => setLogin(false)}>
                Don’t have an account?{" "}
                <span>Sign Up</span>
              </p>
            </>
          ) : (
            <>
              <img className="logo" src={logo} alt=""/>
              <h2>Sign Up</h2>
              <form method="post" onSubmit={handleSubmit}>
                <div className="form-row">
                  <input
                    type="text"
                    placeholder="First Name"
                    value={firstName}
                    onChange={handleChanges}
                    name="firstname"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={lastName}
                    onChange={handleChanges}
                    name="lastname"
                    required
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={handleChanges}
                  name="email"
                  required
                />
                <input
                  type="text"
                  placeholder="Company Name"
                  value={company}
                  onChange={handleChanges}
                  name="company-name"
                  required
                />
                <div className="password-input-container">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={handleChanges}
                    name="password"
                    required
                  />
                  <span className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                  </span>
                </div>

                <label className="checkbox">
                  <input
                    type="checkbox"
                    checked={checkBox}
                    onChange={handleChanges}
                    name="check-box"
                    required
                  />{" "}
                  I have read and accept the Terms of Use
                </label>

                <button name="signup" type="submit">SignUp</button>
              </form>
              <p className="login-text" onClick={() => setLogin(true)}>
                Already have an account?{" "}
                <span>Login</span>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
