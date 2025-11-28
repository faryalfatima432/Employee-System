import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function AdminProfile() {
  // Load admins from localStorage or set default admin
  const [admins, setAdmins] = useState(() => {
    const storedAdmins = localStorage.getItem("admins");
    return storedAdmins
      ? JSON.parse(storedAdmins)
      : [{ id: 1, email: "admin@example.com", password: "admin123" }];
  });

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newAdmin, setNewAdmin] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("admins", JSON.stringify(admins));
  }, [admins]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAdmin({ ...newAdmin, [name]: value });
  };

  const handleAddClick = () => {
    setNewAdmin({ email: "", password: "" });
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = (admin) => {
    setNewAdmin({ email: admin.email, password: admin.password });
    setEditingId(admin.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this admin?")) {
      setAdmins(admins.filter(adm => adm.id !== id));
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!newAdmin.email || !newAdmin.password) return;

    if (editingId !== null) {
      // Update existing admin
      setAdmins(admins.map(adm => adm.id === editingId ? { ...adm, ...newAdmin } : adm));
      setMessage("Admin updated successfully!");
    } else {
      // Add new admin
      const id = admins.length > 0 ? admins[admins.length - 1].id + 1 : 1;
      setAdmins([...admins, { id, ...newAdmin }]);
      setMessage("New admin added successfully!");
    }

    setShowForm(false);
    setEditingId(null);
    setNewAdmin({ email: "", password: "" });
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Admin Management</h2>

      {message && <div className="alert alert-success">{message}</div>}

      <div className="mb-3">
        <button className="btn btn-success" onClick={handleAddClick}>+ Add Admin</button>
      </div>

      {showForm && (
        <form className="mb-4 border p-3 rounded" onSubmit={handleFormSubmit}>
          <div className="row g-3">
            <div className="col-md-5">
              <input
                type="email"
                className="form-control"
                name="email"
                placeholder="Email"
                value={newAdmin.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="col-md-5">
              <input
                type="password"
                className="form-control"
                name="password"
                placeholder="Password"
                value={newAdmin.password}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-primary w-100">
                {editingId !== null ? "Update" : "Add"}
              </button>
            </div>
          </div>
        </form>
      )}

      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Password</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {admins.map((adm) => (
            <tr key={adm.id}>
              <td>{adm.id}</td>
              <td>{adm.email}</td>
              <td>{adm.password}</td>
              <td>
                <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(adm)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(adm.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {admins.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center">No admins found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
