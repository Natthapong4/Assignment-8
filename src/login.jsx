import React from "react";

function Login() {
  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          className="input"
        />

        <input
          type="password"
          placeholder="Password"
          className="input"
        />

        <button className="login-btn">เข้าสู่ระบบ</button>

        <p className="text">
          ยังไม่มีบัญชี? <span>สมัครสมาชิก</span>
        </p>
      </div>
    </div>
  );
}

export default Login;
