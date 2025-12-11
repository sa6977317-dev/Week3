import React from "react";

const Back = ({ signupErr, setFlip, handleSignupSubmit }) => {
  return (
    <div className="side back">
      <h1 className="heading">Create Account</h1>
      <div className="paragraph1">
        <p>Register and start your journey with us.</p>
      </div>

      {/* SIGNUP FORM */}
      <form onSubmit={handleSignupSubmit} className="form">
        <input
          type="text"
          name="username"
          placeholder="Username"
          className="emailinput"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="emailinput"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="emailinput"
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          className="emailinput"
        />

        {/* Display signup error if any */}
        {signupErr && <p className="error-message">{signupErr}</p>}

        <button type="submit" className="btn">
          Sign Up
        </button>
      </form>

      {/* Switch to LOGIN side */}
      <p className="switch-text">
        Already have an account?
        <span onClick={() => setFlip(false)}> Log In</span>
      </p>
    </div>
  );
};

export default Back;
