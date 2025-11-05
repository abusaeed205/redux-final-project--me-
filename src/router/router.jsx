import { createBrowserRouter } from "react-router";
import Layout from "../layout/Layout";
import Home from "../pages/Home/Home";
import AddNewUser from "../Components/AddNewUser/AddNewUser";
import UpdateUser from "../Components/Update User/UpdateUser";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout></Layout>,
        children: [
            {
                path: "/",
                element: <Home></Home>
            },
            {
                path: "/addnewuser",
                element: <AddNewUser></AddNewUser>
            },
            {
                path: "/editeuser/:id",
                element: <UpdateUser></UpdateUser>
            }
        ]
    },
]);