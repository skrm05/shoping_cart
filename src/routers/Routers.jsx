import Home from "../components/Home";
import MainLyout from "../main_layout/MainLyout";

import { createBrowserRouter } from "react-router-dom";
import Cart from "../pages/Cart";

let routers = createBrowserRouter([
  {
    path: "/",
    element: <MainLyout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
    ],
  },
]);

export default routers;
