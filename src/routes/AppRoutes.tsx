import { createBrowserRouter, RouteObject } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import TasksPage from "../pages/TasksPage";

export const routes: RouteObject[] = [
    {
        path:'/',
        element: <MainLayout />,
        children:[
            {
                index:true,
                path:'/',
                element:<TasksPage/>
            }
        ]
    }
]

export const AppRoutes  = createBrowserRouter(routes)

