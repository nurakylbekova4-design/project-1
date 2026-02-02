import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Servis from "./pages/Servis";
import Contact from "./pages/Contact";

const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Home />
    },
    {
        path: "/about",
        element: <About />
    },
    {
        path: "/servis",
        element: <Servis />
    },
     {
        path: "/contact",
        element: <Contact />
    },
])

export default myRouter
// path жаны терминал ачылган сайын кете берет флеш жазса флещ чыгат абоут чыкса абаут болот