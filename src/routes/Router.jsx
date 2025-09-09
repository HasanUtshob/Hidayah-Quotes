import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../Page/Home";
import Login from "../Page/Login";
import Registration from "../Page/Registration";
import AddQuote from "../Page/AddQuote";
import QuotesList from "../Page/QuotesList";
import MyQuotes from "../Page/MyQuotes";
import ReviewQuotes from "../Page/ReviewQuotes";
import PrivateRoute from "./PrivateRoute";
import AdminRoute from "./AdminRoute";

export const Router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
        path: "login",
        element: <Login></Login>,
      },
      {
        path: "registration",
        element: <Registration></Registration>,
      },
      {
        path: "add-quote",
        element: (
          <PrivateRoute>
            <AddQuote></AddQuote>
          </PrivateRoute>
        ),
      },
      {
        path: "quotes",
        element: <QuotesList></QuotesList>,
      },
      {
        path: "my-quotes",
        element: (
          <PrivateRoute>
            <MyQuotes></MyQuotes>
          </PrivateRoute>
        ),
      },
      {
        path: "review-quotes",
        element: (
          <AdminRoute>
            <ReviewQuotes></ReviewQuotes>
          </AdminRoute>
        ),
      },
    ],
  },
]);
