import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import App from "../App";
import Root from "../Components/Root";
import Error from "../Components/Error";
import Register from "../Components/Register";
import Login from "../Components/Login";
import Home from "../Layouts/Home";
import Details from "../Components/Details";
import Table from "../Components/Table";
import Private from "../Context/Private";
import AddPlants from "../Components/AddPlanst_updatePlants/AddPlants";
import Redirect from "../Context/Redirect";
import MyPlants from "../Components/MyPlants";

import Update from "../Components/Update";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement: <Error></Error>,
    children: [
      {
        index: true,
        element: <Home></Home>,
        loader: () => fetch("https://server-plant-care-tracker.vercel.app/plants"),
        hydrateFallbackElement: <span className="loading loading-ring loading-xl"></span>
      },

      {
        path: "/update/:id",
        element: <Private><Update></Update></Private>,
        loader: () => fetch("https://server-plant-care-tracker.vercel.app/plants"),
        hydrateFallbackElement: <span className="loading loading-ring loading-xl"></span>
      },
      {
        path: "register",
        element: <Redirect><Register></Register></Redirect>
      },
      
      {
        path: "myplants",
        element: <Private><MyPlants></MyPlants></Private>,
        loader: () => fetch("https://server-plant-care-tracker.vercel.app/plants"),
        hydrateFallbackElement: <span className="loading loading-ring loading-xl"></span>
      },
      {
        path: "login",
        element: <Redirect><Login></Login></Redirect>
        
      },
      {
        path: "details/:id",
        element: <Private><Details></Details></Private>,
        loader: () => fetch("https://server-plant-care-tracker.vercel.app/plants"),
        hydrateFallbackElement: <span className="loading loading-ring loading-xl"></span>
      },
      {
        path: 'allplants',
        element: <Table></Table>,
        loader: () => fetch("https://server-plant-care-tracker.vercel.app/plants"),
        hydrateFallbackElement: <span className="loading loading-ring loading-xl"></span>
      },
      {
        path: "addplants",
        element: <Private><AddPlants></AddPlants></Private>
      }
    ]
  },



]);