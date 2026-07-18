import { useState } from "react";
import { generateBill } from "../services/billService";

function BillModal({ orderId, onClose, onSuccess }) {
    const [paymentMethod, setPaymentMethod] = useState("Cash");

    const handleGenerate = async () => {
        try {
            await generateBill({
                orderId,
                paymentMethod
            });

            alert("Bill Generated Successfully");

            if (onSuccess) {
                onSuccess();
            }

            onClose();
        } catch (error) {
            console.log(error);
            alert("Failed to generate bill");
        }
    };

    return (
        <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
            style={{
                background: "rgba(0,0,0,0.5)",
                zIndex: 9999
            }}
        >
            <div className="card shadow" style={{ width: "400px" }}>
                <div className="card-body">

                    <h3 className="mb-4">
                        Generate Bill
                    </h3>

                    <div className="mb-3">

                        <label className="form-label">
                            Payment Method
                        </label>

                        <select
                            className="form-select"
                            value={paymentMethod}
                            onChange={(e) =>
                                setPaymentMethod(e.target.value)
                            }
                        >
                            <option>Cash</option>
                            <option>Card</option>
                            <option>UPI</option>
                        </select>

                    </div>

                    <div className="text-end">

                        <button
                            className="btn btn-secondary me-2"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            className="btn btn-success"
                            onClick={handleGenerate}
                        >
                            Generate
                        </button>

                    </div>

                </div>
            </div>
        </div>
    );
}

export default BillModal;