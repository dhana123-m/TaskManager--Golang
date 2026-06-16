import { useState } from "react";
import { auth } from "../firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth";
import { toast } from "react-toastify";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!email || !email.includes("@") || !email.includes(".")) {
      toast.error("Enter valid email ❌");
      return false;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters ❌");
      return false;
    }
    return true;
  };

  const login = async () => {
    if (!validate()) return;

    try {
      setLoading(true);
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      setUser(userCred.user);
      toast.success("Login successful ✅");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const signup = async () => {
    if (!validate()) return;

    try {
      setLoading(true);
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      setUser(userCred.user);
      toast.success("Signup successful ✅");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome Back 👋</h2>
        <p>Login or create an account</p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={login} disabled={loading}>
          {loading ? "Loading..." : "Login"}
        </button>

        <button className="signup-btn" onClick={signup} disabled={loading}>
          {loading ? "Loading..." : "Signup"}
        </button>
      </div>
    </div>
  );
}

export default Login;