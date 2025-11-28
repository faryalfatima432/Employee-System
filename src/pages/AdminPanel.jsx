import React, { useEffect, useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, Legend, ResponsiveContainer } from "recharts";

export default function AdminPanel() {
  const [employees, setEmployees] = useState(() => {
    const stored = localStorage.getItem("employees");
    return stored ? JSON.parse(stored) : [];
  });

  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [searchText, setSearchText] = useState("");

  const totalEmployees = employees.length;
  const totalDepartments = [...new Set(employees.map(emp => emp.department))].length;
  const activeEmployees = employees.filter(emp => emp.status === "Active").length;
  const onLeaveEmployees = employees.filter(emp => emp.status === "On Leave").length;

  const totalSalary = employees.reduce((sum, emp) => sum + Number(emp.salary || 0), 0);
  const totalPaid = employees.reduce((sum, emp) => sum + (emp.status === "Paid" ? Number(emp.salary || 0) : 0), 0);
  const totalPending = employees.reduce((sum, emp) => sum + (emp.status === "Pending" ? Number(emp.salary || 0) : 0), 0);

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28EFF", "#FF6F91"];

  // Department-wise employee count
  const departmentData = [...new Set(employees.map(emp => emp.department))].map(dept => ({
    name: dept,
    value: employees.filter(emp => emp.department === dept).length
  }));

  // Salary distribution
  const salaryData = [
    { name: "Paid", value: totalPaid },
    { name: "Pending", value: totalPending }
  ];

  // Department-wise salary
  const deptSalaryData = [...new Set(employees.map(emp => emp.department))].map(dept => ({
    name: dept,
    value: employees
      .filter(emp => emp.department === dept)
      .reduce((sum, e) => sum + Number(e.salary || 0), 0)
  }));

  const handleDeptClick = (data) => {
    if (data && data.name) setDepartmentFilter(data.name);
  };

  const filteredEmployees = employees
    .filter(emp => departmentFilter === "All" || emp.department === departmentFilter)
    .filter(emp => emp.name.toLowerCase().includes(searchText.toLowerCase()) || emp.department.toLowerCase().includes(searchText.toLowerCase()));

  const topEarners = [...employees]
    .sort((a, b) => (Number(b.salary) || 0) - (Number(a.salary) || 0))
    .slice(0, 5);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Admin Dashboard</h2>

      <div className="row g-4">
        {/* Summary Cards */}
        <div className="col-md-3">
          <div className="card text-center shadow-sm p-3">
            <h5>Total Employees</h5>
            <h2 className="text-primary">{totalEmployees}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center shadow-sm p-3">
            <h5>Total Departments</h5>
            <h2 className="text-success">{totalDepartments}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center shadow-sm p-3">
            <h5>Active Employees</h5>
            <h2 className="text-success">{activeEmployees}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center shadow-sm p-3">
            <h5>On Leave</h5>
            <h2 className="text-warning">{onLeaveEmployees}</h2>
          </div>
        </div>

        {/* Salary Summary */}
        <div className="col-md-4">
          <div className="card shadow-sm p-3 text-center">
            <h5>Total Salary</h5>
            <h3 className="text-primary">{totalSalary}</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm p-3 text-center">
            <h5>Total Paid</h5>
            <h3 className="text-success">{totalPaid}</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm p-3 text-center">
            <h5>Total Pending</h5>
            <h3 className="text-danger">{totalPending}</h3>
          </div>
        </div>

        {/* Charts */}
        <div className="col-md-6 mt-3">
          <div className="card shadow-sm p-3">
            <h5 className="text-center mb-3">Employees by Department</h5>
            {departmentData.length === 0 ? (
              <p className="text-center">No data available</p>
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={departmentData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={80}
                    label
                    onClick={handleDeptClick}
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
            {departmentFilter !== "All" && (
              <div className="text-center mt-2">
                <button className="btn btn-sm btn-secondary" onClick={() => setDepartmentFilter("All")}>Clear Filter</button>
              </div>
            )}
          </div>
        </div>

        <div className="col-md-6 mt-3">
          <div className="card shadow-sm p-3">
            <h5 className="text-center mb-3">Salary Distribution</h5>
            {employees.length === 0 ? (
              <p className="text-center">No data available</p>
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={salaryData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Department-wise Salary Pie Chart */}
        <div className="col-md-12 mt-3">
          <div className="card shadow-sm p-3">
            <h5 className="text-center mb-3">Department-wise Total Salary</h5>
            {deptSalaryData.length === 0 ? (
              <p className="text-center">No data available</p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={deptSalaryData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={120}
                    label
                  >
                    {deptSalaryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `$${value}`} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Search & Filter */}
        <div className="col-12 mt-3 d-flex justify-content-between align-items-center">
          <h5>Employees {departmentFilter !== "All" && `(Department: ${departmentFilter})`}</h5>
          <input
            type="text"
            className="form-control w-25"
            placeholder="Search by Name or Department"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>

        {/* Filtered Employees Table */}
        <div className="col-12 mt-2">
          <div className="card shadow-sm p-3">
            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Salary</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center">No employees found.</td>
                  </tr>
                ) : (
                  filteredEmployees.map(emp => (
                    <tr key={emp.id}>
                      <td>{emp.id}</td>
                      <td>{emp.name}</td>
                      <td>{emp.department}</td>
                      <td>{emp.salary || "-"}</td>
                      <td>
                        <span className={`badge ${emp.status === "Paid" ? "bg-success" : emp.status === "Pending" ? "bg-danger" : "bg-secondary"}`}>
                          {emp.status || "-"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Earners */}
        <div className="col-12 mt-4">
          <div className="card shadow-sm p-3">
            <h5>Top 5 Earners</h5>
            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Salary</th>
                </tr>
              </thead>
              <tbody>
                {topEarners.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center">No data available</td>
                  </tr>
                ) : (
                  topEarners.map(emp => (
                    <tr key={emp.id}>
                      <td>{emp.id}</td>
                      <td>{emp.name}</td>
                      <td>{emp.department}</td>
                      <td>{emp.salary || "-"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
