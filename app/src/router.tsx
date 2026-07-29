import { createBrowserRouter, Outlet } from "react-router-dom";

import Layout from "./components/layout/Layout";

import Home from "./pages/Home/Home";
import Agenda from "./pages/Agenda/Agenda";
import Workload from "./pages/Workload/Workload";
import Vehicles from "./pages/Vehicles/Vehicles";
import Operators from "./pages/Operators/Operators";
import Dashboard from "./pages/Dashboard/Dashboard";
import Settings from "./pages/Settings/Settings";

function AppLayout() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/agenda",
        element: <Agenda />,
      },
      {
        path: "/workload",
        element: <Workload />,
      },
      {
        path: "/vehicles",
        element: <Vehicles />,
      },
      {
        path: "/operators",
        element: <Operators />,
      },
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/settings",
        element: <Settings />,
      },
    ],
  },
]);