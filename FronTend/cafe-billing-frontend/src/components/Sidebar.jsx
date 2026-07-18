import { NavLink } from "react-router-dom";

import {
    FaCoffee,
    FaTachometerAlt,
    FaUsers,
    FaList,
    FaUtensils,
    FaShoppingCart,
    FaHistory,
    FaFileInvoiceDollar,
} from "react-icons/fa";


function Sidebar() {


    const menuItems = [

        {
            name: "Dashboard",
            path: "/dashboard",
            icon: <FaTachometerAlt />
        },

        {
            name: "Users",
            path: "/users",
            icon: <FaUsers />
        },

        {
            name: "Categories",
            path: "/categories",
            icon: <FaList />
        },

        {
            name: "Menu Items",
            path: "/menu",
            icon: <FaUtensils />
        },

        {
            name: "Orders",
            path: "/orders",
            icon: <FaShoppingCart />
        },

        {
            name: "Order History",
            path: "/order-history",
            icon: <FaHistory />
        },

        {
            name: "Bills",
            path: "/bills",
            icon: <FaFileInvoiceDollar />
        }

    ];



    return (

        <aside className="sidebar">


            <div className="sidebar-logo">

                <FaCoffee className="logo-icon" />

                <span>
                    Cafe Billing
                </span>

            </div>



            <ul className="sidebar-menu">


                {
                    menuItems.map((item)=>(


                        <li key={item.path}>


                            <NavLink

                                to={item.path}

                                className={({isActive}) =>
                                    isActive ? "active" : ""
                                }

                            >


                                <span className="menu-icon">

                                    {item.icon}

                                </span>


                                <span>

                                    {item.name}

                                </span>


                            </NavLink>


                        </li>


                    ))
                }


            </ul>



        </aside>


    );

}


export default Sidebar;