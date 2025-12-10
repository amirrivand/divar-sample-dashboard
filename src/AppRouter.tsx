import { createBrowserRouter, Navigate, type RouteObject } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from "./components/layouts/MainLayout";
import ToursPage from "./views/Tours";

const routes: RouteObject[] = [
  {
    Component: MainLayout,
    children: [
      {
        path: "tours",
        element: <ToursPage />,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate replace to="/tours" />,
  },
];

export default function AppRouter() {
  const router = createBrowserRouter(routes);

  return <RouterProvider router={router} />;
}
