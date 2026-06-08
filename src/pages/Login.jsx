import { useState } from "react";
import { login } from "../api/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      console.log(email);
      console.log(password);
      const data = await login(email, password);

      console.log(data);

      localStorage.setItem("access_token", data.access_token);

      console.log("saved", localStorage.getItem("access_token"));
      navigate("/loggedin");
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  return (
    <div>
      <h1>Login</h1>

      <input
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
