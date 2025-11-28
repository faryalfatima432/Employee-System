import React, { useState, useEffect } from "react";

export default function EmployeePage() {
  const [employees, setEmployees] = useState(() => {
    const storedEmployees = localStorage.getItem('employees');
    return storedEmployees ? JSON.parse(storedEmployees) : [];
  });

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newEmployee, setNewEmployee] = useState({
    id: "", image: "", name: "", department: "", email: "", phone: "", address: "", position: "Active", salary: "", password: ""
  });

  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  const handleAddClick = () => {
    setNewEmployee({ id: "", image: "", name: "", department: "", email: "", phone: "", address: "", position: "Active", salary: "", password: "" });
    setEditingId(null);
    setShowForm(true);
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image' && files.length > 0) {
      const reader = new FileReader();
      reader.onload = () => {
        setNewEmployee(prev => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(files[0]);
    } else {
      setNewEmployee({ ...newEmployee, [name]: value });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!newEmployee.name || !newEmployee.department || !newEmployee.email || !newEmployee.password) return;

    if (editingId !== null) {
      setEmployees(employees.map(emp => emp.id === editingId ? { ...newEmployee, id: editingId } : emp));
    } else {
      const id = employees.length > 0 ? employees[employees.length - 1].id + 1 : 1;
      setEmployees([...employees, { ...newEmployee, id }]);
    }

    setShowForm(false);
    setEditingId(null);
    setNewEmployee({ id: "", image: "", name: "", department: "", email: "", phone: "", address: "", position: "Active", salary: "", password: "" });
  };

  const handleDelete = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  const handleEdit = (emp) => {
    setNewEmployee(emp);
    setEditingId(emp.id);
    setShowForm(true);
  };

  return (
    <div className="bg-white shadow p-4 rounded">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Employees</h2>
        <button className="btn btn-success" onClick={handleAddClick}>Add Employee</button>
      </div>

      {showForm && (
        <form className="mb-4 border p-3 rounded" onSubmit={handleFormSubmit}>
          <div className="row g-3">
            <div className="col-md-2">
              <input type="text" className="form-control" name="name" placeholder="Name" value={newEmployee.name} onChange={handleInputChange} required />
            </div>
            <div className="col-md-2">
              <input type="text" className="form-control" name="department" placeholder="Department" value={newEmployee.department} onChange={handleInputChange} required />
            </div>
            <div className="col-md-2">
              <input type="email" className="form-control" name="email" placeholder="Email" value={newEmployee.email} onChange={handleInputChange} required />
            </div>
            <div className="col-md-2">
              <input type="password" className="form-control" name="password" placeholder="Password" value={newEmployee.password} onChange={handleInputChange} required />
            </div>
            <div className="col-md-2">
              <input type="text" className="form-control" name="phone" placeholder="Phone" value={newEmployee.phone} onChange={handleInputChange} />
            </div>
            <div className="col-md-2">
              <input type="text" className="form-control" name="address" placeholder="Address" value={newEmployee.address} onChange={handleInputChange} />
            </div>
            <div className="col-md-2">
              <input type="number" className="form-control" name="salary" placeholder="Salary" value={newEmployee.salary} onChange={handleInputChange} min="0" />
            </div>
            <div className="col-md-2">
              <select className="form-control" name="position" value={newEmployee.position} onChange={handleInputChange}>
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
              </select>
            </div>
            <div className="col-md-2">
              <input type="file" className="form-control" name="image" onChange={handleInputChange} />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-primary">{editingId !== null ? 'Update' : 'Save'}</button>
            </div>
          </div>
        </form>
      )}

      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Name</th>
            <th>Department</th>
            <th>Email</th>
            <th>Password</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Salary</th>
            <th>Position</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.image ? <img src={emp.image} alt={emp.name} style={{ width: '40px', height: '40px', borderRadius: '50%' }} /> : '-'}</td>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.email}</td>
              <td>{emp.password}</td>
              <td>{emp.phone}</td>
              <td>{emp.address}</td>
              <td>{emp.salary}</td>
              <td>{emp.position}</td>
              <td>
                <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(emp)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
