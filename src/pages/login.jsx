import { useNavigate } from "react-router-dom";
import React from "react";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(to right, #4facfe, #00f2fe)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          width: "300px",
          background: "white",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Enrollment System Login</h2>
        <input
          placeholder="Username"
          style={{
            width: "100%",
            margin: "10px 0",
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
          required
        />
        <input
          placeholder="Password"
          type="password"
          style={{
            width: "100%",
            margin: "10px 0",
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
          required
        />
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            background: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;