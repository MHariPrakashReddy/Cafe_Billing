import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import {
  getUsers,
  addUser,
  updateUser,
  deleteUser,
} from "../services/userService";

function Users() {
  const emptyUser = {
    name: "",
    email: "",
    password: "",
    contactNumber: "",
    role: "CASHIER",
    status: "ACTIVE",
  };

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [user, setUser] = useState(emptyUser);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      console.log(error);
      alert("Failed to load users");
    }
  };

  const openAdd = () => {
    setEditing(false);
    setCurrentId(null);
    setUser(emptyUser);
    setShowForm(true);
  };

  const openEdit = (u) => {
    setEditing(true);
    setCurrentId(u.id);

    setUser({
      name: u.name,
      email: u.email,
      password: "",
      contactNumber: u.contactNumber,
      role: u.role,
      status: u.status,
    });

    setShowForm(true);
  };

  const saveUser = async () => {
    try {
      if (editing) {
        await updateUser(currentId, user);
        alert("User Updated Successfully");
      } else {
        await addUser(user);
        alert("User Added Successfully");
      }

      setShowForm(false);
      loadUsers();
    } catch (error) {
      console.log(error);
      alert("Operation Failed");
    }
  };

  const removeUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await deleteUser(id);
      alert("User Deleted");
      loadUsers();
    } catch (error) {
      console.log(error);
      alert("Delete Failed");
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      <div className="container-fluid">

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">Users</h2>

          <button
            className="btn btn-primary"
            onClick={openAdd}
          >
            + Add User
          </button>
        </div>

        <div className="card shadow">

          <div className="card-body">

            <div className="row mb-3">

              <div className="col-md-4">

                <input
                  className="form-control"
                  placeholder="Search user..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

              </div>

            </div>

            <table className="table table-hover table-bordered">

              <thead className="table-dark">

                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th width="180">Action</th>
                </tr>

              </thead>

              <tbody>

                {filteredUsers.map((u) => (

                  <tr key={u.id}>

                    <td>{u.id}</td>

                    <td>{u.name}</td>

                    <td>{u.email}</td>

                    <td>{u.contactNumber}</td>

                    <td>
                      <span
                        className={
                          u.role === "ADMIN"
                            ? "badge bg-danger"
                            : "badge bg-success"
                        }
                      >
                        {u.role}
                      </span>
                    </td>

                    <td>
                      <span
                        className={
                          u.status === "ACTIVE"
                            ? "badge bg-success"
                            : "badge bg-secondary"
                        }
                      >
                        {u.status}
                      </span>
                    </td>

                    <td>

                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => openEdit(u)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeUser(u.id)}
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

        {showForm && (

          <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
            style={{
              background: "rgba(0,0,0,0.5)",
              zIndex: 9999,
            }}
          >

            <div className="card shadow" style={{ width: "500px" }}>

              <div className="card-body">

                <h4 className="mb-4">
                  {editing ? "Edit User" : "Add User"}
                </h4>

                <input
                  className="form-control mb-3"
                  placeholder="Name"
                  value={user.name}
                  onChange={(e) =>
                    setUser({ ...user, name: e.target.value })
                  }
                />

                <input
                  className="form-control mb-3"
                  placeholder="Email"
                  value={user.email}
                  onChange={(e) =>
                    setUser({ ...user, email: e.target.value })
                  }
                />

                <input
                  type="password"
                  className="form-control mb-3"
                  placeholder={
                    editing
                      ? "Leave blank to keep password"
                      : "Password"
                  }
                  value={user.password}
                  onChange={(e) =>
                    setUser({ ...user, password: e.target.value })
                  }
                />

                <input
                  className="form-control mb-3"
                  placeholder="Contact Number"
                  value={user.contactNumber}
                  onChange={(e) =>
                    setUser({
                      ...user,
                      contactNumber: e.target.value,
                    })
                  }
                />

                <select
                  className="form-select mb-3"
                  value={user.role}
                  onChange={(e) =>
                    setUser({ ...user, role: e.target.value })
                  }
                >
                  <option>ADMIN</option>
                  <option>CASHIER</option>
                </select>

                <select
                  className="form-select mb-4"
                  value={user.status}
                  onChange={(e) =>
                    setUser({ ...user, status: e.target.value })
                  }
                >
                  <option>ACTIVE</option>
                  <option>INACTIVE</option>
                </select>

                <div className="text-end">

                  <button
                    className="btn btn-secondary me-2"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>

                  <button
                    className="btn btn-primary"
                    onClick={saveUser}
                  >
                    Save
                  </button>

                </div>

              </div>

            </div>

          </div>

        )}

      </div>
    </Layout>
  );
}

export default Users;