import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAppContext from "../context/useAppContext";
import LoginForm from "../components/LoginForm/LoginForm";
import SignupForm from "../components/SignupForm/SignupForm";

const Auth = () => {
  const { signup, login } = useAppContext();
  const [formState, setFormState] = useState<AuthFormStates>("Login");
  const navigate = useNavigate();

  const postAuthAction = () => {
    navigate("/");
  };

  const onLogin = async (credentials: LoginCredentialsT) => {
    login(credentials).then(() => {
      postAuthAction();
    });
  };

  const onSignup = async (credentials: SignupCredentialsT) => {
    signup(credentials).then(() => {
      postAuthAction();
    });
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "2rem" }}>
      {formState === "Login" ? (
        <LoginForm onLogin={onLogin} setFormState={setFormState} />
      ) : (
        <SignupForm onSignup={onSignup} setFormState={setFormState} />
      )}
    </div>
  );
};

export default Auth;
