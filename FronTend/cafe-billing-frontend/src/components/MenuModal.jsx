import { useEffect, useState } from "react";

import {
    addMenuItem,
    updateMenuItem
} from "../services/menuService";

import { getCategories } from "../services/categoryService";

function MenuModal({ item, onClose }) {

    const [categories, setCategories] = useState([]);

    const [formData, setFormData] = useState({

        itemName: "",

        price: "",

        categoryId: ""

    });

    useEffect(() => {

        loadCategories();

        if (item) {

            setFormData({

                itemName: item.itemName,

                price: item.price,

                categoryId: item.category
                    ? item.category.id
                    : ""

            });

        }

    }, [item]);

    const loadCategories = async () => {

        try {

            const data = await getCategories();

            setCategories(data);

        }

        catch (error) {

            console.log(error);

            alert("Failed to load categories");

        }

    };

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const saveItem = async () => {

        if (formData.itemName.trim() === "") {

            alert("Enter Item Name");

            return;

        }

        if (formData.price <= 0) {

            alert("Enter Valid Price");

            return;

        }

        if (formData.categoryId === "") {

            alert("Select Category");

            return;

        }

        try {

            if (item) {

                await updateMenuItem(

                    item.id,

                    formData

                );

                alert("Menu Item Updated");

            }

            else {

                await addMenuItem(formData);

                alert("Menu Item Added");

            }

            onClose();

        }

        catch (error) {

            console.log(error);

            alert("Operation Failed");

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

            <div

                className="card shadow"

                style={{ width: "500px" }}

            >

                <div className="card-body">

                    <h4 className="mb-4">

                        {

                            item

                                ? "Edit Menu Item"

                                : "Add Menu Item"

                        }

                    </h4>

                    <div className="mb-3">

                        <label className="form-label">

                            Item Name

                        </label>

                        <input

                            type="text"

                            name="itemName"

                            className="form-control"

                            value={formData.itemName}

                            onChange={handleChange}

                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">

                            Price

                        </label>

                        <input

                            type="number"

                            name="price"

                            className="form-control"

                            value={formData.price}

                            onChange={handleChange}

                        />

                    </div>

                    <div className="mb-4">

                        <label className="form-label">

                            Category

                        </label>

                        <select

                            name="categoryId"

                            className="form-select"

                            value={formData.categoryId}

                            onChange={handleChange}

                        >

                            <option value="">

                                Select Category

                            </option>

                            {

                                categories.map((cat) => (

                                    <option

                                        key={cat.id}

                                        value={cat.id}

                                    >

                                        {cat.name}

                                    </option>

                                ))

                            }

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

                            className="btn btn-primary"

                            onClick={saveItem}

                        >

                            {

                                item

                                    ? "Update"

                                    : "Save"

                            }

                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default MenuModal;