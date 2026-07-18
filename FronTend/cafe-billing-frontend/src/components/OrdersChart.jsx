import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

function OrdersChart() {

    const data = {
        labels: ["Completed", "Pending", "Cancelled"],
        datasets: [
            {
                data: [65, 25, 10],
                backgroundColor: [
                    "#22c55e",
                    "#f59e0b",
                    "#ef4444",
                ],
            },
        ],
    };

    return (
        <div className="chart-card">
            <h5>Order Status</h5>
            <Doughnut data={data} />
        </div>
    );
}

export default OrdersChart;