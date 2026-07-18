import { useEffect, useState } from "react";

import Layout from "../components/Layout";
import BillModal from "../components/BillModal";

import {
    getOrders,
    deleteOrder
} from "../services/orderService";

function OrderHistory() {

    const [orders, setOrders] = useState([]);

    const [selectedOrder, setSelectedOrder] = useState(null);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {

        try {

            const data = await getOrders();

            setOrders(data);

        } catch (error) {

            console.log(error);

            alert("Failed to load orders");

        }

    };

    const removeOrder = async (id) => {

        if (!window.confirm("Delete this order?")) {
            return;
        }

        try {

            await deleteOrder(id);

            alert("Order Deleted");

            loadOrders();

        } catch (error) {

            console.log(error);

            alert("Delete Failed");

        }

    };

    return (

        <Layout>

            <div className="container-fluid">

                <h2 className="mb-4">
                    Order History
                </h2>

                <div className="card shadow">

                    <div className="card-body">

                        <table className="table table-bordered table-hover">

                            <thead className="table-dark">

                                <tr>

                                    <th>ID</th>

                                    <th>Customer</th>

                                    <th>Total</th>

                                    <th>Items</th>

                                    <th width="220">
                                        Actions
                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {orders.map((order) => (

                                    <tr key={order.id}>

                                        <td>{order.id}</td>

                                        <td>{order.customerName}</td>

                                        <td>
                                            ₹ {order.totalAmount}
                                        </td>

                                        <td>

                                            {order.items.length}

                                        </td>

                                        <td>

                                            <button
                                                className="btn btn-success btn-sm me-2"
                                                onClick={() =>
                                                    setSelectedOrder(order.id)
                                                }
                                            >
                                                Generate Bill
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    removeOrder(order.id)
                                                }
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>

                {selectedOrder && (

                    <BillModal

                        orderId={selectedOrder}

                        onClose={() =>
                            setSelectedOrder(null)
                        }

                        onSuccess={loadOrders}

                    />

                )}

            </div>

        </Layout>

    );

}

export default OrderHistory;