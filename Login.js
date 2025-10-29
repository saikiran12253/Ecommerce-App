import React, { useState } from "react";



const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, just log the data. Later you can integrate authentication.
    console.log("Login Data:", formData);
  };

  return (
    <section className="login-section">
      <div className="login-container">
        <h2>Welcome Back to Shopsy</h2>
        <p className="subtitle">Login to continue your journey</p>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn">Login</button>
        </form>
        <div className="extra-links">
          <a href="#forgot">Forgot Password?</a>
          <a href="#signup">Create an Account</a>
        </div>
      </div>
    </section>
  );
};

export default Login;