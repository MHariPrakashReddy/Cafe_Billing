import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FaUserCircle,
    FaSignOutAlt,
    FaCalendarAlt,
} from "react-icons/fa";

import { AuthContext } from "../context/AuthContext";


function Navbar() {

    const navigate = useNavigate();

    const { logout } = useContext(AuthContext);

    const [date, setDate] = useState(new Date());


    useEffect(() => {

        const timer = setInterval(() => {
            setDate(new Date());
        }, 1000);


        return () => clearInterval(timer);

    }, []);



    const handleLogout = () => {

        logout();

        navigate("/");

    };


    return (

        <nav className="top-navbar">

            <div className="navbar-brand">

                ☕ Cafe Billing System

            </div>


            <div className="navbar-right">


                <div className="navbar-date">

                    <FaCalendarAlt />

                    <span>
                        {date.toLocaleDateString()}
                    </span>

                </div>



                <div className="navbar-user">

                    <FaUserCircle />

                    <span>
                        Admin
                    </span>

                </div>



                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >

                    <FaSignOutAlt />

                    Logout

                </button>


            </div>


        </nav>

    );

}


export default Navbar;