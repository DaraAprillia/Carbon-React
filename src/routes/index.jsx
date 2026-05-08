import { createBrowserRouter } from "react-router-dom";
import Template from "../Template";
import Home from "../pages/Home";
import Regional from "../pages/Regional";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Template />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/regional",
                element: <Regional />
            }
        ]
    }
]);