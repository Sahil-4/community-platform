import { useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import styles from "./LoginForm.module.css";

type PropsT = {
  onLogin: (credentials: LoginCredentialsT) => void;
  setFormState: Dispatch<SetStateAction<AuthFormStates>>;
};

const LoginForm = ({ onLogin, setFormState }: PropsT) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({ email, password });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        required
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        required
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Log In</button>
      <p>
        Don't have an account? <span onClick={() => setFormState("Signup")}>Sign up</span>
      </p>
    </form>
  );
};

export default LoginForm;
