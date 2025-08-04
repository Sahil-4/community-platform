import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL_BASE,
});

API.interceptors.request.use((request) => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  if (user && user.token) {
    request.headers.auth_token = user.token;
  }

  return request;
});

export const signup = async (credentials: SignupCredentialsT) => {
  return API.post("/auth/signup", {
    username: credentials.username,
    email: credentials.email,
    password: credentials.password,
  });
};

export const login = async (credentials: LoginCredentialsT) => {
  return API.post("/auth/login", {
    email: credentials.email,
    password: credentials.password,
  });
};

export const getAllPosts = () => {
  return API.get("/posts/");
};

export const createPost = (postData: PostDataT) => {
  return API.post("/posts/", {
    ...postData,
  });
};

export const updatePost = (postData: PostT) => {
  return API.put(`/posts/${postData._id}`, {
    ...postData,
  });
};

export const deletePost = (postId: string) => {
  return API.delete(`/posts/${postId}`);
};

export { API };
