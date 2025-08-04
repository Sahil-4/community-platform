import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppContextProvider from "./context/AppContext.js";
import ProtectedRoute from "./ProtectedRoute.js";
import Home from "./pages/home.js";
import Auth from "./pages/auth.js";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <Home />
        </ProtectedRoute>
      ),
      errorElement: <div>Error occurred</div>,
    },
    {
      path: "/auth",
      element: <Auth />,
    },
  ]);

  return (
    <AppContextProvider>
      <RouterProvider router={router} />
    </AppContextProvider>
  );
}

export default App;
