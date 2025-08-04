import { createContext, useEffect, useState, type PropsWithChildren } from "react";
import * as API from "../api/index.js";

type AppContextT = {
  loading: boolean;
  error: any;
  user: UserT | undefined;
  posts: PostT[];
  signup: (credentials: SignupCredentialsT) => Promise<void>;
  login: (credentials: LoginCredentialsT) => Promise<void>;
  logout: () => Promise<void>;
  getAllPosts: () => Promise<void>;
  createPost: (postData: PostDataT) => Promise<void>;
  updatePost: (postData: PostT) => Promise<void>;
  deletePost: (postId: string) => Promise<void>;
};

const AppContext = createContext<AppContextT>({
  loading: false,
  error: null,
  user: undefined,
  posts: [],
  signup: async () => {},
  login: async () => {},
  logout: async () => {},
  getAllPosts: async () => {},
  createPost: async () => {},
  updatePost: async () => {},
  deletePost: async () => {},
});

const AppContextProvider = ({ children }: PropsWithChildren) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<any>();
  const [user, setUser] = useState<UserT | undefined>();
  const [posts, setPosts] = useState<PostT[]>([]);

  const signup = async (credentials: SignupCredentialsT) => {
    try {
      setLoading(true);
      const response = await API.signup(credentials);
      const data = response.data.data;
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data);
    } catch (error) {
      setError(error);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials: LoginCredentialsT) => {
    try {
      setLoading(true);
      const response = await API.login(credentials);
      const data = response.data.data;
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data);
    } catch (error) {
      setError(error);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoading(true);
      localStorage.removeItem("user");
      setUser(undefined);
    } catch (error) {
      setError(error);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getAllPosts = async () => {
    try {
      setLoading(true);
      const response = await API.getAllPosts();
      const data = response.data.data;
      setPosts(data);
    } catch (error) {
      setError(error);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const createPost = async (postData: PostDataT) => {
    try {
      setLoading(true);
      await API.createPost(postData);
      getAllPosts();
    } catch (error) {
      setError(error);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const updatePost = async (postData: PostT) => {
    try {
      setLoading(true);
      await API.updatePost(postData);
      getAllPosts();
    } catch (error) {
      setError(error);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const deletePost = async (postId: string) => {
    try {
      setLoading(true);
      await API.deletePost(postId);
      getAllPosts();
    } catch (error) {
      setError(error);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      setUser(JSON.parse(user));
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        loading,
        error,
        user,
        posts,
        signup,
        login,
        logout,
        getAllPosts,
        createPost,
        updatePost,
        deletePost,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
export { AppContext };
