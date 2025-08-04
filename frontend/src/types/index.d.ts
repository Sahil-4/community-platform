type SignupCredentialsT = {
  username: string;
  email: string;
  password: string;
};

type LoginCredentialsT = {
  email: string;
  password: string;
};

type UserT = {
  _id: string;
  username: string;
  email: string;
  createdAt: string;
};

type PostDataT = {
  content: string;
};

type PostT = {
  _id: string;
  content: string;
  author: string | UserT;
};

type AuthFormStates = "Login" | "Signup";
