import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function SalaryPage() {
  const [employees, setEmployees] = useState(() => {
    const stored = localStorage.getItem("employees");
    return stored ? JSON.parse(stored) : [];
  });

  const [filterDept, setFilterDept] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const [salaryInput, setSalaryInput] = useState("");
  const [statusInput, setStatusInput] = useState("Pending");

  const [bulkModal, setBulkModal] = useState(false);
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [bulkStatus, setBulkStatus] = useState("Paid");

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  const departments = ["All", ...new Set(employees.map(emp => emp.department))];
  const filteredEmployees = filterDept === "All" ? employees : employees.filter(emp => emp.department === filterDept);

  const totalSalary = filteredEmployees.reduce((sum, emp) => sum + Number(emp.salary || 0), 0);
  const totalPaid = filteredEmployees.reduce((sum, emp) => sum + (emp.status === "Paid" ? Number(emp.salary || 0) : 0), 0);
  const totalPending = filteredEmployees.reduce((sum, emp) => sum + (emp.status === "Pending" ? Number(emp.salary || 0) : 0), 0);

  // Single salary modal
  const handleOpenModal = (empId = "") => {
    setSelectedEmployeeId(empId);
    if (empId) {
      const emp = employees.find(e => e.id === empId);
      setSalaryInput(emp.salary || "");
      setStatusInput(emp.status || "Pending");
    } else {
      setSalaryInput("");
      setStatusInput("Pending");
    }
    setShowModal(true);
  };

  const handleSaveSalary = () => {
    if (!selectedEmployeeId || salaryInput === "") return;
    setEmployees(employees.map(emp =>
      emp.id === selectedEmployeeId
        ? { ...emp, salary: salaryInput, status: statusInput }
        : emp
    ));
    setShowModal(false);
    setSelectedEmployeeId("");
    setSalaryInput("");
    setStatusInput("Pending");
  };

  // Bulk salary modal
  const handleOpenBulkModal = () => {
    setSelectedEmployees([]);
    setBulkStatus("Paid");
    setBulkModal(true);
  };

  const handleToggleSelect = (id) => {
    setSelectedEmployees(prev =>
      prev.includes(id) ? prev.filter(eid => eid !== id) : [...prev, id]
    );
  };

  const handleBulkSave = () => {
    setEmployees(employees.map(emp =>
      selectedEmployees.includes(emp.id) ? { ...emp, status: bulkStatus } : emp
    ));
    setBulkModal(false);
    setSelectedEmployees([]);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Employee Salaries</h2>

      {/* Filter and Buttons */}
      <div className="mb-3 d-flex align-items-center flex-wrap">
        <label className="me-2 fw-bold">Filter by Department:</label>
        <select className="form-select w-auto me-3" value={filterDept} onChange={(e) => setFilterDept(e.target.value)}>
          {departments.map((dept, index) => (
            <option key={index} value={dept}>{dept}</option>
          ))}
        </select>
        <button className="btn btn-success me-2" onClick={() => handleOpenModal()}>+ Add / Update Salary</button>
        <button className="btn btn-warning" onClick={handleOpenBulkModal}>Salary Status</button>
      </div>

      {/* Salary Table */}
      <div className="card shadow-sm p-3">
        <table className="table table-bordered mb-0">
          <thead className="table-light">
            <tr>
              <th>Select</th>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">No employees found.</td>
              </tr>
            ) : (
              filteredEmployees.map(emp => (
                <tr key={emp.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedEmployees.includes(emp.id)}
                      onChange={() => handleToggleSelect(emp.id)}
                    />
                  </td>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.department}</td>
                  <td style={{ color: emp.salary > 100000 ? 'green' : emp.salary < 50000 ? 'red' : 'black', fontWeight: 'bold' }}>
                    {emp.salary || "-"}
                  </td>
                  <td>
                    <span className={`badge ${emp.status === "Paid" ? "bg-success" : "bg-danger"}`}>
                      {emp.status || "Pending"}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-primary" onClick={() => handleOpenModal(emp.id)}>Edit</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
          {filteredEmployees.length > 0 && (
            <tfoot>
              <tr>
                <td colSpan="4" className="text-end fw-bold">Total Salary:</td>
                <td colSpan="3" className="fw-bold">{totalSalary}</td>
              </tr>
              <tr>
                <td colSpan="4" className="text-end fw-bold">Total Paid:</td>
                <td colSpan="3" className="text-success fw-bold">{totalPaid}</td>
              </tr>
              <tr>
                <td colSpan="4" className="text-end fw-bold">Total Pending:</td>
                <td colSpan="3" className="text-danger fw-bold">{totalPending}</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* Single Salary Modal */}
      {showModal && (
        <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{selectedEmployeeId ? "Update Salary" : "Add Salary"}</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Employee</label>
                  <select className="form-select" value={selectedEmployeeId} onChange={(e) => setSelectedEmployeeId(Number(e.target.value))}>
                    <option value="">Select Employee</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>{emp.name} ({emp.department})</option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Salary</label>
                  <input type="number" className="form-control" value={salaryInput} onChange={(e) => setSalaryInput(e.target.value)} min="0" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Status</label>
                  <select className="form-select" value={statusInput} onChange={(e) => setStatusInput(e.target.value)}>
                    <option value="Pending">Pending</option>
                    <option value="Paid">Paid</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="button" className="btn btn-primary" onClick={handleSaveSalary}>Save</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Salary Modal */}
      {bulkModal && (
        <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Bulk Update Salary Status</h5>
                <button type="button" className="btn-close" onClick={() => setBulkModal(false)}></button>
              </div>
              <div className="modal-body">
                <p>Select employees to update status:</p>
                <ul className="list-group mb-3">
                  {filteredEmployees.map(emp => (
                    <li key={emp.id} className="list-group-item d-flex justify-content-between align-items-center">
                      <div>
                        <input type="checkbox" className="me-2" checked={selectedEmployees.includes(emp.id)} onChange={() => handleToggleSelect(emp.id)} />
                        {emp.name} ({emp.department})
                      </div>
                      <span className={`badge ${emp.status === "Paid" ? "bg-success" : "bg-danger"}`}>{emp.status}</span>
                    </li>
                  ))}
                </ul>
                <div className="mb-3">
                  <label className="form-label">Set Status:</label>
                  <select className="form-select" value={bulkStatus} onChange={(e) => setBulkStatus(e.target.value)}>
                    <option value="Pending">Pending</option>
                    <option value="Paid">Paid</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setBulkModal(false)}>Cancel</button>
                <button type="button" className="btn btn-primary" onClick={handleBulkSave}>Update Selected</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
