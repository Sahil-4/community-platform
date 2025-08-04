import { useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import styles from "./SignupForm.module.css";

type PropsT = {
  onSignup: (credentials: SignupCredentialsT) => void;
  setFormState: Dispatch<SetStateAction<AuthFormStates>>;
};

const SignupForm = ({ onSignup, setFormState }: PropsT) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSignup({ username, email, password });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>Sign Up</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        required
        onChange={(e) => setUsername(e.target.value)}
      />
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
      <button type="submit">Sign Up</button>
      <p>
        Already have an account? <span onClick={() => setFormState("Login")}>Log in</span>
      </p>
    </form>
  );
};

export default SignupForm;
