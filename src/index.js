import React from "react";
import ReactDOM from "react-dom/client";

import Home from "./Home";
import About from "./About";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from "./Root";
import Single from "./Single";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "/",
        element: <Home />,
        loader: async () => {
          const req = await fetch("https://jsonplaceholder.typicode.com/posts");
          const data = await req.json();
          return {
            data: data,
          };
        },
      },
      {
        path: "/post/:postId",
        element: <Single />,
        loader: async ({ params }) => {
          const postId = params.postId;

          const req = await fetch(
            `https://jsonplaceholder.typicode.com/posts/${postId}`
          );
          const data = await req.json();

          return {
            id: postId,
            data: data,
          };
        },
      },
      {
        path: "/about",
        element: <About />,
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={router}></RouterProvider>);
