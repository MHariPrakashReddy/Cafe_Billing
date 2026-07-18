import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import MenuModal from "../components/MenuModal.jsx";

import {
    getMenuItems,
    deleteMenuItem
} from "../services/menuService";

function Menu() {

    const [menuItems, setMenuItems] = useState([]);

    const [search, setSearch] = useState("");

    const [showModal, setShowModal] = useState(false);

    const [editingItem, setEditingItem] = useState(null);

    useEffect(() => {

        loadMenu();

    }, []);

    const loadMenu = async () => {

        try {

            const data = await getMenuItems();

            setMenuItems(data);

        }

        catch (error) {

            console.log(error);

            alert("Failed to load menu");

        }

    };

    const openAdd = () => {

        setEditingItem(null);

        setShowModal(true);

    };

    const openEdit = (item) => {

        setEditingItem(item);

        setShowModal(true);

    };

    const deleteItem = async (id) => {

        if (!window.confirm("Delete this menu item?")) {

            return;

        }

        try {

            await deleteMenuItem(id);

            alert("Menu Item Deleted");

            loadMenu();

        }

        catch (error) {

            console.log(error);

            alert("Delete Failed");

        }

    };

    const filteredItems = menuItems.filter((item) =>
        item.itemName.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <Layout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <h2 className="fw-bold">

                        Menu Items

                    </h2>

                    <button
                        className="btn btn-primary"
                        onClick={openAdd}
                    >

                        + Add Item

                    </button>

                </div>

                <div className="card shadow">

                    <div className="card-body">

                        <div className="row mb-3">

                            <div className="col-md-4">

                                <input
                                    className="form-control"
                                    placeholder="Search menu..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                />

                            </div>

                        </div>

                        <table className="table table-hover table-bordered">

                            <thead className="table-dark">

                                <tr>

                                    <th>ID</th>

                                    <th>Item</th>

                                    <th>Category</th>

                                    <th>Price</th>

                                    <th width="180">

                                        Action

                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    filteredItems.map((item) => (

                                        <tr key={item.id}>

                                            <td>{item.id}</td>

                                            <td>

                                                {item.itemName}

                                            </td>

                                            <td>

                                                {

                                                    item.category
                                                        ? item.category.name
                                                        : "-"

                                                }

                                            </td>

                                            <td>

                                                ₹ {item.price}

                                            </td>

                                            <td>

                                                <button
                                                    className="btn btn-warning btn-sm me-2"
                                                    onClick={() =>
                                                        openEdit(item)
                                                    }
                                                >

                                                    Edit

                                                </button>

                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() =>
                                                        deleteItem(item.id)
                                                    }
                                                >

                                                    Delete

                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                }

                            </tbody>

                        </table>

                    </div>

                </div>

                {

                    showModal &&

                    <MenuModal

                        item={editingItem}

                        onClose={() => {

                            setShowModal(false);

                            loadMenu();

                        }}

                    />

                }

            </div>

        </Layout>

    );

}

export default Menu;