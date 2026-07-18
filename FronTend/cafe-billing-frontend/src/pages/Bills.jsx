import { useEffect, useState } from "react";

import Layout from "../components/Layout";

import { getBills } from "../services/billService";

function Bills() {

    const [bills, setBills] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {
        loadBills();
    }, []);

    const loadBills = async () => {

        try {

            const data = await getBills();

            setBills(data);

        } catch (error) {

            console.log(error);

            alert("Failed to load bills");

        }

    };

    const filteredBills = bills.filter((bill) => {

        const keyword = search.toLowerCase();

        return (
            bill.customerName.toLowerCase().includes(keyword) ||
            bill.billNumber.toLowerCase().includes(keyword)
        );

    });

    return (

        <Layout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <h2>

                        Bills

                    </h2>

                    <input

                        className="form-control"

                        style={{ width: "300px" }}

                        placeholder="Search Bill..."

                        value={search}

                        onChange={(e) =>
                            setSearch(e.target.value)
                        }

                    />

                </div>

                <div className="card shadow">

                    <div className="card-body">

                        <table className="table table-bordered table-hover">

                            <thead className="table-dark">

                                <tr>

                                    <th>ID</th>

                                    <th>Bill No</th>

                                    <th>Customer</th>

                                    <th>Subtotal</th>

                                    <th>GST</th>

                                    <th>Grand Total</th>

                                    <th>Payment</th>

                                    <th>Date</th>

                                </tr>

                            </thead>

                            <tbody>

                                {filteredBills.map((bill) => (

                                    <tr key={bill.id}>

                                        <td>{bill.id}</td>

                                        <td>{bill.billNumber}</td>

                                        <td>{bill.customerName}</td>

                                        <td>₹ {bill.subtotal}</td>

                                        <td>₹ {bill.gst}</td>

                                        <td>

                                            <strong>

                                                ₹ {bill.grandTotal}

                                            </strong>

                                        </td>

                                        <td>

                                            <span className="badge bg-success">

                                                {bill.paymentMethod}

                                            </span>

                                        </td>

                                        <td>

                                            {bill.billDate
                                                ?.replace("T", " ")
                                                ?.substring(0, 16)}

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default Bills;