import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import { getDashboard } from "../services/dashboardService";
import SalesChart from "../components/SalesChart";
import OrdersChart from "../components/OrdersChart";
import {
    FaUsers,
    FaList,
    FaUtensils,
    FaShoppingCart,
    FaFileInvoiceDollar,
    FaRupeeSign
} from "react-icons/fa";


function Dashboard() {


    const [dashboard, setDashboard] = useState({

        totalUsers: 0,
        totalCategories: 0,
        totalMenuItems: 0,
        totalOrders: 0,
        totalBills: 0,
        totalSales: 0

    });



    useEffect(() => {

        loadDashboard();

    }, []);



    const loadDashboard = async () => {

        try {

            const data = await getDashboard();

            setDashboard(data);


        } catch (error) {

            console.log("Dashboard Error:", error);

        }

    };



    const cards = [

        {
            title: "Total Users",
            value: dashboard.totalUsers,
            icon: <FaUsers />,
            color: "primary"
        },

        {
            title: "Categories",
            value: dashboard.totalCategories,
            icon: <FaList />,
            color: "success"
        },

        {
            title: "Menu Items",
            value: dashboard.totalMenuItems,
            icon: <FaUtensils />,
            color: "warning"
        },

        {
            title: "Orders",
            value: dashboard.totalOrders,
            icon: <FaShoppingCart />,
            color: "info"
        },

        {
            title: "Bills",
            value: dashboard.totalBills,
            icon: <FaFileInvoiceDollar />,
            color: "danger"
        },

        {
            title: "Total Sales",
            value: "₹ " + dashboard.totalSales,
            icon: <FaRupeeSign />,
            color: "dark"
        }

    ];



    return (

        <>

            <h2 className="mb-4 fw-bold">
                Dashboard
            </h2>


            <div className="row g-4">


                {
                    cards.map((card, index) => (

                        <DashboardCard

                            key={index}

                            title={card.title}

                            value={card.value}

                            icon={card.icon}

                            color={card.color}

                        />

                    ))
                }


            </div>
            <div className="row mt-4">

    <div className="col-lg-8">
        <SalesChart />
    </div>

    <div className="col-lg-4">
        <OrdersChart />
    </div>

</div>


        </>

    );

}


export default Dashboard;