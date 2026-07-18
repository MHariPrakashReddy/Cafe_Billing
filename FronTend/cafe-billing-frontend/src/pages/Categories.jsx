import { useEffect, useState } from "react";

import Layout from "../components/Layout";

import {

    getCategories,

    addCategory,

    updateCategory,

    deleteCategory

} from "../services/categoryService";

function Categories() {

    const emptyCategory = {

        name: ""

    };

    const [categories, setCategories] = useState([]);

    const [category, setCategory] = useState(emptyCategory);

    const [search, setSearch] = useState("");

    const [editing, setEditing] = useState(false);

    const [currentId, setCurrentId] = useState(null);

    const [showModal, setShowModal] = useState(false);

    useEffect(() => {

        loadCategories();

    }, []);

    const loadCategories = async () => {

        try {

            const data = await getCategories();

            setCategories(data);

        }

        catch {

            alert("Failed to load categories");

        }

    };

    const openAdd = () => {

        setEditing(false);

        setCurrentId(null);

        setCategory(emptyCategory);

        setShowModal(true);

    };

    const openEdit = (cat) => {

        setEditing(true);

        setCurrentId(cat.id);

        setCategory({

            name: cat.name

        });

        setShowModal(true);

    };

    const saveCategory = async () => {

        try {

            if (editing) {

                await updateCategory(

                    currentId,

                    category

                );

                alert("Category Updated");

            }

            else {

                await addCategory(category);

                alert("Category Added");

            }

            setShowModal(false);

            loadCategories();

        }

        catch {

            alert("Operation Failed");

        }

    };

    const removeCategory = async (id) => {

        if (!window.confirm("Delete this category?")) {

            return;

        }

        try {

            await deleteCategory(id);

            alert("Category Deleted");

            loadCategories();

        }

        catch {

            alert("Delete Failed");

        }

    };

    const filtered = categories.filter(

        (c) =>

            c.name

                .toLowerCase()

                .includes(search.toLowerCase())

    );

    return (

        <Layout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <h2 className="fw-bold">

                        Categories

                    </h2>

                    <button

                        className="btn btn-primary"

                        onClick={openAdd}

                    >

                        + Add Category

                    </button>

                </div>

                <div className="card shadow">

                    <div className="card-body">

                        <div className="row mb-3">

                            <div className="col-md-4">

                                <input

                                    className="form-control"

                                    placeholder="Search Category"

                                    value={search}

                                    onChange={(e) =>

                                        setSearch(

                                            e.target.value

                                        )

                                    }

                                />

                            </div>

                        </div>

                        <table className="table table-hover table-bordered">

                            <thead className="table-dark">

                                <tr>

                                    <th>ID</th>

                                    <th>Name</th>

                                    <th width="180">

                                        Action

                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    filtered.map((cat) => (

                                        <tr key={cat.id}>

                                            <td>

                                                {cat.id}

                                            </td>

                                            <td>

                                                {cat.name}

                                            </td>

                                            <td>

                                                <button

                                                    className="btn btn-warning btn-sm me-2"

                                                    onClick={() =>

                                                        openEdit(cat)

                                                    }

                                                >

                                                    Edit

                                                </button>

                                                <button

                                                    className="btn btn-danger btn-sm"

                                                    onClick={() =>

                                                        removeCategory(cat.id)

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

                    <div

                        className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"

                        style={{

                            background:

                                "rgba(0,0,0,0.5)",

                            zIndex: 9999

                        }}

                    >

                        <div

                            className="card"

                            style={{

                                width: "400px"

                            }}

                        >

                            <div className="card-body">

                                <h4 className="mb-4">

                                    {

                                        editing

                                            ? "Edit Category"

                                            : "Add Category"

                                    }

                                </h4>

                                <input

                                    className="form-control mb-4"

                                    placeholder="Category Name"

                                    value={category.name}

                                    onChange={(e) =>

                                        setCategory({

                                            name:

                                                e.target.value

                                        })

                                    }

                                />

                                <div className="text-end">

                                    <button

                                        className="btn btn-secondary me-2"

                                        onClick={() =>

                                            setShowModal(false)

                                        }

                                    >

                                        Cancel

                                    </button>

                                    <button

                                        className="btn btn-primary"

                                        onClick={saveCategory}

                                    >

                                        Save

                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                }

            </div>

        </Layout>

    );

}

export default Categories;