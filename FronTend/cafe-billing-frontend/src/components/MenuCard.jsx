import { FaPlus } from "react-icons/fa";

function MenuCard({ item, onAdd }) {

    const image = `/images/${item.image}`;

    return (
        <div className="col-md-6 col-lg-4 mb-4">

            <div className="menu-card">

                <img
                    src={image}
                    alt={item.itemName}
                    className="menu-image"
                    onError={(e) => {
                        e.target.src = "/images/default.jpg";
                    }}
                />

                <div className="menu-body">

                    <span className="category-badge">
                        {item.category?.name}
                    </span>

                    <h5 className="mt-3">
                        {item.itemName}
                    </h5>

                    <h4 className="price">
                        ₹ {item.price}
                    </h4>

                    <button
                        className="btn btn-primary w-100 mt-3"
                        onClick={() => onAdd(item)}
                    >
                        <FaPlus className="me-2" />
                        Add to Order
                    </button>

                </div>

            </div>

        </div>
    );

}

export default MenuCard;