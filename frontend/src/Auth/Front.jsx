import React from "react";

const Front = ({ handleLoginSubmit, loginErr, setFlip }) => {
  return (
    <div className="side front">
      <h1 className="heading">Welcome Back</h1>
      <div className="paragraph1">
        <p>Please log in to access your account features</p>
      </div>

      {/* LOGIN FORM */}
      <form onSubmit={handleLoginSubmit} className="form">
        <input
          type="email"
          name="email"
          minLength={3}
          placeholder="Email"
          className="emailinput"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="emailinput"
          minLength={6}
        />

        {/* Display login error if any */}
        {loginErr && <p className="error-message">{loginErr}</p>}

        <button type="submit" className="btn">
          Log In
        </button>
      </form>

      {/* Switch to SIGNUP side */}
      <p className="switch-text">
        Don't have an account?
        <span onClick={() => setFlip(true)}> Sign Up</span>
      </p>
    </div>
  );
};

export default Front;
