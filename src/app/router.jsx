import { createBrowserRouter } from "react-router-dom";
import { Provider } from "../shared/components/Provider";
import App from "./App";
import HomePage from "../pages/HomePage";
import ProductsPage from "../pages/ProductsPage";
import ProductsDetailPage from "../pages/ProductsDetailPage";
import NotFoundPage from "../pages/NotFoundPage";
import CreateProductPage from "../pages/CreateProductPage";
import EditProductPage from "../pages/EditProductPage";
import PostsPage from "../pages/PostsPage";
import PostDetailPage from "../pages/PostDetailPage";
import RecipesPage from "../pages/RecipesPage";
import LoginPage from "../pages/LoginPage";
import ProfilePage from "../pages/ProfilePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "products",
        element: <ProductsPage />,
      },
      {
        path: "products/:id",
        element: <ProductsDetailPage />,
      },
      {
        path: "products/create",
        element: <CreateProductPage />,
      },
      {
        path: "products/edit/:id",
        element: <EditProductPage />,
      },
      {
        path: "posts",
        element: <PostsPage />,
      },
      {
        path: "posts/:id",
        element: <PostDetailPage />,
      },
      {
        path: "recipes",
        element: <RecipesPage />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        element: <Provider />,
        children: [
          {
            path: "profile",
            element: <ProfilePage />,
          },
        ]
      }
    ],
  },
]);
