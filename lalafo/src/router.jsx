import {createBrowserRouter} from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Servise from "./pages/Servise";
import Profile from "./pages/Profile";
import Image from "./pages/Image";

const myRouter = createBrowserRouter ([
    {
        path:"/",
        element:<Layout/>,
        children: [
            {
                path:"",
                element:<Home/>
            },
            {
                path:"about",
                element:<About/>
            },
            {
                path:"contact",
                element:<Contact/>
            },
             {
                path:"servise",
                element:<Servise/>
            },
              {
                path:"profile",
                element:<Profile/>
            },
                {
                path:"image",
                element:<Image/>
            },
        ]
    }
])

export default myRouter