// DepartmentPage.jsx
import React, { useState, useEffect } from "react";

export default function DepartmentPage() {
  const [departments, setDepartments] = useState(() => {
    const stored = localStorage.getItem("departments");
    return stored ? JSON.parse(stored) : [];
  });

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newDept, setNewDept] = useState({ id: "", name: "", description: "" });

  useEffect(() => {
    localStorage.setItem("departments", JSON.stringify(departments));
  }, [departments]);

  const handleAddClick = () => {
    setNewDept({ id: "", name: "", description: "" });
    setEditingId(null);
    setShowForm(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewDept({ ...newDept, [name]: value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!newDept.name) return;

    if (editingId !== null) {
      setDepartments(departments.map(d => d.id === editingId ? { ...newDept, id: editingId } : d));
    } else {
      const id = departments.length > 0 ? departments[departments.length - 1].id + 1 : 1;
      setDepartments([...departments, { ...newDept, id }]);
    }

    setShowForm(false);
    setEditingId(null);
    setNewDept({ id: "", name: "", description: "" });
  };

  const handleEdit = (dept) => {
    setNewDept(dept);
    setEditingId(dept.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setDepartments(departments.filter(d => d.id !== id));
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Departments</h2>
        <button className="btn btn-success" onClick={handleAddClick}>+ Add Department</button>
      </div>

      {showForm && (
        <div className="card mb-4 shadow-sm p-3">
          <form onSubmit={handleFormSubmit}>
            <div className="row g-3">
              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  placeholder="Department Name"
                  value={newDept.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  name="description"
                  placeholder="Description"
                  value={newDept.description}
                  onChange={handleInputChange}
                />
              </div>
              <div className="col-md-2">
                <button type="submit" className="btn btn-primary">{editingId !== null ? "Update" : "Save"}</button>
                <button type="button" className="btn btn-secondary ms-2" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </div>
          </form>
        </div>
      )}

      <div className="card shadow-sm">
        <table className="table table-bordered mb-0">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center">No departments found.</td>
              </tr>
            ) : (
              departments.map(dept => (
                <tr key={dept.id}>
                  <td>{dept.id}</td>
                  <td>{dept.name}</td>
                  <td>{dept.description}</td>
                  <td>
                    <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(dept)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(dept.id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
