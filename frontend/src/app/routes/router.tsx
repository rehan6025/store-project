import { createBrowserRouter, Navigate } from "react-router";
import { RootLayout } from "@/app/layouts/RootLayout.tsx";
import { LoginPage } from "@/features/auth/pages/LoginPage.tsx";
import { SignupPage } from "@/features/auth/pages/SignupPage.tsx";
import { Dashboard } from "@/features/dashboard/Dashboard.tsx";
import { BuilderPage } from "@/features/builder";
import HomePage from "@/pages/HomePage/HomePage.tsx";
import { ROUTES } from "./paths";

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "login", element: <LoginPage /> },
      { path: "signup", element: <SignupPage /> },
      { path: "dashboard", element: <Dashboard /> },
      {
        path: "builder",
        children: [
          { index: true, element: <BuilderPage mode="site" /> },
          { path: "product", element: <BuilderPage mode="product" /> },
        ],
      },
      { path: "*", element: <Navigate to={ROUTES.HOME} replace /> },
    ],
  },
]);
