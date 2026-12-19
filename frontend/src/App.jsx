import React from 'react'
import './App.css';
import Register from "./pages/Register";
import Login from "./pages/Login";  
import Upload from "./pages/Upload";

import {createBrowserRouter, RouterProvider} from "react-router-dom";

const router = createBrowserRouter([
    {   path: "/",
        element: <Login/>

    },
    {
        path: "/register",
        element: <Register/>
    },
    {
        path: "/login",
        element: <Login/>
    },
    {
        path: "/upload",
        element: <Upload/>
    }
]);

function App() {
    return (
        <div>
            <RouterProvider router={router}/>
        </div>
    );
}

export default App;
