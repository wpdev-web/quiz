import { createBrowserRouter, RouterProvider } from "react-router-dom";

import HomePage from "./pages/Home";
import ProductPage from "./pages/Product";
import RootLayout from "./pages/RootLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [ 
     { path: "/", element: <HomePage /> }, 
      {path: "/product", element: <ProductPage /> },
    ],
  }

  // Add other routes here as needed
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
