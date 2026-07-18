import { FaMinus, FaPlus } from "react-icons/fa";

function OrderItem({ item, increaseQty, decreaseQty }) {
    return (
        <div className="order-item">

            <div>

                <h6>{item.itemName}</h6>

                <small>
                    ₹ {item.price} each
                </small>

            </div>

            <div className="qty-controls">

                <button
                    className="btn btn-danger btn-sm"
                    onClick={() => decreaseQty(item.menuItemId)}
                >
                    <FaMinus />
                </button>

                <span>{item.quantity}</span>

                <button
                    className="btn btn-success btn-sm"
                    onClick={() => increaseQty(item.menuItemId)}
                >
                    <FaPlus />
                </button>

            </div>

            <strong>

                ₹ {item.price * item.quantity}

            </strong>

        </div>
    );
}

export default OrderItem;