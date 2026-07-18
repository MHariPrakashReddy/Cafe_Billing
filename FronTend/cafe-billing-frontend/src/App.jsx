import { Routes, Route, useLocation } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Categories from "./pages/Categories";
import Menu from "./pages/Menu";
import Orders from "./pages/Orders";
import Bills from "./pages/Bills";
import OrderHistory from "./pages/OrderHistory";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import ProtectedRoute from "./components/ProtectedRoute";


function Layout() {

    return (

        <>
            <Navbar />

            <Sidebar />


            <div className="main-content">

                <Routes>

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/users"
                        element={<Users />}
                    />

                    <Route
                        path="/categories"
                        element={<Categories />}
                    />

                    <Route
                        path="/menu"
                        element={<Menu />}
                    />

                    <Route
                        path="/orders"
                        element={<Orders />}
                    />

                    <Route
                        path="/bills"
                        element={<Bills />}
                    />

                    <Route
                        path="/order-history"
                        element={<OrderHistory />}
                    />

                </Routes>

            </div>

        </>

    );

}



function App() {


    return (

        <Routes>


            <Route
                path="/"
                element={<Login />}
            />


            <Route
                path="/*"
                element={
                    <ProtectedRoute>
                        <Layout />
                    </ProtectedRoute>
                }
            />


        </Routes>

    );

}


export default App;