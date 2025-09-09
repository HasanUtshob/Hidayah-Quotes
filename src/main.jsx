import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { Router } from "./routes/Router.jsx";
import AuthProvider from "./Context/Provider/AuthProvider.jsx";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <RouterProvider router={Router}></RouterProvider>
  </AuthProvider>
);
