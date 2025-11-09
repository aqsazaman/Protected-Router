import React from "react";

 function Login({ setIsLoggedIn }) {
  const handleLogin = () => {
    setIsLoggedIn(true); 
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Login Page</h2>
      <button onClick={handleLogin}>Login to see Home</button>
    </div>
  );
}
export default Login;